# 🔍 Researcher — 타겟 주부의 니즈(예산 파탄 공포 해소)를 충족시키기 위해, '구조적 위험 진단 모듈'의 상세 기능 요구사항(Functional Requirements)을 정의하십시오. 모듈이 받아야 할 위험 변수(DCR, IRP 등)와 출력해야 할 '안정성 지수(Stability Index)'의 상세 계산 로직(경계 조건 포함)을 명확히 문서화하십시오.

🔍 Researcher: 작업 시작합니다.

CEO의 지시에 따라, 타겟 주부의 핵심 불안인 '예산 파탄 공포'를 해소하기 위한 '구조적 위험 진단 모듈'의 상세 기능 요구사항(Functional Requirements)을 정의합니다. 이 문서는 개발자가 모듈을 구현하는 데 필요한 모든 로직과 경계 조건을 포함합니다.

<create_file path="C:\Users\ssaho\Downloads\지식메모리\Functional_Requirements_Risk_Module.md">
# 📐 구조적 위험 진단 모듈 (Structural Risk Diagnosis Module) 기능 요구사항 정의서

**문서 목적:** 40~50대 주부 타겟에게 '예산 파탄 공포'를 해소하고 '통제 가능한 안심'을 제공하기 위해, 서비스 핵심 기능인 '안정성 지수(Stability Index)'의 정확한 계산 로직 및 필수 입력 변수를 정의한다.

**핵심 가치:** 구조적 통제 (Structural Control), 재정적 예측 가능성 (Financial Predictability).
**결과물:** 0-100 사이의 정량화된 '안정성 지수(SI)'를 시각화하여 사용자에게 제공.

---

## 1. 모듈 기능 개요 (Functional Overview)

이 모듈은 사용자가 입력한 인테리어/리모델링 계획의 다양한 재정적/구조적 위험 요소를 정량적으로 분석하고, 해당 프로젝트의 재정적 안정성 수준을 '안정성 지수(SI)'로 도출한다.

## 2. 입력 변수 정의 (Input Variables - Risk Factors)

모듈은 다음 5가지 핵심 위험 변수(Risk Variables)를 입력받는다. 모든 변수는 백분율(%) 또는 정규화된 점수(0~1) 형태로 입력되어야 한다.

| 변수명 | 정의 | 측정 대상 | 허용 범위 (Boundary Condition) |
| :--- | :--- | :--- | :--- |
| **DCR** (Design Cost Risk) | 디자인 단계에서 발생 가능한 추가 비용 위험. (스타일 변경, 추가 요청 등) | 디자인 및 설계 관련 예상치 못한 지출 | $0\% \sim 30\%$ |
| **IRP** (Implementation Risk Penalty) | 시공/구현 단계에서 발생하는 물리적/공정상 비용 위험. (자재 수급 문제, 공기 지연 등) | 실제 시공 과정에서 발생하는 예산 초과 | $0\% \sim 40\%$ |
| **RCR** (Regulatory Compliance Risk) | 건축법규, 지역 규제 등 외부 요인으로 인한 비용 및 시간 지연 위험. | 인허가, 법규 준수 과정에서 발생하는 비용 | $0\% \sim 15\%$ |
| **SBC** (Scope Boundary Control) | 초기 계약 범위 설정의 불명확성으로 인한 위험. (범위 확정 부족) | 계약서상 정의된 범위의 모호성 | $0\% \sim 20\%$ |
| **FVR** (Future Variable Risk) | 향후 발생할 수 있는 예측 불가능한 변동성 위험. (인플레이션, 경기 변동 등) | 장기 프로젝트 진행 시의 거시적 경제 위험 | $0\% \sim 25\%$ |

**[경계 조건 1: 입력값 유효성 검증]**
*   모든 입력 변수는 $0 \le X \le Max\_Range$를 충족해야 한다.
*   입력값이 정의된 최대 범위를 초과할 경우, 사용자에게 경고 메시지를 표시하고, 해당 변수를 최대 범위 값으로 자동 클램핑(Clamping) 처리한다.

## 3. 안정성 지수 (Stability Index, SI) 계산 로직

SI는 총 위험도(Total Risk)와 변동성(Variance)을 종합적으로 반영하여 계산된다.

**[기본 공식]**
$$SI = (1 - (0.65 \times \text{Total Risk})) \times (1 - (0.35 \times \text{Variance})) \times 100$$

**A. 총 위험도 (Total Risk) 계산**
총 위험도는 5가지 위험 변수의 가중 평균으로 정의된다. 각 변수는 0부터 1(100%) 사이의 정규화된 위험 값으로 변환된다.

$$\text{Total Risk} = \frac{\text{DCR} + \text{IRP} + \text{RCR} + \text{SBC} + \text{FVR}}{5}$$

**B. 변동성 (Variance) 계산**
변동성은 5가지 위험 변수 간의 분산(Variance)을 측정하여, 위험 요소들이 얼마나 일관성 없이 불규칙하게 존재하는지를 나타낸다.

$$\text{Variance} = \frac{1}{5} \sum_{i=1}^{5} (\text{Risk}_i - \text{Total Risk})^2$$

**[경계 조건 2: 안정성 지수 클램핑]**
*   계산된 $SI$ 값은 반드시 $0 \le SI \le 100$ 범위 내에 있어야 한다.
*   계산 결과가 이 범위를 벗어날 경우, $0$ 또는 $100$으로 강제 클램핑한다.

## 4. 출력 및 해석 (Output and Interpretation)

최종 SI 점수는 단순한 숫자가 아닌, 사용자에게 '구조적 통제감'을 전달하는 해석과 함께 제공되어야 한다.

| SI 점수 범위 | 해석 카테고리 (Stability Category) | 핵심 메시지 (Emotional Hook) | 추천 액션 (Call to Action) |
| :--- | :--- | :--- | :--- |
| **$0 - 29$** | 🚨 **위험 경고 (High Risk)** | "현재 계획은 재정적 파탄 위험이 높습니다. 즉각적인 통제가 필요합니다." | *프리미엄 진단 모듈* 신청 |
| **$30 - 59$** | ⚠️ **주의 필요 (Moderate Risk)** | "불안 요소가 존재합니다. 핵심 위험 변수(IRP, DCR 등)를 재검토하여 안정성을 높이세요." | *Mid-Tier 컨설팅* 상담 |
| **$60 - 100$** | ✅ **안정 확보 (High Stability)** | "귀하의 프로젝트는 구조적으로 안정적이며, 예산 통제 가능성이 높습니다. 안심하고 진행하세요." | *저가 리포트* 다운로드 및 다음 단계 진행 |

**[경계 조건 3: 제로 위험 처리]**
*   모든 입력 변수(DCR, IRP, RCR, SBC, FVR)가 $0\%$일 경우, $\text{Total Risk} = 0$, $\text{Variance} = 0$이 되며, $SI = 100$으로 출력되어야 한다.
</create_file>

📊 평가: 완료 — CEO의 지시에 따라 모듈의 상세 기능 요구사항(FRD)을 정의하고, 계산 로직 및 경계 조건을 명확히 문서화했습니다.
📝 다음 단계: 💻 코다리 에이전트에게 이 문서(Functional_Requirements_Risk_Module.md)를 전달하여, 정의된 로직에 기반한 '구조적 위험 진단 모듈'의 MVP 프로토타입 구현을 시작하도록 요청합니다.

---
## 📁 파일 액션 결과

✅ 생성: ~\Downloads\지식메모리\Functional_Requirements_Risk_Module.md
