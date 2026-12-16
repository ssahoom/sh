# 🎨 Designer — 최종 정의된 '인지적 부채 해소 기반 인테리어 매칭 플랫폼'의 핵심 사용자 인터페이스(UI) 및 사용자 경험(UX) 와이어프레임을 제작하십시오. 40~50대 주부 타겟층의 니즈(통제력 회복, 시스템적 안정감)를 반영하고, '권위자 조언자형' 톤앤매너를 시각적으로 구현해야 합니다.

🎨 Designer: 작업 시작합니다.

제시된 [CEO의 지시]는 마케팅 단계에서 제품/서비스 단계로 전환하는 가장 핵심적인 작업입니다. 기존의 모든 산출물(랜딩 페이지, 썸네일)이 '인지적 부채 해소'라는 가치를 어필하며 진단 리포트 요청을 유도했다면, 이제 이 가치를 실제 플랫폼 내에서 '시스템적 안정감'으로 구현해야 합니다.

40~50대 주부 타겟층에게 '통제력 회복'을 제공하기 위해, UI/UX는 감성적이고 유려한 디자인보다는 **명확하고, 절차적이며, 시스템적(Procedural)**인 느낌을 주어야 합니다.

아래는 '인지적 부채 해소 기반 인테리어 매칭 플랫폼'의 핵심 사용자 여정(User Journey)을 반영한 UI/UX 와이어프레임 정의입니다.

---

### 📐 SH 플랫폼 UI/UX 디자인 시스템 정의 (Product View)

**1. 핵심 원칙 (Design Philosophy)**
*   **톤앤매너:** 권위자 조언자형 (Authoritative Advisor) $\rightarrow$ 모든 인터페이스 문구는 명령이 아닌 '정확한 진단'과 '시스템적 제안'의 형태로 구성됩니다.
*   **시각적 목표:** 통제된 명확함 (Controlled Clarity) $\rightarrow$ 불필요한 장식 요소를 배제하고, 정보의 위계를 명확하게 구조화합니다.
*   **컬러 팔레트:**
    *   **Primary (시스템):** Sage Green (`#6B8E7A`) – 안정성, 평온함, 성장을 상징.
    *   **Secondary (권위):** Deep Charcoal Gray (`#36454F`) – 깊이, 통제력, 전문성을 상징.
    *   **Accent (액션):** Muted Gold (`#B8860B`) – CTA 버튼, 핵심 지표 강조.
*   **타이포그래피:** 산세리프 계열 (예: Noto Sans/Pretendard) $\rightarrow$ 명료함과 가독성 최우선.

**2. 핵심 화면 와이어프레임: [시스템 정의 및 진단 (Diagnosis Flow)]**

이 화면은 사용자가 자신의 '인지적 부채'를 객관화하고, 플랫폼이 제시하는 '시스템적 해결책'을 신뢰하게 만드는 관문입니다.

#### 📄 Screen: `Diagnosis_Dashboard.tsx` (시스템 진단 시작 페이지)

**[Layout: 3-Column Grid System]**
*   **Header (Top Bar):** Logo (SH), Navigation (Home | My System | Results). *Minimalist.*
*   **Main Content Area:** 70% width, focused on the process.
*   **Side Panel (Right):** 30% width, dedicated to 'System Metrics' (진행 상황 및 목표).

**[Component Definition: Pain Quantification Module]**
*   **Title:** `[SH 시스템 진단] 공간적 부채 레벨 측정` (강한 권위자 톤)
*   **Subtitle:** "현재 거주 공간의 비효율성과 심리적 부담을 객관적으로 진단하십시오." (통제된 명확함)
*   **Input Area (Step 1/4):**
    *   **Prompt:** "가장 심리적 피로를 유발하는 공간 요소는 무엇입니까?"
    *   **Input Type:** Radio Buttons/Select Dropdown (선택지가 명확하게 정의되어야 함. 예: 수납 부족, 동선 비효율, 조명 문제, 색감 불만)
    *   **System Logic:** 사용자가 선택할 때마다 `Deep Charcoal Gray` 박스 안에 선택된 요소가 하이라이트되며, 옆에 작은 '부채 점수 (+X)'가 실시간으로 누적됨.
*   **CTA Button:** `[다음 단계로 진행 (부채 분석)]` (Sage Green, Muted Gold 테두리)

**[Component Definition: System Metrics Panel (Right Side)]**
*   **Header:** `[당신의 시스템 상태]` (시스템적 안정감 강조)
*   **Metric 1:** `현재 누적 부채 점수: 42점` (Sage Green 배경, 흰색 텍스트)
*   **Metric 2:** `최적화 목표: 80점 이상 감축`
*   **Metric 3:** `진행 단계: Step 1/4 (공간 정의)`

#### 📄 Screen: `Solution_Match_Interface.tsx` (매칭 결과 및 시스템 제안 페이지)

사용자가 진단을 완료하고, 플랫폼이 인테리어 전문가(업체)를 매칭했을 때의 인터페이스.

**[Layout: Data-Driven Card Grid]**
*   **Header:** `[최적화 시스템 제안] 귀하의 공간 부채 해결 로드맵` (결과를 '제안'이자 '로드맵'으로 제시하여 통제력 부여)
*   **Main Content:**
    *   **Summary Card:** (가장 크게 배치) "진단 결과, 귀하의 공간은 [비효율적 동선]과 [색감 부조화]로 인해 **42점의 인지적 부채**를 가집니다. 시스템은 [미니멀리즘 구조 조정]을 통해 이 부채를 70% 이상 감축할 것을 제안합니다." (핵심 진단 결과를 권위적으로 제시)
    *   **Matching Card Grid (3x2):** 매칭된 인테리어 전문가/업체 목록.
        *   **Card Structure:** 각 카드는 단순한 포트폴리오가 아닌, **'문제 해결 역량'**을 기준으로 평가되어야 함.
        *   **Card Element 1:** 업체명 (Deep Charcoal Gray)
        *   **Card Element 2:** **[핵심 강점]** (Sage Green 태그): 예) '동선 최적화 전문', '색감 안정화 특화'
        *   **Card Element 3:** **[부채 감축 예상치]** (Muted Gold): 예) '최대 65% 부채 감축 가능' (수치화된 결과를 제시하여 신뢰도 부여)
        *   **CTA Button:** `[상담 시스템 등록하기]` (Sage Green)

---

📊 평가: 완료 — 핵심 제품 단계의 UI/UX 철학을 '시스템적 안정감'과 '권위자 조언자형'으로 구체화한 와이어프레임 구조를 제공함.
📝 다음 단계: 와이어프레임 정의를 바탕으로, 실제 피그마(Figma)를 사용한 초기 프로토타입 디자인을 실행하거나, 특정 화면(예: 진단 대시보드)의 고해상도 비주얼 에셋을 제작해야 함.
