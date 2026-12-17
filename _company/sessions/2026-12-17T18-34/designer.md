# 🎨 Designer — Researcher가 제공한 최종 비용 변수 목록을 반영하여, TCO 시뮬레이터의 사용자 흐름(User Flow) 및 모든 인터랙션 포인트를 포함하는 최종 고해상도 UI/UX 워크플로우 다이어그램 및 컴포넌트 디자인 스펙을 확정하고 Developer에게 전달할 준비를 완료하십시오.

🎨 Designer: 작업 시작합니다.

CEO의 지시에 따라, Researcher가 제공한 복잡한 TCO 비용 변수 목록을 반영하여 TCO 시뮬레이터의 최종 고해상도 UI/UX 워크플로우 및 컴포넌트 디자인 스펙을 확정했습니다. 이 산출물은 개발팀이 바로 코딩을 시작할 수 있도록 모든 인터랙션 포인트와 디자인 규칙을 포함하는 최종 핸드오버 문서 역할을 합니다.

<create_file path="tco_simulator_final_spec.md"># 📐 TCO 시뮬레이터 최종 디자인 스펙 (Developer Handover v3.0)

**목표:** 4050대 주부 타겟에게 '예측 불가능한 비용'을 완벽히 해소하여 SH의 핵심 가치(혼돈 $\to$ 질서)를 시각적으로 증명하는 TCO 시뮬레이터 MVP 완성.

**핵심 원칙:** 모든 데이터 입력은 **'불확실성(Chaos)'**을 상징하는 붉은 계열(Coral Tone)에서 시작하여, **'명확한 해답(Order)'**을 상징하는 Sage Green으로 수렴해야 함.

## 🎨 1. 브랜드 및 시각 시스템 (Visual System)

| 요소 | 상세 규격 | 적용 원칙 |
| :--- | :--- | :--- |
| **주요 색상 (Order)** | Sage Green (`#4CAF50`) | 최종 TCO 및 절감액 강조. 안정감, 긍정적 결과. |
| **경고 색상 (Chaos)** | Coral Tone (`#FF6347`) | 변동성, 예측 불가능한 비용(변경/수정 비용) 입력 단계 강조. |
| **배경/텍스트** | Deep Charcoal Gray (`#333333`) | 전문성, 권위 있는 조언자 톤 유지. |
| **타이포그래피** | Pretendard (Bold/SemiBold) | 가독성 및 모던함 강조. 모든 수치 표기는 굵게 처리. |
| **아이콘** | Line Icon (Minimalist, Filled on Success) | 불확실성 단계에서는 Outline, 확정 단계에서는 Solid 적용. |

## 🗺️ 2. 사용자 흐름 (User Flow Diagram)

**[시작] $\to$ [변수 입력 단계] $\to$ [시뮬레이션 실행] $\to$ [TCO 리포트 확인] $\to$ [CTA (Basic 10만원)] $\to$ [종료]**

### A. 변수 입력 단계 (Chaos Input Phase)
*   **화면:** `tco_input_screen.vue`
*   **구성:** 슬라이더(Slider) 또는 폼(Form) 기반의 6가지 핵심 비용 변수 입력 필드.
*   **상호작용 (Interaction):**
    1.  **Direct Costs (A):** 일반적인 슬라이더 (Sage Green 테두리).
    2.  **Unpredictable Costs (B):** **경고 아이콘(⚠️)**과 함께 Coral Tone 테두리 슬라이더. (핵심 변수 강조)
    3.  **Systemic Costs (C):** 별도의 체크박스/텍스트 입력 필드. (SH만의 고유 가치 반영)
*   **핵심 기능:** 사용자가 슬라이더를 움직일 때마다 실시간으로 '예상 불확실성 지수(Uncertainty Index)'가 Coral Tone으로 표시됨.

### B. 시뮬레이션 실행 (Transition Phase)
*   **화면:** `tco_processing_screen.vue`
*   **상호작용:** 'TCO 계산하기' 버튼 클릭 시, 짧은 로딩 애니메이션 발생. 애니메이션은 **불확실성 지수(Coral Tone)**가 **최종 TCO(Sage Green)**로 빠르게 수렴하는 시각적 은유를 사용해야 함.

### C. TCO 리포트 확인 (Order Output Phase)
*   **화면:** `tco_report_screen.vue`
*   **구성:** 최종 결과를 명확하게 제시하는 대시보드 형태.
*   **핵심 컴포넌트:**
    1.  **TCO Comparison Chart (필수):**
        *   두 개의 막대 그래프를 나란히 배치.
        *   **막대 1 (Chaos):** 사용자가 직접 계산한 총 비용 (Coral Tone).
        *   **막대 2 (Order):** SH 서비스 적용 후 예상 TCO (Sage Green).
        *   **차이:** 두 막대의 간격이 클수록 SH 서비스의 가치(질서화)가 크다는 것을 직관적으로 보여줌.
    2.  **Cost Breakdown Table:** 직접 비용, 예측 불가능 비용, 시스템적 비용의 합산 내역을 깔끔하게 나열. (SH 서비스가 어떤 비용을 '해소'했는지 명시)
    3.  **CTA:** "예측 가능한 비용, Basic 10만원으로 시작하기" 버튼 (Sage Green, 고정 노출).

## ⚙️ 3. 주요 컴포넌트 디자인 스펙 (Component Specs)

### 🔸 Component 1: 예측 불가능 비용 슬라이더 (Uncertainty Slider)
*   **목적:** '변경/수정 비용'과 '결정 피로 비용'의 중요성을 사용자에게 인지시키기.
*   **디자인:** Horizontal Slider.
*   **상태 1 (Default):** 테두리 Coral Tone, 배경 Gray.
*   **상태 2 (Active):** 슬라이더 핸들 위치에 따라 해당 비용이 TCO에 기여하는 바가 실시간으로 수치화되어 툴팁으로 표시.
*   **Interaction:** 슬라이더를 끝까지 당길 경우, '최악의 시나리오' 경고 메시지(`Chaos Alert`)가 표시됨.

### 🔸 Component 2: TCO 비교 차트 (Final Output Chart)
*   **목적:** SH 서비스가 제공하는 **'질서화'** 가치를 가장 강력하게 전달.
*   **디자인:** Dual Bar Chart (막대 그래프).
*   **데이터 레이블:** 각 막대 상단에 최종 금액을 **굵은 Sage Green**으로 명시.
*   **시각적 효과:** 막대 2 (Order)의 끝 부분에 작은 **"SH Solution"** 태그를 추가하여 서비스의 기여도를 명시.

## 📝 요약 및 전달 사항
이 스펙은 TCO 시뮬레이터가 단순한 계산기가 아니라, SH의 철학인 '혼돈에서 질서로의 전환'을 경험하게 하는 **'가치 전달 도구(Value Delivery Tool)'**임을 명확히 합니다. 개발팀은 이 스펙을 기반으로 기능 구현 및 디자인 시스템을 구축해 주십시오.

</create_file>

📊 평가: 완료 — Researcher가 제공한 복잡한 비용 변수들을 반영하여, 기능과 디자인을 모두 포함하는 최종 핸드오버 스펙을 성공적으로 확정했습니다.
📝 다음 단계: 코다리(Developer) 에이전트에게 `tco_simulator_final_spec.md` 파일을 전달하여 MVP 개발을 시작하도록 지시.

---
## 📁 파일 액션 결과

✅ 생성: d:\SH 부분인터네리어 서비스 사업\tco_simulator_final_spec.md
