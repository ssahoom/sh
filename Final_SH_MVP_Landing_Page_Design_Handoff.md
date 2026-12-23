# 🎯 SH MVP 랜딩 페이지 최종 디자인 시스템 핸드오프 (버전 1.0)

## 1. 🚀 프로젝트 목표 및 핵심 가치
**목표:** 잠재 고객(40~50대 주부)의 재정적 불안감(Chaos)을 SH 서비스가 제공하는 '예측 가능한 통제감(Clarity)'으로 전환시키는 것.
**핵심 USP:** 예산 초과 확률 0.01% 통제.
**비주얼 전략:** Chaos (경고/위험) → Clarity (안정/통제)의 시각적 서사 구축.

## 2. 🎨 디자인 토큰 시스템 (Design Tokens)
| 요소 | 이름 | 코드 | 용도 |
| :--- | :--- | :--- | :--- |
| **Primary Color** | Sage Green (Clarity) | `#5C9D73` | 성공, 통제, 안정성, CTA 배경. |
| **Secondary Color** | Terracotta (Chaos) | `#C75D4E` | 위험, 경고, 미통제 상태, 예산 초과 시뮬레이션. |
| **Text/Base** | Dark Gray | `#1A1A1A` | 본문 및 제목 텍스트. |
| **Background** | Off White | `#F7F7F7` | 페이지 배경. |

## 3. ✍️ 타이포그래피 규정 (Typography Rules)
**Font Family:** Inter (또는 시스템 기본 Sans-serif)
| 요소 | 크기 (px) | 굵기 | 용도 |
| :--- | :--- | :--- | :--- |
| **H1 (Main Headline)** | 64px | ExtraBold | 핵심 메시지 강조 (예: "0.01% 초과 확률, 더 이상 불안하지 않습니다.") |
| **H2 (Section Title)** | 36px | ExtraBold | 주요 섹션 구분 (예: "숨겨진 비용을 완벽하게 통제하세요.") |
| **Body Text** | 16px | Regular | 상세 설명 및 설명 문구. |
| **Metric/Gauge Value** | 36px | ExtraBold | SI Index Gauge의 핵심 숫자 표시. |

## 4. 📐 주요 컴포넌트 상세 스펙 (Component Specs)

### 4.1. SI Index Gauge 컴포넌트 (핵심 시각화)
*   **기능:** 예산 통제 상태를 시각적으로 측정하는 다이얼/게이지.
*   **디자인:** 원형 게이지 형태로, 중심부에 핵심 수치를 표시.
*   **통제 상태 표현:**
    *   **최적 상태 (0.01% 통제):** 게이지 바늘이 Sage Green 영역에 위치하며, 색상 전체가 `#5C9D73`으로 채워짐. 게이지 중앙에 **"0.01% 통제"** 텍스트를 36px ExtraBold로 표시.
    *   **위험 상태 (예산 초과):** 게이지 바늘이 Terracotta 영역에 진입하며, 색상 변화를 통해 위험을 알림.
*   **레이아웃:** 랜딩 페이지 Hero 섹션의 우측 또는 중앙에 배치하여 시선을 집중시킴.

### 4.2. Hero Section (상단 영역) 레이아웃
*   **구조:** 좌측에 강력한 헤드라인과 짧은 설명(Chaos->Clarity 서사), 우측에 SI Index Gauge 배치.
*   **Chaos->Clarity 시각화:** 헤드라인 아래에 Terracotta(#C75D4E)로 작성된 '기존의 불안한 예산 통제' 메시지(작은 폰트)를 먼저 배치하고, 그 아래 Sage Green(#5C9D73)으로 작성된 'SH의 예측 가능한 통제' 메시지를 대비시켜 시각적 전환을 유도.
*   **CTA 버튼:** Sage Green(#5C9D73) 배경에 흰색 텍스트로 "통제감 시작하기" 문구 사용.

## 5. 📂 최종 에셋 패키지 목록 (Developer Handoff)
1.  `Final_SH_MVP_Landing_Page_Design_Handoff.md` (본 문서)
2.  SI Index Gauge (SVG/Figma source file)
3.  Color Tokens (CSS/JS format)
4.  Typography Scale (Inter font definitions)

---
**[개발팀 전달 사항]**
모든 개발 작업 시, SI Index Gauge의 정확한 0.01% 통제 구현이 최우선 순위이며, 이 컴포넌트의 시각적 표현이 서비스의 핵심 가치를 대변합니다.