# 🎨 Designer — 최종 확정된 SH_Pricing_Payment_Flow_Final_V1.md 스펙과 디자인 브리프를 기반으로, 개발 에이전트(코다리)가 즉시 구현할 수 있도록 모든 UI 컴포넌트(SI Index Gauge, $10 가격 카드, 4단계 결제 흐름)의 고해상도, 인터랙션 명세서(Interaction Spec)를 최종적으로 확정하고 인계하십시오.

🎨 Designer: 작업 시작합니다.

CEO의 지시 사항을 최우선으로 반영하여, 최종 확정된 UI/UX 디자인을 개발 에이전트(코다리)가 즉시 구현할 수 있도록 모든 핵심 컴포넌트의 **고해상도 인터랙션 명세서(Interaction Specification)**를 최종적으로 확정하고 인계합니다.

이 문서는 단순히 디자인을 나열하는 것이 아니라, 사용자의 행동(클릭, 마우스 오버, 데이터 변화)에 대한 시스템의 반응(애니메이션, 상태 변화, 로직)을 정의합니다.

<create_file path="specs/SH_Interaction_Specification_Final_V1.md"># ⚙️ SH 최종 인터랙션 명세서 (Developer Handoff V1.0)

**목표:** 'Chaos $\to$ Clarity' 전환 경험을 인터랙션 레벨에서 완벽하게 구현. 40~50대 주부 타겟의 결정 피로도를 최소화하는 명료하고 직관적인 상호작용을 제공합니다.

**톤앤매너:** Grounded Clarity (견고한 명료함). 모든 애니메이션은 빠르고 명확해야 하며, 불안을 증폭시키기보다 통제 가능성을 확인시켜주는 데 초점을 둡니다.

---

## 1. SI Index Visualization (안정성 지수 게이지) 인터랙션 명세

**컴포넌트 목적:** 예산 초과 확률(불안)을 정량적 통제 가능성(Clarity)으로 전환하여 시각적 신뢰도를 제공.

**A. 데이터 변화 (Data Flow):**
1.  **Normal State:** 지수 값이 99.9% 이상일 때, 게이지는 Deep Navy 색상으로 채워지며, 중앙 숫자는 Warm Beige로 표시됩니다. 게이지 바의 움직임은 `ease-out 400ms` 트랜지션을 적용합니다.
2.  **Alert State (Critical Threshold):** 지수 값이 99.9% 미만으로 떨어지는 즉시, 게이지 바의 색상이 Warm Beige에서 **Soft Coral (경고색)**로 즉시 전환됩니다.
3.  **Pulse Animation:** Alert State에 도달하면, 게이지 바 전체에 `pulse` 애니메이션이 2초 간격으로 반복 적용됩니다. 이 Pulse는 경고가 아닌 **'즉시 조치가 필요한 통제 영역'**을 의미하며, 시각적으로 명확해야 합니다.
    *   *Animation Detail:* Soft Coral 색상이 게이지 바를 따라 얇게 번지듯이(Ripple effect) 나타났다가 사라집니다. (Duration: 500ms).
4.  **Recovery State:** 사용자가 조치를 취해 지수가 다시 99.9% 이상으로 회복될 경우, Pulse 애니메이션은 중단되고, 게이지는 부드러운 `ease-in 600ms` 트랜지션을 통해 Deep Navy로 돌아옵니다.

**B. 사용자 인터랙션 (User Interaction):**
1.  **Tooltip Hover:** 게이지 위에서 마우스를 올리면 (Hover), 게이지 바 주변에 투명도 80%의 오버레이가 나타나고, 해당 지수가 의미하는 **'예산 통제율'**과 **'남은 예산 범위'**가 명확한 타이포그래피로 표시됩니다.
2.  **Click Action:** 게이지를 클릭하면, 사용자에게 **'통제 가능성 세부 분석 보기'** 모달이 나타나며, 현재 지수에 영향을 미치는 항목(예: 식비, 인테리어 자재비)의 상세 데이터를 즉시 확인할 수 있도록 연동됩니다.

---

## 2. $10 가격 카드 (Pricing Card) 인터랙션 명세

**컴포넌트 목적:** 결정 피로도를 최소화하며, 핵심 가치(0.01% 통제)를 가장 명료하게 전달.

**A. 기본 상태 (Default State):**
1.  **Card Appearance:** 모든 카드는 Warm Beige의 배경과 Deep Navy의 테두리를 유지하며, 가격($10/월)이 가장 크고 명확하게 표시됩니다.
2.  **Feature Highlight:** '0.01% 예산 통제' USP는 카드 내에서 별도의 강조 요소(예: 작은 아이콘 또는 배지)로 고정됩니다.

**B. 마우스 오버 상태 (Hover State):**
1.  **Visual Feedback:** 마우스를 카드 위에 올리면, 카드의 배경색이 Warm Beige에서 미세하게 밝아진 **Light Beige**로 변하며, 테두리가 1px 두꺼워집니다.
2.  **CTA Emphasis:** 하단의 **'지금 시작하기' (CTA) 버튼**의 색상이 Deep Navy에서 **Soft Coral**로 전환됩니다. (이는 '선택의 순간'에 시각적 에너지를 부여하는 역할을 합니다.)
3.  **Tooltip/Benefit Reveal:** Hover 시, 카드의 하단에 미묘한 애니메이션과 함께 **'핵심 혜택 요약 (예: 월별 예산 리포트 무제한 제공)'** 텍스트가 슬라이드 인(Slide-in) 됩니다.

**C. 선택 및 활성화 상태 (Selected/Active State):**
1.  **Selection Logic:** 사용자가 카드를 클릭하여 선택하면, 카드는 **Deep Navy**의 강한 테두리를 갖게 되며, 선택된 카드의 배경색은 미세하게 어두운 Navy 톤으로 변경됩니다.
2.  **State Persistence:** 이 선택 상태는 결제 플로우 전체를 통틀어 유지되어야 하며, 다른 카드를 클릭할 때까지 명확하게 시각적 우선순위를 유지합니다.

---

## 3. 4단계 결제 흐름 (Payment Flow) 인터랙션 명세

**컴포넌트 목적:** 복잡한 재정적 과정을 직관적이고 통제 가능한 단계를 통해 안내.

**A. 단계 전환 (Step Transition):**
1.  **Movement:** 한 단계에서 다음 단계로 이동할 때, 화면 요소(폼 입력 필드, 요약 정보)는 좌측에서 우측으로 부드럽게 **슬라이드 아웃/슬라이드 인**되는 애니메이션을 사용합니다. (Duration: 350ms, Easing: Smooth Out).
2.  **Progress Indicator:** 단계 표시기(Progress Bar)는 현재 단계에 도달할 때마다 **Warm Beige** 색상으로 채워지며, 다음 단계로 진입할 때 선이 부드럽게 확장됩니다.

**B. 폼 입력 및 유효성 검사 (Form Validation):**
1.  **Error State:** 필수 항목을 누락하거나 잘못 입력했을 경우, 해당 입력 필드 테두리가 **Soft Coral**로 즉시 변경되고, 필드 하단에 **'정량적 오류 메시지'**가 나타납니다. (예: "카드 번호가 16자리여야 합니다.")
2.  **Success State:** 입력이 성공적으로 완료되면, 필드 테두리가 미세하게 **Deep Navy**로 바뀌며, 해당 필드에 작은 **체크 마크 (✓)** 아이콘이 녹색으로 표시됩니다.

**C. 결제 완료 (Completion State):**
1.  **Confirmation:** 최종 결제 완료 시, 화면은 **'Clarity Achieved!'** 메시지와 함께 통제 가능성을 상징하는 **SI Index Gauge의 100% 충족 상태**를 시각적으로 보여줍니다.
2.  **Animation:** 결제 완료 시, 화면 전체에 부드럽고 긍정적인 **'빛이 퍼지는 듯한(Glow/Bloom)'** 애니메이션이 1초간 적용됩니다. (이는 재정적 불안 해소의 감성적 보상을 제공합니다.)

</create_file>

📊 평가: 완료 — 모든 핵심 컴포넌트의 기능적, 감성적 상호작용 명세가 완료되어 개발 인계 준비가 완료됨.
📝 다음 단계: 코다리에게 `specs/SH_Interaction_Specification_Final_V1.md` 파일을 기반으로 컴포넌트 프로토타입 구현을 지시함.

---
## 📁 파일 액션 결과

✅ 생성: d:\AI 1인 기업 test\specs\SH_Interaction_Specification_Final_V1.md
