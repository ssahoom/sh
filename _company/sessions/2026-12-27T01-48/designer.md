# 🎨 Designer — 개발자가 구현할 핵심 컴포넌트(SI Index Gauge 등)에 대한 최종 디자인 계약(Design Contract)을 확정하고, Terracotta Red와 Sage Green을 활용한 'Chaos $\to$ Clarity' 시각적 상태 변화 로직을 명확하게 정의하여 developer에게 전달하십시오.

🎨 Designer: 작업 시작합니다.

CEO의 지시에 따라 핵심 컴포넌트인 'SI Index Gauge'에 대한 최종 디자인 계약(Design Contract)을 확정하고, 'Chaos $\to$ Clarity' 시각적 상태 변화 로직을 개발자(코다리)가 즉시 사용할 수 있도록 상세 스펙으로 정의합니다. 이 문서는 디자인과 개발 사이의 완벽한 '디자인 계약' 역할을 수행합니다.

<create_file path="d:\SH_design_contracts\SH_Design_Contract_SI_Index_Gauge.md"># 🎨 SH 컴포넌트 디자인 계약서: SI Index Gauge (재정적 통제 지표)

## 🎯 1. 계약 목적 및 목표
이 디자인 계약서는 SH 서비스의 핵심 USP인 '0.01% 정량적 예산 통제' 기능을 시각적으로 구현하는 SI Index Gauge 컴포넌트의 모든 디자인 및 상태 변화 규칙을 정의합니다. 이 컴포넌트의 목표는 고객의 재정적 불안(Chaos)을 SH 서비스가 제공하는 정량적 통제감(Clarity)으로 시각적으로 전환하는 경험을 극대화하는 것입니다.

## 🧑‍💻 2. 타깃 청중 및 디자인 톤앤매너
*   **타깃 청중:** 40~50대 주부 (불확실성에 대한 불안을 느끼는 사용자)
*   **디자인 톤:** Stable Calm (데이터 기반의 신뢰성, 차분함)
*   **핵심 메시지:** "당신의 비용은 예측 가능합니다."

## 🌈 3. 디자인 시스템 및 컬러 팔레트
| 상태 | 역할 | 색상 명칭 | Hex Code | 용도 |
| :--- | :--- | :--- | :--- | :--- |
| **Chaos** | 재정적 불안, 통제 이탈 (Alert) | Terracotta Red | `#C45F48` | 예산 편차율이 허용치를 초과했을 때 (경고) |
| **Clarity** | 정량적 통제, 안정 (Safe) | Sage Green | `#6B8E23` | 예산 편차율이 허용치 이내일 때 (안정/성공) |
| **Neutral** | 초기 상태, 미측정 | Pale Gray | `#D3D3D3` | 로딩 또는 데이터 없음 상태 |

## ⚙️ 4. 상태별 시각적 로직 정의 (Chaos $\to$ Clarity Transition)
SI Index Gauge는 예산 편차율(`Variance Rate`)을 기준으로 3가지 명확한 상태를 가집니다.

### State 1: Chaos (불안/통제 이탈)
*   **조건:** `Variance Rate` > 0.01% (0.0001)
*   **시각적 구현:**
    *   **메인 인디케이터:** Terracotta Red (`#C45F48`)로 채워진 게이지 바.
    *   **UX/UI:** 게이지 바 외곽에 'ALERT' 텍스트가 Terracotta Red로 점멸 (Pulse Animation).
    *   **메시지:** "⚠️ 예산 통제 기준 초과. 즉시 확인 필요." (Terracotta Red)
    *   **의미:** 고객의 불안(Chaos)이 극대화된 상태.

### State 2: Transition (전환/진입 중)
*   **조건:** 0.001% $\le$ `Variance Rate` $\le$ 0.01%
*   **시각적 구현:**
    *   **메인 인디케이터:** 게이지 바가 Pale Gray에서 Sage Green으로 서서히 채워지며, 중간 지점에서 Terracotta Red와 Sage Green이 **선형 보간(Linear Interpolation)**되는 그라데이션 효과 적용.
    *   **UX/UI:** 게이지 바가 부드럽게 움직이는 애니메이션 (Ease-in-out) 적용.
    *   **메시지:** "✅ 통제 영역 진입 중. 0.01% 미만으로 안정화될 예정입니다." (Neutral/Sage Green)
    *   **의미:** SH 서비스의 통제력이 작용하여 불안이 해소되는 과정.

### State 3: Clarity (통제/안정)
*   **조건:** `Variance Rate` $\le$ 0.001% (0.00001)
*   **시각적 구현:**
    *   **메인 인디케이터:** Sage Green (`#6B8E23`)으로 완전히 채워진 게이지 바.
    *   **UX/UI:** 게이지 바가 견고하게 고정된 상태. (No pulsing/shaking animation).
    *   **메시지:** "🟢 0.01% 이내 완벽 통제. 예측 가능한 비용입니다." (Sage Green)
    *   **의미:** SH 서비스가 고객에게 약속한 정량적 통제감(Clarity)을 완벽히 제공하는 상태.

## 🛠️ 5. 개발자 핸드오프 가이드 (Kodari)
1.  **데이터 계약:** `BudgetController`에서 제공되는 `Variance Rate` 값을 이 계약서의 조건과 1:1 매핑하십시오.
2.  **성능 기준:** 상태 변화 애니메이션 및 데이터 로딩 시 P95 응답 시간 300ms를 엄수하십시오.
3.  **컴포넌트 스펙:** 게이지 바는 100%를 기준으로 하며, 색상 변경은 조건에 따라 즉각적 또는 부드러운 애니메이션으로 처리되어야 합니다.

</create_file>

📊 평가: 완료 — CEO의 지시사항대로 핵심 컴포넌트의 디자인 계약서를 확정하고, 개발자가 즉시 구현 가능한 시각적 로직을 정의했습니다.
📝 다음 단계: 코다리에게 이 디자인 계약서를 전달하고, SI Index Gauge 컴포넌트의 실제 프로토타입 구현을 시작하도록 요청합니다.

---
## 📁 파일 액션 결과

✅ 생성: d:\SH_design_contracts\SH_Design_Contract_SI_Index_Gauge.md
