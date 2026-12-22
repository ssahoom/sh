# 🔍 Researcher — MVP의 핵심 KPI인 '예산 통제율 유지율'을 측정하기 위한 구체적인 사용자 행동 데이터 수집 방법(Tracking Metrics, Data Flow)을 심층적으로 리서치하고, 40~50대 주부 타겟층에 최적화된 데이터 수집 가이드를 작성하십시오.

🔍 Researcher: 작업 시작합니다.

[CEO 지시]에 따라 MVP의 핵심 KPI인 '예산 통제율 유지율'을 측정하기 위한 구체적인 사용자 행동 데이터 수집 방법론(Tracking Metrics, Data Flow)을 심층적으로 리서치하고, 40~50대 주부 타겟층에 최적화된 데이터 수집 가이드를 작성했습니다.

이 가이드는 단순히 데이터를 모으는 것을 넘어, 우리 회사의 핵심 가치인 '재정적 통제감'과 '1.01% 예측 가능성'이 사용자에게 실제로 전달되고 있는지 정량적으로 검증하는 데 초점을 맞추고 있습니다.

<create_file path="C:\Users\ssaho\projects\sh_research\KPI_Data_Collection_Guide_BudgetControl.md"># 💰 예산 통제율 유지율 측정 가이드 (KPI: Control Rate Retention)

## 🎯 목표 KPI 정의
**핵심 KPI:** 예산 통제율 유지율 (Budget Control Rate Retention)
**정의:** 사용자가 '무료 견적 진단'을 시작한 이후, 최종 계약(실제 서비스 도입) 시점까지 **실제 지출액이 초기 예산 가이드라인(1.01% 통제율 기반)을 벗어나지 않고 유지되는 비율.**
**핵심 가치 연결:** 이 KPI가 높을수록, SH 서비스가 제공하는 '재정적 통제감'이 성공적으로 사용자에게 전달되었음을 의미합니다.

## 📊 1. 핵심 트래킹 지표 (Tracking Metrics)
측정 목적에 따라 3단계의 지표를 설정합니다.

### A. 행동 유입 및 참여 지표 (Engagement Metrics)
사용자가 '통제감'을 경험하기 시작하는 초기 단계의 지표입니다.
| 지표명 | 측정 내용 | 측정 목적 | 최적화 방향 |
| :--- | :--- | :--- | :--- |
| **Initial Funnel Conversion Rate** | '무료 견적 진단' 요청 $\rightarrow$ 데이터 입력 완료율 | 서비스에 대한 초기 신뢰도 측정 | 입력 UI/UX의 단순성, 명확한 가치 제시 |
| **SI Index Gauge Interaction Rate** | SI Index Gauge를 클릭하거나 상태 변화(Chaos $\rightarrow$ Clarity)를 확인하는 빈도 | '통제감 시각화' 기능의 인지 및 활용도 측정 | 게이지의 시각적 임팩트, 애니메이션 부드러움 |
| **Budget Deviation Alert Interaction** | '예상치 못한 비용 발생 경고' 알림을 확인하는 빈도 | 서비스의 핵심 기능(위험 회피)에 대한 주의 집중도 측정 | 경고 메시지의 구체성 및 긴급성 |

### B. 통제 경험 및 심리 지표 (Control Experience Metrics)
사용자가 예산 통제를 경험하는 중간 단계의 지표입니다.
| 지표명 | 측정 내용 | 측정 목적 | 최적화 방향 |
| :--- | :--- | :--- | :--- |
| **Control Clarity Adoption Rate** | Chaos 상태에서 Clarity 상태로 변화시키는 조치(예: 자재 등급 하향 조정, 시공 범위 축소 등)를 취한 비율 | 사용자가 적극적으로 예산을 통제하는 행동 여부 측정 | 통제 옵션의 직관성, 선택지 가이드라인 명확화 |
| **Review/Feedback Sentiment** | 서비스 진행 중간 단계에서 사용자가 남긴 '예산 안정성' 관련 피드백의 긍정/부정 비율 | 정성적 만족도를 정량화하여 KPI와 연결 | 피드백 UI의 간소화, 긍정적 피드백 유도 문구 삽입 |

### C. 최종 성과 지표 (Outcome Metrics)
KPI의 최종 목표 달성 여부를 측정하는 지표입니다.
| 지표명 | 측정 내용 | 측정 목적 | 최적화 방향 |
| :--- | :--- | :--- | :--- |
| **Budget Control Rate Retention (KPI)** | **최종 계약 금액 / 초기 예산 가이드라인 금액** | **핵심 USP의 시장 성공 여부 검증** | 시스템의 예측 정확도(1.01% 유지) 극대화 |
| **Abandonment Point by Budget Risk** | 견적 진단 과정 중 이탈하는 시점과, 이탈 시점의 '예산 위험 상태' (Chaos/Clarity) | 예산 불안이 이탈의 주요 원인인지 확인 | 위험 상태에서 즉각적인 '안정화 솔루션' 제시 |

## ⚙️ 2. 데이터 흐름 및 기술 구현 (Data Flow & Implementation)
이 데이터를 수집하고 분석하기 위한 시스템적 흐름은 다음과 같습니다.

### 1. 데이터 수집 (Data Capture - Frontend/Client)
*   **구현 방식:** 웹/앱 이벤트 로깅 (Google Analytics 4, Mixpanel, Amplitude 등 활용)
*   **수집 대상:** A, B 지표 (사용자의 클릭, 화면 이동, 특정 액션 수행 시점)
*   **예시:** `event_name: 'SI_Gauge_Click'`, `event_properties: { state: 'Chaos', time_spent: 5 }`

### 2. 데이터 처리 및 연동 (Data Processing - Backend/Server)
*   **구현 방식:** 사용자 ID 기반의 상태(State) 추적 및 데이터베이스 로깅
*   **수집 대상:** C 지표 (최종 계약 금액, 초기 예산 가이드라인, 단계별 변경 내역)
*   **핵심 로직:**
    1.  **초기 가이드라인 설정:** 사용자가 진단 시작 시점의 '예산 가이드라인 금액(Initial Budget)'을 DB에 기록합니다.
    2.  **실시간 변동 추적:** 사용자가 옵션을 변경할 때마다 `current_cost`, `variance` (현재 비용 대비 가이드라인 이탈 정도)를 실시간으로 로깅합니다.
    3.  **최종 상태 확정:** 계약 완료 시점에 `Final_Cost`를 기록하고, `Control_Rate_Retention = Final_Cost / Initial_Budget`를 계산하여 KPI를 확정합니다.

### 3. 데이터 시각화 및 분석 (Data Visualization - Dashboard)
*   **구현 방식:** 대시보드 툴 (Tableau, Looker, custom internal dashboard)
*   **핵심 분석:**
    *   **깔때기 분석 (Funnel Analysis):** 진단 시작 $\rightarrow$ 옵션 선택 $\rightarrow$ 최종 계약까지의 이탈 지점을 '예산 위험 상태(Chaos)'와 연결하여 분석합니다.
    *   **코호트 분석 (Cohort Analysis):** 특정 시기에 진입한 사용자들이 장기적으로 통제율을 유지하는지 추적하여 서비스의 지속적 가치를 측정합니다.

## 👩‍👧‍👦 3. 40~50대 주부 타겟 최적화 가이드 (Target Optimization)
타겟층은 '정보 탐색 피로'와 '예산 불확실성'에 극도로 민감하므로, 데이터 수집 과정 자체가 이들의 심리적 안정감을 해치지 않도록 설계해야 합니다.

1.  **데이터 표현의 '간결함' 강조:**
    *   **❌ 피해야 할 것:** 복잡한 차트, 기술 용어(e.g., Variance %, P95), 상세한 재무 보고서.
    *   **✅ 지향할 것:** "예산 범위 내에 있습니다(✅ Sage Green)"와 같이 단순하고 명확한 **이진법적(Binary) 시각화**를 우선 사용합니다. (재정적 통제감 제공)
2.  **'Why'에 대한 즉각적인 설명 제공:**
    *   예산이 초과되는 지점(Chaos 상태)이 발생하면, 단순히 경고만 주는 것이 아니라 **"이 부분이 예산을 초과하는 이유: (예: 원목 마루 사용 시 예상치 못한 자재 단가 상승)"**와 같이 원인과 해결책을 즉시 제공해야 합니다. (불확실성 해소)
3.  **쉬운 인터페이스(UI/UX) 설계:**
    *   데이터 수집 및 변경 과정에서 복잡한 필터링이나 고급 옵션은 숨기고, 주부들이 가장 흔히 고려하는 **'간단한 옵션 3~4가지'**를 중심으로 기본 흐름을 설계하여 '정보 탐색 피로'를 최소화해야 합니다.

</create_file>

📊 평가: 완료 — CEO의 지시에 따라 KPI 측정에 필요한 구체적인 방법론과 가이드를 문서화했습니다.
📝 다음 단계: `next_strategic_task_plan.md` 파일에 이 데이터 수집 가이드의 적용 가능성 및 초기 구현 우선순위(POC)를 반영하여 실행 가능한 다음 전략적 계획을 업데이트해야 합니다.

---
## 📁 파일 액션 결과

✅ 생성: ~\projects\sh_research\KPI_Data_Collection_Guide_BudgetControl.md
