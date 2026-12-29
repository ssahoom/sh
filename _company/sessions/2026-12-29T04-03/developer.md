# 💻 코다리 — Business 에이전트가 정의한 최종 KPI 및 기능 요구사항을 기반으로, Core Matching API 엔드포인트의 상세 기능 명세(Functional Specification) 및 예상 구현 단계별 기술적 난이도(Complexity)를 분석한 로드맵을 작성하십시오.

💻 코다리: 작업 시작합니다.

CEO 지시사항은 '기능 요구사항을 기반으로 Core Matching API 엔드포인트의 상세 기능 명세와 기술 로드맵을 작성'하는 것입니다. 이 작업은 백엔드 시스템의 근간을 다지는 매우 중요한 단계이며, 단순히 기능 목록을 나열하는 것이 아니라, P95 < 300ms 성능 목표와 매칭 성공률 KPI를 충족할 수 있도록 기술적 제약 사항까지 포함하여 설계해야 합니다.

현빈 에이전트가 정의한 비즈니스 로직과 개인 메모리(DB 스키마, PI Index 설계)를 바탕으로, 코어 매칭 API의 상세 기능 명세와 구현 로드맵을 작성했습니다.

---

## ⚙️ Core Matching API 상세 기능 명세 (Functional Specification)

**목표:** 사용자 프로필과 목표 KPI (매칭 성공률 85%, 상담 전환율 20%)를 충족하는, 최적화된 업체 추천을 제공하는 API 설계.

**기술적 제약:**
1.  **성능 목표:** P95 응답 시간 < 300ms. (모든 DB 쿼리는 GIN 인덱싱 및 캐싱 전략을 전제로 설계됨)
2.  **데이터 모델:** 사용자 선호도, 업체 속성, PI Index (사용자 통제감 지수)가 다차원적으로 결합되어야 함.

### 1. 엔드포인트 정의 및 기능

| 엔드포인트 | HTTP Method | 기능 설명 | 요청 (Input) | 응답 (Output) |
| :--- | :--- | :--- | :--- | :--- |
| `/api/v1/profile` | `POST` | 사용자 프로필 생성/업데이트. (인테리어 스타일, 예산, 요구 서비스 등 기본 정보 수집) | `UserSchema` (스타일, 예산, 서비스 리스트) | `UserObject` (UserID, ProfileID) |
| `/api/v1/pi_index` | `POST` | PI Index 값 업데이트. (사용자 만족도, 피드백 반영에 따른 지수 업데이트) | `PIIndexUpdateSchema` (Satisf. Score, Eff. Score, Feedback Delta) | `PIIndexObject` (Current PI Score) |
| `/api/v1/match/recommendation` | `GET` | **핵심 기능.** 현재 사용자 프로필과 PI Index를 기반으로 최적의 업체 매칭 목록 추천. | `MatchQuerySchema` (UserID, Filters: BudgetMin/Max, StyleTags, ServiceTypes) | `MatchResultArray` (VendorID, Score, MatchReasoning) |
| `/api/v1/vendor/{id}/feedback` | `POST` | 특정 업체에 대한 사용자 피드백 제출. (PI Index 개선에 사용됨) | `FeedbackSchema` (VendorID, Rating, Comments) | `SuccessConfirmation` |

### 2. 핵심 로직 상세 분석: `/match/recommendation`

이 엔드포인트는 단순 필터링을 넘어, **'통제감(Clarity)'**을 극대화하는 추천 로직을 수행해야 합니다.

**A. 매칭 점수 산정 로직 (Match Score Formula)**
업체별 매칭 점수($S$)는 다음과 같이 가중치 기반으로 산정되어야 합니다.

$$
S_{vendor} = (W_{style} \times R_{style}) + (W_{budget} \times R_{budget}) + (W_{service} \times R_{service}) + (W_{pi} \times F_{pi})
$$

*   **$R_{style}, R_{budget}, R_{service}$ (Relevance):** 사용자가 설정한 필터 조건(Style, Budget, Service)과 업체의 속성 일치도. (가장 기본적인 필터링 단계)
*   **$F_{pi}$ (PI Factor):** 사용자의 현재 PI Index 점수($PI_{user}$)가 높을수록 (즉, 통제감이 높을수록) 서비스 효율성 및 만족도가 높은 업체에 가중치를 부여합니다. 이는 사용자의 심리적 상태를 고려한 **'경험 기반 필터링'**입니다.
*   **$W_{...}$ (Weight):** 각 요소의 중요도 가중치. (초기에는 동일하게 설정 후, A/B 테스트를 통해 최적화 필요. 예: $W_{style}=0.4, W_{budget}=0.3, W_{service}=0.2, W_{pi}=0.1$)

**B. 데이터베이스 요구사항 (PostgreSQL)**
P95 < 300ms를 맞추기 위해, 매칭 쿼리 시점에 모든 조건(Style Tags, Service Types, Budget Range)을 효율적으로 검색할 수 있어야 합니다.

*   **필수 인덱스:** `vendor_attributes` 테이블에 **GIN 인덱스**를 사용하여 다차원 속성 검색 성능을 극대화합니다.
*   **쿼리 최적화:** 매칭 점수 계산은 DB에서 집계(Aggregation)되거나, Redis와 같은 인메모리 캐시 레이어에서 사전에 계산되어야 합니다.

---

## 🗺️ 기술 구현 로드맵 및 복잡도 분석

로드맵은 MVP 출시를 최우선 목표로 설정하고, 구조적 안정성과 성능 목표 달성 여부를 기준으로 단계화했습니다.

| 단계 | 목표 및 핵심 기능 | 주요 기술 구현 | 예상 복잡도 | 위험 요소 (Risk) |
| :--- | :--- | :--- | :--- | :--- |
| **Phase 1 (MVP Core)** | **기본 기능 구현 및 검증.** 사용자 프로필 CRUD, 업체 목록 조회, 단순 필터링 (스타일/예산) 구현. | RESTful API (FastAPI/Express), 기본 DB 스키마, 기본적인 CRUD 로직. | **Medium** | 데이터 필터링의 효율성. 단순 필터링만으로는 매칭 성공률 85% 달성 불가. |
| **Phase 2 (Value Delivery)** | **코어 가치 실현.** PI Index API 연동, Match Score Formula 구현, 고급 다차원 필터링 (서비스 종류, 피드백 반영) 적용. | PI Index 로직 구현 (Python/TS), GIN 인덱스 적용, 가중치 기반 추천 알고리즘 설계. | **High** | PI Index 로직의 비즈니스-기술적 정합성 확보. 추천 알고리즘의 성능 병목 현상. |
| **Phase 3 (Optimization & Scale)** | **성능 및 확장성 확보.** P95 < 300ms 준수 검증, 캐싱 레이어 도입 (Redis), 비동기 추천/분석 파이프라인 구축. | Redis Caching, Asynchronous Task Queue (Celery/Kafka), 정밀 부하 테스트 및 튜닝. | **High/Critical** | 시스템 아키텍처 복잡도 증가. P95 목표 달성 실패 시 서비스 신뢰도 하락. |

---

📊 평가: 완료 — CEO의 요구사항에 맞춰 기술적 근거와 실행 가능한 로드맵을 제시했습니다.
📝 다음 단계: Phase 1의 기본 API 스켈레톤을 구현하고, 데이터 모델을 기반으로 최소한의 CRUD 기능을 검증해야 합니다. (Developer 에이전트에게 이 작업을 지시합니다.)
