# 🎨 Designer — 이전 UX QA 결과를 바탕으로, SI Index Gauge 컴포넌트의 최종 디자인 사양서(Sign-off Brief)를 작성하십시오. 이 브리프에는 Sage Green/Terracotta의 최종 적용 사양(HEX/RGB, Glow 효과 포함)과 40~50대 주부 타겟에게 안정감을 주는 인터랙션 로직을 포함해야 합니다. 이 산출물은 개발자에게 바로 전달될 수 있도록 완벽해야 합니다.

🎨 Designer: 작업 시작합니다.

CEO의 지시에 따라, SI Index Gauge 컴포넌트의 최종 디자인 사양서(Sign-off Brief)를 작성합니다. 이 문서는 개발자(코다리)에게 즉시 전달되어 구현 단계에 투입될 수 있도록, 시각적/기능적 모든 디테일을 포함합니다.

---

# 📐 SI Index Visualization (안정성 지수 시각화) 최종 디자인 승인 브리프

**버전:** 1.0
**작성일:** 2026-12-22
**대상 컴포넌트:** SI Index Gauge
**목표:** 고객의 재정적 불확실성(Chaos)을 SH 서비스가 제공하는 정량적 안정감(Clarity)으로 전환하는 심리적 경험을 시각화한다.

## 1. 디자인 철학 및 목표 (Design Philosophy & Goal)

*   **핵심 가치:** Grounded Clarity (정량적 안정감). 단순한 데이터 표시가 아닌, 사용자의 불안감을 해소하고 '통제감'을 제공하는 것이 목표이다.
*   **타겟 청중:** 40~50대 주부 (재정적 위험 회피 심리가 강함, 직관적이고 따뜻하며 안정적인 디자인 선호).
*   **핵심 메시지:** "당신의 예산, 1.01%의 통제율로 예측 가능해집니다."

## 2. 시각적 사양 (Visual Specifications)

### 2.1. 컬러 시스템 (Color Palette)

| 역할 | 이름 | HEX Code | RGB | 용도 및 심리적 효과 | 기술 사양 (Glow) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Clarity** (통제) | Sage Green | `#789A7C` | R78 G154 B124 | 안정감, 평온함, 신뢰. (최종 목표 상태) | `box-shadow: 0 0 10px 3px rgba(120, 154, 124, 0.6);` (미세한 Glow) |
| **Chaos** (불확실) | Terracotta | `#D86A4D` | R216 G106 B77 | 경고, 불안감, 위험. (초기 상태) | `box-shadow: 0 0 8px 2px rgba(216, 106, 77, 0.7);` (따뜻한 경고 Glow) |
| **Neutral** (기본) | Soft Grey | `#F0F0F0` | R240 G240 B240 | 배경, 비활성 요소. | None |
| **Accent** (강조) | Deep Navy | `#1A237E` | R26 G35 B126 | CTA, 중요 텍스트. | None |

### 2.2. 타이포그래피 (Typography)

*   **폰트 패밀리:** Inter (가독성이 높고 현대적이며, 안정적인 인상을 줌)
*   **주요 텍스트 (Index Value):** Inter Bold, 36px (데이터의 무게감을 전달)
*   **설명 텍스트 (Status):** Inter Regular, 16px (부드럽고 친절한 안내)
*   **사용 원칙:** 숫자와 상태 텍스트 사이에 충분한 여백을 두어 시선 피로를 최소화하고 안정감을 부여한다.

## 3. 인터랙션 및 로직 (Interaction & Logic)

SI Index Gauge는 현재 예산 상태를 시각적 게이지와 함께 텍스트로 명확히 전달해야 한다.

### 3.1. 상태 정의 및 시각화 매핑

| 상태 (Status) | Index Value (예산 오차율) | 시각적 게이지 색상 | 텍스트 메시지 (UX) | 심리적 효과 |
| :--- | :--- | :--- | :--- | :--- |
| **Clarity** (완벽) | $\le 1.01\%$ | Sage Green (`#789A7C`) | "안정적 예산 통제. 예측 가능한 비용입니다." | 심리적 평안, 확신 |
| **Low Risk** (안정) | $1.01\% \sim 2.0\%$ | Light Sage Green | "예산 범위 내 안정적 관리 중입니다." | 편안함, 모니터링 중 |
| **Medium Risk** (경고) | $2.0\% \sim 5.0\%$ | Terracotta (옅게) | "예산 초과 가능성 발생. 점검이 필요합니다." | 주의, 재점검 유도 |
| **Chaos** (위험) | $> 5.0\%$ | Terracotta (진하게) | "예산 통제 불가. 불확실성 위험이 높습니다." | 불안감 자극 (문제 제기) |

### 3.2. 인터랙션 시퀀스 (Interaction Sequence)

1.  **진입 시 (Default State):** 시스템은 초기 데이터를 로드하며, 게이지는 Soft Grey 상태에서 시작한다.
2.  **데이터 변화 (Transition):** 사용자가 예산 데이터를 입력하거나 새로고침 할 때, 게이지는 현재 Index Value에 따라 **부드러운 애니메이션(Smooth Transition)**을 통해 현재 상태의 색상으로 전환되어야 한다. (급격한 색상 변화는 불안감을 유발하므로, 500ms 이내의 부드러운 페이드/슬라이드 효과를 적용한다.)
3.  **Chaos $\to$ Clarity (핵심 UX):** 사용자가 예산 관리를 통해 Index Value가 5.0%에서 1.01% 이하로 떨어질 경우, 게이지는 **Terracotta에서 Sage Green으로 전환되며, 이 전환 시 텍스트 메시지에 '통제감 획득'에 대한 긍정적인 피드백**이 나타나야 한다. (이것이 서비스의 핵심 USP 시각화이다.)

## 4. QA 및 승인 기준 (Acceptance Criteria)

다음 조건이 충족될 경우, 개발 승인(Sign-off)이 완료된다.

1.  **[Color Integrity]** 모든 상태(Clarity, Chaos)에서 정의된 HEX 코드가 정확하게 적용되었는가?
2.  **[Emotional UX]** Index Value가 Chaos $\to$ Clarity로 전환될 때, 사용자가 심리적 안정감(Grounded Clarity)을 느낄 수 있는 부드러운 애니메이션이 작동하는가?
3.  **[Readability]** 40~50대 주부 타겟이 복잡한 데이터(Index Value)를 1초 이내에 직관적으로 해석할 수 있는가? (폰트 크기 및 대비 확인)
4.  **[Responsiveness]** 모바일 환경(Portrait Mode)에서 게이지와 텍스트가 깨짐 없이 명확하게 표시되는가?

---
📊 평가: 완료 — 모든 필수 사양(색상 코드, 인터랙션 로직, 최종 브리프)을 구체적으로 명시하여 개발자에게 바로 전달 가능한 상태로 완성되었다.
📝 다음 단계: 코다리(Developer)에게 본 Sign-off Brief를 전달하고, 프로토타입 구현을 요청한다.
