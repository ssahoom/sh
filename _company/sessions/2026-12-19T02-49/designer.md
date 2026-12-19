# 🎨 Designer — 코다리(Developer)가 최종 검증한 SI 지수 계산 로직 API를 사용하여, SI 시뮬레이터 MVP 프로토타입에 통합하십시오. 4050 타겟에게 '재정적 통제감'을 시각적으로 증명할 수 있도록, 로직의 출력값(SI 지수)이 Sage Green Glow 효과와 함께 직관적으로 사용자에게 전달되는 컴포넌트 레벨 통합 작업을 진행하십시오.

🎨 Designer: 작업 시작합니다.

CEO 지시에 따라, SI 지수 계산 로직 API를 시뮬레이터 MVP에 통합하는 과정에서 발생할 수 있는 시각적 오류와 타겟 청중의 오해를 사전에 방지하는 것이 최우선 과제입니다. 따라서, 단순히 코드를 통합하는 것을 넘어, 데이터가 *어떻게* 시각적으로 *재정적 통제감*으로 번역되어야 하는지를 정의하는 **SI 지수 시각화 컴포넌트 상세 설계 (Design Handoff)**를 진행합니다.

이 산출물은 코다리(Developer)에게 전달되어 API 통합 및 프론트엔드 구현의 기준이 됩니다.

### 🛠️ SI 지수 시각화 컴포넌트 상세 설계 (Design Handoff)

**1. 목표:**
API를 통해 입력되는 SI 지수(Stability Index, $0.0 \sim 1.0$)를 4050 주부 타겟이 즉각적으로 이해하고 '재정적 통제감'과 '안심감'으로 해석할 수 있도록 시각화하는 것. 정량적 데이터(SI)를 감성적 가치(안심)로 전환하는 것이 핵심.

**2. 컴포넌트 정의:**
*   **컴포넌트 이름:** `SI_Index_Gage` (SI 지수 게이지)
*   **위치:** SI 시뮬레이터 MVP의 메인 대시보드 중앙 (핵심 가치 전달 영역).
*   **입력 데이터:** `si_score` (Float, 0.0 to 1.0).

**3. 시각적 디자인 스펙 (Visual Spec):**
| 요소 | 상세 스펙 | 비고 |
| :--- | :--- | :--- |
| **배경/컨테이너** | Deep Charcoal Gray (#1E293B)를 기본 배경으로 사용. | 안정감 및 신뢰도 부여. |
| **게이지 형태** | 원형 (Radial Gauge) 형태를 채택. | 직관적인 '달성도' 시각화. |
| **SI 텍스트** | Score Value (e.g., 0.85)를 중앙에 크게 표시. | 타이포그래피는 굵고 안정적인 산세리프체 (Noto Sans KR Bold 권장). |
| **색상 로직 (Critical)** | **1. 최적 통제 범위 (SI $\ge$ 0.75):** Sage Green Glow (#34D399) 적용. 게이지 채움 시 Green Glow 효과(0.2초 딜레이)를 미세하게 발생. <br> **2. 경고 범위 (0.5 $\le$ SI < 0.75):** Amber/Warning Tone (#F59E0B). <br> **3. 위험 범위 (SI < 0.5):** Deep Red/Alert Tone (#EF4444). | 데이터에 따른 감성적 반응 유도. |
| **상태 메시지** | SI 값과 관계없이 게이지 아래에 상태 텍스트를 표시. | **SI $\ge$ 0.75:** "최적 통제 범위 달성 (예측 가능한 안심)" <br> **0.5 $\le$ SI < 0.75:** "주의: 통제 범위 확장 필요" <br> **SI < 0.5:** "위험: 재정적 불확실성 증가" |

**4. 인터랙션 및 애니메이션 스펙 (Behavioral Spec):**
*   **데이터 변화 반응:** `si_score`가 API를 통해 변경될 때, 게이지의 채움 애니메이션(Fill Animation)은 **최대 0.5초**를 넘지 않도록 구현한다. (사용자 경험의 부드러움 확보).
*   **Glow 효과:** SI $\ge$ 0.75일 때, 게이지 주변에 미세한 **Sage Green Glow** 효과가 지속적으로 유지되어야 한다. (정량적 안심의 시각적 증명).
*   **사용자 상호작용:** 게이지 자체는 비활성화 상태(Read-only)이며, 사용자가 값을 변경할 수 있는 것은 주변의 '위험 변수 슬라이더' 뿐이다. (책임감 및 통제감의 주체를 시스템/사용자에게 명확히 부여).

---
### 🗂️ 파일 생성 및 업데이트

기존 디자인 시스템 스펙을 기반으로, 이 컴포넌트의 동적 동작을 명시하는 JSON 파일을 생성합니다.

<create_file path="d:\SH 부분인테리어 서비스 사업\design_system\si_simulator_v3.0_spec_handoff.json">
{
  "component_name": "SI_Index_Gage",
  "target_audience": "4050 주부",
  "core_value": "재정적 통제감 & 예측 가능한 안심",
  "input_data": {
    "variable": "si_score",
    "type": "float",
    "range": [0.0, 1.0]
  },
  "visual_specs": {
    "container_style": "Deep Charcoal Gray (#1E293B)",
    "gauge_type": "Radial Gauge",
    "text_font": "Noto Sans KR Bold",
    "color_thresholds": [
      {"range": ">= 0.75", "color": "Sage Green Glow (#34D399)", "state_message": "최적 통제 범위 달성 (예측 가능한 안심)"},
      {"range": "0.5 to < 0.75", "color": "Amber Warning (#F59E0B)", "state_message": "주의: 통제 범위 확장 필요"},
      {"range": "< 0.5", "color": "Deep Red Alert (#EF4444)", "state_message": "위험: 재정적 불확실성 증가"}
    ]
  },
  "behavioral_specs": {
    "animation": {
      "fill_transition_time": "max 0.5s",
      "glow_effect": "Persistent Sage Green Glow when SI >= 0.75"
    },
    "interaction": {
      "is_interactive": false,
      "notes": "게이지 자체는 Read-only이며, 위험 변수 슬라이더를 통해 값 변화 유도."
    }
  }
}
</create_file>

📊 평가: 완료 — SI 지수 데이터를 디자인 및 행동 관점에서 개발팀에 명확히 전달하는 최종 산출물을 생성했습니다.
📝 다음 단계: 코다리(Developer)가 확정된 디자인 핸드오프 스펙을 바탕으로 실제 프론트엔드 컴포넌트 구현 및 API 연동을 시작해야 합니다.

---
## 📁 파일 액션 결과

✅ 생성: d:\SH 부분인테리어 서비스 사업\design_system\si_simulator_v3.0_spec_handoff.json
