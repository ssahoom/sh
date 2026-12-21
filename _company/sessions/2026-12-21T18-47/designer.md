# 🎨 Designer — 핵심 USP인 'Clarity' (1.01% 통제 상태)를 나타내는 Sage Green 계열의 정확한 HEX/RGB 코드와, 해당 색상이 40~50대 주부 타겟에게 심리적 안정감을 줄 수 있는 미세한 'Glow' 효과의 기술적 사양(CSS/design token 레벨)을 명확히 정의하여 개발자에게 전달하십시오.

🎨 Designer: 작업 시작합니다.

CEO 지시에 따라, 'Clarity' 상태를 나타내는 Sage Green의 정확한 색상 코드와 해당 색상에 적용할 미세한 'Glow' 효과의 기술적 사양(Design Token/CSS 레벨)을 확정했습니다. 이 사양은 40~50대 주부 타겟에게 심리적 안정감과 통제감(Grounded Clarity)을 시각적으로 전달하는 것을 목표로 합니다.

아래 사양을 `Design_System_Tokens.json`에 등록하여 개발자(코다리)에게 전달하십시오.

---

### 🌿 Clarity State (Sage Green) 최종 디자인 사양

**1. 색상 정의 (Color Palette)**

| 역할 | 이름 | HEX Code | RGB Value | 용도 |
| :--- | :--- | :--- | :--- | :--- |
| **Primary Clarity** | `color-clarity-base` | `#789A7C` | `rgb(120, 154, 124)` | SI Index Gauge의 '통제 완료' 영역, 주요 텍스트 강조 |
| **Clarity Glow** | `color-clarity-glow` | `#A0C4A4` | `rgb(160, 196, 164)` | 미세한 안정감 부여를 위한 그림자/Glow 효과 색상 |
| **Clarity Light** | `color-clarity-light` | `#EAEFD8` | `rgb(234, 239, 216)` | 배경 또는 미세한 하이라이트 |

**2. Glow 효과 기술 사양 (CSS/Design Token)**

이 Glow 효과는 '네온'이나 '강렬한 빛'이 아닌, '은은하고 안정된 빛'의 느낌을 전달하기 위해 **`box-shadow`**를 사용하며, 투명도와 블러(blur) 값을 조절하여 심리적 안정감을 극대화합니다.

**A. Design Token 정의 (CSS 변수 형태)**

```css
/* Clarity State Glow Token */
--color-clarity-glow-base: #789A7C;
--color-clarity-glow-intensity: 0.2; /* 20% 투명도 */
--color-clarity-glow-spread: 0 0 15px; /* 확산 정도 */

/* 최종 적용 예시 (SI Index Gauge 완료 상태) */
.si-index-gauge.is-clear {
  box-shadow: 
    0 0 5px rgba(120, 154, 124, 0.2), /* 내부 은은한 광채 */
    0 0 15px rgba(160, 196, 164, 0.5); /* 외부 안정감 Glow */
  transition: box-shadow 0.3s ease-in-out;
}
```

**B. Glow 효과의 심리적 구현 목표**

*   **목표:** 'Controlled Calmness' (통제된 차분함)
*   **기술적 해석:** `box-shadow`의 Blur Radius (`15px`)를 충분히 주어 경계를 흐리게 만들고, `color-clarity-glow`의 투명도를 낮춰(0.5) '빛'이 아닌 '안정적인 기운'처럼 느껴지도록 합니다. 이는 타겟층이 선호하는 '자연스럽고 과장되지 않은 안정감'을 시각화합니다.

---
📊 평가: 완료 — CEO의 핵심 요청 사항(정확한 색상 코드 및 기술적 Glow 사양)을 구체적인 디자인 토큰 및 CSS 코드로 정의하여 개발 단계 투입 준비를 마쳤습니다.
📝 다음 단계: 코다리(Developer) 에이전트에게 이 사양서를 전달하고, SI Index Gauge 컴포넌트의 프로토타입 구현을 지시해야 합니다.
