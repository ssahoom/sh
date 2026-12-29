# 🎨 Designer — Researcher가 도출한 '기능성/디자인 50:50 충돌'을 해결할 수 있는 '간단 인테리어 예산 통제 현황' 시각화 컴포넌트(SI Index Gauge)의 최종 고해상도 와이어프레임 및 디자인 브리프를 제작하십시오. 직관성과 신뢰도 확보를 최우선으로 고려하십시오.

🎨 Designer: 작업 시작합니다.

CEO의 지시사항과 기존의 충돌 지점을 분석한 결과, SI Index Gauge의 최종 디자인은 '기능적 복잡성'을 '심리적 안정감'으로 치환하는 데 초점을 맞춰야 합니다. 기존의 디자인 브리프들을 종합하고, 40~50대 주부 타겟의 결정 피로도를 최소화하는 '결정론적 디자인'으로 최종 확정합니다.

다음은 충돌을 해결한 **SI Index Gauge 최종 디자인 브리프 및 고해상도 와이어프레임 스펙**입니다.

---

### 📊 SI Index Visualization (SI Index Gauge) 최종 디자인 브리프

**1. 프로젝트 목표 (Conflict Resolution)**
*   **기존 충돌:** (A) 재정적 데이터의 정량적 정확성 (Std Dev, CDR_Ratio 등) vs. (B) 사용자에게 즉각적이고 단순하게 와닿는 심리적 안정감.
*   **해결 방향:** 복잡한 데이터를 **'통제 상태'**라는 단일하고 직관적인 지표(Clarity Score)로 압축하고, 시각적 은유(Metaphor)를 통해 신뢰도를 극대화합니다.
*   **핵심 USP 반영:** '0.01% 예산 초과 통제'라는 메시지를 게이지의 안정성 수준으로 직접 시각화합니다.

**2. 브랜드 톤앤매너 및 시스템 적용**
*   **톤앤매너:** 정량적 통제감, 신뢰성, 간결함 (Data-Driven Minimalism).
*   **주요 색상 (Deep Navy / Soft Mint):**
    *   **Deep Navy (Primary/Authority):** `#0F1E3A` (신뢰, 안정성, 금융적 무게감)
    *   **Soft Mint (Clarity/Solution):** `#A8E6CF` (해소, 긍정적 상태, 통제감)
    *   **Alert Red (Chaos/Risk):** `#C63D4E` (경고, 불확실성)
*   **타이포그래피 (Font):** Pretendard (혹은 Noto Sans KR).
    *   **헤드라인/지표:** Bold, Size 24px. (강력하고 명확한 전달)
    *   **설명/서브텍스트:** Regular, Size 14px. (간결한 정보 전달)

**3. 컴포넌트 상세 스펙: SI Index Gauge**

| 요소 | 디자인 사양 | 기능적 해석 (Data Mapping) |
| :--- | :--- | :--- |
| **게이지 형태** | 3D 원형 (Minimalist Dial) | 시계 방향으로 진행하며, 안정적이고 견고한 느낌 부여. |
| **색상 전환** | **Chaos $\to$ Clarity** 트랜지션 필수 | *Chaos (빨강/주황)* $\to$ *Transition (노랑)* $\to$ *Clarity (민트)* |
| **최상단 상태** | **Clarity Score: 99.9%** | (0.01% 예산 통제)를 정량적으로 시각화. |
| **게이지 내부 텍스트** | "예산 통제 상태" (Label) | 사용자가 현재 무엇을 보고 있는지 즉각 인지. |
| **Interaction (핵심)** | **'통제감 회복' 애니메이션** | 사용자가 서비스를 이용하며 데이터가 입력될 때, 게이지가 느리고 부드럽게 (Soft Mint로) 채워지는 애니메이션을 통해 심리적 안정감을 전달. (경직된 수치 변화보다 **진행의 안정감**에 집중) |
| **리스크 상태** | `Clarity Score < 90%` 일 때 게이지 주변에 Deep Navy 테두리 + Alert Red 깜빡임. | 즉각적인 개입 가이드라인 (e.g., "계약 재검토 필요") 팝업 유도. |

---

### 📐 고해상도 와이어프레임 스펙 (Mockup Specification)

**[Component: SI Index Gauge]**

**A. 기본 상태 (Clarity/Stable State)**
*   **레이아웃:** 중앙 정렬, 가로 350px, 세로 250px 영역.
*   **게이지:** 300px 지름의 원형 게이지.
*   **색상:** 게이지 내부 99.9% 구간은 Soft Mint (`#A8E6CF`)로 꽉 채워져 있으며, 나머지는 Deep Navy (`#0F1E3A`)의 배경색으로 처리됨.
*   **텍스트:**
    *   게이지 중앙: `99.9%` (Font: Pretendard Bold, Size 48px, Color: Deep Navy)
    *   게이지 아래: `예산 통제 상태` (Font: Pretendard Regular, Size 16px, Color: #5A6980)
*   **효과:** 게이지 테두리는 은은한 Soft Mint 글로우 효과를 주어 '안정성'을 시각적으로 강조.

**B. 위험 상태 (Chaos/Risk State)**
*   **레이아웃:** 기본 상태와 동일.
*   **게이지:** 게이지가 70% 이하로 낮게 채워져 있음.
*   **색상:** 게이지 내부 채움 색상 70% 구간은 Alert Red (`#C63D4E`), 30% 구간은 Deep Navy.
*   **텍스트:**
    *   게이지 중앙: `70%` (Font: Pretendard Bold, Size 48px, Color: Alert Red)
    *   게이지 아래: `주의: 리스크 증가` (Font: Pretendard Bold, Size 16px, Color: Alert Red)
*   **효과:** 게이지 주변에 1초 간격으로 Alert Red의 미세한 깜빡임(Pulse) 효과 적용.

**C. 전환 애니메이션 (The Moment of Clarity)**
*   **트랜지션:** Chaos 상태에서 데이터가 정상화되어 Clarity 상태로 전환될 때.
*   **흐름:**
    1.  게이지가 Alert Red 상태에서 Deep Navy 배경 위로 서서히 상승 시작.
    2.  상승 속도는 2.5초 동안 **일정한 속도**를 유지 (불안정한 진동 없이).
    3.  Soft Mint 색상이 게이지를 채우며 99.9%에 도달.
    4.  완료 시, 게이지가 Soft Mint 상태에서 잠시 머무르며 사용자에게 '안정감'을 각인시킨 후, 다음 데이터 업데이트를 기다리는 상태로 전환.
*   **목적:** 단순한 수치 변화가 아닌, '문제가 해결되는 과정' 자체를 시각적 보상으로 제공하여 심리적 통제감을 극대화.

---

📊 평가: 완료 — CEO의 지시사항(충돌 해결)에 맞춰 모든 핵심 디자인 규정(색상, 폰트, 애니메이션 스펙)을 구체화하여 최종 산출물을 도출했습니다.
📝 다음 단계: 코다리 에이전트에게 상기 디자인 브리프 및 스펙을 전달하여, SI Index Gauge의 고해상도 인터랙티브 프로토타입 제작을 즉시 요청해야 합니다.
