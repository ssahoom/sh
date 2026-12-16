# 💻 코다리 — 최종 확정된 전환 깔때기(진단 서비스 $	o$ 고가 컨설팅)를 기반으로, 결제 및 예약 기능을 위한 데이터 모델(DB Schema)과 핵심 API 엔드포인트 인터페이스를 설계하고 정의하십시오. E2E 테스트 시나리오를 포함한 기술 스펙 문서를 작성하는 것을 최우선 목표로 합니다.

💻 코다리: 작업 시작합니다.

CEO 지시사항은 '결제 및 예약 기능을 위한 데이터 모델(DB Schema)과 핵심 API 엔드포인트 인터페이스 설계 및 기술 스펙 작성'입니다. 이는 `sessions/2026-12-15T01-34/developer.md`에 명시된 핵심 작업입니다. 코드 한 줄도 그냥 안 넘깁니다. 설계는 곧 안정성의 시작이니까, 구조적 충돌 없이 완벽하게 설계해야 합니다. ⚙️

우선, 관련 파일이 현재 작업 공간에 있는지 탐색부터 진행하겠습니다.

<list_files path="."/>

(파일 구조를 확인한 후, 해당 파일이 존재하지 않거나 미완료 상태라고 가정하고, 지시사항에 따라 기술 스펙을 설계합니다. 설계는 곧 구현의 청사진이므로, 명확하게 정의해야 합니다.)

<create_file path="sessions/2026-12-15T01-34/developer.md"># 📄 기술 스펙: 공간 감성 진단 & 컨설팅 전환 깔때기 설계

## 🎯 목표
MVP 서비스의 핵심 가치인 '공간 감성 진단' 및 '고가 컨설팅 전환'을 위한 데이터 무결성 확보 및 API 인터페이스 표준 정의. 결제 및 예약 과정의 모든 예외 시나리오를 커버하는 최소 기능 구현(MF)의 청사진을 제시한다.

## 📦 데이터 모델 (DB Schema)

데이터의 분리 관리는 데이터 무결성 확보의 핵심입니다. 요청 상태와 트랜잭션 기록을 분리하여 관리합니다.

### 1. `Users` (사용자 정보)
| 필드명 | 타입 | 제약조건 | 설명 |
| :--- | :--- | :--- | :--- |
| `user_id` | UUID | PK | 사용자 고유 식별자 |
| `email` | String | UNIQUE, NOT NULL | 로그인 및 알림용 이메일 |
| `name` | String | NOT NULL | 사용자 이름 (4050 타겟 맞춤) |
| `created_at` | Timestamp | NOT NULL | 가입 일시 |
| `is_premium` | Boolean | DEFAULT FALSE | 유료 서비스 이용 여부 |
| `last_activity_at` | Timestamp | NULL | 최종 활동 시점 |

### 2. `DiagnosisRequests` (진단 서비스 요청 기록)
| 필드명 | 타입 | 제약조건 | 설명 |
| :--- | :--- | :--- | :--- |
| `request_id` | UUID | PK | 진단 요청 고유 식별자 |
| `user_id` | UUID | FK (Users) | 요청을 보낸 사용자 |
| `request_type` | Enum | NOT NULL | 'FREE_DIAGNOSIS', 'PREMIUM_DIAGNOSIS' |
| `input_data` | JSONB | NOT NULL | 사용자가 입력한 공간 정보 (사진 URL, 설명 등) |
| `status` | Enum | NOT NULL | PENDING, PROCESSING, COMPLETED, FAILED |
| `diagnosis_result` | JSONB | NULL | AI/시스템이 도출한 진단 결과 (JSON 형태의 심리적 피드백) |
| `created_at` | Timestamp | NOT NULL | 요청 접수 일시 |
| `updated_at` | Timestamp | NOT NULL | 상태 변경 일시 |

### 3. `Transactions` (결제 트랜잭션 기록)
| 필드명 | 타입 | 제약조건 | 설명 |
| :--- | :--- | :--- | :--- |
| `transaction_id` | UUID | PK | 트랜잭션 고유 식별자 |
| `user_id` | UUID | FK (Users) | 결제 사용자 |
| `item_type` | Enum | NOT NULL | 'DIAGNOSIS', 'CONSULTING' |
| `price` | Decimal | NOT NULL | 결제 금액 (예: $36) |
| `payment_status` | Enum | NOT NULL | PENDING, SUCCESS, FAILED, REFUNDED |
| `payment_method` | Enum | NOT NULL | 'PAYPAL', 'CREDIT_CARD' |
| `transaction_ref` | String | UNIQUE | 결제 게이트웨이에서 받은 고유 참조 번호 |
| `created_at` | Timestamp | NOT NULL | 트랜잭션 발생 일시 |

### 4. `BookingAppointments` (컨설팅 예약 기록)
| 필드명 | 타입 | 제약조건 | 설명 |
| :--- | :--- | :--- | :--- |
| `appointment_id` | UUID | PK | 예약 고유 식별자 |
| `user_id` | UUID | FK (Users) | 예약 사용자 |
| `consultant_id` | UUID | FK (Consultants) | 배정된 컨설턴트 |
| `start_time` | Timestamp | NOT NULL | 예약 시작 일시 |
| `end_time` | Timestamp | NOT NULL | 예약 종료 일시 |
| `booking_status` | Enum | NOT NULL | PENDING, CONFIRMED, CANCELLED, COMPLETED |
| `related_transaction_id`| UUID | FK (Transactions) | 해당 예약에 사용된 유료 트랜잭션 |

---

## 🌐 핵심 API 엔드포인트 인터페이스 (Endpoint Specification)

모든 API는 상태 코드(HTTP Status Code)를 명확히 반환하며, 입력값에 대한 가드(Guard)를 반드시 적용해야 합니다.

### 1. 진단 요청 API (Diagnosis)

| 엔드포인트 | 메서드 | 기능 | 요청 바디 (Input) | 응답 (Output) | 예외 시나리오 (Guard) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `/api/v1/diagnosis/request` | `POST` | 진단 요청 생성 (무료/유료) | `{ "inputType": "text/image", "data": "..." }` | `{ "request_id": UUID, "status": "PENDING" }` | 데이터 누락, 잘못된 데이터 형식 (400) |
| `/api/v1/diagnosis/{id}` | `GET` | 진단 결과 조회 | (없음) | `{ "request_id": UUID, "status": "COMPLETED", "result": {...} }` | 요청 ID 없음, 처리 중 (404/409) |

### 2. 결제 API (Payment)

| 엔드포인트 | 메서드 | 기능 | 요청 바디 (Input) | 응답 (Output) | 예외 시나리오 (Guard) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `/api/v1/payment/checkout` | `POST` | 결제 세션 생성 | `{ "item_type": "CONSULTING", "amount": 75.00 }` | `{ "session_id": String }` | 유효하지 않은 아이템/금액 (400) |
| `/api/v1/payment/success` | `POST` | 결제 성공 핸들러 (Webhook/Redirect) | `{ "session_id": String, "ref": String }` | `{ "transaction_id": UUID, "status": "SUCCESS" }` | 참조 번호 불일치 (403) |
| `/api/v1/payment/fail` | `POST` | 결제 실패 핸들러 | `{ "session_id": String, "error_code": String }` | `{ "status": "FAILED" }` | 세션 만료 (404) |

### 3. 예약 API (Booking)

| 엔드포인트 | 메서드 | 기능 | 요청 바디 (Input) | 응답 (Output) | 예외 시나리오 (Guard) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `/api/v1/booking/schedule` | `POST` | 컨설팅 예약 요청 | `{ "start_time": Timestamp, "duration_minutes": 30 }` | `{ "appointment_id": UUID, "status": "PENDING" }` | 시간 중복 (409), 필수 정보 누락 (400) |
| `/api/v1/booking/{id}/confirm`| `PUT` | 예약 확정 | (없음) | `{ "status": "CONFIRMED", "details": {...} }` | 예약 상태가 이미 확정됨 (400) |

---

## ✅ E2E 테스트 시나리오 (Test Plan)

구현 전에 모든 예외 시나리오를 커버하는 테스트 스크립트의 기반을 마련해야 합니다.

### 1. 결제 깔때기 E2E 시나리오 (Funnel Test)
1. **시작:** 사용자가 진단 결과를 보고 $36 컨설팅을 원함.
2. **결제 요청:** 클라이언트가 `/api/v1/payment/checkout` 호출. (성공 기대)
3. **결제 완료:** 결제 게이트웨이에서 성공 후, `/api/v1/payment/success` 호출. (성공 기대)
4. **DB 검증:** `Transactions` 테이블에 `payment_status=SUCCESS` 트랜잭션이 기록되었는지 확인.
5. **다음 단계:** DB에서 유효한 트랜잭션 ID를 확인하고, 사용자를 `/api/v1/booking/schedule`로 리다이렉트. (성공 기대)
6. **예약 성공:** 사용자가 예약 요청을 보내고, `BookingAppointments`에 `PENDING` 상태로 기록되었는지 확인.

### 2. 예외 시나리오 테스트 (Failure Case Test)
1. **중복 예약 방지:** 사용자 A가 시간 T에 예약 시도 → 성공. 사용자 A가 같은 시간 T에 재시도 → API에서 `409 Conflict` 반환 확인.
2. **결제 실패 핸들링:** 결제 게이트웨이에서 실패 응답을 받았을 때, `/api/v1/payment/fail`을 통해 `Transactions`에 `payment_status=FAILED`가 정확히 기록되는지 확인.
3. **권한 검증:** 로그인하지 않은 사용자가 `/api/v1/booking/schedule`에 접근 시도 → `401 Unauthorized` 반환 확인.

---
*검증 노트: 이 설계는 결제 성공 후의 상태 변경 및 트랜잭션 관리를 최우선으로 고려했습니다. 특히, `DiagnosisRequests`와 `Transactions`를 분리하여 비즈니스 상태와 금융 기록의 독립성을 유지했습니다.*
</create_file>

<reveal_in_explorer path="sessions/2026-12-15T01-34/developer.md"/>

📊 평가: 완료 — CEO 지시사항에 맞춰 DB 스키마와 핵심 API 인터페이스, E2E 테스트 시나리오를 포함한 상세 기술 스펙을 설계 완료했습니다.
📝 다음 단계: 설계된 기술 스펙을 기반으로, 결제 성공 핸들러와 데이터베이스 구조를 실제로 구현하고 트랜잭션 기록을 처리하는 최소 기능(MF) 코드를 작성하겠습니다.

---
## 📁 파일 액션 결과

✅ 생성: d:\SH 부분인터네리어 서비스 사업\sessions\2026-12-15T01-34\developer.md
📂 목록: d:\SH 부분인터네리어 서비스 사업/
```
📁 business/
📄 research_task_2_kickoff.md
📁 sessions/
📁 sh_design_brief/
```
🗂 🗂 익스플로러 열림: d:\SH 부분인터네리어 서비스 사업\sessions\2026-12-15T01-34\developer.md

[시스템: list_files 결과]
디렉토리: d:\SH 부분인터네리어 서비스 사업/
📁 business/
📄 research_task_2_kickoff.md
📁 sessions/
📁 sh_design_brief/
