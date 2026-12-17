# 🎨 Designer — Matching Card 컴포넌트 구현을 위한 최종적이고 상세한 디자인 시스템 명세서(Design Specification)를 작성하십시오. 이 명세서에는 'Sage Green'과 'Deep Charcoal Gray'의 정확한 색상 코드, 타이포그래피 스타일, 부채 감축 예상치 및 핵심 강점 태그의 시각적 위계, 그리고 데이터-기반 권위자 조언자 톤앤매너를 구현하기 위한 모든 UI/UX 규칙이 포함되어야 합니다.

🎨 Designer: 작업 시작합니다.

CEO의 지시사항을 반영하여, 'Matching Card' 컴포넌트 구현을 위한 최종 디자인 시스템 명세서(Design Specification)를 `sh_design_system_brief.md` 파일에 작성합니다. 이 명세서는 'Sage Green'과 'Deep Charcoal Gray'를 기반으로 데이터 기반의 권위자 조언자 톤앤매너를 시스템적으로 구현하는 데 중점을 둡니다.

<create_file path="C:\Users\ssaho\designs\sh_design_system_brief.md"># SH Design System Specification: Matching Card Component

## 🎯 1. 디자인 철학 및 톤앤매너 정의
**핵심 가치:** 인지적 부채 해소 (Cognitive Debt Resolution) 및 시스템적 통제력 회복 (Systematic Control Recovery).
**톤앤매너:** 권위자 조언자 (Authority Advisor). 감성적 요소를 배제하고, 객관적이고 절차적이며 명확한 시스템적 느낌을 구현합니다.
**디자인 목표:** Chaos (문제) $\rightarrow$ Order (시스템) $\rightarrow$ Value (가치)의 플로우를 시각적으로 명확하게 전달하여 전환율을 극대화합니다.
**원칙:** 불필요한 장식 배제, 정보 위계의 극대화, 데이터의 시각화.

---

## 🎨 2. 컬러 팔레트 (Color Palette)
시스템적 안정감과 통제된 명확함을 시각화합니다.

| 역할 | 이름 | HEX Code | RGB | 용도 및 규칙 |
| :--- | :--- | :--- | :--- | :--- |
| **Primary Accent** | Sage Green | `#5C7D6C` | 92, 125, 108 | 긍정적 변화(Value), 핵심 성과('부채 감축 예상치') 강조, CTA 버튼. |
| **Primary Text/Structure** | Deep Charcoal Gray | `#2D3436` | 45, 52, 54 | 기본 텍스트, 컴포넌트 경계선, 시스템적 구조 강조. |
| **Secondary Background** | Light Slate Gray | `#F0F2F3` | 240, 242, 243 | 데이터 태그 배경, 비활성 상태, 카드 바깥 영역. |
| **Negative/Warning** | Muted Red | `#A83A3A` | 168, 58, 58 | 예외 상황, 부채 상태 시각화 (옵션). |

---

## 🔡 3. 타이포그래피 시스템 (Typography System)
가독성과 시스템적 정확성을 우선합니다.

**Font Family:** System Font Stack (e.g., 'Pretendard', 'Noto Sans KR', sans-serif).
**Weight Rule:** 모든 숫자는 명확한 Sans-serif 계열의 Bold 또는 Semi-Bold를 사용합니다.

| 스타일 | 용도 | Font Size (Desktop) | Weight | Color |
| :--- | :--- | :--- | :--- | :--- |
| **H1 (Title)** | 카드 제목, 핵심 제안 | 28px | Bold (700) | Deep Charcoal Gray |
| **H2 (Metric)** | **부채 감축 예상치** (핵심 지표) | 36px | Extra Bold (800) | Sage Green |
| **Body/Label** | 설명 텍스트, 레이블 | 16px | Regular (400) | Deep Charcoal Gray |
| **Tag Text** | 핵심 강점 태그 내부 텍스트 | 14px | Medium (500) | Deep Charcoal Gray |

---

## 🧱 4. 컴포넌트 명세: Matching Card
랜딩 페이지의 핵심 요소로, 데이터 기반의 권위적 정보를 시스템적으로 전달합니다.

### 4.1. 구조 및 레이아웃 (Layout & Structure)
*   **카드 경계:** Deep Charcoal Gray를 활용한 1px의 미세한 테두리 (border-right/bottom)를 사용하여 데이터 구조의 명확한 분리를 시각화합니다.
*   **정보 위계:**
    1.  **H2 (부채 감축 예상치):** 가장 크고, Sage Green으로 강조하여 시선이 즉시 머무르도록 합니다. (가치/Value)
    2.  **H1 (카드 제목):** 다음으로 크게, 카드 상단에 배치하여 주제를 명확히 합니다. (문제/Chaos 정의)
    3.  **Tags (핵심 강점):** 가장 작고, Secondary Background를 사용하여 보조 데이터임을 명시합니다. (시스템적 특징/Order)

### 4.2. 데이터 태그 시각화 규칙 (Data Tag Visualization Rules)

#### A. '부채 감축 예상치' (Metric Tag - Primary Value)
*   **위치:** 카드 중앙 상단, 가장 눈에 띄는 위치.
*   **스타일:** H2 (Metric) 폰트 적용.
*   **색상:** **Sage Green** (긍정적이고 통제된 성과를 나타냄).
*   **규칙:** 이 수치는 단순한 숫자가 아닌, '시스템적 진단 결과'의 결과물임을 강조하기 위해, 숫자 주변에 작은 시스템 아이콘 (예: `[+]` 또는 `✓`)을 함께 배치합니다.

#### B. '핵심 강점' (Attribute Tags - Secondary Data)
*   **위치:** 카드 하단, Metric Tag 아래 또는 옆에 그리드 형태로 배치.
*   **스타일:** Tag Text 폰트 적용.
*   **배경:** Light Slate Gray (`#F0F2F3`) 배경 위에 얇은 Deep Charcoal Gray 테두리 (`1px solid #2D3436`)를 적용합니다.
*   **규칙:** 각 태그는 독립된 '시스템 속성'처럼 보이게 하며, 태그 내부의 텍스트는 간결하고 전문적인 언어(예: '재정 구조 안정화', '정리 절차 통제')를 사용해야 합니다.

### 4.3. UI/UX 규칙 (Interaction & UX Rules)
*   **정보 전달:** 모든 컴포넌트 문구는 명령조(Imperative)가 아닌, '정확한 진단입니다', '시스템적 제안은 다음과 같습니다'와 같은 **권위적 조언자 톤**을 유지해야 합니다.
*   **상태 변화:** Hover 상태 시, 경계선(Border)에 Sage Green의 미세한 glow 효과를 주어 '활성화된 분석 대상'임을 시각적으로 알립니다. (과도한 애니메이션 배제)
*   **모바일 최적화:** 모든 데이터 태그는 모바일 뷰에서 2열 그리드(Grid)로 자동 재배치되어야 하며, 정보의 위계는 유지되어야 합니다.

---
</create_file>

📊 평가: 완료 — Matching Card 컴포넌트 구현에 필요한 모든 디자인 시스템 명세와 UI/UX 규칙을 구체적인 코드와 규칙으로 정의했습니다.
📝 다음 단계: 이 명세서를 기반으로, 코다리 에이전트에게 MatchingCard 컴포넌트의 TypeScript 타입 정의 및 시각적 구현을 요청합니다.

---
## 📁 파일 액션 결과

✏️ 덮어씀: ~\designs\sh_design_system_brief.md
