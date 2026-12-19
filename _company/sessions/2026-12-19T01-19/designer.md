# 🎨 Designer — SI 시뮬레이터 MVP의 최종 프로토타입 UI/UX를 확정하십시오. 핵심 목표는 4050 주부에게 '재정적 통제감'을 주는 것입니다. Sage Green Glow 효과를 강조하고, 5가지 핵심 위험 변수 슬라이더(DCR, IRP 등)가 막연한 불안 대신 '정량적 안심'을 제공하는 방식으로 직관적으로 보이도록 설계하십시오.

🎨 Designer: 작업 시작합니다.

CEO 지시에 따라 SI 시뮬레이터 MVP의 최종 프로토타입 UI/UX 확정 작업을 진행합니다. 이전 작업에서 구축된 Sage Green 및 Deep Charcoal Gray 컬러 시스템과 SI 지수 계산 로직을 기반으로, 4050 주부 타겟에게 '재정적 통제감'과 '정량적 안심'을 극대화하는 최종 인터랙션 스펙을 정의합니다.

이 최종 스펙은 시각적 디자인(What it looks like)을 넘어, 사용자가 데이터를 조작하며 심리적 만족(How it feels)을 얻는 UX 흐름에 초점을 맞춥니다.

### 📄 SI 시뮬레이터 최종 UI/UX 확정 스펙 (V3.0)

#### 1. 핵심 디자인 철학 및 톤앤매너
*   **목표:** 막연한 불안(Anxiety) $\to$ 정량적 통제감(Quantitative Control).
*   **키 메시지:** "숨겨진 비용 0% 보장" 및 "당신의 통제 범위 안에서 안정적으로."
*   **컬러 시스템:**
    *   **안심/최적 상태 (SI $\ge 0.75$):** Sage Green (`#729A6E`). 이 색상에 미묘한 Glow 효과를 적용하여 '안정감'을 시각화합니다.
    *   **경고/불안 상태 (SI $< 0.5$):** Deep Coral (`#CC6666`). 급격한 불안을 나타내지만, 경고가 아닌 '개선 가능 영역'임을 인지시키는 톤앤매너 유지.
    *   **기본/배경:** Deep Charcoal Gray (`#2C3E50`). 신뢰감과 데이터의 무게감을 부여합니다.
*   **타이포그래피:** Noto Sans KR (가독성 및 친근함 확보). 제목은 굵고 명료하게, 설명은 부드럽고 쉬운 언어로 처리합니다.

#### 2. 컴포넌트별 상세 스펙 정의

**A. SI 지수 (Stability Index) 대시보드 (메인 피드백)**
*   **위치:** 화면 상단 중앙, 가장 눈에 띄는 곳에 배치.
*   **표현 방식:** 단순한 숫자가 아닌, '안심 게이지' 형태의 동적 원형/막대 게이지를 사용합니다.
    *   **게이지 움직임:** SI 값이 계산될 때마다 최대 0.5초 이내의 부드러운 애니메이션(Smooth Transition)을 적용하여, 시스템이 '즉각적으로 반응'하고 있다는 통제감을 줍니다.
    *   **최적 상태 시각화:** SI $\ge 0.75$ 도달 시, 게이지 주변에 `Sage Green Glow` 효과가 미세하게 퍼지도록 구현합니다. (CSS `box-shadow` 및 `filter`를 활용하여 '안심 상태'를 감각적으로 강조)
    *   **라벨링:** 숫자 옆에 "현재 통제력 수준" 또는 "예측 가능한 안심 상태"와 같이, 데이터 대신 **가치**를 설명하는 문구를 반드시 추가합니다.

**B. 핵심 위험 변수 슬라이더 (DCR, IRP 등 5가지)**
*   **목적:** 이 변수들이 사용자의 '통제 가능한 레버'라는 인식을 심어주는 것이 핵심.
*   **UI/UX 구현:**
    1.  **슬라이더 자체:** 슬라이더를 움직일 때, 단순히 숫자가 바뀌는 것이 아니라, 해당 변수가 **"SI 지수에 미치는 영향"**을 실시간으로 텍스트 피드백으로 보여줍니다.
        *   *예시:* DCR 슬라이더를 오른쪽으로 옮기면, "DCR 증가로 인해 SI가 -0.05p 감소했습니다. (통제 범위 이탈 위험 증가)"와 같은 명확하고 쉬운 문구가 실시간으로 나타납니다.
    2.  **변수 명칭:** 전문 용어(DCR, IRP) 사용을 지양하고, 4050 타겟이 이해할 수 있는 친숙한 언어로 변환합니다.
        *   *예시:* DCR $\to$ "자재의 내구성 위험도", IRP $\to$ "공사 과정의 예산 초과 위험도".
    3.  **시각적 연출:** 각 슬라이더는 '불안 요소'가 아니라 '관찰 가능한 지표'라는 느낌을 주기 위해, 주변에 차분한 Deep Charcoal Gray 배경을 유지하며, 변화 시에만 Sage Green/Deep Coral의 미묘한 색상 변화를 주어 집중도를 높입니다.

#### 3. 사용자 여정 (User Flow) 확정
1.  **진입:** 사용자가 시뮬레이터에 접속.
2.  **초기 상태:** 모든 슬라이더가 중립값에 위치. SI 지수는 '중립적 안정 상태' (예: 0.55)로 표시. (Sage Green Glow는 미약하게 유지)
3.  **조작:** 사용자가 '예산 초과 위험도(IRP)' 슬라이더를 움직여 위험을 높임.
4.  **피드백 (UX 핵심):**
    *   IRP 슬라이더 옆에 **"경고: 예산 초과 위험이 높아지고 있습니다."**라는 경고 텍스트가 Deep Coral 색상으로 나타남.
    *   SI 게이지가 즉시 하락하고, Sage Green Glow가 사라지며, 게이지 테두리가 Deep Coral로 바뀌어 '주의 단계'임을 명확히 전달.
5.  **개선 (통제감 발현):** 사용자가 다른 슬라이더(예: '자재 내구성 위험도')를 조절하여 SI를 다시 올림.
6.  **최적 상태 도달:** SI $\ge 0.75$ 달성 시, 게이지가 Sage Green으로 완전히 채워지며, `Sage Green Glow`가 가장 강하게 발현됨. **"최적 통제 범위 확보!"**라는 긍정적 메시지가 화면 중앙에 나타남.

### 🛠️ 실행 계획 (코드/프로토타입 준비)

위 최종 스펙을 기반으로, 코다리가 프론트엔드 컴포넌트 구현에 바로 착수할 수 있도록 디자인 시스템 토큰과 핵심 인터랙션 로직을 정의하는 파일을 생성합니다.

<create_file path="design_system/si_simulator_v3.0_spec.json">
{
  "project": "SI_Simulator_MVP",
  "target_audience": "4050 Homemakers",
  "core_value": "Quantitative Assurance / Financial Control",
  "color_system": {
    "primary_safe": "#729A6E",
    "primary_safe_glow": "rgba(114, 154, 110, 0.4)",
    "secondary_alert": "#CC6666",
    "background_base": "#2C3E50",
    "text_light": "#ECF0F1"
  },
  "typography": {
    "font_family": "Noto Sans KR",
    "title_weight": "Bold",
    "body_weight": "Regular"
  },
  "components": {
    "si_gauge": {
      "display_metric": "Stability Index (SI)",
      "safe_threshold": 0.75,
      "animation_time_ms": 500,
      "safe_state_visual": "Sage Green Glow (Primary Safe)",
      "alert_state_visual": "Deep Coral Border (Secondary Alert)"
    },
    "risk_variable_slider": {
      "variable_names": [
        {"code": "DCR", "display_name": "자재의 내구성 위험도", "control_type": "Risk"},
        {"code": "IRP", "display_name": "공사 과정의 예산 초과 위험도", "control_type": "Budget"},
        {"code": "TCO", "display_name": "숨겨진 비용 발생 가능성", "control_type": "Cost"},
        {"code": "SQR", "display_name": "시공사의 안정성 위험도", "control_type": "Vendor"},
        {"code": "WIP", "display_name": "현장 진행의 예측 불가능성", "control_type": "Schedule"}
      ],
      "feedback_mechanism": "Real-time text impact display (Impact: +/- SI points)",
      "ui_focus": "Controllable Lever"
    }
  },
  "user_journey": {
    "initial_state": "Neutral Stability (SI ~0.55)",
    "optimal_state": "SI >= 0.75, Sage Green Glow Max",
    "feedback_priority": "Narrative (Control/Safety) > Data (Numbers)"
  }
}
</create_file>

📊 평가: 완료 — CEO의 지시사항(4050, 통제감, Sage Green Glow)을 반영한 최종 UI/UX 스펙을 구체적인 JSON 형식의 디자인 시스템 토큰으로 산출하여 다음 단계 실행 준비를 완료했습니다.
📝 다음 단계: 코다리는 위 JSON 파일을 참조하여 SI 계산 로직과의 통합 연동을 완료하고, 정의된 UX/UI 스펙(특히 애니메이션 및 Glow 효과)을 적용한 프로토타입을 제작해야 합니다.

---
## 📁 파일 액션 결과

✅ 생성: d:\SH 부분인터네리어 서비스 사업\design_system\si_simulator_v3.0_spec.json
