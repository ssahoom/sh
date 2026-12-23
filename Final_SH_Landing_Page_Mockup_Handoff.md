# 🚀 SH 랜딩 페이지 최종 목업 및 디자인 시스템 인계 가이드 (V1.0)

## 🎯 핵심 목표
재정적 불안정(Chaos)에서 정량적 통제감(Clarity)으로의 전환을 시각적으로 증명하고, '예산 초과 확률 0.01% 통제'를 가장 강력하고 신뢰감 있게 전달하는 최종 목업 스펙을 확정합니다.

## 🎨 디자인 토큰 (Design Tokens)
*   **Primary Chaos (불안):** Terracotta (`#C75D4E`) - 위험, 불확실성
*   **Primary Clarity (통제):** Sage Green (`#5C9D73`) - 안정, 통제력
*   **Neutral Base:** White (`#FFFFFF`), Soft Gray (`#F5F5F5`)
*   **Typography:** ExtraBold, 36px (H1/USP 강조), 20px (Body/Data)

## 🖥️ 섹션 1: Hero 영역 (최상단)
**목적:** 고객의 가장 큰 불안(재정적 불확실성)을 즉각적으로 건드리고, SH의 핵심 가치(통제)를 제시.

| 요소 | 내용 | 스펙 | 비고 |
| :--- | :--- | :--- | :--- |
| **헤드라인 (H1)** | "예산 초과 불안, 이제 0.01%로 통제하세요." | 36px ExtraBold, Dark Gray (#1A1A1A) | 최대 크기로 시선을 압도. |
| **서브 헤드라인** | "단순 견적이 아닌, 항목별/자재별 '예측 가능한 최대 비용'을 제공합니다." | 20px Regular, Mid Gray (#555555) | 통제감을 구체적으로 설명. |
| **핵심 시각화 (SI Index Gauge)** | '0.01% 통제율'을 표시하는 핵심 컴포넌트. | 중앙 배치, Sage Green 강조. | 아래 컴포넌트 상세 스펙 참조. |
| **CTA 버튼** | "예산 시뮬레이터로 불안 해소하기" | Sage Green 배경, White 텍스트. | Primary Action. |

## 📊 섹션 2: USP 증명 (SI Index Gauge 상세)
**컴포넌트명:** SI Index Visualization (안정성 지수 시각화)
**목적:** '0.01% 예산 통제'가 감성적 주장이 아닌, 정량적 데이터임을 시각적으로 증명.

1.  **시각적 구조:** 원형 게이지 (Radial Gauge) 형태로 구현.
2.  **게이지 범위:** 0% (불확실) ~ 100% (완전 통제).
3.  **현재 값 강조:** 게이지 중앙에 **"0.01%"**를 36px ExtraBold로 표시.
4.  **색상 적용:**
    *   **통제 영역 (0%~1%):** Sage Green (`#5C9D73`) - 통제력이 높은 영역.
    *   **위험 영역 (1%~100%):** Terracotta (`#C75D4E`) - 예산 초과 위험 영역.
    *   **시각적 효과:** 게이지 바늘이 Sage Green 영역에 극도로 가깝게 위치함을 보여줌.
5.  **보조 텍스트:** "최저가 경쟁이 아닌, 예측 가능한 재정적 통제감을 보장합니다." (20px Regular)

## 📈 섹션 3: 작동 방식 (체크리스트)
**목적:** '숨겨진 비용 체크리스트'의 가치를 간결하게 전달.

| 단계 | 제목 | 내용 | 시각화 요소 |
| :--- | :--- | :--- | :--- |
| **STEP 1** | **불안 요소 입력** | 인테리어 항목 및 대략적 예산 입력. | Terracotta 아이콘 (Chaos) |
| **STEP 2** | **정량적 분석** | 시스템이 숨겨진 비용 항목(인건비, 부대 비용 등)을 자동 분해 및 예측. | 중앙 로딩 애니메이션 (데이터 처리) |
| **STEP 3** | **통제력 확보** | '0.01% 예산 통제'가 적용된 상세 견적과 예측 보고서 제공. | Sage Green 아이콘 (Clarity) |

## 💾 비주얼 에셋 패키지 인계 목록
다음 에셋은 코다리 팀에 인계됨.

1.  `Final_SH_Landing_Page_Mockup_Handoff.md` (본 문서)
2.  `Color_Token_Guide_MVP.md` (컬러 및 토큰 정의)
3.  `Final_SH_Simulator_Design_Brief.md` (기능적 와이어프레임)
4.  **SI Index Gauge Component Set:** (개발용 고화질 스펙 파일)

**[참고] SI Index Gauge Component Set 상세 스펙:**
*   **Size:** 500px x 300px (Desktop View)
*   **Format:** SVG/React Component ready.
*   **Key Prop:** `controlRate` (Value: 0.01)
*   **Color Mapping:** `Terracotta` (Risk), `Sage Green` (Safety)