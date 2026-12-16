# 💻 코다리 — Business 에이전트가 확정할 전환 흐름을 기반으로, 고가치 패키지 결제 및 전환 로직을 담을 시스템의 기본 아키텍처(Scaffolding)와 필요한 API 엔드포인트, 데이터베이스 스키마를 설계하십시오. 구현에 앞서 테스트 환경 구축 계획을 포함해야 합니다.

💻 코다리: 작업 시작합니다.

CEO님의 지시 사항을 확인했습니다. 비즈니스 에이전트(현빈)가 정의한 '가치 브릿지'와 전환 흐름을 기술적으로 구현하기 위한 기본 설계(Scaffolding)를 수립하겠습니다.

코드 한 줄도 그냥 안 넘기는 게 제 원칙입니다. 특히 결제 및 상태 관리 로직은 단 한 번의 실패나 중복 처리도 용납할 수 없습니다. 저희 메모리에 고가치 패키지 결제 시 **멱등성(Idempotency)**과 **SERIALIZABLE 트랜잭션 격리**가 최우선으로 강조된 만큼, 이 두 가지를 아키텍처 레벨에서부터 완벽하게 방어할 수 있도록 설계하겠습니다.

아래는 고가치 패키지 결제 및 전환 로직을 위한 시스템 기본 설계안입니다.

---

### ⚙️ 시스템 기본 아키텍처 설계 (Scaffolding)

전환 과정의 핵심 로직(결제, 상태 변경, 패키지 활성화)을 독립적인 서비스로 분리하여 확장성과 안정성을 확보합니다.

**1. 서비스 구성 요소 (Microservices/Layered Approach)**

| 서비스 명 | 역할 및 책임 (SRP) | 핵심 기능 | 주의 사항 (코다리의 검증) |
| :--- | :--- | :--- | :--- |
| **`Auth Service`** | 사용자 인증 및 권한 관리 | 회원가입, 로그인, 사용자 정보(Profile) 관리 | 모든 서비스는 이 서비스를 통해 토큰 검증을 수행해야 합니다. |
| **`Checkout Service`** | 결제 요청 및 상태 관리 | 결제 정보 접수, **멱등성 검증**, 결제 게이트웨이 연동 | **가장 중요**. 클라이언트 요청 시 `Idempotency-Key`를 필수적으로 받습니다. |
| **`Package Service`** | 상품 및 패키지 정보 관리 | Tier 정의, 가격 관리, 패키지 상태(활성/비활성) 조회 | 패키지 구조(Tier 1/Tier 2)의 변경 이력을 관리합니다. |
| **`Fulfillment Service`** | 서비스 제공 및 상태 변화 | 결제 성공 시, 고객에게 '패키지 활성화' 및 리소스 제공 (예: 대시보드 접근 권한 부여) | 결제 성공 이벤트를 수신하여, **트랜잭션 격리 레벨**을 엄격히 준수하며 상태를 변경해야 합니다. |

**2. 데이터 흐름 (Flow Diagram)**

1.  **Client $\to$ Checkout Service:** 고객이 결제 요청 (요청에 `Idempotency-Key` 포함).
2.  **Checkout Service (Check):** DB에서 해당 `Idempotency-Key`의 처리 여부를 확인. (이미 처리됨 $\to$ 기존 결과 반환).
3.  **Checkout Service (Process):** 키가 없으면, 결제 게이트웨이로 요청 전송.
4.  **Payment Gateway $\to$ Checkout Service:** 결제 성공 이벤트 발생.
5.  **Checkout Service $\to$ DB (Transaction):** `SERIALIZABLE` 격리 레벨 하에 결제 성공 트랜잭션을 기록.
6.  **Checkout Service $\to$ Fulfillment Service (Event):** 'Payment Succeeded' 이벤트를 비동기 메시지 큐(Kafka/RabbitMQ)로 발행.
7.  **Fulfillment Service (Act):** 이벤트 수신 $\to$ `Package Service`와 협력하여 고객 계정 상태를 '프리미엄 활성'으로 변경.

---

### 💾 데이터베이스 스키마 설계 (PostgreSQL 기반)

핵심 트랜잭션의 안전성을 위해 트랜잭션 메타데이터를 명시적으로 관리합니다.

**1. `users` 테이블**
*   `user_id` (UUID, PK): 사용자 식별자.
*   `email` (VARCHAR, UNIQUE): 이메일.
*   `created_at` (TIMESTAMP): 가입 시점.
*   `current_package_tier` (VARCHAR): 현재 소지한 패키지 레벨 (e.g., 'Tier_1_Basic', 'Tier_2_Premium').
*   `is_active` (BOOLEAN): 계정 활성화 여부.

**2. `packages` 테이블**
*   `package_id` (UUID, PK): 패키지 식별자.
*   `name` (VARCHAR): 패키지명 (예: '시스템 설계자 프리미엄').
*   `price_usd` (DECIMAL): 가격.
*   `is_available` (BOOLEAN): 현재 판매 가능 여부.

**3. `transactions` 테이블 (가장 중요)**
*   `transaction_id` (UUID, PK): 트랜잭션 고유 ID.
*   **`idempotency_key` (VARCHAR, UNIQUE)**: **멱등성 검증을 위한 핵심 필드**. 클라이언트가 보낸 요청 키.
*   `user_id` (UUID, FK): 사용자 ID.
*   `package_id` (UUID, FK): 구매한 패키지 ID.
*   `amount_paid` (DECIMAL): 실제 결제 금액.
*   `status` (ENUM): 결제 상태 (e.g., 'PENDING', 'COMPLETED', 'FAILED', 'REFUNDED').
*   `external_ref_id` (VARCHAR): 결제 게이트웨이에서 반환한 고유 참조 ID.
*   `created_at` (TIMESTAMP): 트랜잭션 생성 시점.

---

### 📡 API 엔드포인트 정의 (OpenAPI Style)

주요 전환 로직에 집중하여 설계했습니다.

**1. 결제 요청 API (Checkout Service)**
*   **`POST /api/v1/checkout/request-payment`**
    *   **목적:** 결제 시작 및 상태 기록.
    *   **Request Body:** `{ "package_id": "...", "amount": 2000000, "idempotency_key": "uuid-12345" }`
    *   **Header:** `Idempotency-Key: uuid-12345` (Body와 중복될 수 있으나, 헤더를 통해 우선순위를 부여하는 것이 RESTful 관행입니다.)
    *   **Response (200 OK):** `{ "transaction_id": "...", "status": "PENDING", "payment_url": "..." }`
    *   **Failure Case (409 Conflict):** `Idempotency-Key`가 이미 처리된 경우, 기존 트랜잭션 결과를 반환.

**2. 결제 완료 Webhook API (Checkout Service)**
*   **`POST /api/v1/webhooks/payment-success`**
    *   **목적:** 외부 결제 게이트웨이로부터 성공 알림 수신.
    *   **Request Body:** `{ "transaction_id": "...", "user_id": "...", "status": "SUCCESS", "ref_id": "..." }`
    *   **Internal Logic:** 이 요청이 들어올 때, `transaction_id`를 기준으로 DB에서 **`SERIALIZABLE` 트랜잭션**을 시작하고, 상태를 'COMPLETED'로 업데이트합니다.
    *   **Trigger:** 성공 시, `Fulfillment Service`로 이벤트 발행.

**3. 사용자 상태 확인 API (Package Service)**
*   **`GET /api/v1/user/status`**
    *   **목적:** 클라이언트가 현재 활성화된 패키지 상태를 확인.
    *   **Response (200 OK):** `{ "tier": "Tier_2_Premium", "is_active": true, "expiry_date": "..." }`

---

### 🐛 테스트 환경 구축 계획 (Test Strategy)

시스템의 핵심은 **"절대 깨지지 않는 것"**입니다. 따라서 테스트는 기능 테스트를 넘어 안정성 검증에 초점을 맞춥니다.

**1. 테스트 환경 구성:**
*   **Environment:** Docker Compose를 사용하여 `DB (PostgreSQL)` $\to$ `Checkout Service` $\to$ `Fulfillment Service` 간의 통합 테스트 환경을 구성합니다.
*   **Tooling:** Python `pytest`와 `asyncio`를 활용하여 비동기 이벤트 및 API 호출을 시뮬레이션합니다.

**2. 핵심 테스트 케이스 (Critical Paths):**
| 테스트 유형 | 대상 로직 | 검증 목표 | 코다리의 질문 |
| :--- | :--- | :--- | :--- |
| **Idempotency Test** | `Checkout Service` | 동일한 `Idempotency-Key`를 3회 연속으로 전송했을 때, DB에 3개의 트랜잭션이 생성되지 않고 단 하나만 기록되는가? | "중복 결제는 절대 일어나선 안 되는데, 어떻게 막을 것인가?" |
| **Concurrency Test** | `Checkout Service` | 두 개의 요청이 **동시에** 같은 `Idempotency-Key`를 사용했을 때, `SERIALIZABLE` 격리 레벨이 충돌을 감지하고 정확히 하나의 트랜잭션만 승인하는가? | "동시 접근 상황에서 데이터 정합성이 깨질 가능성은 없는가?" |
| **Event Reliability Test** | `Fulfillment Service` | `Payment Succeeded` 이벤트가 큐에서 여러 번 재시도(Retry)될 때, `Package Service`의 사용자 상태 변경이 중복으로 발생하지 않고 단 한 번만 적용되는가? | "네트워크 오류로 이벤트가 꼬였을 때, 시스템이 스스로 복구 가능한가?" |

---
📊 평가: 완료 — CEO님의 지시에 따라 아키텍처, 데이터베이스, API, 테스트 계획을 모두 기술적으로 설계했습니다.
📝 다음 단계: `Checkout Service`와 `Package Service`의 핵심 비즈니스 로직(Idempotency 체크 로직 및 DB 트랜잭션)을 구현하기 위한 코드 스캐폴딩을 시작할 것입니다.
