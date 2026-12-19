# 🎨 Designer — 4050 주부 타겟을 위한 '안정성 지표' PoC의 최종 UI 컴포넌트 스펙을 작성하십시오. Sage Green, Warm Beige 등의 색상 팔레트와 '통제 가능한 안심 선택'이라는 감성적 메시지를 시각적으로 극대화할 수 있는 최종 디자인 가이드라인(타이포그래피, 애니메이션, 상태 전환 스펙)을 개발자가 즉시 코딩할 수 있도록 구체적으로 명시하십시오.

🎨 Designer: 작업 시작합니다.

[CEO의 지시]에 따라 4050 주부 타겟을 위한 '안정성 지표(Stability Index)' PoC의 최종 UI 컴포넌트 스펙 및 디자인 가이드라인을 개발자가 즉시 코딩할 수 있도록 기술적인 수준으로 작성합니다.

이 가이드라인은 단순한 미적 구현을 넘어, **'통제 가능한 안심 선택'**이라는 감성적 목표를 시각적 안정감(Psychological Stability)으로 치환하는 데 초점을 맞춥니다.

---

## 🛠️ SH Stability Index PoC: 최종 UI 컴포넌트 스펙 (v2.0)

### 1. 🎨 디자인 철학 및 목표
*   **핵심 가치:** 심리적 안정감, 재정적 예측 가능성.
*   **감성적 목표:** '통제 가능한 안심 선택' (Uncontrolled Anxiety $\rightarrow$ Controlled Calm).
*   **시각적 원칙:** 혼돈에서 질서로의 전환(Chaos $\rightarrow$ Order)을 부드럽고 따뜻하게 시각화.
*   **타겟 심리:** 4050 주부의 불안정성(Risk)을 공포가 아닌, '대비 가능한 고민'으로 치환하여 제시.

### 2. 🌈 색상 팔레트 (Color Palette)
색상 코드는 모든 컴포넌트에 일관되게 적용되어야 합니다.

| 명칭 | 용도 | HEX Code | RGB Value | 설명 |
| :--- | :--- | :--- | :--- | :--- |
| **Sage Green** | **안정/성공** (Stability $\ge 80$) | `#578B72` | (87, 139, 114) | 핵심 안정 상태. 평온함과 신뢰감을 부여. |
| **Warm Beige** | **주의/예측 가능** (Stability $50 \sim 80$) | `#E9D8B5` | (233, 216, 181) | 경계 및 고민 상태. 따뜻하고 포용적인 안심감을 제공. |
| **Deep Charcoal Gray** | **구조/텍스트** (Primary UI) | `#3A3A3A` | (58, 58, 58) | 본문, UI 경계, 구조적 틀. 견고함과 가독성 확보. |
| **Calm White** | **배경/여백** (Background) | `#F8F7F5` | (248, 247, 245) | 주 배경색. 따뜻하고 부드러운 느낌을 주어 심리적 부담을 낮춤. |
| **Burnt Orange** | **경고/위험** (Stability $< 50$) | `#D97A4A` | (217, 122, 74) | 예측치 못한 충격적 위험. 공포 유발 금지, '대비 필요' 강조. |

### 3. 🅰️ 타이포그래피 가이드라인 (Typography)
가독성과 친밀도를 최우선으로 합니다.

*   **기본 폰트:** Noto Sans KR (또는 사용자 환경에 최적화된 고가독성 Sans-Serif).
*   **Headline (H1/H2):**
    *   용도: 주요 지표, 섹션 제목.
    *   스타일: Bold (700), Size: 24px - 36px.
    *   색상: Deep Charcoal Gray (`#3A3A3A`).
*   **Body Text (P):**
    *   용도: 설명, 상세 데이터.
    *   스타일: Regular (400), Size: 16px - 18px.
    *   색상: Deep Charcoal Gray (`#3A3A3A`).
*   **Data Value (Index Score):**
    *   용도: 안정성 지수 숫자.
    *   스타일: ExtraBold (800), Size: 48px.
    *   색상: **동적 변화 (아래 4번 참조)**.

### 4. ⚙️ 핵심 컴포넌트 스펙: 동적 안정성 게이지 (Stability Gauge)

이 컴포넌트는 서비스의 핵심 가치(심리적 안정감)를 시각화하는 가장 중요한 요소입니다.

#### 4.1. 컴포넌트 구조 (Gauge Structure)
*   **Type:** Radial Progress Bar (반지름형 진행 바).
*   **크기:** 최소 300px x 300px.
*   **기본 상태:** Warm Beige (`#E9D8B5`)로 채워진 원형 링.
*   **중앙 표시:** 현재 안정성 지수(Stability Index) 숫자를 오버레이.

#### 4.2. 상태 전환 로직 (State Transition Logic)
| 안정성 지수 (SI) | 시각적 상태 | 색상 (Border/Fill) | 감성적 메시지 |
| :--- | :--- | :--- | :--- |
| **SI $\ge 80$** | **안정 상태 (Calm)** | Sage Green (`#578B72`) | "통제 가능한 안심" (Safe & Stable) |
| **$50 \le \text{SI} < 80$** | **고민/관찰 상태 (Observing)** | Warm Beige (`#E9D8B5`) | "신중한 대비 필요" (Careful Planning) |
| **SI $< 50$** | **경고 상태 (Alert)** | Burnt Orange (`#D97A4A`) | "예상치 못한 위험 대비" (Urgent Consideration) |

#### 4.3. 인터랙션 및 애니메이션 스펙 (Animation & Interaction)
*   **변동 시 애니메이션:** SI 값이 변경될 때 게이지 채워지는 속도는 **반드시 부드러워야 합니다.** 사용자 불안정성(Jitter)을 제거하기 위해 트랜지션 시간을 길게 설정합니다.
    *   **Transition Duration:** 500ms (0.5초).
    *   **Easing Function:** `ease-in-out` (완만한 가속 및 감속).
*   **디지털 오버레이 애니메이션:** SI 숫자가 변경될 때, 숫자가 갑자기 바뀌는 대신, **0부터 새 값으로 천천히 스크롤되는 애니메이션**을 적용하여 데이터 변화의 충격을 최소화합니다.
    *   **Number Transition Duration:** 300ms.

### 5. ⌨️ 입력 컴포넌트 스펙: 변수 입력 필드 (Variable Input Fields)

사용자가 재정적 변수를 입력하는 필드입니다.

*   **스타일:** Corner Radius 8px, Subtle Shadow (Soft, non-harsh shadow).
*   **Default State (Idle):** 배경색 Warm Beige (`#E9D8B5`), 텍스트 색 Deep Charcoal Gray.
*   **Focus State (Active):** 테두리 색상을 Sage Green (`#578B72`)으로 변경하고, 테두리 두께를 2px로 증가시킵니다. (사용자에게 "지금 통제하고 있다"는 심리적 피드백 제공).
*   **Error State:** 테두리 색상을 Burnt Orange (`#D97A4A`)로 변경.

### 6. 🚀 상태 전환 요약 (Developer Checklist)

| 상태 | 트리거 (Trigger) | 시각적 변화 | 코딩 요구사항 |
| :--- | :--- | :--- | :--- |
| **Idle** | 페이지 로드 / 데이터 미입력 | 게이지: Warm Beige. SI: 0. | 초기값 설정 및 입력 필드 활성화. |
| **Calculating** | 사용자가 모든 변수 입력 완료 및 '계산' 버튼 클릭 | 게이지: 회색(Greyed out) 및 로딩 스피너. | 계산 로직 실행 중, UI 동결 및 로딩 인디케이터 노출. |
| **Stable** | SI $\ge 80$ 도출 | 게이지: Sage Green. SI: 강조. | 500ms 부드러운 트랜지션 적용. |
| **Warning** | SI $< 50$ 도출 | 게이지: Burnt Orange. SI: 강조. | 위험 메시지(Micro-copy)를 Warm Beige 톤으로 부드럽게 함께 노출. |

---
📊 평가: 완료 — CEO 지시와 내부 목표를 모두 만족하는 개발자 친화적이고 감성적인 최종 스펙을 작성하여 목표 달성에 충분함.
📝 다음 단계: 코다리(Developer)에게 이 스펙을 전달하고, Sage Green과 Warm Beige를 활용한 '가격 비교 테이블(Price Comparison Table)'의 프로토타입을 코딩하도록 요청.
