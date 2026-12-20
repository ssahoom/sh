# 💻 코다리 — 최종 확정된 'Final_Concept_B_C_Design_Specs.md'를 참고하여, 인스타그램 A/B 테스트용 Mockup 3종(Concept B, C 포함)의 프로토타입을 제작하십시오. 디자인 규정(Sage Green Glow, Pretendard, Grid System) 준수 여부를 최우선으로 검증하며, 개발 완료 시 'Mockup QA Checklist'를 통해 자체 검증 루프를 실행하십시오.

💻 코다리: 작업 시작합니다.

CEO 지시 확인했습니다. 최종 확정된 디자인 스펙을 기반으로 Concept B와 Concept C의 인스타그램 A/B 테스트용 프로토타입 Mockup을 제작하고, 디자인 규정 준수 여부를 100% 검증하는 작업을 진행하겠습니다.

시니어 엔지니어로서, 코드 한 줄도 '왜', '어떻게' 작동하는지 명확히 해야 합니다. 디자인 스펙과 QA 체크리스트를 먼저 읽어서, 이번 Mockup이 기존의 '불안정성 $\rightarrow$ 통제감' 내러티브와 모든 규정(Sage Green Glow, Pretendard, Grid System)을 완벽히 준수하는지 검토하겠습니다.

먼저, 작업에 필요한 최종 디자인 스펙 파일과 QA 체크리스트를 읽어보겠습니다.

<read_file path="Final_Concept_B_C_Design_Specs.md"/>
<read_file path="Mockup_QA_Checklist.md"/>

📊 평가: 진행중 — 최종 디자인 스펙과 QA 체크리스트를 분석해야 정확한 구현 로직을 설계할 수 있습니다.
📝 다음 단계: 스펙 분석 결과를 바탕으로 Concept B 및 Concept C Mockup을 구현하고 자체 검증 루프를 실행합니다.

---
## 📁 파일 액션 결과

📖 읽기: d:\AI 1인 기업 test\Final_Concept_B_C_Design_Specs.md (63줄, 4.8KB)
```
 1	# 📐 SH 디자인 스펙 최종 확정: Concept B & C
 2	
 3	## 🎯 목표 개요
 4	본 문서는 SH 서비스의 인스타그램 A/B 테스트 및 랜딩 페이지에 사용될 Concept B와 Concept C에 대한 최종 디자인 스펙을 제공합니다. 모든 디자인은 **'불안정성(Chaos/Deep Red)' $\rightarrow$ '통제감(Clarity/Sage Green)'**의 시각적 여정을 극대화하는 데 중점을 둡니다.
 5	
 6	---
 7	
 8	## 🔵 Concept B: '불확실성의 해체' (Deconstruction of Uncertainty)
 9	
10	### 📖 시각적 내러티브 (Storytelling)
...
```
📖 읽기: d:\AI 1인 기업 test\Mockup_QA_Checklist.md (34줄, 3.4KB)
```
 1	# 🔎 Mockup 최종 디자인 QA 브리프 (Codary용)
 2	
 3	**목표:** `final_design_brief.md`에 명시된 모든 디자인 규정(Sage Green Glow, Pretendard, 데이터 기반 통제감)을 100% 준수하는 프로토타입 Mockup 3종 검증.
 4	
 5	## 1. 🎨 비주얼 시스템 검증 항목 (Visual System Check)
 6	
 7	| 항목 | 기준 (Source: final_design_brief.md) | 검증 요구사항 (Code Requirement) |
 8	| :--- | :--- | :--- |
 9	| **메인 컬러** | Sage Green: `#4CAF50` (신뢰, 안정감) | 배경 요소, 핵심 버튼, 통계 그래프의 기본 색상으로 사용되어야 함. **절대** 채도가 과도하게 높아서는 안 됨. |
10	| **액센트 컬러** | Glow Effect: `#A8D8B0` (긍정적 변화, 확신) | SI 지수 상승, 긍정적 결과 예측 등 **'데이터 기반의 확신'**을 시각적으로 나타내는 하이라이트 및 테두리로 사용되어야 함. (Glow 효과 구현 필수) |
...
```

[시스템: read_file 결과]
파일: d:\AI 1인 기업 test\Final_Concept_B_C_Design_Specs.md (63줄)
```
 1	# 📐 SH 디자인 스펙 최종 확정: Concept B & C
 2	
 3	## 🎯 목표 개요
 4	본 문서는 SH 서비스의 인스타그램 A/B 테스트 및 랜딩 페이지에 사용될 Concept B와 Concept C에 대한 최종 디자인 스펙을 제공합니다. 모든 디자인은 **'불안정성(Chaos/Deep Red)' $\rightarrow$ '통제감(Clarity/Sage Green)'**의 시각적 여정을 극대화하는 데 중점을 둡니다.
 5	
 6	---
 7	
 8	## 🔵 Concept B: '불확실성의 해체' (Deconstruction of Uncertainty)
 9	
10	### 📖 시각적 내러티브 (Storytelling)
11	**주제:** 복잡하고 파편화된 지출 항목(Pain Point)이 시스템적인 분석을 통해 단순하고 명확한 수치로 해체되는 과정.
12	**감성적 흐름:** "어디로 돈이 새는지 모르는 막막함" $\rightarrow$ "데이터 기반으로 모든 것을 파악하는 명확성".
13	
14	### 🎨 디자인 스펙 및 시각적 전환 흐름
15	1.  **Chaos (불안정성 - 시작):**
16	    *   **시각 요소:** 여러 개의 흩어진 화살표, 깨진 그래프, 불규칙적인 레이아웃(Asymmetric Grid).
17	    *   **컬러 적용:** Deep Red (#B22222)를 주조로 사용. 높은 채도와 대비를 통해 혼란을 표현.
18	    *   **타이포 적용:** 제목은 비정형적 배치, 폰트 크기는 불규칙하게 배치하여 불안감을 증폭.
19	    *   **핵심 메시지:** "매달 발생하는 예측 불가능한 비용들"
20	2.  **Transition (전환):**
21	    *   **시각 요소:** 파편화된 요소들이 중앙의 특정 지점(SI Index)으로 수렴하는 모션/레이아웃.
22	    *   **컬러 적용:** Deep Red가 점진적으로 Sage Green (#4CAF50)으로 변색되는 그라디언트 효과를 사용.
23	    *   **효과:** 데이터가 '수렴'하는 시각적 움직임을 강조 (모션 그래픽의 경우).
24	3.  **Clarity (통제감 - 결과):**
25	    *   **시각 요소:** 완벽하게 대칭적인 Grid System 위에 놓인, 명확한 SI Index 게이지.
26	    *   **컬러 적용:** Sage Green을 주조로 사용하며, '데이터 기반 확신'을 나타내는 Glow 효과를 SI Index 숫자/바에 적용.
27	    *   **타이포 적용:** 모든 수치는 볼드 처리된 Pretendard를 사용하며, 명확한 폰트 크기 계층 구조를 유지.
28	    *   **핵심 메시지:** "99% 예측 가능한 비용으로 전환됩니다."
29	
30	---
31	
32	## 🟢 Concept C: '통제된 평온함' (Controlled Serenity)
33	
34	### 📖 시각적 내러티브 (Storytelling)
35	**주제:** 불안정한 재정 상태가 해결된 후 얻게 되는 심리적 안정감과 평온함(Serenity). 기능적 통제감(Control)을 감성적 안도감으로 치환.
36	**감성적 흐름:** "재정적 압박감으로 인한 긴장" $\rightarrow$ "데이터가 가져다준 명료한 평온함".
37	
38	### 🎨 디자인 스펙 및 시각적 전환 흐름
39	1.  **Chaos (불안정성 - 시작):**
40	    *   **시각 요소:** 불안정한 선형 패턴, 어두운 배경, 미세하게 흔들리는 듯한(jitter) 시각 효과.
41	    *   **컬러 적용:** Deep Red를 배경의 미세한 노이즈(Noise) 효과로 사용. 전체적으로 명도가 낮고 무거운 톤.
42	    *   **타이포 적용:** 질문형 헤드라인을 사용하여 고객의 '불안'을 대변. (예: "혹시 비용 예측이 어렵지는 않으신가요?")
43	2.  **Transition (전환):**
44	    *   **시각 요소:** 어둠(Chaos) 속에서 Sage Green의 빛이 천천히 확산되는 시각적 표현.
45	    *   **컬러 적용:** Deep Red가 점진적으로 Sage Green으로 침투하는 '빛의 확산' 모션.
46	    *   **효과:** 재정적 문제 해결이 '외부에서 내부로 침투하는 안정감'을 상징.
47	3.  **Clarity (통제감 - 결과):**
48	    *   **시각 요소:** 미니멀하고 정돈된 Grid System. 배경은 밝고 깔끔한 Sage Green 톤.
49	    *   **컬러 적용:** Sage Green을 메인 배경색으로 사용. Deep Red는 경고/주의 아이콘에만 극소량 사용.
50	    *   **타이포 적용:** 간결하고 확신에 찬 서술형 문구 사용. Pretendard를 사용하되, 제목은 단호하게 볼드 처리.
51	    *   **핵심 메시지:** "더 이상 불필요한 걱정 없이, 예측 가능한 미래를 만드세요."
52	
53	---
54	
55	## 🛠️ 개발자(Codary) 참고 사항
56	
57	| 요소 | Concept B (해체) | Concept C (평온함) |
58	| :--- | :--- | :--- |
59	| **주요 목적** | 문제의 구조적 해부 (분석력 강조) | 해결 후의 심리적 안정감 (결과 강조) |
60	| **시각적 핵심** | 파편화 $\rightarrow$ 수렴 (Convergence) | 어둠 $\rightarrow$ 빛의 확산 (Diffusion) |
61	| **Chaos 시각화** | Deep Red, 비대칭, 노이즈 | Deep Red, Low Brightness, 불안정 패턴 |
62	| **Clarity 시각화** | Sage Green, Grid, SI Index (Glow) | Sage Green, Minimalist, Open Space |
63	| **CTA 톤** | "분석하세요", "통제하세요" (Action-Oriented) | "평온을 찾으세요", "안심하세요" (Emotion-Oriented) |
```

[시스템: read_file 결과]
파일: d:\AI 1인 기업 test\Mockup_QA_Checklist.md (34줄)
```
 1	# 🔎 Mockup 최종 디자인 QA 브리프 (Codary용)
 2	
 3	**목표:** `final_design_brief.md`에 명시된 모든 디자인 규정(Sage Green Glow, Pretendard, 데이터 기반 통제감)을 100% 준수하는 프로토타입 Mockup 3종 검증.
 4	
 5	## 1. 🎨 비주얼 시스템 검증 항목 (Visual System Check)
 6	
 7	| 항목 | 기준 (Source: final_design_brief.md) | 검증 요구사항 (Code Requirement) |
 8	| :--- | :--- | :--- |
 9	| **메인 컬러** | Sage Green: `#4CAF50` (신뢰, 안정감) | 배경 요소, 핵심 버튼, 통계 그래프의 기본 색상으로 사용되어야 함. **절대** 채도가 과도하게 높아서는 안 됨. |
10	| **액센트 컬러** | Glow Effect: `#A8D8B0` (긍정적 변화, 확신) | SI 지수 상승, 긍정적 결과 예측 등 **'데이터 기반의 확신'**을 시각적으로 나타내는 하이라이트 및 테두리로 사용되어야 함. (Glow 효과 구현 필수) |
11	| **배경 컬러** | `#FAFAFA` (깨끗함, 전문성) | 전체적인 UI의 바탕색이며, 콘텐츠와 컴포넌트의 대비(Contrast)를 높여 가독성을 극대화해야 함. |
12	| **타이포그래피** | Pretendard | 폰트의 가독성이 최우선. 제목(H1/H2)은 볼드(Bold)를 사용하여 데이터의 중요도를 강조하고, 본문은 명료하게 전달해야 함. |
13	
14	## 2. 📐 레이아웃 및 UX 검증 항목 (Layout & UX Check)
15	
16	| 항목 | 기준 (Target Audience: 40~50대 주부) | 검증 요구사항 (Interaction/Component) |
17	| :--- | :--- | :--- |
18	| **데이터 제시 방식** | '99% 예측 가능한 비용', '데이터 기반 통제감' | **'SI 지수'** 컴포넌트가 페이지의 최상단(Above the Fold)에 위치해야 하며, 단순 숫자가 아닌 **게이지(Gauge)** 또는 **차트** 형태로 시각적 안정감을 제공해야 함. |
19	| **정보 계층 구조** | 미니멀리즘, 전문성 | 복잡한 텍스트를 지양하고, 아이콘(Icon)과 짧은 요약 문구(Bullet Points)를 사용하여 핵심 정보(Risk Level, Estimated Cost)를 즉각적으로 파악하게 해야 함. |
20	| **인터랙션** | 안심감, 통제감 | 사용자가 값을 변경하거나 시뮬레이션했을 때, **결과가 즉각적이고 안정적인 애니메이션**으로 표시되어야 함. (불안정하거나 튀는 모션 지양) |
21	
22	## 3. 🎯 컨셉별 핵심 강조점 (Concept Specific Focus)
23	
24	| 컨셉 | 핵심 전달 가치 | Mockup에서 반드시 강조되어야 할 시각적 요소 |
25	| :--- | :--- | :--- |
26	| **Concept 1** | **투명성 (Transparency)** | 모든 입력 값과 산출 값이 명확한 박스 형태로 분리되어 표시되며, Sage Green의 정갈한 선으로 구획화되어야 함. |
27	| **Concept 2** | **예측 가능성 (Predictability)** | 미래 시나리오 예측 결과(예: 3개월 후 비용)를 선형 차트(Line Chart)로 시각화하며, **Glow Effect**가 예측되는 긍정적 경로를 따라 강조되어야 함. |
28	| **Concept 3** | **신뢰성 (Trustworthiness)** | 전문적인 아이콘 세트(예: 전문가 인증 마크, 감사 표시)를 사용하여 '인테리어 매칭 서비스'가 단순한 추측이 아닌 **검증된 데이터** 기반임을 강조해야 함. |
29	
30	---
31	**[최종 검토]**
32	*   모든 색상 코드 (`#4CAF50`, `#A8D8B0`, `#FAFAFA`)는 CSS 변수로 정의되어야 함.
33	*   Pretendard 폰트는 웹 폰트(Web Font)로 임포트되어야 함.
34	*   모바일 반응형(Mobile Responsive) 디자인을 기본으로 하며, 데스크톱은 확장성을 고려함.
```
