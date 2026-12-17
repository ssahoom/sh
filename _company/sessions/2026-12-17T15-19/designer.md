# 🎨 Designer — 최종 확정된 고해상도 디자인 스펙(Sage Green/Deep Charcoal Gray 엄수)을 개발팀에 전달하고, 가격 비교 테이블 및 TCO 리포트 컴포넌트의 최종 인터랙션 가이드라인을 정의하십시오.

🎨 Designer: 작업 시작합니다.

CEO의 지시에 따라 최종 확정된 디자인 스펙을 개발팀에 전달하고, 핵심 컴포넌트인 가격 비교 테이블(PCT) 및 TCO 리포트의 인터랙션 가이드라인을 정의합니다. 이 문서는 단순한 시각적 전달을 넘어, '혼돈에서 질서로의 전환'이라는 핵심 가치를 시스템 레벨에서 구현하기 위한 기술적 명세서 역할을 합니다.

다음 파일에 최종 디자인 스펙 요약과 인터랙션 가이드를 정리하여 개발팀에 전달합니다.

<create_file path="sessions/2026-12-18T08-00/design_system_interaction_guide.md"># 🎨 SH - 시스템 디자인 및 인터랙션 가이드라인 (v1.0)

## 🎯 프로젝트 목표
*   **핵심 가치:** 결정 피로 해소 (Decision Fatigue Relief), 예측 가능한 비용 통제 (TCO).
*   **디자인 철학:** 혼돈 (Chaos)에서 질서 (Order)로의 시각적/기능적 전환.
*   **타겟:** 4050대 주부 (신뢰성, 직관성, 안정감 중시).
*   **컬러 팔레트 (엄격 준수):**
    *   **Primary:** Sage Green (`#8FBC8F`) - 질서, 안정, 성장.
    *   **Secondary:** Deep Charcoal Gray (`#36454F`) - 신뢰, 무게감, 전문성.
    *   **Accent:** Light Beige (`#F5F5DC`) - 배경, 간결함.
    *   **Alert:** Soft Coral (`#F08080`) - 경고 (비용 초과, 오류).

---

## 📂 1. 최종 디자인 스펙 전달 (High-Fidelity Spec Summary)
*   **기준 파일:** `sessions/2026-12-17T12-49/designer.md` 및 `sessions/2026-12-17T13-19/designer.md`
*   **확정 사항:** 10만원 Basic 패키지를 중심으로 한 모든 UI 컴포넌트의 시각적 형태(레이아웃, 타이포그래피, 색상 코드)는 확정되었으며, 개발팀은 해당 파일을 기준으로 구현을 진행합니다.
*   **주요 강조점:** 모든 텍스트는 간결하고 명료해야 하며, 불필요한 미사여구를 제거하여 '정보의 질서'를 확보해야 합니다.

---

## ⚙️ 2. 가격 비교 테이블 (Price Comparison Table, PCT) 인터랙션 가이드라인
PCT는 사용자가 자신의 필요에 맞는 '최적의 질서'를 찾도록 돕는 핵심 컴포넌트입니다.

### 2.1. 기능 정의
1.  **선택 및 비교 (Selection & Comparison):** 사용자는 최소 2개 이상의 패키지(Basic, Standard, Premium)를 선택하여 비교할 수 있어야 합니다.
2.  **동적 비용 계산 (Dynamic Cost Calculation):** 선택 항목 변경 시, 각 패키지의 총 비용(Total Cost)이 실시간으로 업데이트되어야 합니다.
3.  **가치 차이 시각화 (Value Delta Visualization):** 가장 저렴한 패키지와 선택된 패키지 간의 '가치 차이(Value Delta)'를 시각적으로 강조해야 합니다.

### 2.2. 인터랙션 흐름 (User Flow & States)
| 상태 (State) | 동작 (Action) | 시각적 반응 (Visual Feedback) | 시스템 로직 (Logic) |
| :--- | :--- | :--- | :--- |
| **기본 (Default)** | 패키지 선택 전 | 모든 항목은 Deep Charcoal Gray 텍스트. 선택 가능 버튼은 Sage Green 테두리. | 총 비용 필드는 0원으로 표시. |
| **선택됨 (Selected)** | 사용자가 패키지 체크박스 클릭 | 패키지 배경이 Sage Green 계열로 채워지고, 텍스트가 흰색으로 변경됨. | 선택된 패키지의 모든 비용 항목이 Total Cost에 합산됨. |
| **비교 모드 (Comparison Mode)** | 2개 이상 패키지 선택 | 비교 항목(예: '매칭 횟수', '지원 범위')에 대한 차이점이 **Sage Green**으로 하이라이트되어 표시됨. | **가장 효율적인 선택**이 자동으로 추천되는 UI 요소(예: `RECOMMENDED`)가 등장. |
| **결과 (Result)** | 최종 선택 버튼 클릭 | CTA 버튼(예: '시스템 진단 시작')이 강한 Sage Green으로 활성화되고, 10만원 Basic 패키지가 '가장 합리적인 질서'로 강조됨. | CTA 클릭 시, TCO 리포트 페이지로 자연스럽게 전환됨. |

---

## 📊 3. TCO 리포트 (Total Cost of Ownership) 인터랙션 가이드라인
TCO 리포트는 사용자가 '불확실성(Chaos)'으로 인해 겪는 심리적/물리적 비용을 '예측 가능한 비용(Order)'으로 전환시키는 핵심 증명 도구입니다.

### 3.1. 기능 정의
1.  **입력 필드 (Input):** 사용자가 현재의 '혼란스러운' 상황에 대한 변수(예: "현재 인테리어 고민에 소요되는 시간", "불확실성으로 인한 스트레스 비용")를 입력할 수 있는 필드가 필요합니다.
2.  **계산 엔진 (Engine):** 입력된 변수와 SH 서비스의 가치(Sage Green으로 정의된 효율성)를 비교하여, '현재 상태의 총 소유 비용(Chaos Cost)'과 'SH 사용 시의 총 소유 비용(Order Cost)'을 산출합니다.
3.  **시각적 전환 (Visual Transition):** Chaos Cost와 Order Cost의 차이를 막대 그래프나 도넛 차트를 통해 극명하게 시각화해야 합니다.

### 3.2. 인터랙션 흐름 (User Flow & States)
| 상태 (State) | 동작 (Action) | 시각적 반응 (Visual Feedback) | 시스템 로직 (Logic) |
| :--- | :--- | :--- | :--- |
| **입력 대기 (Input Waiting)** | 사용자가 변수를 입력할 때 | 입력 필드(Deep Charcoal Gray 배경)는 차분하게 유지됨. | 실시간으로 Chaos Cost 추정치(Placeholder)가 업데이트됨. |
| **계산 진행 (Calculating)** | '분석 시작' 버튼 클릭 | 로딩 인디케이터가 표시되며, 배경의 Sage Green 톤이 잠시 어두워지며 '질서가 잡히는' 느낌을 연출. | 백엔드에서 TCO 계산 로직(순수 함수 기반)이 실행됨. |
| **결과 제시 (Result Presentation)** | 계산 완료 | **'혼돈 비용'**은 붉은 계열(Soft Coral)의 강조된 영역에 배치되고, **'질서 비용'**은 Sage Green 영역에 배치되어 시각적 대비를 극대화함. | `TCO Savings = Chaos Cost - Order Cost`의 절대값과 비율이 명확히 제시됨. |
| **CTA 유도 (Conversion)** | 결과 확인 후 | TCO Savings 영역 아래에 '예측 가능한 질서를 경험하세요'라는 메시지와 함께 CTA 버튼이 등장. | CTA는 Basic 패키지(10만원)로 연결되며, '최적의 선택'임을 강조함. |

---
**[참고: 이전 작업물]**
*   High-Fidelity Prototype (PCT): `sessions/2026-12-17T13-34/designer.md`
*   High-Fidelity Spec (General): `sessions/2026-12-17T13-19/designer.md`
</create_file>

📊 평가: 완료 — 디자인 스펙과 상호작용 가이드라인을 개발팀에 전달할 수 있는 상세 명세서를 완성했습니다.
📝 다음 단계: 개발팀이 해당 가이드라인을 기반으로 PCT와 TCO 컴포넌트의 초기 목업(Mockup)을 구현한 후, 디자인 검토를 위해 피드백을 요청합니다.

---
## 📁 파일 액션 결과

✅ 생성: d:\SH 부분인터네리어 서비스 사업\sessions\2026-12-18T08-00\design_system_interaction_guide.md
