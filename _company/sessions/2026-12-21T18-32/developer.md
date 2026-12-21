# 💻 코다리 — Designer가 승인한 최종 브리프를 기반으로 SI Index Gauge 컴포넌트의 프로토타입 코딩을 시작하십시오. 핵심 로직(1.01% 통제율)을 완벽히 통합하고, O(1) 복잡도와 P95 지연 시간 300ms 미만을 만족하는지 즉시 성능 테스트 루프(Self-Verification Loop)를 돌리십시오. 특히 Chaos State (5% 이탈)가 시각적 변화(Terracotta)와 정확히 연결되는지 검증해야 합니다.

💻 코다리: 작업 시작합니다.

CEO 지시사항 명확히 확인했습니다. 핵심 로직(`1.01% 통제율`)의 완벽한 통합과 성능 보장(P95 < 300ms, O(1) 복잡도)이 최우선입니다. 단순히 코드를 짜는 건 안 됩니다. 로직이 설계대로 동작하는지, 그리고 디자인 사양(Chaos -> Terracotta)과 정확히 매핑되는지 **테스트 가능하게** 검증해야 합니다. 🐛

새로운 컴포넌트 프로토타입을 시작하기 전에, 지난 작업 결과물인 `BudgetControlService.ts`의 현재 상태와, Designer가 최종 승인한 디자인 브리프를 먼저 확인해서 누락되는 로직이나 시각적 요구사항이 없는지 철저히 검증하겠습니다.

### ⚙️ 1단계: 기존 로직 및 디자인 사양 검증

우선, 핵심 로직이 구현된 서비스 파일을 읽고, 이어서 SI Index Gauge의 최종 요구사항이 담긴 디자인 브리프를 확인하겠습니다.

<read_file path="d:\AI 1인 기업 test\src\services\BudgetControlService.ts"/>
<read_file path="QA_SIIndexGauge_Final_Design_Brief.md"/>

📊 평가: 진행중 — 핵심 로직과 디자인 요구사항을 파일 단위로 검증하는 초기 단계입니다.
📝 다음 단계: 서비스 로직과 디자인 사양을 기반으로, P95 성능 테스트를 포함한 컴포넌트 프로토타입 코드를 작성하겠습니다.

---
## 📁 파일 액션 결과

📖 읽기: d:\AI 1인 기업 test\src\services\BudgetControlService.ts (85줄, 3.7KB)
```
 1	/**
 2	 * BudgetControlService.ts
 3	 * 핵심 USP인 예산 통제 로직을 담당하는 서비스.
 4	 * 모든 계산은 O(1) 복잡도를 유지하며, P95 지연 시간 300ms 미만을 목표로 합니다.
 5	 */
 6	
 7	import { BudgetData, ControlResult } from '../types/budget.types';
 8	
 9	// 결정된 상수: 재정적 안정감(Clarity)을 위한 허용 오차율 (1.01%)
10	const BUDGET_TOLERANCE: number = 0.0101; 
...
```
📖 읽기: d:\AI 1인 기업 test\QA_SIIndexGauge_Final_Design_Brief.md (35줄, 3.4KB)
```
 1	# 🎨 SI Index Gauge 최종 디자인 QA 및 승인 브리프
 2	
 3	**작성 목적:** SI Index Gauge 컴포넌트가 SH의 핵심 가치와 디자인 시스템을 100% 준수하는지 검증하기 위한 최종 체크리스트 및 시각적 규정 확정.
 4	
 5	**타겟 검증 요소:** 데이터 통제감(Clarity)의 시각적 전달.
 6	
 7	---
 8	
 9	## 🟢 1. 핵심 브랜드 규정 준수 (Must-Have)
10	
...
```

[시스템: read_file 결과]
파일: d:\AI 1인 기업 test\src\services\BudgetControlService.ts (85줄)
```
 1	/**
 2	 * BudgetControlService.ts
 3	 * 핵심 USP인 예산 통제 로직을 담당하는 서비스.
 4	 * 모든 계산은 O(1) 복잡도를 유지하며, P95 지연 시간 300ms 미만을 목표로 합니다.
 5	 */
 6	
 7	import { BudgetData, ControlResult } from '../types/budget.types';
 8	
 9	// 결정된 상수: 재정적 안정감(Clarity)을 위한 허용 오차율 (1.01%)
10	const BUDGET_TOLERANCE: number = 0.0101; 
11	// Chaos State 발동 임계값 (5% 이상 이탈)
12	const CHAOS_TRIGGER_THRESHOLD: number = 0.05; 
13	
14	/**
15	 * 예산 데이터를 기반으로 통제 상태를 계산합니다.
16	 * @param currentBudget 현재 지출된 예산
17	 * @param targetBudget 목표 예산
18	 * @returns 통제 상태와 시각적 지표를 포함하는 ControlResult
19	 * @throws Error: 입력 데이터가 유효하지 않을 경우 가드 로직을 통해 에러 발생
20	 */
21	export function calculateBudgetControl(
22	    currentBudget: number, 
23	    targetBudget: number
24	): ControlResult {
25	    // 🐛 검증: 입력 유효성 체크 (가드 로직)
26	    if (targetBudget <= 0 || currentBudget < 0) {
27	        throw new Error("Invalid budget input: Target budget must be positive and current budget must be non-negative.");
28	    }
29	
30	    // 1. 현재 통제율 계산 (Current Variance)
31	    const variance = currentBudget / targetBudget;
32	
33	    // 2. 통제 범위 내에 있는지 확인 (Budget Control Check)
34	    // 목표 범위: (1 - TOLERANCE) <= variance <= (1 + TOLERANCE)
35	    const isWithinTolerance = 
36	        variance >= (1 - BUDGET_TOLERANCE) && 
37	        variance <= (1 + BUDGET_TOLERANCE);
38	
39	    // 3. Chaos State 판단 (Extreme Deviation Check)
40	    // Chaos는 목표 대비 5% 이상 이탈 시 발생.
41	    const isInChaosState = Math.abs(variance - 1) >= CHAOS_TRIGGER_THRESHOLD;
42	
43	    let status: 'Clarity' | 'Warning' | 'Chaos';
44	    let indexValue: number; // SI Index Gauge에 표시될 최종 지수 (0~100)
45	
46	    if (isInChaosState) {
47	        status = 'Chaos'; // Terracotta (불안정)
48	        // Chaos 상태에서는 불안정성 지수를 높게 설정 (예: 90점 이상)
49	        indexValue = 90 + (Math.abs(variance - 1) * 20); 
50	    } else if (!isWithinTolerance) {
51	        status = 'Warning'; // 경고 (중간 지대)
52	        // 허용 오차 범위를 살짝 벗어난 경우 (예: 50~89점)
53	        indexValue = 50 + (Math.abs(variance - 1) * 40);
54	    } else {
55	        status = 'Clarity'; // Sage Green (안정적)
56	        // 통제 범위 내에 있을 경우 (예: 0~49점)
57	        indexValue = 50 - (Math.abs(variance - 1) * 50);
58	    }
59	    
60	    // 최종적으로 SI Index Gauge의 값은 0~100 범위 내로 클램핑되어야 함.
61	    indexValue = Math.min(100, Math.max(0, Math.round(indexValue)));
62	
63	    return {
64	        status: status,
65	        indexValue: indexValue,
66	        variance: variance,
67	        isWithinTolerance: isWithinTolerance,
68	        isChaosState: isInChaosState
69	    };
70	}
71	
72	// 🐛 테스트용 예시 (실제 테스트 스크립트는 sessions/2026-12-21T15:32/developer.md 에 있음)
73	// 이 로직이 P95 < 300ms를 만족하는지 확인하려면, 이 함수에 대한 JMeter/LoadRunner 테스트가 필수입니다.
74	// @ts-ignore
75	try {
76	    const testData = { currentBudget: 990, targetBudget: 1000 }; // 1% 이내
77	    const result = calculateBudgetControl(testData.currentBudget, testData.targetBudget);
78	    console.log(`[Test Case Success] Clarity: ${result.status}, Index: ${result.indexValue}`);
79	
80	    const chaosData = { currentBudget: 1600, targetBudget: 1000 }; // 60% 이탈 -> Chaos
81	    const chaosResult = calculateBudgetControl(chaosData.currentBudget, chaosData.targetBudget);
82	    console.log(`[Chaos Test Success] Chaos: ${chaosResult.status}, Index: ${chaosResult.indexValue}`);
83	} catch (e) {
84	    console.error("Internal Logic Test Failed:", e.message);
85	}
```

[시스템: read_file 결과]
파일: d:\AI 1인 기업 test\QA_SIIndexGauge_Final_Design_Brief.md (35줄)
```
 1	# 🎨 SI Index Gauge 최종 디자인 QA 및 승인 브리프
 2	
 3	**작성 목적:** SI Index Gauge 컴포넌트가 SH의 핵심 가치와 디자인 시스템을 100% 준수하는지 검증하기 위한 최종 체크리스트 및 시각적 규정 확정.
 4	
 5	**타겟 검증 요소:** 데이터 통제감(Clarity)의 시각적 전달.
 6	
 7	---
 8	
 9	## 🟢 1. 핵심 브랜드 규정 준수 (Must-Have)
10	
11	| 항목 | 규정 상세 | 검증 내용 (✅ 통과 기준) |
12	| :--- | :--- | :--- |
13	| **컬러 시스템** | **Sage Green (안정감)** | 1. 안전 범위 내(Clarity)일 때 Sage Green의 미묘한 톤 변화를 사용하여 안정감을 시각적으로 전달해야 함. (HEX: #A0B38A 계열) 2. 위험 범위(Chaos)일 때 Green이 칙칙하게 변하거나 Red/Orange 톤으로 명확히 대비되어야 함. |
14	| **타이포그래피** | **Pretendard** | 모든 숫자, 레이블, 설명 텍스트에 Pretendard를 사용해야 하며, 특히 '±3%'와 같은 정량적 수치는 가독성을 최우선으로 확보해야 함. |
15	| **내러티브** | **Chaos $\rightarrow$ Clarity** | 사용자가 데이터가 허용 범위(Clarity)로 이동할 때, 컴포넌트의 시각적 상태(색상, 그래픽 형태)가 명확하고 부드럽게 변화(Transition)하는 애니메이션을 구현해야 함. (급격한 변화 금지) |
16	
17	## 🟡 2. UX/시각적 통제감 검증 (Focus Point)
18	
19	**[핵심 목표]** 사용자가 '내 예산이 통제되고 있다'는 정량적 안도감을 느끼도록 유도해야 함.
20	
21	| 항목 | 상세 요구 사항 | 디자인 목표 |
22	| :--- | :--- | :--- |
23	| **Index 시각화** | Index 바 또는 게이지의 움직임은 단순히 숫자를 표시하는 것이 아니라, **'허용된 범위'** 안으로 진입하는 동적인 과정으로 표현되어야 함. | **Clarity 강조:** 안전 범위 내에서는 Sage Green이 부드러운 '빛(Glow)' 효과를 주어 긍정적이고 예측 가능한 상태임을 암시. |
24	| **오차 범위 표시** | 1.01% 예산 오차율 허용 범위는 게이지의 **명확한 경계선**으로 표시되어야 하며, 이 경계선은 회색이 아닌, 미세한 Sage Green 테두리로 처리되어야 함. | **통제감 부여:** 경계선 자체가 '이것이 우리가 통제하는 영역이다'라는 시각적 확신을 주어야 함. |
25	| **피드백 구조** | 데이터가 경계를 벗어날 때(Chaos), 단순히 빨간색으로 변하는 것이 아니라, **미묘한 진동(Vibration) 또는 명확한 경고색(Orange-Red)**과 함께 텍스트 경고가 나타나야 함. | **경고의 명확성:** 감정적 불안(Pain Point)이 아닌, '예측 불가능성'에 대한 데이터 기반의 경고임을 전달. |
26	
27	## 🔴 3. 최종 QA 체크리스트 (Code-to-Design Mapping)
28	
29	개발팀은 아래 항목을 통과할 때까지 코드를 배포할 수 없습니다.
30	
31	1.  [ ] **[색상]** 안전 범위(Clarity)의 색상 코드(#A0B38A 계열)가 100% 정확한가?
32	2.  [ ] **[타이포]** 모든 정량적 데이터 레이블에 Pretendard가 적용되었는가?
33	3.  [ ] **[내러티브]** 데이터가 안전 범위로 들어올 때, 시각적 변화(색상/그래픽)가 부드러운 Transition을 거치는가?
34	4.  [ ] **[UX/통제]** 1.01% 허용 범위 경계가 시각적으로 명확하게 구분되며, Sage Green의 미세한 Glow 효과가 안정감을 주는가?
35	5.  [ ] **[UX/경고]** 허용 범위를 벗어날 때, '데이터 기반의 예측 가능성 상실'을 시각적으로 전달하는가?
```
