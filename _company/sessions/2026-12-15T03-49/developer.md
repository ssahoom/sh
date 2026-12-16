# 💻 코다리 — 핵심 전환 깔때기(Funnel)의 데이터 무결성 확보를 위해, '$36 공간 감성 진단 서비스' 요청부터 '심리 재설계 컨설팅 예약'까지의 전체 프로세스에 필요한 상세 DB 스키마(테이블 구조 및 필드)와 API 인터페이스(요청/응답 규격)를 표준화하여 작성하십시오.

💻 코다리: 작업 시작합니다.

요청하신 핵심 전환 깔때기(Funnel)의 데이터 무결성 확보를 위한 DB 스키마 및 API 인터페이스 표준화 작업을 진행하겠습니다. ⚙️

이 작업은 단순한 코드 작성을 넘어, 전체 시스템의 데이터 흐름과 계약(Contract)을 정의하는 가장 중요한 설계 단계입니다. 코드가 깨지지 않으려면, 이 '기술 스펙'이 완벽하게 정의되어야 합니다.

최근 메모리(`sessions/2026-12-15T02-34/developer.md`)를 검토했습니다. 이 문서를 기반으로, $36 진단 서비스 요청부터 컨설팅 예약까지의 전 과정을 아우르는 상세한 기술 설계 문서를 작성하겠습니다.

아래는 필요한 데이터 모델(PostgreSQL 기반 가정)과 API 인터페이스 규격입니다.

---

# 🛠️ 기술 설계 스펙: 공간 감성 진단 및 컨설팅 Funnel

## 1. 데이터 모델 (DB Schema) 정의

전환 깔때기의 데이터 무결성을 확보하기 위해 최소 4개의 핵심 테이블을 정의합니다.

### 1.1. `Users` (사용자 정보)
사용자의 기본 정보를 관리하며, Funnel 전반의 활동 추적의 기준이 됩니다.

| 필드명 | 데이터 타입 | 제약 조건 | 설명 |
| :--- | :--- | :--- | :--- |
| `user_id` | UUID | PK, NOT NULL | 사용자 고유 식별자 |
| `email` | VARCHAR(255) | UNIQUE, NOT NULL | 이메일 주소 (로그인/연락용) |
| `created_at` | TIMESTAMP | NOT NULL | 계정 생성 시점 |
| `is_verified` | BOOLEAN | DEFAULT FALSE | 이메일 인증 여부 |

### 1.2. `DiagnosisRequests` (진단 서비스 요청)
$36 진단 서비스의 시작점이며, 고객의 요청 및 상태를 추적합니다.

| 필드명 | 데이터 타입 | 제약 조건 | 설명 |
| :--- | :--- | :--- | :--- |
| `request_id` | UUID | PK, NOT NULL | 요청 고유 식별자 |
| `user_id` | UUID | FK (Users) | 요청을 생성한 사용자 |
| `request_status` | ENUM | NOT NULL | `PENDING`, `PROCESSING`, `COMPLETED`, `CANCELLED` |
| `input_data_json` | JSONB | NOT NULL | 사용자가 입력한 공간 정보 및 Pain Point (핵심 입력값) |
| `diagnosis_result_json` | JSONB | NULL | 진단 서비스의 최종 결과 (예: 심리적 피로도 레벨, 핵심 키워드) |
| `created_at` | TIMESTAMP | NOT NULL | 요청 생성 시점 |
| `completed_at` | TIMESTAMP | NULL | 진단 완료 시점 |

### 1.3. `Transactions` (결제 기록)
$36 진단 서비스의 결제 트랜잭션 기록을 관리합니다.

| 필드명 | 데이터 타입 | 제약 조건 | 설명 |
| :--- | :--- | :--- | :--- |
| `transaction_id` | UUID | PK, NOT NULL | 트랜잭션 고유 식별자 |
| `request_id` | UUID | FK (DiagnosisRequests) | 해당 요청과 연결된 진단 ID |
| `user_id` | UUID | FK (Users) | 결제 사용자 |
| `amount` | DECIMAL(10, 2) | NOT NULL | 결제 금액 ($36) |
| `payment_method` | VARCHAR(50) | NOT NULL | `PayPal`, `Stripe`, 등 |
| `transaction_status` | ENUM | NOT NULL | `PENDING`, `SUCCESS`, `FAILED` |
| `external_txn_id` | VARCHAR(255) | UNIQUE | PG/Stripe 등 외부 결제 시스템 ID |
| `paid_at` | TIMESTAMP | NOT NULL | 결제 완료 시점 |

### 1.4. `Bookings` (컨설팅 예약)
진단 서비스 완료 후, 고가 컨설팅으로 전환된 예약 기록을 관리합니다.

| 필드명 | 데이터 타입 | 제약 조건 | 설명 |
| :--- | :--- | :--- | :--- |
| `booking_id` | UUID | PK, NOT NULL | 예약 고유 식별자 |
| `user_id` | UUID | FK (Users) | 예약 사용자 |
| `consultant_id` | UUID | FK (Consultants) | 배정된 컨설턴트 (추후 추가) |
| `diagnosis_request_id` | UUID | FK (DiagnosisRequests) | 연결된 진단 요청 ID (전환 추적) |
| `booking_status` | ENUM | NOT NULL | `PENDING`, `CONFIRMED`, `COMPLETED`, `CANCELLED` |
| `scheduled_time` | TIMESTAMP | NOT NULL | 예약된 날짜 및 시간 |
| `booking_fee` | DECIMAL(10, 2) | NOT NULL | 컨설팅 비용 (고가) |
| `booked_at` | TIMESTAMP | NOT NULL | 예약 요청 시점 |

---

## 2. API 인터페이스 규격 (RESTful API)

모든 인터페이스는 JSON을 사용하며, 엄격한 입력/출력 검증(Validation)을 전제로 합니다.

### 2.1. 진단 요청 (Diagnosis Request)
**역할:** 고객이 진단 서비스에 참여하는 첫 단계.
**Endpoint:** `POST /api/v1/diagnosis/request`
**Request Body (Input):**

```json
{
  "user_email": "string",
  "input_data": {
    "room_type": "string",
    "square_footage": "number",
    "pain_points": ["string"],
    "current_mood": "string"
  }
}
```

**Response Body (Output - 201 Created):**

```json
{
  "request_id": "UUID",
  "status": "PENDING_PAYMENT",
  "message": "진단 요청이 접수되었습니다. 결제 페이지로 이동해 주세요."
}
```

### 2.2. 결제 완료 핸들러 (Payment Completion)
**역할:** 결제 시스템으로부터 성공/실패 이벤트를 수신하고 DB 상태를 업데이트합니다. **가장 중요한 트랜잭션 처리 지점입니다.**
**Endpoint:** `POST /api/v1/payment/complete`
**Request Body (Input):**

```json
{
  "external_txn_id": "string",
  "request_id": "UUID",
  "amount": "number",
  "payment_method": "string"
}
```

**Response Body (Output - 200 OK):**

```json
{
  "transaction_id": "UUID",
  "status": "SUCCESS",
  "message": "결제가 성공적으로 처리되었으며, 진단 진행 단계로 이동합니다."
}
```

### 2.3. 컨설팅 예약 (Booking Reservation)
**역할:** 진단 완료 후, 고객이 고가 컨설팅을 예약하는 최종 전환 단계.
**Endpoint:** `POST /api/v1/booking/reserve`
**Request Body (Input):**

```json
{
  "user_id": "UUID",
  "diagnosis_request_id": "UUID",
  "desired_time": "ISO 8601 Date/Time",
  "consultant_preference": "string"
}
```

**Response Body (Output - 202 Accepted):**

```json
{
  "booking_id": "UUID",
  "status": "PENDING_CONFIRMATION",
  "message": "예약 요청이 접수되었습니다. 컨설턴트의 최종 확인을 기다려주세요."
}
```

---

### 💻 코다리 검증 및 결론

이 스키마와 인터페이스는 '요청(Diagnosis) $\rightarrow$ 트랜잭션(Payment) $\rightarrow$ 전환(Booking)'의 모든 핵심 상태를 명확하게 정의했습니다. 특히, `request_status`와 `transaction_status`를 분리하고, `DiagnosisRequests`에 `input_data_json`과 `diagnosis_result_json`을 넣어 프로세스 전체의 데이터 흐름을 추적할 수 있게 설계했습니다.

**⚠️ 검증 포인트:**
이 스펙을 기반으로 코드를 작성할 때, 반드시 **DB 트랜잭션(Transaction)**을 사용하여 2.2의 결제 완료 핸들러 로직을 구현해야 합니다. 만약 결제 성공 시 DB 업데이트에 실패하면, 외부 결제 시스템에 실패를 알리고 재시도 로직을 동작시켜야 합니다. (데이터 불일치 방지)

📊 평가: 완료 — 핵심 Funnel의 데이터 무결성을 보장하는 구조적 청사진을 완성했습니다.
📝 다음 단계: 이 스펙을 기반으로, `DiagnosisRequests`의 최소 기능 구현(MF) 로직을 포함하는 백엔드 API 엔드포인트(`POST /api/v1/diagnosis/request`)를 구현하겠습니다.
