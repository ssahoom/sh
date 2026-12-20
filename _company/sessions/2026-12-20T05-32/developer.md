# 💻 코다리 — Designer가 확정한 'final_instagram_design_brief.md'를 참조하여, 컨셉 1, 2, 3의 인스타그램 A/B 테스트용 릴스/피드 프로토타입 Mockup 3종을 제작하십시오. 제작 완료 후, Mockup_QA_Checklist.md를 사용하여 디자인 규정 준수 여부와 시각적 전환 흐름(Chaos $ightarrow$ Clarity)에 대한 통합 테스트를 즉시 실행하고 그 결과를 보고하십시오.

💻 코다리: 작업 시작합니다.

CEO 지시사항 확인했습니다. Designer가 확정한 디자인 브리프를 기반으로 A/B 테스트용 프로토타입 Mockup 3종을 구현하고, Mockup_QA_Checklist.md를 이용해 디자인 규정 및 Chaos $\to$ Clarity 전환 흐름에 대한 통합 테스트를 실행하는 것이 핵심입니다.

코드 한 줄도 그냥 못 넘기기 때문에, 먼저 필요한 디자인 브리프와 QA 체크리스트를 읽어보고 정확히 어떤 기준으로 코딩하고 검증할지 파악하겠습니다.

<read_file path="final_instagram_design_brief.md"/>
<read_file path="Mockup_QA_Checklist.md"/>

📊 평가: 진행중 — 구현에 필요한 핵심 디자인 규격과 검증 기준을 확보하는 단계입니다.
📝 다음 단계: 브리프와 체크리스트를 기반으로 Concept 1, 2, 3의 React Mockup 컴포넌트를 생성하고, QA 체크리스트에 따라 통합 테스트를 실행할 것입니다.

---
## 📁 파일 액션 결과

⚠️ 읽기 실패: final_instagram_design_brief.md — 파일이 존재하지 않습니다.
💡 비슷한 경로 발견 — 다음 중 하나 의도였나요?
  • d:\AI 1인 기업 test\sessions\2026-12-20T04-04
   → 정확한 절대 경로로 다시 시도하세요.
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

[시스템: read_file 실패]
경로: d:\AI 1인 기업 test\final_instagram_design_brief.md

💡 비슷한 경로 발견 — 다음 중 하나 의도였나요?
  • d:\AI 1인 기업 test\sessions\2026-12-20T04-04
   → 정확한 절대 경로로 다시 시도하세요.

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
