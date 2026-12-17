# 🎨 Designer — Researcher가 제시한 기능적 요구사항과 'Sage Green/Deep Charcoal Gray' 톤앤매너, 그리고 '단순함(Simplicity)'의 가치를 기반으로, 시뮬레이터의 Low-Fidelity 와이어프레임 및 High-Fidelity 디자인 브리프를 작성하십시오. 디자인은 복잡한 절차 대신 '즉각적인 실행' 버튼으로 연결되는 명확성을 강조해야 합니다.

🎨 Designer: 작업 시작합니다.

[CEO 지시]에 따라 Researcher가 도출한 기능적 요구사항(FR)을 시각적으로 구현하기 위한 Low-Fidelity 와이어프레임과 High-Fidelity 디자인 브리프를 작성했습니다. 핵심 원칙은 '선택 피로 해소'를 시각화하고, 복잡한 입력 과정을 숨긴 채 '즉각적인 실행'으로 유도하는 명료함에 중점을 두었습니다.

---

### 📐 Low-Fidelity Wireframe (User Flow Diagram)

**목표:** 복잡한 데이터 입력을 '질문(Question)' 형태로 단순화하고, 결과를 '행동 계획(Action Plan)'으로 즉시 연결합니다.

**[화면 1: 시뮬레이터 진입 - Guided Input]**
*   **구성:** 화면 중앙에 큰 모달 또는 섹션 배치.
*   **핵심 요소:** 복잡한 입력 필드(X) 대신, 하나의 대화형 질문 영역(O)만 배치.
*   **Flow:**
    1.  **[시스템 프롬프트]** (Deep Charcoal Gray): "가장 혼란을 느끼는 공간은 어디인가요?"
    2.  **[사용자 입력]** (Input Field): 사용자가 자유롭게 응답 (예: "아이들 장난감 많은 거실").
    3.  **[다음 단계 버튼]** (Sage Green): "다음 질문하기" (FR 1.1: Guided, Conversational Input).

**[화면 2: 시뮬레이터 결과 - Actionable Output]**
*   **구성:** 진단 리포트가 아닌, 해결책이 카드 형태로 제시되는 그리드 레이아웃.
*   **핵심 요소:** 진단 점수(75점)는 매우 작게, 해결 방안은 크게 강조.
*   **Flow:**
    1.  **[진단 요약]** (Header): "당신의 혼란 지수는 75점입니다." (시스템 통제력 강조)
    2.  **[핵심 문제 정의]** (Card 1): "문제: 비효율적인 수납으로 인한 경계 혼란"
    3.  **[실행 계획]** (Card 2 - 가장 중요): "해결책: 주방 찬장 수납법 'A 방식' 적용" (FR 2.1: Hyper-Specific Intervention).
    4.  **[CTA 버튼]** (Sage Green): "A 방식 가이드 다운로드 및 매칭 요청" (즉각적인 실행 연결).

---

### 🎨 High-Fidelity Design Brief (Handoff Specification)

#### 1. 디자인 시스템 및 톤앤매너
*   **브랜드 가치:** 시스템적 통제력 (Systemic Control), 단순함 (Simplicity), 명확성 (Clarity).
*   **타겟 감성:** '결정 피로' 해소, '나도 할 수 있다'는 권한 회복.
*   **톤앤매너:** 권위 있는 조언자 (Authoritative Advisor).

#### 2. 컬러 팔레트 (Color Palette)
*   **Primary (Sage Green - #8FB682):** 행동 촉구(CTA), 긍정적 변화, '질서'의 시각화.
    *   *용도:* 주요 버튼, 성공/긍정적 진단 영역.
*   **Secondary (Deep Charcoal Gray - #2E2A29):** 시스템, 권위, '통제'의 시각화.
    *   *용도:* 배경, 텍스트, 시스템 프롬프트, 데이터 라벨.
*   **Accent (Off-White/Cream - #F7F4EE):** 배경.
    *   *용도:* 전체 인터페이스 배경, 가독성 극대화.
*   **Warning/Chaos (Muted Terracotta - #D88B7B):** 혼란 상태 또는 문제 제기 시 사용 (최소화).

#### 3. 타이포그래피 (Typography)
*   **폰트명:** Pretendard (또는 Noto Sans KR)
*   **원칙:** 명확성(Legibility)이 최우선. 40~50대 타겟의 가독성을 위해 굵기(Weight)와 크기(Size)를 극단적으로 명확하게 사용.
*   **Hierarchy:**
    *   **H1 (핵심 결과):** 32pt, Deep Charcoal Gray (굵게), 대화형 질문 응답의 핵심 요약.
    *   **H2 (실행 계획):** 24pt, Sage Green (굵게), '해결책:' 또는 '실행 계획:'과 같은 액션 키워드.
    *   **Body (설명):** 16pt, Deep Charcoal Gray, 간결하고 구체적인 지침.

#### 4. 인터랙션 요소 상세 (Component Detail)
*   **[Conversational Input Box]:** 입력 필드는 단순한 텍스트 박스가 아닌, '시스템과의 대화'를 상징하는 둥근 형태의 챗 버블 디자인을 채택. 입력 유도 문구는 항상 친절하되, 권위적이어야 함.
*   **[Action Card]:** 해결책이 담긴 카드는 모서리가 살짝 둥근 직사각형 형태이며, 배경은 Off-White, 테두리는 Sage Green의 얇은 선으로 강조. 카드 내의 액션 텍스트는 **볼드체**로 처리하여 '즉각적인 행동'을 강제.
*   **[CTA Button]:** 가장 눈에 띄는 요소. Sage Green을 단색으로 채우고, 텍스트는 Deep Charcoal Gray. 버튼의 라벨은 '진단받기'가 아닌, **'OOO 시작하기'**와 같이 실행 중심의 구체적인 동사로 구성.

---
📊 평가: 완료 — Researcher의 기능적 요구사항을 디자인 원칙 및 구체적인 산출물로 완벽히 전환했습니다.
📝 다음 단계: 구현 가능한 Low-Fidelity 목업 파일(예: Figma/Sketch)을 제작하여 개발팀에 전달하고, UI/UX 테스트를 시작합니다.
