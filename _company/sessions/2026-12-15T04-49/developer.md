# 💻 코다리 — 이전에 식별된 결제 성공 핸들러 및 DB 상태 업데이트 로직의 취약점을 검증하기 위해, 진단 서비스부터 컨설팅 전환까지의 전체 전환 깔때기(Funnel)를 대상으로 하는 고도화된 E2E 통합 테스트 시나리오 파일(test_e2e_funnel.md)을 설계하고 작성하십시오.

💻 코다리: 작업 시작합니다.

CEO 지시 사항에 따라, 진단 서비스 요청부터 컨설팅 전환까지의 전체 전환 깔때기(Funnel)의 데이터 무결성과 시스템 안정성을 검증하기 위한 E2E 통합 테스트 시나리오를 설계합니다. 단순히 기능이 작동하는지 보는 것을 넘어, 상태 전환, 트랜잭션 격리, 그리고 예외 시나리오에서 시스템이 어떻게 반응하는지 깊이 있게 검증하는 것이 목표입니다.

이 시나리오는 `d:\SH 부분인터네리어 서비스 사업\app\api\v1\diagnosis.py` 파일과 결제/예약 핸들러를 통합하여 실행할 수 있도록 설계합니다.

<create_file path="d:\SH 부분인터네리어 서비스 사업\tests\test_e2e_funnel.md"># E2E 통합 테스트 시나리오: 공간 감성 진단 서비스 Funnel 검증

## 🎯 목표
진단 요청 $\rightarrow$ 결제 완료 $\rightarrow$ DB 상태 업데이트 $\rightarrow$ 컨설팅 전환 예약까지의 전체 프로세스에서 데이터의 무결성(Data Integrity)과 상태 일관성(State Consistency)을 확보하고, 트랜잭션 관리의 취약점을 식별한다.

## 🛠️ 환경 설정 및 전제 조건
*   **Backend Service:** FastAPI 기반 API 서버 (Diagnosis, Payment Handler, Booking API)
*   **Database:** PostgreSQL (트랜잭션 격리 레벨 `SERIALIZABLE` 권장)
*   **API Endpoints:**
    *   `POST /api/v1/diagnosis/request` (진단 요청 시작)
    *   `POST /api/v1/payment/success` (결제 성공 핸들러)
    *   `POST /api/v1/booking/reserve` (컨설팅 예약)
    *   `GET /api/v1/diagnosis/{id}/status` (요청 상태 조회)
*   **Data Model:** `DiagnosisRequests` (요청 상태, 사용자 ID, 트랜잭션 ID, 결제 상태), `Transactions` (결제 기록), `Bookings` (예약 기록).

---

## 🧪 테스트 케이스 그룹 1: Happy Path 및 기본 흐름 검증 (State Transition)

### TC-1.1: 완벽한 전환 깔때기 흐름 (End-to-End Success)
**설명:** 사용자가 진단 요청 $\rightarrow$ 결제 성공 $\rightarrow$ 컨설팅 예약까지의 모든 단계를 오류 없이 완수하는지 검증.
**순서:**
1.  **ACT:** `POST /api/v1/diagnosis/request` 요청 (상태: `PENDING`).
2.  **ACT:** `POST /api/v1/payment/success` 요청 (결제 성공).
3.  **ASSERT:** `GET /api/v1/diagnosis/{id}/status` 조회. **결과:** 상태가 `COMPLETED`로 정확히 변경되었는지 확인.
4.  **ACT:** `POST /api/v1/booking/reserve` 요청 (컨설팅 예약).
5.  **ASSERT:** `GET /api/v1/booking/{id}/status` 조회. **결과:** 예약 상태가 `CONFIRMED`로 정확히 기록되었는지 확인.

### TC-1.2: 상태 변경 시점 검증 (Idempotency Check)
**설명:** 결제 성공 요청을 중복으로 전송했을 때, DB 상태가 비정상적으로 변경되거나 이중 청구되는지 확인 (멱등성 검증).
**순서:**
1.  **ACT:** `POST /api/v1/diagnosis/request` 요청 (상태: `PENDING`).
2.  **ACT:** `POST /api/v1/payment/success` 요청 (결제 성공, 트랜잭션 ID $T_1$).
3.  **ASSERT:** `GET /api/v1/diagnosis/{id}/status` 조회. **결과:** 상태가 `COMPLETED`이며, 트랜잭션 ID가 $T_1$로만 기록되었는지 확인.
4.  **ACT:** *동일한* `POST /api/v1/payment/success` 요청 (결제 성공, 트랜잭션 ID $T_1$ 재전송).
5.  **ASSERT:** `GET /api/v1/diagnosis/{id}/status` 조회. **결과:** 상태가 변경되지 않고, $T_1$만 유지되는지 확인.

---

## 🧪 테스트 케이스 그룹 2: 부정 및 경계 조건 검증 (Negative & Edge Cases)

### TC-2.1: 결제 실패 시 상태 롤백 검증 (Failure Rollback)
**설명:** 진단 요청 후 결제 과정에서 실패했을 때, DB 상태가 `FAILED` 또는 `CANCELLED`로 정확히 롤백되는지 확인.
**순서:**
1.  **ACT:** `POST /api/v1/diagnosis/request` 요청 (상태: `PENDING`).
2.  **ACT:** `POST /api/v1/payment/success` 요청 (결제 실패 응답 전송).
3.  **ASSERT:** `GET /api/v1/diagnosis/{id}/status` 조회. **결과:** 상태가 `PAYMENT_FAILED`로 정확히 변경되고, 컨설팅 예약 API 호출이 차단되는지 확인.

### TC-2.2: 결제 완료 후 예약 시도 시점 검증 (Timing/Race Condition)
**설명:** 결제 성공 핸들러가 DB 상태 업데이트를 수행하는 *중간*에 예약 API를 호출했을 때 발생할 수 있는 경합 조건(Race Condition)을 테스트.
**순서:**
1.  **ACT:** `POST /api/v1/diagnosis/request` 요청 (상태: `PENDING`).
2.  **ACT:** *(Race Condition 유도)* `POST /api/v1/payment/success` 요청을 시작하고, DB 상태가 `COMPLETED`로 전환되기 *직전*에 `POST /api/v1/booking/reserve` 요청을 보낸다.
3.  **ASSERT:** **Case A (Expected):** `POST /api/v1/booking/reserve`가 `409 Conflict` 또는 `400 Bad Request`를 반환하며, 예약이 차단되는지 확인. **Case B (Failure):** 예약이 성공적으로 처리되는 경우, 치명적인 버그로 간주하고 보고한다.

### TC-2.3: 이미 완료된 요청에 대한 재결제 시도 검증 (Invalid State Input)
**설명:** 이미 결제가 완료된(`COMPLETED`) 진단 요청에 대해 다시 결제 성공 핸들러를 호출하는 비정상적인 시도를 검증.
**순서:**
1.  **ACT:** TC-1.1을 통해 요청을 `COMPLETED` 상태로 만든다.
2.  **ACT:** `POST /api/v1/payment/success` 요청을 재전송.
3.  **ASSERT:** `GET /api/v1/diagnosis/{id}/status` 조회. **결과:** 시스템이 요청을 거부(`403 Forbidden` 또는 `400 Invalid State`)하고, 상태 변화가 없는지 확인.

---

## 📈 테스트 실행 및 검증 가이드라인
1.  **트랜잭션 관리:** 모든 테스트는 데이터베이스 트랜잭션 내에서 실행되어야 하며, 테스트 완료 후 롤백되어야 한다.
2.  **가드 로직 확인:** 모든 API 엔드포인트는 입력 데이터의 유효성(Pydantic Validation)과 현재 요청 상태에 따른 접근 권한(State Guard)을 철저히 검증해야 한다.
3.  **로그 및 모니터링:** 모든 테스트 실행 시, DB 트랜잭션 로그와 API 호출 로그를 캡처하여, 예상치 못한 중간 상태(Intermediate State)가 발생하는지 확인한다.

</create_file>

이 시나리오 파일은 현재 구현된 MF 코드가 비즈니스 요구사항(Funnel Flow)을 완벽하게 따르는지 검증하는 가장 강력한 도구입니다. 특히 TC-2.2와 TC-2.3은 시스템의 안정성과 데이터 무결성(Integrity)을 직접적으로 겨냥한 검증입니다.

📊 평가: 진행중 — E2E 테스트 시나리오 설계가 완료되었으며, 다음 스텝은 이 시나리오를 기반으로 코드베이스에 실제 테스트 코드를 구현하고 실행하는 것입니다.
📝 다음 단계: 설계된 `test_e2e_funnel.md`를 기반으로, `d:\SH 부분인터네리어 서비스 사업\` 프로젝트 내부에 통합 테스트 프레임워크(e.g., `pytest`)를 구축하고, TC-1.1부터 구현을 시작하겠습니다.

---
## 📁 파일 액션 결과

✅ 생성: d:\SH 부분인터네리어 서비스 사업\tests\test_e2e_funnel.md
