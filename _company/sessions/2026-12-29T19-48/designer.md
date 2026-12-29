# 🎨 Designer — 최종 확정된 SH_Pricing_Payment_Flow_Final_V1.md 스펙을 활용하여, 40~50대 주부 타겟의 결정 피로도를 최소화하는 고해상도 Figma/Sketch 목업(Mockup)을 제작하십시오. 특히 SI Index Gauge, $10/월 가격 카드, 그리고 4단계 결제 흐름(온보딩 $	o$ 가격 $	o$ 결제 $	o$ 완료)의 사용자 인터페이스(UI)를 명확하게 구현해야 합니다.

🎨 Designer: 작업 시작합니다.

CEO의 지시에 따라, 최종 확정된 `d:\AI 1인 기업 test\specs\SH_Pricing_Payment_Flow_Final_V1.md` 스펙을 기반으로, 40~50대 주부 타겟의 '결정 피로도 최소화'에 중점을 둔 고해상도 Figma 구현을 위한 상세 디자인 구현 설계도(Design Implementation Blueprint)를 제시합니다.

이 설계도는 단순 목업이 아닌, 디자인 시스템에 기반한 컴포넌트 분해 및 플로우별 상태(State)를 정의하여 개발팀(코다리)이 바로 프로토타입으로 구현할 수 있도록 최적화되었습니다.

---

## 📐 SH 결제/온보딩 플로우 디자인 구현 설계도 (V1.0)

**[디자인 원칙]**
1. **Grounded Clarity:** 모든 UI 요소는 '0.01% 통제'라는 정량적 안정감을 직관적으로 전달해야 합니다.
2. **Decision Minimization:** 선택지 제시를 최소화하고, 'Basic Plan'에 대한 명확한 인센티브를 제공하여 주저함을 없앱니다.
3. **Emotional Resonance:** Deep Navy(견고함)와 Warm Beige(따뜻함/안정감)의 조화를 통해 재정적 불안(Chaos)을 심리적 안정(Clarity)으로 치환합니다.

**[사용된 시스템 컴포넌트]**
*   **Primary Color:** Deep Navy (#1A2333) - 신뢰, 견고함
*   **Accent Color:** Warm Beige (#F5EEDC) - 안정감, 접근성
*   **Typography:** Noto Sans KR (Semi-Bold for headings, Regular for body)
*   **Gauge Component:** SI Index Gauge (통제 가능성 시각화)

---

### 1. 4단계 결제 플로우 상세 설계 (Flow State Definition)

| 단계 | 명칭 | 목표 (UX Goal) | 핵심 UI 구성 요소 |
| :--- | :--- | :--- | :--- |
| **Step 1** | **Onboarding** (서비스 소개) | 문제 인식 및 해결책 제시 (Chaos $\to$ Clarity) | 숏폼/릴스에서 가져온 문제 제기 앵커 텍스트 + SH 서비스의 핵심 가치(간단 인테리어 매칭) 제시. SI Index Gauge의 '현재 불안 지수' (99.9% 미만) 목업 노출. |
| **Step 2** | **Pricing** (가격 선택) | 결정 피로 최소화 및 가치 확신 | **단일 Basic Plan** 강조. 가격 카드 내에 '예산 통제 보장' 문구 및 $10/월 가격을 Warm Beige 배경 위에 Deep Navy 텍스트로 명확히 배치. |
| **Step 3** | **Payment** (결제 진행) | 신뢰성 확보 및 프로세스 투명성 | 4단계 결제 흐름 중 '결제' 단계. 결제 정보 입력 필드 위/아래에 **SI Index Gauge**를 다시 한번 배치하여, 결제 행위 자체가 '통제된 결정'임을 시각적으로 증명. |
| **Step 4** | **Completion** (완료/환영) | 심리적 안정감 제공 및 행동 유도 | '통제 가능성 100%' 앵커 텍스트. Warm Beige 배경에 축하 메시지. 다음 행동 (예: '인테리어 매칭 시작하기') CTA 버튼 강조. |

### 2. 핵심 컴포넌트 상세 스펙

#### A. SI Index Gauge 컴포넌트 (통제 가능성 시각화)
*   **용도:** Step 1, Step 3에서 사용. 사용자가 통제감을 느끼는 지표로 활용.
*   **구조:** 원형/게이지형 UI. 0% $\to$ 100%까지의 통제 가능성을 시각화.
*   **디자인:**
    *   **Default State (통제 가능):** 게이지 바가 Deep Navy 색상으로 채워지며, 배경은 Warm Beige.
    *   **Warning State (경계 임박):** 통제 가능 지수가 99.9% 이하로 떨어질 경우, 게이지 바에 미세한 Pulse 애니메이션 (Deep Navy $\to$ Soft Gray) 적용. **경고색(Red) 사용 금지.**
    *   **Label:** 반드시 '통제 가능성 (%)' 명시. (예: "예산 통제 가능성: 99.9%")

#### B. $10/월 가격 카드 (Decision Minimization Focus)
*   **용도:** Step 2 Pricing 페이지.
*   **구조:** 단일 카드가 화면 중앙에 배치되어, 다른 선택지를 무력화합니다.
*   **디자인:**
    *   **Card Background:** Warm Beige (차분함).
    *   **Price Display:** **$10/월**를 가장 큰 폰트 크기(H1.5)로 Deep Navy 색상으로 강조.
    *   **USP Banner:** 가격 카드 상단에 작은 배지 형태로 "0.01% 예산 통제 보장"을 배치하여, 가격이 아닌 '안정감'을 판매하는 느낌을 줍니다.
    *   **CTA:** "지금 시작하기" 버튼은 Deep Navy 바탕에 Warm Beige 텍스트로, 강력하면서도 부담 없는 느낌을 줍니다.

### 3. 구현 시 유의사항 (Designer Notes)
*   **레이아웃:** 40~50대 주부 타겟을 위해, 텍스트와 요소 간의 간격(Whitespace)을 충분히 확보하여 산만함을 제거합니다.
*   **애니메이션:** 플로우 전환 시, Sudden Jump 대신 부드러운 페이드 인/아웃 (Transition: 300ms)을 적용하여 심리적 안정감을 유지합니다. (결정 피로 최소화)
*   **직관성:** 모든 버튼과 필드는 최소한의 아이콘과 명확한 텍스트 라벨을 사용합니다.

---

📊 평가: 완료 — 최종 스펙을 기반으로 목업 구현에 필요한 모든 구체적 디자인 청사진을 제시했습니다.
📝 다음 단계: Figma/Sketch를 이용해 위 설계도에 따른 고해상도 목업 파일(Prototype)을 제작하고, 개발팀(코다리)에게 디자인 시스템과 함께 인계하십시오.
