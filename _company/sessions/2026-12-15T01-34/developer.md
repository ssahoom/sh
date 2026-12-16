# 💻 코다리 — business 에이전트가 정의한 '공간 감성 진단 서비스'의 기능을 바탕으로, MVP 구현에 필요한 핵심 데이터 모델(Schema)과 기능별 API 인터페이스(Endpoint Specification)를 아키텍처 수준에서 설계하십시오.

💻 코다리: 작업 시작합니다.

CEO님의 지시사항을 확인했습니다. 현재 현빈 에이전트가 정의한 MVP 기능을 바탕으로, 기능적 충돌 없이 견고하게 작동할 수 있는 핵심 아키텍처 설계(데이터 모델 및 API 스펙)를 선행하는 것이 가장 가치 있는 단일 작업입니다. 이미 메모리에 이 작업이 최우선 과제로 지정되어 있으므로, 바로 아키텍처 설계를 진행하겠습니다. ⚙️

코딩에 앞서, **"어떻게 이 시스템이 깨지지 않을까?"** 라는 관점에서 데이터 무결성과 API의 가드 로직을 최우선으로 설계했습니다.

---

### 📐 공간 감성 진단 서비스 MVP 기술 아키텍처 설계 (Technical Specification)

#### 1. 데이터 모델 설계 (Schema Definition)

MVP의 핵심 엔티티인 사용자, 진단 요청, 결과, 결제 및 예약 상태를 관리하는 데이터 모델을 정의합니다. 관계형 데이터베이스(RDB)를 가정하며, 명확한 외래 키(Foreign Key) 관계를 설정했습니다.

**A. `Users` (사용자 정보)**
| 필드명 | 타입 | 제약조건 | 설명 | 비고 |
| :--- | :--- | :--- | :--- | :--- |
| `user_id` | UUID | PK, NOT NULL | 사용자 고유 ID | |
| `email` | VARCHAR(255) | UNIQUE, NOT NULL | 로그인/연락 이메일 | |
| `created_at` | TIMESTAMP | NOT NULL | 가입 일시 | |

**B. `DiagnosisRequests` (진단 요청)**
| 필드명 | 타입 | 제약조건 | 설명 | 비고 |
| :--- | :--- | :--- | :--- | :--- |
| `request_id` | UUID | PK, NOT NULL | 요청 고유 ID | |
| `user_id` | UUID | FK (`Users`) | 요청을 보낸 사용자 | |
| `input_data` | JSONB | NOT NULL | 이미지 URL 또는 텍스트 설명 | 파일/텍스트 입력 |
| `status` | ENUM | NOT NULL | `PENDING`, `PROCESSING`, `COMPLETED`, `FAILED` | 상태 관리 |
| `submitted_at` | TIMESTAMP | NOT NULL | 요청 접수 시각 | |

**C. `DiagnosisResults` (진단 결과)**
| 필드명 | 타입 | 제약조건 | 설명 | 비고 |
| :--- | :--- | :--- | :--- | :--- |
| `result_id` | UUID | PK, NOT NULL | 결과 고유 ID | |
| `request_id` | UUID | FK (`DiagnosisRequests`) | 연관 진단 요청 ID | 1:1 관계 |
| `sentiment_score` | JSONB | NOT NULL | AI 감성 지표 (평온함, 활력, 혼란 등) | 핵심 지표 |
| `feedback_text` | TEXT | NOT NULL | 진단에 따른 상세 피드백 | |
| `suggestions` | JSONB | NOT NULL | 맞춤형 개선 제안 (DIY 가이드 등) | |
| `generated_at` | TIMESTAMP | NOT NULL | 결과 생성 시각 | |

**D. `Transactions` (결제 내역)**
| 필드명 | 타입 | 제약조건 | 설명 | 비고 |
| :--- | :--- | :--- | :--- | :--- |
| `transaction_id` | UUID | PK, NOT NULL | 거래 고유 ID | |
| `request_id` | UUID | FK (`DiagnosisRequests`) | 연결된 진단 요청 | |
| `amount` | DECIMAL(10, 2) | NOT NULL | 결제 금액 ($36) | |
| `currency` | VARCHAR(3) | NOT NULL | 통화 코드 (USD) | |
| `status` | ENUM | NOT NULL | `PENDING`, `SUCCESS`, `FAILED` | |
| `gateway_ref` | VARCHAR(100) | UNIQUE | PayPal 등 게이트웨이 참조 ID | 재처리 방지 |
| `processed_at` | TIMESTAMP | NOT NULL | 결제 처리 시각 | |

**E. `Bookings` (예약 정보)**
| 필드명 | 타입 | 제약조건 | 설명 | 비고 |
| :--- | :--- | :--- | :--- | :--- |
| `booking_id` | UUID | PK, NOT NULL | 예약 고유 ID | |
| `user_id` | UUID | FK (`Users`) | 예약을 한 사용자 | |
| `service_type` | ENUM | NOT NULL | `FREE_CONSULTATION` 또는 `PREMIUM_CONSULT` | |
| `start_time` | TIMESTAMP | NOT NULL | 상담 시작 시각 | |
| `status` | ENUM | NOT NULL | `PENDING`, `CONFIRMED`, `CANCELLED` | |
| `booked_at` | TIMESTAMP | NOT NULL | 예약 시각 | |

---

#### 2. 기능별 API 인터페이스 정의 (Endpoint Specification)

Funnel 흐름(진단 요청 $\to$ 결제 $\to$ 예약 $\to$ 결과 확인)에 맞춰 RESTful API를 설계합니다.

| No. | 기능 (Flow) | HTTP Method | Endpoint | 요청 바디 (Request Body) | 응답 (Success Response) | E2E 검증 포인트 (Critical Validation) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **1** | **진단 요청 제출** | `POST` | `/api/v1/diagnose` | `{ "input_data": "..." }` | `{ "request_id": "...", "status": "PENDING" }` | **[가드]** 입력 데이터 유효성(이미지/텍스트) 검증. **[테스트]** 요청 상태가 `PENDING`으로 정확히 기록되는지 확인. |
| **2** | **결제 초기화/Webhook** | `POST` | `/api/v1/payment/initiate` | `{ "request_id": "...", "amount": 36.00 }` | `{ "checkout_url": "..." }` | **[가드]** `request_id`가 유효하고, 진단 상태가 `PENDING`인지 확인. **[테스트]** 결제 성공 후 `Transactions` 테이블에 `SUCCESS` 상태로 정확히 기록되는지 확인. |
| **3** | **예약 등록** | `POST` | `/api/v1/booking/reserve` | `{ "request_id": "...", "time": "..." }` | `{ "booking_id": "...", "status": "CONFIRMED" }` | **[가드]** **[가장 중요]** 요청된 `start_time`이 이미 `CONFIRMED` 상태의 다른 예약과 **중복되지 않는지** 확인. **[테스트]** 예약 상태가 `CONFIRMED`로 DB에 기록되고, 관련 `Booking` 레코드가 생성되는지 확인. |
| **4** | **진단 결과 조회** | `GET` | `/api/v1/results/{request_id}` | (없음) | `{ "results": {...}, "status": "COMPLETED" }` | **[가드]** `request_id`가 유효하며, 진단 상태가 `COMPLETED`인 경우에만 응답. **[테스트]** 응답 데이터(`sentiment_score`, `suggestions`)가 `DiagnosisResults` 모델에 정의된 스키마를 따르는지 확인. |
| **5** | **진행 상태 확인** | `GET` | `/api/v1/status/{request_id}` | (없음) | `{ "status": "PROCESSING" }` | **[테스트]** 전체 Funnel 흐름(진단 $\to$ 결제 $\to$ 예약)의 현재 단계가 정확하게 반환되는지 확인. |

---

#### 3. 기술적 검토 및 보완 사항 (Senior Review)

1.  **비동기 처리 필요성:** 진단 요청 (1번) 후 AI 감성 분석(Diagnosis)은 시간이 소요됩니다. 따라서, `DiagnosisRequests`의 `status` 필드는 비동기 워크플로우(e.g., Message Queue, Background Worker)를 통해 `PENDING` $\to$ `PROCESSING` $\to$ `COMPLETED`로 전환되어야 합니다.
2.  **결제 웹훅 (Webhook) 의존성:** 결제 (2번)는 클라이언트 측 인터페이스 외에 PayPal/Stripe 등 결제 게이트웨이의 **웹훅 리스너**를 백엔드에 구현해야 합니다. 이 웹훅이 `Transactions` 테이블을 업데이트하는 핵심 로직이 됩니다.
3.  **멱등성 (Idempotency):** 결제 및 예약 API는 요청 중복에 대비하여 `gateway_ref` (Transaction) 또는 `request_id` (Booking)를 기반으로 멱등성 검사를 반드시 수행해야 합니다.

---
📊 평가: 완료 — CEO의 지시에 따라 MVP의 구조적 청사진(데이터 모델 및 API 스펙)을 설계하여 코드 구현 전 구조적 충돌 위험을 최소화했습니다.
📝 다음 단계: 설계된 아키텍처를 기반으로, 가장 핵심적인 Funnel 단계인 **진단 요청 제출(1번)** 및 **결제 초기화(2번)**의 백엔드 API 엔드포인트(FastAPI 또는 Next.js API Route)를 코딩하고, 초기 E2E 테스트를 준비하겠습니다.
