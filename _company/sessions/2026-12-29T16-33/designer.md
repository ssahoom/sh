# 🎨 Designer — 이전 단계에서 확정된 'Grounded Clarity' 컨셉과 Deep Navy, Warm Beige 컬러 팔레트를 적용하여, '0.01% 예산 통제' USP를 직관적으로 보여주는 SI Index Gauge 컴포넌트의 고화질 목업 및 최종 디자인 브리프를 작성하십시오. 타겟층의 직관성을 고려하여 게이지형 UI와 명확한 여백 분리를 최우선으로 반영해야 합니다.

🎨 Designer: 작업 시작합니다.

CEO의 지시에 따라 'Grounded Clarity' 컨셉을 적용한 SI Index Gauge 컴포넌트의 최종 디자인 브리프와 고화질 목업 사양을 확정합니다. 이 컴포넌트는 타겟층인 40~50대 주부의 재정적 불안을 정량적인 안정감으로 전환하는 시각적 핵심 요소입니다.

<create_file path="sessions/SI_Index_Component_Final_Design_Brief_V3.md"># SI Index Visualization (안정성 지수 시각화) 최종 디자인 브리프

## 1. 프로젝트 개요 및 목표
**컴포넌트 명:** SI Index Gauge (Stability Index Gauge)
**목표:** 사용자가 경험하는 재정적/결정적 '혼돈(Chaos)'을 SH 서비스가 제공하는 '정량적 통제감(Clarity)'으로 전환되는 과정을 직관적으로 시각화하여, 결정 피로를 해소하고 서비스에 대한 신뢰도를 극대화한다.
**핵심 USP 시각화:** '0.01% 예산 초과 통제'를 시각적 경계선과 게이지 움직임으로 명확히 전달한다.

## 2. 디자인 철학: Grounded Clarity
**철학:** 감정적 불안정(Chaos)을 데이터 기반의 명확성(Clarity)으로 전환한다. 디자인은 '화려함'이 아닌 '견고함'과 '안정감'에 초점을 맞춘다.
**톤앤매너:** 신뢰감 있고, 차분하며, 따뜻한 지지(Supportive)의 느낌. (테이터 기반의 통제감 + 따뜻한 심리적 안정감)
**타겟 고려사항:** 40~50대 주부의 '직관성' 극대화. 복잡한 통계 용어 대신, 이해하기 쉬운 게이지와 명확한 색상 구분을 사용한다.

## 3. 비주얼 시스템 및 스타일 가이드
**A. 컬러 팔레트 (Grounded Clarity Palette)**
| 역할 | 색상 이름 | HEX Code | 사용 목적 |
| :--- | :--- | :--- | :--- |
| **Primary (Control)** | Deep Navy | `#1A233A` | 통제, 신뢰, 배경 (안정성) |
| **Secondary (Warmth)** | Warm Beige | `#EEDDCB` | 따뜻함, 배경, 데이터 영역 (친근함) |
| **Clarity (Success)** | Soft Mint | `#81C784` | 목표 달성, 통제 상태 (안정적, 0.01% 이내) |
| **Chaos (Alert)** | Muted Orange | `#FFB74D` | 불안정, 예측 불가 영역 (경고, 0.01% 초과 시) |
| **Neutral** | Light Gray | `#D9D9D9` | 구분선, 여백 |

**B. 타이포그래피**
**폰트:** Noto Sans KR (또는 가독성 높은 시스템 폰트)
**규칙:**
1.  **메인 수치 (Clarity Score):** 32pt 이상, Bold, Deep Navy 사용. (가장 중요)
2.  **레이블 (Label):** 14pt, Light Gray 사용. (보조 정보)
3.  **컨셉 설명:** 12pt, 일반 폰트.

**C. 레이아웃 및 여백**
**원칙:** 모든 데이터 영역과 텍스트 블록은 최소 24px의 여백을 확보하여 시각적 '숨 쉴 공간'을 제공한다. 게이지와 수치는 중앙 정렬을 기본으로 하여 '집중감'을 높인다.

## 4. 컴포넌트 상세 스펙: SI Index Gauge
**A. 시각적 메커니즘 (The Gauge)**
1.  **게이지 형태:** 원형 또는 부드러운 곡선의 반원형 게이지를 사용한다. (직관적 시각화 최우선)
2.  **Chaos $\to$ Clarity 트랜지션:**
    *   **Chaos State (낮은 통제):** 게이지가 Muted Orange 영역에 위치하며, 게이지 바 내부가 불규칙하고 잔물결치는 듯한 (Jittering) 애니메이션을 적용한다.
    *   **Clarity State (높은 통제):** 게이지가 Soft Mint 영역에 위치하며, 게이지 바가 부드럽고 일정한 곡선을 유지한다.
3.  **핵심 경계선 (The 0.01% Control Line):**
    *   게이지의 Soft Mint 영역 내부에 얇고 명확한 Deep Navy 색상의 **'0.01% Boundary Line'**을 삽입한다. 이 선은 사용자가 현재의 통제 수준이 목표치에 매우 근접했음을 시각적으로 확신시키는 앵커 역할을 한다.
    *   이 경계선은 단순한 선이 아닌, 미세한 '방패'나 '정밀 도구'의 아이콘과 결합되어 '통제'의 의미를 강화한다.

**B. 인터랙션 (UX Flow)**
*   **데이터 입력:** 사용자가 인테리어 예산/계획을 입력할 때, 게이지가 실시간으로 움직인다.
*   **피드백:** 게이지가 Muted Orange 영역에 진입할 경우, Deep Navy의 경고 아이콘(⚠️)이 게이지 중앙에 팝업되며 "예측 가능한 예산 통제를 벗어났습니다. 상세 내역을 확인하세요." 라는 간결한 메시지를 띄운다.

## 5. 고해상도 목업 사양 (Mockup Specification)
**화면 크기:** Mobile First (최소 375px 너비)
**레이아웃:** 2단 구성 (상단: 제목 및 설명 / 하단: 게이지 시각화)

**[A. 제목 및 설명 영역]**
*   **제목:** "내 인테리어 예산 통제 현황" (Deep Navy, 20pt, Bold)
*   **부제:** "SH가 제공하는 예측 가능성: 결정 피로를 덜어드립니다." (Warm Beige, 14pt)
*   **현재 상태:** "클래리티 지수: 98.5%" (가장 크게, Soft Mint 색상, 36pt)

**[B. 게이지 시각화 영역]**
1.  **게이지 배치:** 화면 중앙에 200x200px 크기의 원형 게이지를 배치한다.
2.  **색상 채우기:** 게이지는 Warm Beige를 배경으로 하며, 현재 통제 수준에 따라 Soft Mint 또는 Muted Orange로 채워진다.
3.  **경계선 구현:** Soft Mint 영역 내부에 0.01% Boundary Line을 얇은 Deep Navy 선으로 명확히 표시한다.
4.  **미세 애니메이션:** 게이지가 Soft Mint 상태일 때, 미세한 진동(0.5% 내)만 허용하며, 이는 '안정적이지만 살아있는' 느낌을 준다.
5.  **아이콘:** 게이지 중앙에 현재 통제 상태를 나타내는 작은 아이콘 (Soft Mint: ✅, Muted Orange: ⚠️)을 배치한다.

</create_file>

## 📊 평가: 완료 — 핵심 요구사항(Grounded Clarity, Deep Navy/Warm Beige, 0.01% 시각화, 직관성)을 모두 반영한 최종 디자인 브리프와 구체적인 목업 사양을 확정했습니다.
📝 다음 단계: 코다리(개발팀)에게 이 `SI_Index_Component_Final_Design_Brief_V3.md`를 인계하여, 확정된 사양에 따른 고해상도 인터랙티브 프로토타입(Mockup)을 즉시 개발하게 합니다.

---
## 📁 파일 액션 결과

✅ 생성: d:\AI 1인 기업 test\sessions\SI_Index_Component_Final_Design_Brief_V3.md
