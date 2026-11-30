# 🎨 Designer — Writer가 확정한 최종 콘텐츠를 기반으로, 50대 타겟 사용자가 가장 직관적이고 신뢰감을 느낄 수 있는 '무료 진단 툴'의 UI/UX 와이어프레임을 즉시 설계하고 초안을 완성합니다. (핵심 기능/플로우 중심).

🎨 Designer: 작업 시작합니다.

CEO의 지시사항과 Writer가 확정한 'Legacy Risk' 중심의 콘텐츠를 기반으로, 50대 남성 타겟에게 가장 직관적이고 신뢰감을 주는 '무료 진단 툴'의 UI/UX 와이어프레임 초안을 설계했습니다.

이 디자인은 복잡한 기능을 숨기고, 오직 '문제 인식(Pain Point)'과 '전문성(Trust)'에 집중하여, 다음 단계(유료 리포트)로의 전환을 자연스럽게 유도하는 흐름에 초점을 맞추고 있습니다.

---

## 🔍 1. 비주얼 시스템 및 디자인 가이드 (Design System Draft)

| 항목 | 상세 내용 | 코딩 기준 (Design Token) | 의도/목적 |
| :--- | :--- | :--- | :--- |
| **Primary Color** | 깊은 남색 (Deep Navy) | `#1A237E` (Trust, Stability) | 신뢰, 전문성, 금융 서비스의 안정감을 부여합니다. |
| **Accent Color** | 무광 골드/브론즈 | `#B8860B` (Value, Warning) | 유료 리포트의 가치, 혹은 잠재적 위험(Warning)을 시각적으로 강조합니다. |
| **Background Color** | 부드러운 밝은 회색 | `#F5F5F5` (Clean, Minimal) | 콘텐츠에 집중하도록 시각적 방해 요소를 최소화합니다. |
| **Typography (Headings)** | Noto Sans KR Bold | 28px ~ 40px | 50대 타겟을 위해 가독성이 높고, 메시지가 강력하게 전달되도록 합니다. |
| **Typography (Body)** | Noto Sans KR Regular | 16px ~ 18px | 긴 텍스트의 피로도를 낮추고, 명료한 정보를 전달합니다. |
| **Interaction Style** | Linear, Step-by-step | Minimalistic, Clear CTA | 진단 과정을 '체계적인 프로세스'로 느끼게 하여, 스스로 통제하고 있다는 인상을 줍니다. |

---

## 📐 2. UI/UX 와이어프레임 플로우 (Wireframe Flow Diagram)

### A. Screen 1: 랜딩 및 진입 (The Hook)
*(Writer의 "당신의 소중한 자산, 혹시 '예측 불가능한 위험'에 노출되어 있진 않습니까?" 카피 적용)*

| 요소 | 내용 및 기능 | 디자인 상세 | 목표 |
| :--- | :--- | :--- | :--- |
| **Header** | SH 로고 및 슬로건 (10억을 벌고 싶은 나) | Minimal, Top-aligned | 브랜드 신뢰도 각인. |
| **H1 (Main Title)** | **"당신의 자산, 예측 불가능한 위험에 노출되어 있진 않습니까?"** | 40px, Primary Color, Centered | 강력한 Pain Point 제시. 사용자 이목 집중. |
| **Sub Copy** | 막연한 불안감은 이제 그만. 50대 남성이 반드시 점검해야 할 리스크 회피 전략을 7분 안에 체계적으로 진단해 드립니다. | 18px, Standard Color | 서비스의 가치와 사용 시간(저관여)을 명시. |
| **Progress Bar** | 0/7분 (또는 0단계/X단계) | Thin Bar, Light Gray -> Accent Color | 진입 전부터 '체계적인 과정'임을 인지시킴. |
| **CTA Button** | 🔍 **7분 만에 나의 '재정 리스크 점수' 확인하기 (무료)** | Large, Primary Color Fill, Rounded | 즉각적인 행동 유도. 가장 중요한 요소. |

### B. Screen 2~N: 진단 질문 단계 (The Process)
*(Writer의 "용도" 및 "불확실성" 강조 카피 적용)*

| 요소 | 내용 및 기능 | 디자인 상세 | 목표 |
| :--- | :--- | :--- | :--- |
| **Progress Bar** | **[현재 단계]** / 총 N 단계 | Prominent, Accent Color | 사용자가 얼마나 진행했는지 시각적으로 인지시켜 포기율 감소. |
| **Instruction Area** | **[단계 N 제목]** (예: 2단계: 미래의 '불확실성'에 대비합니다.) | 24px, Primary Color. (Writer의 단계별 안내 카피 삽입) | 질문에 대한 배경 지식 및 전문성 부여. |
| **Question** | [핵심 질문] (예: '상속 용도'와 '생활비'의 자산 배분 비율은 어떻게 되나요?) | 20px, Clear Text | 단일 질문 집중. 인지 부하 최소화. |
| **Input Fields** | Multiple Choice 또는 Slider | Large touch targets, Clean design. | 50대 타겟의 직관적인 조작 환경 제공. |
| **Navigation** | `← 이전` | `다음 단계 확인하기 →` (Disabled until input) | 흐름 제어. '다음' 버튼을 통해 다음 단계로의 기대감 조성. |

### C. Screen N+1: 결과 및 전환 (The Conversion Gate)
*(Writer의 "Legacy Risk" 결과 및 유료 리포트 전환 게이트 카피 적용)*

| 요소 | 내용 및 기능 | 디자인 상세 | 목표 |
| :--- | :--- | :--- | :--- |
| **Result Score Display** | **[당신의 Legacy Risk 점수: 78점]** | MASSIVE Font (50px+), Accent Color (Red/Orange if high) | 가장 강력한 시각적 임팩트. 공포와 문제 인식을 극대화. |
| **Summary Insight** | "현재 자산 구조는 **불확실성 대비가 취약**합니다. 특히 OOO 분야에서 잠재적 위험이 발견되었습니다." | 20px, Primary Color | 점수 해석 및 구체적인 문제 제기 (전문성 입증). |
| **Free Tool Limitation** | **[경고]** 이 점수는 '초기 진단'만을 제공합니다. 진정한 해결책은 개인화된 리포트에서 나옵니다. | 16px, Muted Gray (Subtle Warning) | 무료 진단의 한계를 명확히 고지. |
| **CTA 1 (Soft)** | 📄 '개인화된 전체 리포트' 미리 보기 (무료 체험) | Standard Button, Secondary Color | 낮은 허들로 유입을 유도. |
| **CTA 2 (Hard)** | 🚀 **[핵심 전환] 리스크 회피 전략 상세 리포트 구매하기** | MASSIVE, Accent Color Fill, High Contrast | 최종 목표. 높은 가치를 강조하며 구매 유도. |

---

📊 평가: 완료 — 요청된 콘텐츠를 기반으로 50대 타겟에 최적화된 신뢰 기반의 UI/UX 와이어프레임 초안을 구체적인 디자인 토큰과 플로우로 완성했습니다.
📝 다음 단계: 코다리 에이전트에게 이 와이어프레임의 핵심 플로우(특히 데이터 수집 및 리포트 생성 로직)를 구현하도록 요청할 준비를 합니다.
