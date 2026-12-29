# 🎨 Designer — Researcher가 정의한 핵심 지표 및 데이터 포인트를 기반으로, '예측 가능성/통제감'을 시각적으로 전달할 수 있는 SI Index Gauge 컴포넌트의 와이어프레임 및 디자인 목업 브리프를 작성하십시오. 핵심 목표는 복잡한 데이터를 '결정 단순화'로 인식하게 만드는 것이며, Deep Navy와 Soft Mint 계열을 활용하여 심리적 안정감을 극대화해야 합니다.

🎨 Designer: 작업 시작합니다.

CEO 지시사항에 따라, Researcher가 정의한 KPI(의사결정 만족도, 예산 초과 경고 무시율 등)를 '정신적 통제감'이라는 단일 개념으로 압축하여 시각화하는 **SI Index Gauge Component**의 와이어프레임 및 디자인 목업 브리프를 작성했습니다.

이 컴포넌트의 목적은 복잡한 데이터를 '결정의 안정성'이라는 단순하고 심리적인 가치로 변환하여, 사용자가 서비스에 진입하는 순간부터 '불안 해소'를 경험하게 만드는 것입니다.

---

### 📐 SI Index Gauge Component: 와이어프레임 컨셉 (Low Fidelity)

**[컴포넌트 이름]** Predictability Index (PI) Gauge
**[목표]** 사용자가 현재 결정 과정의 안정성을 직관적으로 파악하게 한다.
**[레이아웃 구조]**

1.  **[Header Area]** (Top, 100% Width): Index Title & Subtext
    *   *Label:* 예측 가능성 지수 (Predictability Index)
    *   *Subtext:* 현재 결정의 통제 수준을 보여줍니다.
2.  **[Gauge Area]** (Center, 60% Width): Main Visual Meter
    *   *Type:* 다이얼 또는 원형 게이지 (Radial Gauge) 형태.
    *   *Function:* 0 (Chaos/불안)에서 100 (Clarity/통제)까지의 연속적 값 표시.
    *   *Key Element:* 게이지 바늘/색상이 안정적인 'Mint' 영역으로 이동하는 시각적 여정 강조.
3.  **[Value Display]** (Center, Below Gauge): Current Score & State
    *   *Value:* 현재 PI 점수 (예: 87점)
    *   *State:* 현재 상태 텍스트 (예: ✅ 안정적 통제 / ⚠️ 주의 필요)
4.  **[Detail Log]** (Bottom, 100% Width): Supporting Data Callouts (선택적/Tooltip)
    *   *Items:* DDS, ACT, Budget Warning Ignore Rate 등 핵심 KPI의 간략한 상태 표시 (예: DDS: 9/10 | ACT: 30% 절감)

---

### 🎨 SI Index Gauge Component: 디자인 목업 브리프 (High Fidelity)

**[디자인 목표]** 심리적 안정감 극대화 및 데이터 단순화 (Mental Liberation UI)
**[주요 컬러 팔레트]**

| 명칭 | Hex Code | 용도 | 심리적 효과 |
| :--- | :--- | :--- | :--- |
| **Deep Navy** (메인 배경/테두리) | `#0A1931` | 배경, 프레임, 텍스트의 기본 색상. | 신뢰, 안정, 전문성 (Control) |
| **Soft Mint** (Clarity/최적) | `#82C8B3` | 게이지의 목표 영역, 최적 점수 표시. | 평온, 해방, 긍정적 안정감 (Clarity) |
| **Terracotta Red** (Chaos/최악) | `#D2691E` | 게이지의 위험 영역, 불안 상태 점수 표시. | 경고, 주의, 긴장 (Chaos) |
| **Light Gray** (중립/보조) | `#C8D4E1` | 텍스트, 미세한 보조선. | 중립, 부드러움 |

**[타이포그래피 지침]**

*   **Font Family:** Noto Sans KR (혹은 유사한 산세리프 계열)
*   **Hierarchy:**
    *   **PI Score (Value Display):** Bold, 32pt. Deep Navy. (가장 강조)
    *   **Gauge Label (Header):** Medium, 18pt. Light Gray.
    *   **State Text (Value Display):** Semi-Bold, 16pt. Soft Mint (긍정적일 때).

**[세부 디자인 가이드라인]**

1.  **게이지 형태 및 애니메이션:**
    *   **형태:** 완벽한 원형 게이지 (Radial Meter).
    *   **동작:** PI 점수가 업데이트될 때, 바늘/색상이 **급격하게 움직이지 않고** 부드럽고 느린 가속도(Easing)를 가지며 'Mint' 영역으로 자연스럽게 미끄러지듯 이동해야 합니다. (이는 '결정의 통제력'이 시스템적으로 확보되고 있음을 시각적으로 전달).
    *   **색상 구역 분할:** 게이지 원은 다음 3가지 영역으로 명확하게 분할됩니다.
        *   0 ~ 30: Terracotta Red (Chaos/위험)
        *   31 ~ 75: Light Gray/Deep Navy Mix (Caution/변동)
        *   76 ~ 100: Soft Mint (Clarity/통제)
2.  **State Indication:**
    *   PI 점수가 76점 이상일 경우, 메인 Score 옆에 Soft Mint 컬러의 작은 체크마크(✅) 아이콘을 배치하여 '통제 상태'를 명시적으로 확인시켜줍니다.
    *   PI 점수가 30점 이하일 경우, Terracotta Red 컬러의 느낌표(⚠️) 아이콘을 배치합니다.
3.  **모바일 최적화:**
    *   모바일 환경에서는 원형 게이지 대신, 텍스트와 게이지 바(Progress Bar)를 수직으로 쌓는 형태로 전환하되, '바'의 색상 변화(Red $\to$ Mint)는 유지하여 시각적 경험을 손실하지 않도록 합니다.

---
📊 평가: 완료 — SI Index Gauge 컴포넌트의 기능적 와이어프레임과 심리적 안정감을 극대화하는 디자인 목업 브리프를 구체적인 컬러 코드와 지침으로 완성했습니다.
📝 다음 단계: 코다리에게 이 디자인 시스템 가이드(PI Gauge)를 기반으로 프로토타입을 제작하도록 요청하거나, 다른 핵심 UI 컴포넌트(예: Transparency Log 뷰)에 대한 디자인 브리프를 작성합니다.
