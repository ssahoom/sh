# 💻 코다리 — 최종 디자인 사양서(specs/SI_Index_Gauge_Component_Set.md)를 기반으로 SI Index Gauge 컴포넌트의 프론트엔드 프로토타입 구현을 시작하십시오. O(1) 복잡도 및 P95 < 300ms 성능 제약을 반드시 준수하며, Sage Green 및 Terracotta 색상 규정을 완벽하게 반영해야 합니다.

💻 코다리: 작업 시작합니다.

CEO님의 지시사항을 확인했습니다. SI Index Gauge 컴포넌트의 프론트엔드 프로토타입 구현을 시작하겠습니다. O(1) 복잡도와 P95 < 300ms 성능 제약은 핵심 비즈니스 요구사항이므로, 설계부터 엄격하게 준수할 것입니다. ⚙️

먼저, 최종 디자인 사양서인 `specs/SI_Index_Gauge_Component_Set.md`를 읽어 컴포넌트의 정확한 요구사항(색상, 상태, 애니메이션 등)을 파악하겠습니다. 코드 한 줄도 그냥 안 넘기니까요.

<read_file path="specs/SI_Index_Gauge_Component_Set.md"/>

📊 평가: 진행중 — 핵심 디자인 사양서를 파악하는 단계입니다.
📝 다음 단계: 사양서 내용을 바탕으로 TypeScript 기반의 Gauge 컴포넌트 파일(`Gauge.tsx`)을 생성하고, 초기 구조 및 색상 변수를 정의할 예정입니다.

---
## 📁 파일 액션 결과

📖 읽기: d:\AI 1인 기업 test\specs\SI_Index_Gauge_Component_Set.md (49줄, 3.4KB)
```
 1	# 🟢 SI Index Visualization Component Set (Developer Handover)
 2	
 3	## 🎯 컴포넌트 개요
 4	*   **이름:** SI Index Gauge (Stability Index Gauge)
 5	*   **목표:** 고객의 재정적 불안정성(Chaos)을 정량적 통제감(Clarity)으로 시각화하여 '예측 가능한 평온함(Grounded Clarity)'을 전달.
 6	*   **타겟:** 40~50대 주부 (안정감, 실용성 중시).
 7	*   **핵심 지표:** 예산 초과 확률 통제율 (Target: $\le$ 1.01).
 8	
 9	## 🎨 디자인 시스템 및 색상 규정
10	| 명칭 | 용도 | HEX Code | RGB | 상태 | 비고 |
...
```

[시스템: read_file 결과]
파일: d:\AI 1인 기업 test\specs\SI_Index_Gauge_Component_Set.md (49줄)
```
 1	# 🟢 SI Index Visualization Component Set (Developer Handover)
 2	
 3	## 🎯 컴포넌트 개요
 4	*   **이름:** SI Index Gauge (Stability Index Gauge)
 5	*   **목표:** 고객의 재정적 불안정성(Chaos)을 정량적 통제감(Clarity)으로 시각화하여 '예측 가능한 평온함(Grounded Clarity)'을 전달.
 6	*   **타겟:** 40~50대 주부 (안정감, 실용성 중시).
 7	*   **핵심 지표:** 예산 초과 확률 통제율 (Target: $\le$ 1.01).
 8	
 9	## 🎨 디자인 시스템 및 색상 규정
10	| 명칭 | 용도 | HEX Code | RGB | 상태 | 비고 |
11	| :--- | :--- | :--- | :--- | :--- | :--- |
12	| **Sage Green** | 통제/안정/성공 (Target $\le 1.01$) | `#5C9D73` | (92, 157, 115) | Success | 안정적이고 차분한 느낌 부여. |
13	| **Terracotta** | 위험/불안/경고 (Target $\ge 1.2$) | `#B85C3A` | (184, 92, 58) | Danger | 긴장감 있는 색상 전환. |
14	| **Neutral Gray** | 배경/텍스트 | `#EAEAEF` | (234, 234, 239) | Base | 깔끔하고 지적인 느낌 유지. |
15	| **Glow Effect** | 통제 강조 (1.01) | N/A | N/A | Accent | Sage Green 영역에 미세한 '평온함' 글로우 적용. |
16	
17	## 🖋️ 타이포그래피
18	*   **Primary Font:** Noto Sans KR (안정적이고 가독성 높은 산세리프체)
19	*   **Header (H1):** 28px Bold (Grounded Clarity 톤앤매너 강조)
20	*   **Value Display:** 36px ExtraBold (가장 중요하며, 0.01% 통제율 강조를 위해 가장 크게 표시)
21	*   **Subtext:** 14px Regular (측정 단위, 설명 등 보조 정보)
22	
23	## 📐 레이아웃 및 구조 (Wireframe Specification)
24	**A. 게이지 영역 (Visualization)**
25	*   **형태:** 반원형(Semi-Circular) 또는 원형(Radial) 프로그레스 바.
26	*   **최대 범위:** 0.5 (최적 통제) ~ 1.5 (심각한 위험).
27	*   **구간 정의:**
28	    *   `0.5` ~ `1.01`: **Sage Green** (완벽한 통제 영역)
29	    *   `1.01` ~ `1.2`: **Light Terracotta** (주의/경계 영역)
30	    *   `1.2` 이상: **Deep Terracotta** (위험/불안 영역)
31	*   **강조 포인트 (0.01% 통제율):**
32	    *   게이지의 1.01 지점은 시각적으로 **점선 또는 작은 아이콘**으로 명확히 표시되어야 합니다.
33	    *   이 지점 통과 시, 게이지 주변에 **미세한 Sage Green Glow** 애니메이션이 발생하여 '예측 가능한 평온함'을 심리적으로 전달합니다.
34	
35	**B. 데이터 표시 영역 (Information Panel)**
36	*   **Primary Value:** `[현재 지수] (예: 0.98)` - 36px ExtraBold로 표시.
37	*   **Sub Value:** `예산 초과 확률 통제율` - 14px Regular로 표시.
38	*   **Status Indicator:**
39	    *   **Success State (Index $\le 1.01$):** Sage Green 텍스트와 작은 체크 아이콘.
40	    *   **Danger State (Index $\ge 1.2$):** Terracotta 텍스트와 경고 삼각형 아이콘.
41	
42	## 🔄 인터랙션 로직 (UX/UI Flow)
43	1.  **Initial Load:** 게이지는 Neutral Gray 상태로 로딩되며, 데이터 로딩 중임을 표시.
44	2.  **Success State ($\le 1.01$):**
45	    *   게이지 바는 Sage Green으로 채워지고, 데이터 값 옆에 **'평온함 유지 중'** 텍스트가 Sage Green으로 표시됨.
46	    *   **[Glow Effect]** 활성화: 1.01 지점 주변에서 미세한 Sage Green 빛이 퍼짐 (Soft Pulse Animation).
47	3.  **Danger State ($\ge 1.2$):**
48	    *   게이지 바는 Deep Terracotta로 채워지고, 데이터 값 옆에 **'경고: 통제력 상실 임박'** 텍스트가 Terracotta로 표시됨.
49	    *   **[Alert Effect]** 활성화: 게이지 바가 붉은색으로 빠르게 깜빡임 (Urgent Flashing Animation).
```
