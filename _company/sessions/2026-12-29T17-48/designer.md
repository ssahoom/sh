# 🎨 Designer — 이전 단계에서 확정된 'Grounded Clarity' 철학과 Deep Navy/Warm Beige 컬러 팔레트를 적용하여, '0.01% 예산 통제'를 직관적으로 보여주는 SI Index Gauge 컴포넌트의 최종 UI/UX(사용자 인터페이스 및 경험)를 완성하십시오. 40~50대 주부 타겟의 직관성을 고려하여 게이지형 UI와 명확한 통제 가능성 메시지를 최우선으로 반영해야 합니다.

🎨 Designer: 작업 시작합니다.

요청하신 대로, 기존에 확정된 'Grounded Clarity' 철학과 Deep Navy/Warm Beige 팔레트를 적용하여, '0.01% 예산 통제' USP를 직관적으로 보여주는 SI Index Gauge 컴포넌트의 최종 UI/UX 상세 스펙을 확정합니다.

이 스펙은 40~50대 주부 타겟층의 **결정 피로를 최소화**하고, 서비스가 제공하는 **정량적 통제감(Clarity)**을 가장 명확하고 신뢰감 있게 전달하는 것을 목표로 합니다.

### 🛠️ SI Index Gauge 최종 디자인 시스템 스펙 (V3.0)

**1. 디자인 철학 및 목표**
*   **철학:** Grounded Clarity (견고함과 명확한 통제감)
*   **핵심 목표:** 재정적 불안정(Chaos)을 99.9%에 근접한 정량적 안정감(Clarity)으로 시각화하여 사용자에게 심리적 안정감 제공.
*   **타겟 지향점:** 직관적 이해, 낮은 인지 부하, 즉각적인 신뢰감.

**2. 색상 및 타이포그래피 정의**

| 요소 | 코드 (HEX) | 용도 | 비고 |
| :--- | :--- | :--- | :--- |
| **Primary (Deep Navy)** | `#1A233A` | 배경, 텍스트, 안정성 표시 (Clarity) | 견고함, 신뢰성 |
| **Secondary (Warm Beige)** | `#F0E4D0` | 강조 영역, 배경 대비, UI 요소 | 따뜻함, 안정감 |
| **Gauge Fill (Optimal)** | `#4CAF50` | 99.9% 통제 달성 시 (Green) | 성공적 통제 |
| **Gauge Fill (Warning)** | `#FF9800` | 0.01% 초과 임박 시 (Amber) | 경계값, 주의 |
| **Gauge Fill (Critical)** | `#D32F2F` | 예산 초과 발생 시 (Red) | 불안정, 위험 |
| **Font Family** | Noto Sans KR | 모든 텍스트 | 가독성 최우선 |
| **Typography** | Body (16px), Title (24px) | 명확한 계층 구조 | 단순하고 안정적인 느낌 |

**3. SI Index Gauge 컴포넌트 상세 레이아웃 (UI)**

**[A. 게이지 구조]**
*   **형태:** 원형 또는 반원형 진행 게이지 (Ring/Arc Gauge).
*   **기준:** 0% (최대 불안정) $\to$ 100% (완벽 통제).
*   **경계선(Anchor Line):** 게이지 내부에 **99.9%** 지점을 나타내는 얇고 명확한 수직선(`0.01% Boundary`)을 Warm Beige 톤으로 표시합니다. 이 선은 통제 가능성의 심리적 앵커 역할을 합니다.
*   **진행 방식:** 사용자가 매칭을 진행할 때마다 실시간으로 게이지가 채워지며, 애니메이션은 부드러운 선형(Linear)으로 진행되어 갑작스러운 변화에 대한 불안감을 줄입니다.

**[B. 메시징 시스템 (UX)]**
*   **메인 상태 텍스트:** 게이지 중앙에 현재 SI Index Score를 가장 크게 표시합니다.
    *   예: `Clarity Score: 99.7%`
*   **상태 메시지 (Contextual Callout):** 게이지 바로 아래에 상황에 맞는 짧고 명확한 안내 메시지를 표시합니다. (40~50대 주부의 심리적 안정감을 유도하는 문구).
    *   **Optimal (99.9% 이상):** "걱정 없이 완벽하게 통제된 예산입니다." (Deep Navy 텍스트, Warm Beige 밑줄)
    *   **Warning (98%~99.8%):** "매우 안정적입니다. 0.01% 초과를 경계하세요." (Warm Beige 텍스트, Amber 포인트)
    *   **Critical (98% 미만):** "예산 통제가 필요합니다. 상세 내역을 확인하세요." (Deep Navy 텍스트, Red 강조)

**4. 인터랙션 및 애니메이션 가이드라인 (UX)**

*   **Transition:**
    *   게이지가 상태 변화(예: Warning $\to$ Critical)를 겪을 때, 색상 변화는 1초 이내에 부드럽게(Ease-in-out) 일어나야 합니다. 갑작스러운 색상 '점프'는 피합니다.
    *   **Trigger:** 사용자가 새로운 인테리어 옵션과 예산 데이터를 입력할 때 트리거됩니다.
*   **Micro-Interaction (0.01% Boundary):**
    *   게이지가 99.9% 경계선에 가까워지거나 이를 넘어서면, 경계선 주변에 미세한 **펄스(Pulse)** 애니메이션 효과를 주어 '통제 임계치'에 도달했음을 시각적으로 알립니다.
*   **Focus State:**
    *   사용자가 게이지 주변 영역을 클릭(Tap)할 경우, Deep Navy 배경 위에 Warm Beige 테두리가 잠시 활성화되어 (Focus Ring) 해당 컴포넌트가 선택되었음을 알려줍니다.

---
**최종 산출물 파일 생성**
이 상세 스펙을 개발팀(코다리)이 즉시 활용할 수 있도록 최종 문서로 작성합니다.

<create_file path="sessions/2026-12-29T17-00/SI_Index_Gauge_Final_Design_Spec.md">
# 🟢 SI Index Gauge 최종 디자인 시스템 스펙 (V3.0)

## 🎯 목표: 정량적 통제감(Clarity) 시각화
*   **핵심 메시지:** 0.01% 예산 초과 통제 (Chaos $\to$ Clarity)
*   **타겟:** 40~50대 주부 (직관성, 낮은 인지 부하 최우선)
*   **철학:** Grounded Clarity (견고함과 명확성)

## 🎨 비주얼 정의
| 요소 | HEX Code | 역할 |
| :--- | :--- | :--- |
| Primary (Deep Navy) | `#1A233A` | 주 배경, 텍스트 (안정성) |
| Secondary (Warm Beige) | `#F0E4D0` | 강조, 배경 대비 (따뜻함) |
| Optimal Fill | `#4CAF50` | 99.9% 이상 (완벽 통제) |
| Warning Fill | `#FF9800` | 98% ~ 99.8% (경계 임박) |
| Critical Fill | `#D32F2F` | 98% 미만 (불안정) |

**Typography:** Noto Sans KR (가독성 최우선).

## 📐 레이아웃 및 컴포넌트 구조
### 1. SI Index Gauge (게이지)
*   **형태:** 반원형 진행 게이지 (Arc Gauge).
*   **기준:** 0% (최대 불안정) $\to$ 100% (완벽 통제).
*   **앵커 포인트:** 게이지 내부에 **99.9% 경계선**을 Warm Beige 톤의 얇은 수직선으로 명확하게 삽입.
*   **표시:** 게이지 중앙에 현재 점수를 가장 크게 표시. (예: **99.7%**)

### 2. 상태 메시징 (UX)
게이지 하단에 상황에 맞는 짧고 확신을 주는 문구를 배치.

| Index Range | Color | Message (Korean) | Callout Style |
| :--- | :--- | :--- | :--- |
| **99.9% - 100%** | `#4CAF50` | 걱정 없이 완벽하게 통제된 예산입니다. | Deep Navy 텍스트, Warm Beige 밑줄 |
| **98% - 99.8%** | `#FF9800` | 매우 안정적입니다. 0.01% 초과를 경계하세요. | Warm Beige 텍스트, Amber 포인트 |
| **0% - 97.9%** | `#D32F2F` | 예산 통제가 필요합니다. 상세 내역을 확인하세요. | Deep Navy 텍스트, Red 강조 |

## 🎬 인터랙션 및 애니메이션
*   **Fill Animation:** 게이지 진행은 선형(Linear)으로 부드럽게(Ease-in-out) 진행되어야 하며, 상태 변화(색상)는 1초 이내에 부드럽게 Transition.
*   **Boundary Pulse:** 게이지가 99.9% 경계선에 근접하거나 도달 시, 해당 경계선 주변에 미세한 펄스 애니메이션(Warm Beige)을 적용하여 시각적 강조.
*   **Focus State:** 클릭 시, Deep Navy 배경 위 Warm Beige 테두리가 활성화되는 Focus Ring 효과 적용.
</create_file>

📊 평가: 완료 — CEO의 지시사항에 따라 'Grounded Clarity' 철학과 0.01% 통제 USP를 담은 SI Index Gauge의 최종 상세 스펙을 완성했습니다.
📝 다음 단계: 코다리(개발팀)에게 해당 스펙을 인계하여 실제 인터랙티브 프로토타입을 구현하고, A/B 테스트 캠페인에 투입될 최종 목업을 제작해야 합니다.

---
## 📁 파일 액션 결과

✅ 생성: d:\AI 1인 기업 test\sessions\2026-12-29T17-00\SI_Index_Gauge_Final_Design_Spec.md
