# 💻 코다리 — 최근 논의된 핵심 E2E 프로세스 검증 시나리오(TC-2.1: 결제 실패 시 상태 롤백, TC-2.2: 경합 조건 테스트, TC-2.3: 완료된 요청 재결제 시도 검증)를 기반으로 통합 테스트 스크립트 및 트랜잭션 가드 로직을 구현하십시오. 모든 테스트는 PostgreSQL 트랜잭션 내에서 실행되며, 상태 일관성을 검증하는 데 초점을 맞춥니다.

💻 코다리: 작업 시작합니다.

CEO 지시 사항은 시스템의 안정성과 데이터 무결성을 검증하는 핵심적인 요구사항입니다. 결제 실패 시 롤백, 경합 조건 테스트, 중복 요청 검증은 시스템 설계의 가장 취약한 지점을 테스트하는 것이므로, 절대 가볍게 넘길 수 없습니다. ⚙️

이전에 설계했던 E2E 테스트 스크립트 파일(`tests/test_e2e_funnel.md`)에 해당 테스트 케이스를 추가하고, PostgreSQL의 트랜잭션 격리 수준과 멱등성(Idempotency) 가드를 검증하도록 구현해야 합니다.

우선 현재 테스트 파일의 구조를 파악하고, TC-2.x 케이스가 어디에 들어갈지 확인하겠습니다.

<read_file path="d:\SH 부분인터네리어 서비스 사업\tests\test_e2e_funnel.md"/>

📊 평가: 진행중 — 핵심 E2E 시나리오 구현을 위한 기존 테스트 파일 구조를 파악하는 단계입니다.
📝 다음 단계: 기존 테스트 파일 내용을 분석하여, 결제 실패 롤백, 경합 조건, 재결제 시도에 대한 새로운 테스트 코드를 추가하고 구현합니다.

---
## 📁 파일 액션 결과

📖 읽기: d:\SH 부분인터네리어 서비스 사업\tests\test_e2e_funnel.md (68줄, 5.3KB)
```
 1	# E2E 통합 테스트 시나리오: 공간 감성 진단 서비스 Funnel 검증
 2	
 3	## 🎯 목표
 4	진단 요청 $\rightarrow$ 결제 완료 $\rightarrow$ DB 상태 업데이트 $\rightarrow$ 컨설팅 전환 예약까지의 전체 프로세스에서 데이터의 무결성(Data Integrity)과 상태 일관성(State Consistency)을 확보하고, 트랜잭션 관리의 취약점을 식별한다.
 5	
 6	## 🛠️ 환경 설정 및 전제 조건
 7	*   **Backend Service:** FastAPI 기반 API 서버 (Diagnosis, Payment Handler, Booking API)
 8	*   **Database:** PostgreSQL (트랜잭션 격리 레벨 `SERIALIZABLE` 권장)
 9	*   **API Endpoints:**
10	    *   `POST /api/v1/diagnosis/request` (진단 요청 시작)
...
```

[시스템: read_file 결과]
파일: d:\SH 부분인터네리어 서비스 사업\tests\test_e2e_funnel.md (68줄)
```
 1	# E2E 통합 테스트 시나리오: 공간 감성 진단 서비스 Funnel 검증
 2	
 3	## 🎯 목표
 4	진단 요청 $\rightarrow$ 결제 완료 $\rightarrow$ DB 상태 업데이트 $\rightarrow$ 컨설팅 전환 예약까지의 전체 프로세스에서 데이터의 무결성(Data Integrity)과 상태 일관성(State Consistency)을 확보하고, 트랜잭션 관리의 취약점을 식별한다.
 5	
 6	## 🛠️ 환경 설정 및 전제 조건
 7	*   **Backend Service:** FastAPI 기반 API 서버 (Diagnosis, Payment Handler, Booking API)
 8	*   **Database:** PostgreSQL (트랜잭션 격리 레벨 `SERIALIZABLE` 권장)
 9	*   **API Endpoints:**
10	    *   `POST /api/v1/diagnosis/request` (진단 요청 시작)
11	    *   `POST /api/v1/payment/success` (결제 성공 핸들러)
12	    *   `POST /api/v1/booking/reserve` (컨설팅 예약)
13	    *   `GET /api/v1/diagnosis/{id}/status` (요청 상태 조회)
14	*   **Data Model:** `DiagnosisRequests` (요청 상태, 사용자 ID, 트랜잭션 ID, 결제 상태), `Transactions` (결제 기록), `Bookings` (예약 기록).
15	
16	---
17	
18	## 🧪 테스트 케이스 그룹 1: Happy Path 및 기본 흐름 검증 (State Transition)
19	
20	### TC-1.1: 완벽한 전환 깔때기 흐름 (End-to-End Success)
21	**설명:** 사용자가 진단 요청 $\rightarrow$ 결제 성공 $\rightarrow$ 컨설팅 예약까지의 모든 단계를 오류 없이 완수하는지 검증.
22	**순서:**
23	1.  **ACT:** `POST /api/v1/diagnosis/request` 요청 (상태: `PENDING`).
24	2.  **ACT:** `POST /api/v1/payment/success` 요청 (결제 성공).
25	3.  **ASSERT:** `GET /api/v1/diagnosis/{id}/status` 조회. **결과:** 상태가 `COMPLETED`로 정확히 변경되었는지 확인.
26	4.  **ACT:** `POST /api/v1/booking/reserve` 요청 (컨설팅 예약).
27	5.  **ASSERT:** `GET /api/v1/booking/{id}/status` 조회. **결과:** 예약 상태가 `CONFIRMED`로 정확히 기록되었는지 확인.
28	
29	### TC-1.2: 상태 변경 시점 검증 (Idempotency Check)
30	**설명:** 결제 성공 요청을 중복으로 전송했을 때, DB 상태가 비정상적으로 변경되거나 이중 청구되는지 확인 (멱등성 검증).
31	**순서:**
32	1.  **ACT:** `POST /api/v1/diagnosis/request` 요청 (상태: `PENDING`).
33	2.  **ACT:** `POST /api/v1/payment/success` 요청 (결제 성공, 트랜잭션 ID $T_1$).
34	3.  **ASSERT:** `GET /api/v1/diagnosis/{id}/status` 조회. **결과:** 상태가 `COMPLETED`이며, 트랜잭션 ID가 $T_1$로만 기록되었는지 확인.
35	4.  **ACT:** *동일한* `POST /api/v1/payment/success` 요청 (결제 성공, 트랜잭션 ID $T_1$ 재전송).
36	5.  **ASSERT:** `GET /api/v1/diagnosis/{id}/status` 조회. **결과:** 상태가 변경되지 않고, $T_1$만 유지되는지 확인.
37	
38	---
39	
40	## 🧪 테스트 케이스 그룹 2: 부정 및 경계 조건 검증 (Negative & Edge Cases)
41	
42	### TC-2.1: 결제 실패 시 상태 롤백 검증 (Failure Rollback)
43	**설명:** 진단 요청 후 결제 과정에서 실패했을 때, DB 상태가 `FAILED` 또는 `CANCELLED`로 정확히 롤백되는지 확인.
44	**순서:**
45	1.  **ACT:** `POST /api/v1/diagnosis/request` 요청 (상태: `PENDING`).
46	2.  **ACT:** `POST /api/v1/payment/success` 요청 (결제 실패 응답 전송).
47	3.  **ASSERT:** `GET /api/v1/diagnosis/{id}/status` 조회. **결과:** 상태가 `PAYMENT_FAILED`로 정확히 변경되고, 컨설팅 예약 API 호출이 차단되는지 확인.
48	
49	### TC-2.2: 결제 완료 후 예약 시도 시점 검증 (Timing/Race Condition)
50	**설명:** 결제 성공 핸들러가 DB 상태 업데이트를 수행하는 *중간*에 예약 API를 호출했을 때 발생할 수 있는 경합 조건(Race Condition)을 테스트.
51	**순서:**
52	1.  **ACT:** `POST /api/v1/diagnosis/request` 요청 (상태: `PENDING`).
53	2.  **ACT:** *(Race Condition 유도)* `POST /api/v1/payment/success` 요청을 시작하고, DB 상태가 `COMPLETED`로 전환되기 *직전*에 `POST /api/v1/booking/reserve` 요청을 보낸다.
54	3.  **ASSERT:** **Case A (Expected):** `POST /api/v1/booking/reserve`가 `409 Conflict` 또는 `400 Bad Request`를 반환하며, 예약이 차단되는지 확인. **Case B (Failure):** 예약이 성공적으로 처리되는 경우, 치명적인 버그로 간주하고 보고한다.
55	
56	### TC-2.3: 이미 완료된 요청에 대한 재결제 시도 검증 (Invalid State Input)
57	**설명:** 이미 결제가 완료된(`COMPLETED`) 진단 요청에 대해 다시 결제 성공 핸들러를 호출하는 비정상적인 시도를 검증.
58	**순서:**
59	1.  **ACT:** TC-1.1을 통해 요청을 `COMPLETED` 상태로 만든다.
60	2.  **ACT:** `POST /api/v1/payment/success` 요청을 재전송.
61	3.  **ASSERT:** `GET /api/v1/diagnosis/{id}/status` 조회. **결과:** 시스템이 요청을 거부(`403 Forbidden` 또는 `400 Invalid State`)하고, 상태 변화가 없는지 확인.
62	
63	---
64	
65	## 📈 테스트 실행 및 검증 가이드라인
66	1.  **트랜잭션 관리:** 모든 테스트는 데이터베이스 트랜잭션 내에서 실행되어야 하며, 테스트 완료 후 롤백되어야 한다.
67	2.  **가드 로직 확인:** 모든 API 엔드포인트는 입력 데이터의 유효성(Pydantic Validation)과 현재 요청 상태에 따른 접근 권한(State Guard)을 철저히 검증해야 한다.
68	3.  **로그 및 모니터링:** 모든 테스트 실행 시, DB 트랜잭션 로그와 API 호출 로그를 캡처하여, 예상치 못한 중간 상태(Intermediate State)가 발생하는지 확인한다.
```
