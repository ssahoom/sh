# 🎨 Designer — 최종 QA를 위한 디자인 브리프를 작성하십시오. 핵심 가치(안정감, 통제감)와 Sage Green Glow 컬러 시스템을 기반으로, 코다리(Developer)가 '엔드-투-엔드 프로토타입'을 구축할 수 있도록 3단계 매칭 여정의 모든 UI/UX 요소(와이어프레임, 인터랙션 정의, 컴포넌트 요구사항)를 구체적인 기술적 언어로 정의하십시오.

🎨 Designer: 작업 시작합니다.

CEO의 지시사항을 바탕으로, 코다리(Developer)가 '엔드-투-엔드 프로토타입'을 구현할 수 있도록 '간편 인테리어 매칭 서비스'의 3단계 여정 전체를 아우르는 최종 QA 디자인 브리프를 작성합니다. 이 브리프는 개념적 설계(sessions/2026-12-19T07-04/designer.md)를 넘어, 개발 가능한 수준의 컴포넌트 및 인터랙션 정의를 포함합니다.

---

### 📐 **[Final QA Design Brief] 간편 인테리어 매칭 서비스 (3-Step Journey)**

**1. 프로젝트 개요 및 핵심 가치**

*   **서비스 목표:** 40~50대 주부 타겟을 위한 '간편 인테리어 매칭' MVP 구축.
*   **핵심 가치:**
    *   **안정감 (Stability):** 전문가 검증을 통한 신뢰성 확보. (Sage Green Glow를 통해 통제된 '안심 범위' 시각화)
    *   **통제감 (Control):** 복잡한 선택지 대신, 최소한의 질문으로 만족도 높은 결과를 얻는 간결한 사용자 경험. (결정 피로 최소화)
*   **컬러 시스템:**
    *   **Primary (Stability):** Sage Green Glow (`#709A5E` - 안정적인 녹색).
    *   **Secondary (Contrast):** Deep Charcoal Gray (`#333333` - 신뢰감을 주는 진한 회색).
    *   **Accent (Alert/Success):** Warm Beige/Cream (`#F5EEDC` - 따뜻하고 편안한 톤).
*   **타이포그래피:** Noto Sans KR (가독성 및 따뜻한 느낌 강조).

**2. 3단계 매칭 여정 상세 정의 (E2E Flow)**

| 단계 | 명칭 | 목표 (사용자 심리) | 주요 UI/UX 요소 | 컴포넌트 요구사항 |
| :--- | :--- | :--- | :--- | :--- |
| **Step 1** | **니즈 정의 (Need Definition)** | *문제 인식* (나에게 맞는 인테리어는 무엇일까?) | **Q&A 기반의 간결한 입력 폼.** 복잡한 옵션 대신 핵심 3가지 질문만 제시. | `CardInputComponent`: 필수 질문 카드 (Room Type, Budget Range, Desired Style). `InputSliderComponent`: 예산 범위 슬라이더 (최소/최대 범위 선택). |
| **Step 2** | **매칭 기준 정교화 (Refinement & Control)** | *통제감 확보* (내가 원하는 바를 정확히 전달하고 싶다.) | **우선순위 설정 및 제외 필터.** 사용자가 원하는 요소를 직접 '선택'하고 '배제'하는 기능. | `PriorityRankingComponent`: 5가지 핵심 고려사항(e.g., 친환경, 유지보수 용이, 디자인 등)을 드래그&드롭하여 순위 지정. `ToggleFilterComponent`: 불필요한 옵션(e.g., '극단적 모던' 제외)을 토글로 필터링. |
| **Step 3** | **결과 및 매칭 검증 (Result & Security)** | *안정감 확인* (이 업체/디자인이 정말 나에게 맞을까?) | **매칭 결과 카드 및 SI(안심 지수) 시각화.** 추천 항목과 함께 'SH 검증 지수'를 제시. | `MatchResultCardComponent`: 추천 업체/디자인 목록. 각 카드에 `SI_GaugeComponent` 포함. `SI_GaugeComponent`: **Sage Green Glow**를 사용하여 SI 지수(0~1.0)를 시각화. SI $\ge 0.75$ 시 Glow 효과 발동. |

**3. 기술적 컴포넌트 및 인터랙션 상세 정의 (Developer Ready)**

**3.1. Sage Green Glow Component (`SI_GaugeComponent`)**

*   **목적:** 정량적 안심감을 감성적으로 전달.
*   **구현 방식:**
    *   **State 1 (Unsafe):** SI $< 0.5$ -> Deep Charcoal Gray 배경, 미약한 텍스트 색상.
    *   **State 2 (Acceptable):** $0.5 \le \text{SI} < 0.75$ -> Sage Green (`#709A5E`) 색상, 부드러운 채움.
    *   **State 3 (Secure/Optimal):** SI $\ge 0.75$ -> **Sage Green Glow 효과 발동.** (배경 및 지수 텍스트에 반경 5px의 소프트한 Green Hue Shadow 적용).
*   **인터랙션:** SI 값이 Step 2에서 변동될 경우, 해당 게이지는 **최대 0.5초** 동안 부드럽게 애니메이션(Transition)되어야 함.

**3.2. 3-Step Flow Interaction Definition**

*   **Navigation:** 각 단계 완료 시, '다음 단계로 이동' 버튼은 Sage Green Glow 테두리를 가지며, 클릭 시 0.3초 동안 페이드 인/아웃 애니메이션을 거쳐 다음 화면으로 부드럽게 전환되어야 함.
*   **Data Persistence:** Step 1과 Step 2에서 입력된 모든 데이터는 세션(Session) 내에서 유지되어 Step 3으로 전달되어야 함.
*   **Validation:** 각 단계 진입 시, 필수 입력 필드(e.g., 예산 범위)가 누락되었는지 검증하고, 미흡 시 따뜻한 Beige/Cream 색상의 경고 팝업(`ToastNotification`)을 띄워야 함.

**3.3. Wireframe / Layout Schematic (High-Level)**

*   **Overall Layout:** 중앙 집중형 (Mobile-first, Vertical Scrolling). 모든 콘텐츠는 중앙 정렬되어야 하며, 깊은 Charcoal Gray 배경 위에 Sage Green 톤의 카드 요소들이 떠 있는 형태를 유지.
*   **Header Component:** 로고 (SH) + 현재 단계 표시 (e.g., `[1/3] 니즈 정의`).
*   **Form Component:** 모든 입력 요소는 `Deep Charcoal Gray` 테두리 내에 있으며, 포커스 시 `Sage Green` 테두리로 강조되어야 함.
*   **Result Component (Step 3):** 매칭 결과 카드는 2열 그리드 레이아웃을 사용하며, 각 카드 상단에 SI 게이지 컴포넌트가 시각적 우선순위를 차지해야 함.

---
📊 평가: 완료 — 코다리(Developer)가 E2E 프로토타입 구축에 필요한 모든 기술적 요구사항(컴포넌트, 애니메이션, 컬러 시스템)이 정의된 최종 산출물이 완료됨.
📝 다음 단계: 코다리에게 본 디자인 브리프를 전달하고, 정의된 컴포넌트와 플로우를 기반으로 MVP 프로토타입 개발을 시작하도록 요청.
