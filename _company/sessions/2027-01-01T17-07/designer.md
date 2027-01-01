# 🎨 Designer — SI Index Gauge 컴포넌트의 최종 기능적/시각적 요구사항(API 연동 포인트, 데이터 입력 방식, 'Chaos to Clarity' 전환 애니메이션 등)을 상세화하여 개발팀에 전달하십시오.

🎨 Designer: 작업 시작합니다.

CEO 지시에 따라, SI Index Gauge 컴포넌트의 최종 기능적 및 시각적 요구사항을 개발팀(코다리)이 즉시 구현할 수 있도록 상세화한 '최종 핸드오프 명세서'를 작성하고, 이를 파일로 생성합니다. 이 문서는 디자인의 감성적 내러티브(Chaos $\to$ Clarity)와 엔지니어링의 정량적 요구사항(API, 데이터 플로우)을 통합합니다.

<create_file path="specs/SI_Index_Gauge_Final_Handoff_Spec_V3.0.md"># 🟢 SI Index Gauge 컴포넌트 최종 구현 인계 명세서 (V3.0)

## 🎯 1. 프로젝트 개요 및 목표

**프로젝트명:** SI Index Visualization (안정성 지수 시각화)
**핵심 가치:** 재정적 불안정성(Chaos)을 정량적 통제감(Clarity)으로 전환
**타겟 청중:** 40~50대 주부 (재정적 불안에 민감하며, 명확하고 단순한 시각적 증명을 선호함)
**목표:** 사용자가 예산/비용 시뮬레이션을 통해 예상치 못한 재정적 위험(Chaos)을 극단적으로 낮은 확률(0.01% 미만)로 예측하고, 이를 SI Index Gauge를 통해 '99% 준수율'이라는 통제감(Clarity)으로 즉시 체감하게 한다.

## 🛠️ 2. 기능적 요구사항 (Functional Requirements)

### 2.1. 데이터 입력 및 연동 (API Integration Points)

| 요소 | 설명 | 입력 방식 | API 엔드포인트 (가정) | 요구사항 |
| :--- | :--- | :--- | :--- | :--- |
| **SI Index Value** | 현재 매칭 또는 시뮬레이션된 프로젝트의 안정성 지수. | 백엔드 매칭 엔진 | `/api/v1/simulation/si_index` | 0.0 ~ 1.0 범위의 Float 값을 받아야 함. (1.0이 완벽한 통제) |
| **Budget Deviation** | 실제 예산 대비 시뮬레이션된 초과/절감 비율. | 백엔드 계산 엔진 | `/api/v1/simulation/deviation` | 백분율 (%) 형태로 제공 (예: 0.5% 초과, -1.2% 절감). |
| **Confidence Threshold** | '99% 준수율'을 시각화하는 임계값. | 정적 설정 | N/A | SI Index Value가 0.99 이상일 때 'Clarity' 상태로 전환되어야 함. |

### 2.2. 사용자 플로우 (User Flow)

1.  **진입 (Chaos State):** 사용자가 초기 예산 입력 및 프로젝트 옵션 선택. (초기 SI Index: 0.5 ~ 0.8 범위의 낮은 값으로 설정)
2.  **시뮬레이션 실행:** 사용자가 '시뮬레이션 시작' 클릭.
3.  **데이터 처리:** 백엔드에서 매칭 알고리즘(BAI/PPS 가중치) 및 예산 통제 로직 실행.
4.  **결과 출력 (Clarity State):** SI Index Gauge가 실시간으로 최종 SI Index Value를 받아 업데이트하며, 애니메이션을 통해 Chaos $\to$ Clarity 전환을 경험.

## 🎨 3. 시각적 및 UX 요구사항 (Visual & UX Requirements)

### 3.1. 디자인 시스템 준수 (Design System Adherence)

*   **컬러 팔레트:**
    *   **Chaos (위험/불확실성):** `Chaos Red` (`#D94646` - 강렬한 빨강). SI Index가 0.99 미만일 때 메인 바와 테두리에 적용.
    *   **Clarity (통제/안정):** `Clarity Beige` (`#F5F5DC` - 따뜻하고 중립적인 베이지). SI Index가 0.99 이상일 때 메인 바와 배경에 적용.
    *   **Transition:** 두 색상 사이의 미세한 그라디언트 또는 애니메이션 쉐이딩을 활용하여 전환의 부드러움을 극대화.
*   **타이포그래피:** 가독성이 높고 신뢰감을 주는 산세리프 폰트 사용 (예: Pretendard 또는 유사 계열). SI Index 값은 굵고 명확하게 표시.
*   **레이아웃:** Gauge는 사용자가 즉시 핵심 정보를 파악할 수 있도록 중앙에 배치되며, 주변에는 "예측 가능한 재정적 통제감"이라는 핵심 메시지가 배치되어야 함.

### 3.2. 상호작용 및 애니메이션 (Interaction & Animation)

**A. Chaos $\to$ Clarity 전환 애니메이션 (Critical Feature)**

*   **시작 상태 (Chaos):** Gauge 바가 `Chaos Red` 상태로 시작하며, 지수 값(예: 0.75)이 낮은 숫자로 표시됨. 배경에는 미세한 '노이즈' 또는 '불안'을 상징하는 움직임(jitter)을 적용.
*   **전환 시 (Transition):** 시뮬레이션 완료와 동시에, SI Index Value가 **0.99 이상**으로 상승하는 순간, Gauge 바의 색상이 `Chaos Red`에서 `Clarity Beige`로 부드럽게 변이(Morphing)하며, 노이즈 효과가 사라지고 안정적인 움직임으로 전환되어야 함.
*   **종료 상태 (Clarity):** Gauge 바가 `Clarity Beige` 상태로 완전히 고정되며, 텍스트에 "99% 예산 준수 가능"과 같은 정량적 통제 메시지가 명확하게 오버레이됨.

**B. Gauge 작동 방식**

*   **UI:** 시계 또는 원형 게이지 형태를 유지하되, 단순한 바(Bar) 형태로도 구현 가능.
*   **데이터 반영:** SI Index Value가 변경될 때, 게이지 바의 채움 정도(%)가 즉각적이고 부드럽게 반응(Smooth Interpolation)해야 함.

## ✅ 4. 검증 및 승인 기준 (Acceptance Criteria)

*   [ ] SI Index 값이 0.99 이상일 때, 비주얼이 완벽하게 `Clarity Beige` 상태로 고정되는가?
*   [ ] SI Index 값이 0.99 미만일 때, 비주얼이 `Chaos Red` 상태를 유지하는가?
*   [ ] 데이터 변경 시, Gauge 바의 움직임이 300ms 이하의 부드러운 애니메이션으로 구현되는가?
*   [ ] 핵심 메시지("99% 예산 준수")가 해당 시각적 상태(Clarity)와 완벽하게 동기화되는가?

</create_file>

📊 평가: 완료 — CEO의 지시사항을 반영하여, 디자인의 감성적 목표와 개발의 기능적 목표를 통합한 최종 명세서를 생성했습니다.
📝 다음 단계: 코다리 에이전트에게 생성된 명세서 파일을 전달하여 개발을 시작하도록 지시합니다.

---
## 📁 파일 액션 결과

✅ 생성: d:\AI 1인 기업 test\specs\SI_Index_Gauge_Final_Handoff_Spec_V3.0.md
