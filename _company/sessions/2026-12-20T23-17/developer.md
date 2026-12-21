# 💻 코다리 — Researcher가 식별한 실시간 데이터 소스 후보군들의 기술적 통합 가능성(API 연동 용이성, 데이터 구조, 요청 빈도 등)을 검토하십시오. MVP의 시스템 요구사항(응답 속도 300ms)을 만족시키기 위한 기술적 병목 지점과 필요한 개발 리소스(예: DB 스키마 변경, 캐싱 전략)를 포함한 사전 기술 검토(PoC) 보고서를 작성하십시오.

💻 코다리: 작업 시작합니다.

CEO 지시사항에 따라 Researcher가 식별한 데이터 소스 후보군에 대한 사전 기술 검토(PoC) 보고서를 작성했습니다. MVP의 핵심 요구사항인 '응답 속도 300ms'와 '예산 오차율 1.01% 이하 보장'을 달성하기 위해 기술적 병목 지점과 필요한 아키텍처적 해결책을 중심으로 분석했습니다.

---

# ⚙️ PoC 보고서: 데이터 소스 통합 기술 타당성 검토

**작성 목적:** MVP 시스템 요구사항(300ms 응답 속도, 1.01% 오차율) 달성을 위한 데이터 소스 통합 기술적 병목 식별 및 아키텍처 설계 방안 제시.
**분석 관점:** API 연동 용이성, 데이터 구조화 난이도, 시스템 부하(Latency) 영향.

## 1. 데이터 소스별 기술적 타당성 분석

| 후보군 | 유형 | 핵심 기술적 고려 사항 | 응답 속도 영향 | 통합 난이도 |
| :--- | :--- | :--- | :--- | :--- |
| **1. 통계청 (KOSIS)** | Macro (거시) | API 사용 시 요청 빈도 제한 확인 필수. 데이터는 안정적이나, 실시간성 부족. | Low (캐싱 용이) | Low |
| **2. 산업 협회 DB** | Industry (중시) | 대부분 폐쇄적 DB 구조이거나, 파트너십 기반. API 표준화가 어려움. | Medium (수동 ETL 필요) | Medium |
| **3. 제조사 API (Critical)** | Micro (미시/실시간) | **가장 큰 병목 지점.** 인증(Auth) 복잡도, Rate Limiting(요청 빈도 제한), 데이터 스키마 비표준화. | High (직접 호출 시 Latency 폭증) | High |
| **4. 글로벌 원자재 시장** | Macro/Micro | 데이터가 거대하고, 요청 시 대용량 데이터 로딩 필요. 실시간 UI에 직접 사용 불가. | High (대용량 I/O) | Medium |
| **5. 전문 금융/데이터 제공사** | Comprehensive | 통합은 API 레벨에서 쉬우나, 비용 구조가 높음. 자체 개발 리소스 절감 효과가 큼. | Low (상용 API는 최적화됨) | Low (결제/계약 난이도) |

## 2. 시스템 병목 지점 및 리스크 요약 (The "Will it Break?" Check)

### 🚨 2.1. 최우선 병목: 실시간 데이터 API (후보군 3)
**문제 정의:** MVP의 핵심 가치(1.01% 오차율)를 담당하는 제조사/유통사 API는 신뢰할 수 없는 Rate Limit과 불안정한 데이터 형식을 가질 가능성이 99%입니다. 이를 메인 서비스 레이어에서 직접 호출할 경우, 요청이 폭주하면 300ms 응답 시간을 즉시 초과하고 서비스 전체가 지연됩니다.
**해결책 (필수):** 데이터 수집을 전담하는 **독립적인 Data Ingestion Worker Service**를 구축해야 합니다. 이 Worker가 외부 API를 비동기적으로 폴링(Polling)하고, 실패 시 재시도 로직(Retry Mechanism)을 갖춰야 합니다. 메인 서비스는 이 Worker가 미리 채워둔 캐시 데이터만 읽어야 합니다.

### 🚨 2.2. 데이터 구조화 난이도 (Schema Drift Risk)
**문제 정의:** 각 데이터 소스(KOSIS, 제조사 A, 제조사 B)는 고유의 스키마를 가집니다. 이들을 '인테리어 자재'라는 단일 개념으로 통합하는 과정에서 데이터 누락이나 의미 해석 오류가 발생할 수 있습니다.
**해결책 (필수):** 시스템의 가장 깊은 곳에 **Standardized Internal Data Model (SIDM)**을 정의해야 합니다. 모든 외부 데이터는 이 SIDM에 매핑되는 중간 계층(Adapter Layer)을 거쳐야 합니다. (예: `Raw_KOSIS_CPI` $\rightarrow$ `SIDM_Cost_Index` $\rightarrow$ `Frontend_Display_Price`).

## 3. MVP를 위한 아키텍처 및 리소스 제안 (The How-To)

| 영역 | 제안 아키텍처/전략 | 개발 리소스 (Task) | 기대 효과 |
| :--- | :--- | :--- | :--- |
| **데이터 수집** | **Asynchronous Worker Service (Microservice)** | Python/FastAPI 기반의 `DataScraper` Worker. 외부 API 호출, 인증, 에러 핸들링 전담. | 메인 API의 부하 분산 및 300ms 응답 시간 보장. |
| **데이터 보관** | **Multi-Layer Caching Strategy (Redis)** | **L1 Cache (Redis):** 실시간 자재 가격 (TTL: 15분). **L2 Cache (Postgres):** 거시적 트렌드/CPI (TTL: 24시간). | 잦은 DB/외부 API 접근 차단, Latency 최소화. |
| **데이터 구조** | **Internal Data Adapter Layer** | TypeScript/Python 기반의 Mapper/Transformer 모듈. 모든 외부 데이터를 SIDM에 맞춤. | 데이터 일관성 확보, 향후 소스 추가 용이성 증대. |
| **검증/QA** | **Boundary Condition Testing** | 1.01% 초과/미달 시나리오를 위한 Unit Test 및 E2E Test Case 작성. | 핵심 비즈니스 로직의 안정성 확보 (오차율 제로화 목표). |

## 📊 평가: 진행중 — 기술 타당성 검토 완료. 실제 구현을 위한 SIDM 및 Worker Service 설계가 필요함.
📝 다음 단계: 표준화된 내부 데이터 모델(SIDM)의 스키마를 설계하고, 가장 중요한 제조사 API(후보군 3)의 테스트용 Mockup Endpoint를 정의하여 Worker Service의 PoC 환경을 구축해야 합니다.

---
*(참고: 이 보고서는 설계 단계이므로, 다음 단계에서는 실제 코드로 이 설계를 구현해야 합니다. "테스트 통과 확인했어요"가 목표입니다.)*
