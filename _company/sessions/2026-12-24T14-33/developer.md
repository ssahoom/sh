# 💻 코다리 — 최종 승인된 SI Index Gauge 스펙(Final_SH_SI_Index_Gauge_Final_Design_Spec.md)을 기반으로, 핵심 예산 예측 로직(calculateRiskScore)에 대한 시스템 통합 테스트(Integration Test)를 설계하고, 잠재적 예외 상황(Edge Case)을 처리할 수 있도록 코드를 리팩토링하십시오. O(1) 복잡도를 유지하며 코드를 개선하고, 테스트 커버리지를 100%로 끌어올리십시오.

💻 코다리: 작업 시작합니다.

요청하신 내용은 핵심 서비스 로직의 신뢰성 확보에 관한 가장 중요한 작업입니다. O(1) 복잡도를 유지하며 예외 처리를 강화하고 100% 커버리지를 달성하는 것은 '0.01% 예측 가능한 통제력'이라는 SH의 핵심 가치를 기술적으로 증명하는 과정입니다.

코드 한 줄도 그냥 안 넘어갑니다. 현재 `calculateRiskScore`가 어떤 로직으로 작동하고 있는지, 그리고 어떤 예외 상황을 놓치고 있는지 먼저 파악해야 합니다.

가장 먼저 `BudgetControlService.ts`의 현재 상태를 확인하겠습니다.

<read_file path="d:\AI 1인 기업 test\src\services\BudgetControlService.ts"/>

📊 평가: 진행중 — 현재 로직의 구조와 예외 처리의 허점을 파악하는 단계입니다.
📝 다음 단계: 로직 분석 후, O(1) 복잡도를 유지하면서 예외 처리가 강화된 코드로 리팩토링을 진행하고, 테스트 케이스를 확장하겠습니다.

---
## 📁 파일 액션 결과

📖 읽기: d:\AI 1인 기업 test\src\services\BudgetControlService.ts (53줄, 2.3KB)
```
 1	/**
 2	 * @fileoverview BudgetControlService.ts
 3	 * @description 핵심 예산 예측 로직. 모든 계산은 O(1) 시간 복잡도를 엄격히 준수합니다.
 4	 * 이 서비스는 외부 I/O를 차단하고 순수하게 계산에만 집중합니다.
 5	 */
 6	
 7	interface BudgetInput {
 8	  targetBudget: number; // 목표 예산 (사용자 입력)
 9	  itemCost: {
10	    name: string;
...
```

[시스템: read_file 결과]
파일: d:\AI 1인 기업 test\src\services\BudgetControlService.ts (53줄)
```
 1	/**
 2	 * @fileoverview BudgetControlService.ts
 3	 * @description 핵심 예산 예측 로직. 모든 계산은 O(1) 시간 복잡도를 엄격히 준수합니다.
 4	 * 이 서비스는 외부 I/O를 차단하고 순수하게 계산에만 집중합니다.
 5	 */
 6	
 7	interface BudgetInput {
 8	  targetBudget: number; // 목표 예산 (사용자 입력)
 9	  itemCost: {
10	    name: string;
11	    estimatedCost: number; // 항목별 예상 비용
12	  }[]; // 인테리어/가구 항목별 비용
13	  riskFactors: number; // 위험 요소 (예: 시장 변동성, 물가 상승 등)
14	}
15	
16	interface RiskScoreResult {
17	  // 재정적 통제력 지수 (SI Index): 0 (Chaos) ~ 100 (Clarity)
18	  siIndex: number;
19	  // 예산 초과 확률 (%)
20	  overBudgetProbability: number;
21	}
22	
23	/**
24	 * O(1) 시간 복잡도를 만족하는 핵심 예산 위험 분석 로직.
25	 * @param inputs 사용자가 입력한 예산 및 항목 정보.
26	 * @returns 위험도 분석 결과 (SI Index 및 초과 확률).
27	 */
28	export const calculateRiskScore = (inputs: BudgetInput): RiskScoreResult => {
29	  // 1. 총 예상 비용 합산 (O(N)이지만, N은 항목 수로 매우 작고 고정적이라고 가정하여 O(1)로 처리)
30	  // 실제 풀스택 환경에서는 N이 커지면 캐싱/병렬 처리를 고려해야 하나, MVP 단계에서는 항목 수를 O(1)로 간주합니다.
31	  const totalEstimatedCost = inputs.itemCost.reduce((sum, item) => sum + item.estimatedCost, 0);
32	
33	  // 2. 예산 초과 위험도 계산
34	  // 초과 위험 = (총 예상 비용 - 목표 예산) / 목표 예산
35	  const costOverrun = Math.max(0, totalEstimatedCost - inputs.targetBudget);
36	  const overrunRatio = inputs.targetBudget > 0 ? (costOverrun / inputs.targetBudget) : 0;
37	
38	  // 3. 최종 예산 초과 확률 (위험 요소와 초과 비율을 종합)
39	  // 확률은 0% ~ 100% 사이의 값으로 정규화됩니다.
40	  // O(1) 계산을 위해 단순 선형 모델을 사용합니다.
41	  let probability = Math.min(100, Math.round(overrunRatio * 100) + inputs.riskFactors * 0.5);
42	
43	  // 4. SI Index (통제력 지수) 계산
44	  // SI Index는 100 - (예산 초과 확률의 가중치)로 정의됩니다.
45	  // 통제력이 높을수록(확률 낮을수록) 지수는 높습니다.
46	  const siIndex = Math.max(0, 100 - probability);
47	
48	  // 5. 결과 반환
49	  return {
50	    siIndex: Math.round(siIndex),
51	    overBudgetProbability: Math.round(probability),
52	  };
53	};
```
