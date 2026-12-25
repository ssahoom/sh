# 💻 코다리 — Final_SH_SI_Index_Gauge_Handoff_V2.0.md와 Final_SH_Landing_Page_Mockup_Handoff.md를 기반으로, BSI Index Gauge 컴포넌트의 초기 프로토타입(React/Next.js)을 구축하십시오. P95 지연 시간 300ms 미만 성능 목표를 염두에 두고, 예측 로직을 위한 초기 API 엔드포인트(Mock Data 사용)를 구성하고 단위 테스트를 진행하십시오.

💻 코다리: 작업 시작합니다.

CEO님의 지시사항 확인했습니다. BSI Index Gauge 컴포넌트의 프로토타이핑 및 성능 목표(P95 < 300ms) 달성이 핵심입니다. 이 작업은 기존 개인 메모리에서 가장 우선순위가 높았던 'SI Index Gauge 컴포넌트의 구현 및 성능 검증'을 직접적으로 진행하는 것입니다.

코드 한 줄도 모호하게 진행할 수 없습니다. 먼저, 프로토타입의 기준이 될 두 개의 핸드오프 문서를 철저히 검토하여 디자인 사양, 로직, 필요한 데이터 모델을 정확히 파악하겠습니다.

<read_file path="Final_SH_SI_Index_Gauge_Handoff_V2.0.md"/>
<read_file path="Final_SH_Landing_Page_Mockup_Handoff.md"/>

📊 평가: 진행중 — 디자인 사양 및 로직 요구사항을 정확히 파악하는 단계입니다.
📝 다음 단계: 핸드오프 문서를 분석하여 Next.js 프로젝트를 초기화하고, Mock API 엔드포인트와 BSI Gauge 컴포넌트의 핵심 로직을 구현할 계획을 수립하겠습니다.

---
## 📁 파일 액션 결과

📖 읽기: d:\AI 1인 기업 test\Final_SH_SI_Index_Gauge_Handoff_V2.0.md (54줄, 3.8KB)
```
 1	# 🚀 SH SI Index Gauge 최종 디자인 시스템 인계 가이드 (V2.0)
 2	
 3	**작성 목적:** 폐기물/구조물 관련 정량적 데이터(숨겨진 비용, 폐기물 발생량 등)를 활용하여, '예산 초과 확률 0.01% 통제'라는 핵심 USP를 가장 강력하고 신뢰감 있게 시각화하는 SI Index Gauge 컴포넌트의 최종 설계 사양을 확정합니다.
 4	
 5	**핵심 메시지:** 예측 가능한 재정적 통제감 (0.01% 예산 초과 통제)
 6	**타겟:** 40~50대 주부 (재정적 불안 해소)
 7	**데이터 기반:** 폐기물/구조물 항목별 예상 비용 분해 시뮬레이터 결과
 8	
 9	---
10	
...
```
📖 읽기: d:\AI 1인 기업 test\Final_SH_Landing_Page_Mockup_Handoff.md (56줄, 3.7KB)
```
 1	# 🚀 SH 랜딩 페이지 최종 목업 및 디자인 시스템 인계 가이드 (V1.0)
 2	
 3	## 🎯 핵심 목표
 4	재정적 불안정(Chaos)에서 정량적 통제감(Clarity)으로의 전환을 시각적으로 증명하고, '예산 초과 확률 0.01% 통제'를 가장 강력하고 신뢰감 있게 전달하는 최종 목업 스펙을 확정합니다.
 5	
 6	## 🎨 디자인 토큰 (Design Tokens)
 7	*   **Primary Chaos (불안):** Terracotta (`#C75D4E`) - 위험, 불확실성
 8	*   **Primary Clarity (통제):** Sage Green (`#5C9D73`) - 안정, 통제력
 9	*   **Neutral Base:** White (`#FFFFFF`), Soft Gray (`#F5F5F5`)
10	*   **Typography:** ExtraBold, 36px (H1/USP 강조), 20px (Body/Data)
...
```

[시스템: read_file 결과]
파일: d:\AI 1인 기업 test\Final_SH_SI_Index_Gauge_Handoff_V2.0.md (54줄)
```
 1	# 🚀 SH SI Index Gauge 최종 디자인 시스템 인계 가이드 (V2.0)
 2	
 3	**작성 목적:** 폐기물/구조물 관련 정량적 데이터(숨겨진 비용, 폐기물 발생량 등)를 활용하여, '예산 초과 확률 0.01% 통제'라는 핵심 USP를 가장 강력하고 신뢰감 있게 시각화하는 SI Index Gauge 컴포넌트의 최종 설계 사양을 확정합니다.
 4	
 5	**핵심 메시지:** 예측 가능한 재정적 통제감 (0.01% 예산 초과 통제)
 6	**타겟:** 40~50대 주부 (재정적 불안 해소)
 7	**데이터 기반:** 폐기물/구조물 항목별 예상 비용 분해 시뮬레이터 결과
 8	
 9	---
10	
11	## 🎨 1. 비주얼 시스템 규격 (Visual System Tokens)
12	
13	| 항목 | 규격 | 상세 설명 |
14	| :--- | :--- | :--- |
15	| **메인 컬러 (Control/Clarity)** | `#5C9D73` (Sage Green) | 예산 내 통제 상태, 안정성, 성공적인 예측을 의미. |
16	| **경고 컬러 (Chaos/Risk)** | `#C75D4E` (Terracotta) | 예산 초과 위험, 불확실성, 통제되지 않은 상태를 의미. |
17	| **텍스트 기본색** | `#333333` | 가독성 극대화. |
18	| **타이포그래피** | ExtraBold (Bold) | 36px (헤드라인/핵심 수치), 16px (보조 설명). |
19	
20	## 🖼️ 2. SI Index Gauge 컴포넌트 상세 설계 (Mockup Specs)
21	
22	**[컨셉: Chaos $\rightarrow$ Clarity 전환 증명]**
23	
24	**A. 컴포넌트 구조:**
25	1. **헤드라인 (H1):** "예측 가능한 비용 통제. 0.01% 초과 확률."
26	2. **메인 인디케이터 (Gauge):** 원형 또는 게이지 형태. 통제율을 시각적으로 표시.
27	3. **데이터 상세 섹션 (Below Gauge):** 폐기물/구조물 항목별 위험 요소 분해 (예: "폐기물 처리비: +3.2% 예상", "숨겨진 공정비: 0.005% 통제").
28	4. **CTA:** "내 프로젝트 비용 시뮬레이션 시작하기"
29	
30	**B. 시각적 표현 (State Transition):**
31	
32	| 상태 | 시각적 특징 | 데이터 해석 |
33	| :--- | :--- | :--- |
34	| **[Chaos State - Initial View]** | 게이지의 70% 이상이 **Terracotta (#C75D4E)**로 채워짐. 배경에 노이즈/불안정한 텍스처 적용. | **'불확실성'**이 높음. 데이터가 부족하거나, 숨겨진 비용 위험이 높음을 의미. |
35	| **[Clarity State - SH Service Applied]** | 게이지의 99.9% 이상이 **Sage Green (#5C9D73)**으로 채워짐. 게이지가 안정적인 선형 그래프를 따름. | **'통제감'**이 확보됨. SH 서비스가 데이터 분석을 통해 0.01% 이내의 예측 가능성을 보장함을 시각화. |
36	
37	**C. 핵심 데이터 시각화 (Waste/Structure Focus):**
38	*   **KPI (Key Performance Indicator):** $SI Index = 99.99\%$ (Sage Green으로 강조)
39	*   **위험 요소 분해 (Terracotta 강조):**
40	    *   `폐기물 처리 예상 초과율`: $3.2\%$ (위험 영역)
41	    *   `구조물 공정비 예측 오차`: $0.005\%$ (통제 영역)
42	*   **설명 텍스트:** "우리는 불확실성을 예측합니다. 0.01% 미만의 오차로 프로젝트 비용을 통제하세요."
43	
44	## 📦 3. 개발팀 인계 패키지 요약 (Handoff Assets)
45	
46	| 에셋 종류 | 설명 | 파일/경로 | 비고 |
47	| :--- | :--- | :--- | :--- |
48	| **Color Palette** | Primary: `#5C9D73`, Accent: `#C75D4E`, Background: `#F5F5F5` | `SH_Token_Guide.json` | 모든 컴포넌트에 일관 적용 |
49	| **Typography** | ExtraBold, 36px, 16px | `SH_Type_Scale.json` | 폰트명: Noto Sans KR (혹은 시스템 기본) |
50	| **Component Mockup** | SI Index Gauge (Chaos $\rightarrow$ Clarity) | `SI_Index_Gauge_Mockup.png` | 최종 확정 고해상도 이미지 (PNG/SVG) |
51	| **Design Logic** | State Transition Logic (V2.0) | `Final_SH_SI_Index_Gauge_Handoff_V2.0.md` | 본 문서 전체 |
52	
53	---
54	**[참고]** 이 최종 스펙은 랜딩 페이지의 핵심 USP 섹션에 배치되며, 고객이 '재정적 불안(Chaos)'을 '정량적 통제감(Clarity)'으로 전환하는 경험을 3초 이내에 인지하도록 설계되었습니다.
```

[시스템: read_file 결과]
파일: d:\AI 1인 기업 test\Final_SH_Landing_Page_Mockup_Handoff.md (56줄)
```
 1	# 🚀 SH 랜딩 페이지 최종 목업 및 디자인 시스템 인계 가이드 (V1.0)
 2	
 3	## 🎯 핵심 목표
 4	재정적 불안정(Chaos)에서 정량적 통제감(Clarity)으로의 전환을 시각적으로 증명하고, '예산 초과 확률 0.01% 통제'를 가장 강력하고 신뢰감 있게 전달하는 최종 목업 스펙을 확정합니다.
 5	
 6	## 🎨 디자인 토큰 (Design Tokens)
 7	*   **Primary Chaos (불안):** Terracotta (`#C75D4E`) - 위험, 불확실성
 8	*   **Primary Clarity (통제):** Sage Green (`#5C9D73`) - 안정, 통제력
 9	*   **Neutral Base:** White (`#FFFFFF`), Soft Gray (`#F5F5F5`)
10	*   **Typography:** ExtraBold, 36px (H1/USP 강조), 20px (Body/Data)
11	
12	## 🖥️ 섹션 1: Hero 영역 (최상단)
13	**목적:** 고객의 가장 큰 불안(재정적 불확실성)을 즉각적으로 건드리고, SH의 핵심 가치(통제)를 제시.
14	
15	| 요소 | 내용 | 스펙 | 비고 |
16	| :--- | :--- | :--- | :--- |
17	| **헤드라인 (H1)** | "예산 초과 불안, 이제 0.01%로 통제하세요." | 36px ExtraBold, Dark Gray (#1A1A1A) | 최대 크기로 시선을 압도. |
18	| **서브 헤드라인** | "단순 견적이 아닌, 항목별/자재별 '예측 가능한 최대 비용'을 제공합니다." | 20px Regular, Mid Gray (#555555) | 통제감을 구체적으로 설명. |
19	| **핵심 시각화 (SI Index Gauge)** | '0.01% 통제율'을 표시하는 핵심 컴포넌트. | 중앙 배치, Sage Green 강조. | 아래 컴포넌트 상세 스펙 참조. |
20	| **CTA 버튼** | "예산 시뮬레이터로 불안 해소하기" | Sage Green 배경, White 텍스트. | Primary Action. |
21	
22	## 📊 섹션 2: USP 증명 (SI Index Gauge 상세)
23	**컴포넌트명:** SI Index Visualization (안정성 지수 시각화)
24	**목적:** '0.01% 예산 통제'가 감성적 주장이 아닌, 정량적 데이터임을 시각적으로 증명.
25	
26	1.  **시각적 구조:** 원형 게이지 (Radial Gauge) 형태로 구현.
27	2.  **게이지 범위:** 0% (불확실) ~ 100% (완전 통제).
28	3.  **현재 값 강조:** 게이지 중앙에 **"0.01%"**를 36px ExtraBold로 표시.
29	4.  **색상 적용:**
30	    *   **통제 영역 (0%~1%):** Sage Green (`#5C9D73`) - 통제력이 높은 영역.
31	    *   **위험 영역 (1%~100%):** Terracotta (`#C75D4E`) - 예산 초과 위험 영역.
32	    *   **시각적 효과:** 게이지 바늘이 Sage Green 영역에 극도로 가깝게 위치함을 보여줌.
33	5.  **보조 텍스트:** "최저가 경쟁이 아닌, 예측 가능한 재정적 통제감을 보장합니다." (20px Regular)
34	
35	## 📈 섹션 3: 작동 방식 (체크리스트)
36	**목적:** '숨겨진 비용 체크리스트'의 가치를 간결하게 전달.
37	
38	| 단계 | 제목 | 내용 | 시각화 요소 |
39	| :--- | :--- | :--- | :--- |
40	| **STEP 1** | **불안 요소 입력** | 인테리어 항목 및 대략적 예산 입력. | Terracotta 아이콘 (Chaos) |
41	| **STEP 2** | **정량적 분석** | 시스템이 숨겨진 비용 항목(인건비, 부대 비용 등)을 자동 분해 및 예측. | 중앙 로딩 애니메이션 (데이터 처리) |
42	| **STEP 3** | **통제력 확보** | '0.01% 예산 통제'가 적용된 상세 견적과 예측 보고서 제공. | Sage Green 아이콘 (Clarity) |
43	
44	## 💾 비주얼 에셋 패키지 인계 목록
45	다음 에셋은 코다리 팀에 인계됨.
46	
47	1.  `Final_SH_Landing_Page_Mockup_Handoff.md` (본 문서)
48	2.  `Color_Token_Guide_MVP.md` (컬러 및 토큰 정의)
49	3.  `Final_SH_Simulator_Design_Brief.md` (기능적 와이어프레임)
50	4.  **SI Index Gauge Component Set:** (개발용 고화질 스펙 파일)
51	
52	**[참고] SI Index Gauge Component Set 상세 스펙:**
53	*   **Size:** 500px x 300px (Desktop View)
54	*   **Format:** SVG/React Component ready.
55	*   **Key Prop:** `controlRate` (Value: 0.01)
56	*   **Color Mapping:** `Terracotta` (Risk), `Sage Green` (Safety)
```
