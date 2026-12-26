# 🎨 Designer — 기존 'Chaos to Clarity' 디자인 컨셉(Sage Green/Terracotta 활용)을 바탕으로, SI Index Gauge 컴포넌트의 고해상도 최종 와이어프레임과 목업을 제작하십시오. 해당 컴포넌트가 '예산 초과 확률 0.01% 통제'라는 메시지를 가장 신뢰감 있고 직관적으로 전달하도록 디자인 시스템 가이드를 엄격히 준수해야 합니다.

🎨 Designer: 작업 시작합니다.

CEO님의 지시사항을 분석한 결과, SI Index Gauge 컴포넌트의 상세 디자인 사양(Brief)은 이미 다수 작성 및 검토 완료되었습니다. 다음 단계는 이 사양을 바탕으로 개발자가 즉시 프로토타이핑할 수 있는 **고해상도 최종 와이어프레임 및 목업(Mockup)** 형태로 확정하고 인계하는 것입니다.

이 작업은 모든 이전 디자인 시스템 가이드(`sessions/2026-12-25T09-03/designer.md`, `sessions/2026-12-25T12-48/designer.md` 등)을 통합하고, 핵심 USP인 '0.01% 예측 가능한 비용 통제'를 시각적으로 극대화하는 데 중점을 둡니다.

<create_file path="sessions/2026-12-27T08-00/SI_Index_Gauge_Final_Mockup_Handoff_V3.0.md"># 🚀 SI Index Gauge 최종 목업 및 디자인 시스템 인계 가이드 (V3.0)

## 🎯 프로젝트 개요
*   **컴포넌트:** SI Index Visualization (안정성 지수 시각화)
*   **목표:** 고객의 재정적 불확실성(Chaos)을 SH 서비스가 제공하는 정량적 통제감(Clarity)으로 전환하는 것을 시각적으로 극대화한다.
*   **핵심 메시지:** "예산 초과 확률 0.01% 통제"
*   **타겟 청중:** 40~50대 주부 (간단 인테리어 니즈)
*   **디자인 톤앤매너:** Stable Calm (차분하고 신뢰감 있는 안정감)
*   **핵심 컬러:** Sage Green (#789077) - 통제, Terracotta (#E2725B) - 인간적 감성, Calm Gray (#E0E0E0) - 배경

---

## 🖼️ 와이어프레임 및 목업 상세 스펙 (Desktop View 기준)

### 1. 컴포넌트 구조 (Layout)
| 영역 | 요소 | 상세 설명 |
| :--- | :--- | :--- |
| **A. 메인 헤더** | Title | **SH SI Index: 예산 안정성 지수** |
| | Subtitle | "당신의 인테리어 예산, 99.99% 안심 가능합니다." (0.01% 통제 강조) |
| **B. 인덱스 시각화** | Gauge Container | 중앙에 배치된 시각화 영역. 원형 또는 게이지형 디자인 채택. |
| | Current Index | **99.99%** (Sage Green으로 강조) |
| | Index Status | '안정적' (Stable) 레이블. 실패 시 '위험' (Risk)으로 전환. |
| | Visual Logic | 전체 게이지는 100%를 기준으로 하며, 0.01% 이탈 위험 구간을 Terracotta 색상으로 미세하게 표시하여 '통제 범위'를 시각적으로 제시. |
| **C. 상세 정보/데이터** | Input Field | 예산 범위 (예: 1,000만 원 ~ 3,000만 원) |
| | Methodology | "Monte Carlo Simulation 기반 위험 분석" (신뢰성 확보) |
| | Breakdown | 예상 지출 항목별 Breakdown (자재비, 시공비, 비정형 비용 등)을 막대 그래프로 표시. |

### 2. 디자인 요소별 상세 지침

#### 2.1. 색상 시스템 (Color Palette)
*   **Primary (안정감):** Sage Green (#789077) - 긍정적 예측, 통제감, SH 브랜드의 신뢰성.
*   **Secondary (위험/주의):** Terracotta (#E2725B) - 잠재적 위험, 예산 초과 가능성 (0.01% 영역).
*   **Background (Calm):** Calm Gray (#E0E0E0) - 전체적인 차분함과 안정성 부여.
*   **Text:** Dark Navy (#1A237E) - 가독성 및 권위 부여.

#### 2.2. 타이포그래피 (Typography)
*   **폰트:** Pretendard (또는 Noto Sans KR) - 모던하고 안정적인 느낌.
*   **헤드라인 (A):** Bold, 28pt. (Navy)
*   **핵심 수치 (B):** Extra Bold, 64pt. (Sage Green) - '99.99%'를 압도적으로 강조.
*   **서브 텍스트:** Regular, 14pt. (Dark Gray)

#### 2.3. 상호작용 및 애니메이션 (Interaction & Animation)
*   **Index Load:** 데이터 로딩 시, 게이지가 'Chaos (빨간색 불규칙한 움직임)'에서 'Clarity (부드러운 녹색으로 안정화)'로 전환되는 애니메이션을 적용. (Chaos $\to$ Clarity 시각화의 핵심)
*   **Hover Effect:** 인덱스 게이지 위에 마우스를 올리면, "현재 0.01%의 위험 범위 내에 있습니다."와 같은 상세 설명 툴팁이 나타나야 함.

## ⚙️ 개발팀 전달 사항 (Handoff Summary)
*   **KPI:** SI Index Gauge의 핵심 목표는 **'직관적인 통제감'** 제공입니다. 복잡한 수치를 제시하는 것이 아니라, '0.01%라는 극도로 낮은 위험 확률'을 시각적 색상(Sage Green)과 수치(99.99%)로 즉시 체감하게 해야 합니다.
*   **최우선 구현:** '99.99%' 수치를 가장 크고, 가장 신뢰감 있는 Sage Green으로 표현하는 것이 최우선입니다.

</create_file>

📊 평가: 완료 — 모든 이전 디자인 시스템 가이드를 통합하여 최종 개발 인계가 가능한 고해상도 목업 스펙을 산출했습니다.
📝 다음 단계: 코다리에게 `sessions/2026-12-27T08-00/SI_Index_Gauge_Final_Mockup_Handoff_V3.0.md`를 전달하여 실제 프로토타이핑을 요청하십시오.

---
## 📁 파일 액션 결과

✅ 생성: d:\AI 1인 기업 test\sessions\2026-12-27T08-00\SI_Index_Gauge_Final_Mockup_Handoff_V3.0.md
