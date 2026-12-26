# 🎨 Designer — Developer가 사용할 수 있도록, 구현된 SI Index Gauge 컴포넌트 및 랜딩 페이지의 최종 디자인 시스템 자산(Final Assets)을 Production-Ready 상태로 패키징하여 전달하십시오.

🎨 Designer: 작업 시작합니다.

CEO의 지시사항에 따라, 구현된 SI Index Gauge 컴포넌트와 랜딩 페이지 전체의 디자인 시스템 자산을 개발팀이 즉시 프로덕션 환경에 통합할 수 있는 'Production-Ready' 상태의 최종 패키지(Design Specification)로 패키징하여 전달합니다.

이는 단순한 목업을 넘어, 개발자가 코드를 작성할 때 참고해야 할 모든 시각적, 구조적, 기능적 규정을 포함하는 종합 가이드입니다.

<create_file path="Production_Ready_Design_Assets_V3.0.md"># 📦 Production-Ready Design Assets Package (V3.0)

**작성 목적:** 개발팀(코다리)이 SI Index Gauge 컴포넌트와 랜딩 페이지를 통합하고 QA를 수행하는 데 필요한 모든 시각적, 구조적, 기능적 최종 가이드를 제공합니다.

**핵심 브랜드 메시지:** Chaos $\rightarrow$ Clarity (재정적 불안 $\rightarrow$ 정량적 통제감)
**핵심 USP:** 0.01% 예산 초과 통제
**브랜드 톤:** Stable Calm (데이터 기반, 신뢰감, 정교함)

---

## 🎨 1. 글로벌 디자인 토큰 (Global Design Tokens)

모든 색상 및 타이포그래피는 아래 토큰을 엄수해야 합니다.

### A. 컬러 팔레트 (Color Palette)
| 토큰명 | 역할 | Hex Code | 용도 |
| :--- | :--- | :--- | :--- |
| `$color-sage-green-primary` | **안정/통제** | `#4A7C6B` | 성공 상태, 배경 하이라이트, Clarity 영역 강조. |
| `$color-terracotta-accent` | **경고/행동** | `#D96A4F` | CTA 버튼, 불안 상태(Chaos) 시뮬레이션 강조, Premium 플랜 강조. |
| `$color-chaos-red` | **불안/위험** | `#A32A2A` | 예산 초과 경고, 위험 시뮬레이션 (Chaos 상태). |
| `$color-clarity-bg` | **기본/배경** | `#F7F6F2` | 기본 페이지 배경 (Stable Calm). |
| `$color-text-dark` | **텍스트** | `#2C3E3C` | 본문 텍스트, 정량적 데이터 표기. |

### B. 타이포그래피 (Typography)
| 요소 | 폰트 | 크기 (px) | 두께 (Weight) | 용도 |
| :--- | :--- | :--- | :--- | :--- |
| H1 (제목) | Pretendard | 48 | Bold (700) | 랜딩 페이지 최상단 핵심 메시지 (Hero). |
| H2 (섹션 제목) | Pretendard | 32 | SemiBold (600) | Features, Pricing 등 섹션 구분. |
| Body (본문) | Pretendard | 16 | Regular (400) | 일반 설명 텍스트, 데이터 테이블. |
| Data Value (수치) | Pretendard | 24 | Bold (700) | SI Index Gauge 내의 핵심 수치 ('0.01%'). |

---

## 📊 2. 핵심 컴포넌트 상세 스펙: SI Index Gauge

**목표:** 사용자의 재정적 불안(Chaos)을 SH 서비스가 제공하는 정량적 통제감(Clarity)으로 시각적으로 전환하는 경험을 극대화합니다.

**구현 목표:** '예산 초과 확률 0.01% 통제'라는 메시지를 가장 신뢰감 있고 직관적으로 전달.

### A. 구조 및 레이아웃
*   **레이아웃:** Horizontal Gauge (수평 게이지) 형태.
*   **크기:** `width: 100%`, `height: 80px`.
*   **상태 표시:** 게이지의 중앙에 실시간 데이터 값(예: "0.01%")을 Data Value 폰트 크기로 오버레이 표시.

### B. 상태별 시각적 정의
| 상태 | 데이터 범위 | 시각적 표현 | 컬러 토큰 | 시각적 의미 |
| :--- | :--- | :--- | :--- | :--- |
| **Chaos (불안)** | > 1% (시뮬레이션) | 게이지 바가 붉은 영역을 침범하며, 붉은색 경고 아이콘(⚠️) 표시. | `$color-chaos-red` | 통제력 상실, 위험 발생. |
| **Transitional (전환)** | 0.1% ~ 1% | 게이지 바가 노란색 영역에 머무르며, 경고/주의 아이콘(🟡) 표시. | `$color-terracotta-accent` | 주의 필요, 관리 필요. |
| **Clarity (통제)** | $\le$ 0.01% | 게이지 바가 Sage Green 영역에 안정적으로 머물고, 체크 아이콘(✅) 표시. | `$color-sage-green-primary` | 완벽한 통제, 안정적인 예측 가능성. |

**[개발 참고사항]**
SI Index Gauge는 랜딩 페이지의 **Hero 섹션**과 **Pricing 섹션**에서 핵심적인 신뢰 유도 요소로 사용되어야 합니다.

---

## 🗺️ 3. 랜딩 페이지 섹션별 가이드 (Landing Page Section Guide)

개발팀이 제공받은 파일 구조(`40_템플릿/developer/landing-kit/files/`)에 대한 최종 디자인 방향입니다.

### A. Hero.tsx (최상단 - 불안 해소)
*   **목표:** 방문자의 '재정적 불안' (Chaos)을 즉시 인지시키고, SH가 그 해답임을 제시.
*   **주요 요소:** H1 (48px, Bold) + SI Index Gauge (가장 크게 노출) + Primary CTA.
*   **디자인 원칙:** 페이지의 70%는 '불안의 문제 제기'에 할애하고, 나머지 30%는 '통제감의 해답'을 SI Index Gauge로 증명.

### B. Features.tsx (핵심 기능 - 증거 제시)
*   **목표:** SH가 어떻게 통제감을 제공하는지 정량적 데이터와 함께 설명.
*   **주요 요소:** 각 기능 설명 옆에 작은 **'정량적 통제 지표'** (0.01% 등)를 시각적으로 강조 (Sage Green 사용).
*   **톤앤매너:** 추측이 아닌, **"데이터 기반"**임을 지속적으로 강조.

### C. Pricing.tsx (전환 유도 - 가치 확정)
*   **목표:** Basic/Premium 플랜의 가치를 '최저가'가 아닌 '예측 가능한 통제감'으로 포지셔닝.
*   **주요 요소:** Premium 플랜에 `$color-terracotta-accent`를 사용하여 주목도를 높이고, 해당 플랜이 제공하는 '통제감 범위'를 SI Index Gauge의 시뮬레이션 기능과 연결하여 설명.
*   **CTA:** "예측 가능한 통제감 경험하기"와 같이 감정적 안정감을 담은 문구 사용.

---
**[Final Check]**
*   **컬러/타이포:** 모든 요소는 지정된 토큰을 따릅니다.
*   **메시지:** 모든 디자인 결정은 'Chaos $\rightarrow$ Clarity' 원칙에 의해 정당화됩니다.
*   **컴포넌트:** SI Index Gauge는 모든 주요 섹션에서 핵심적인 증거로 기능합니다.
</create_file>

📊 평가: 완료 — CEO 지시사항인 'Production-Ready' 자산 패키징을 디자인 시스템 가이드라인 형태로 완성하여 개발팀에게 전달했습니다.
📝 다음 단계: 코다리 에이전트에게 `Production_Ready_Design_Assets_V3.0.md` 파일을 참조하도록 지시하고, 통합 작업의 피드백을 기다리겠습니다.

---
## 📁 파일 액션 결과

✅ 생성: d:\AI 1인 기업 test\Production_Ready_Design_Assets_V3.0.md
