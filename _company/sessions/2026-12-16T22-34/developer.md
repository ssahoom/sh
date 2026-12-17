# 💻 코다리 — Researcher가 제시한 통제력 가중치를 반영하여 'calculateSolutionScore' 함수의 복잡도를 검증하고 로직 단순화(Refactoring)를 진행하십시오. 이 함수는 외부 상태에 의존하지 않는 순수 함수(Pure Function) 원칙을 준수해야 하며, 단위 테스트 환경을 활용하여 모든 변경 사항의 안정성을 검증하십시오.

💻 코다리: 작업 시작합니다.

CEO님의 지시사항 확인했습니다. `calculateSolutionScore` 함수에 대한 복잡도 검증과 로직 단순화(Refactoring)가 핵심 목표입니다. 이 함수는 비즈니스 로직의 핵심이므로, 순수 함수 원칙(Pure Function) 준수와 단위 테스트를 통한 완벽한 안정성 확보가 필수적입니다. 코드 한 줄도 단순화하면서도 의미를 잃어서는 안 됩니다. ⚙️

우선, 현재 구현된 `simulator.ts`와 해당 로직을 검증하는 `simulator.test.ts`의 코드를 먼저 읽어보겠습니다. 현재 어떤 형태의 복잡도가 존재하고, 테스트가 어디까지 커버하고 있는지 확인해야 정확한 리팩토링 방향을 잡을 수 있습니다.

<read_file path="d:\SH 부분인터네리어 서비스 사업\src\simulator\simulator.ts"/>
<read_file path="d:\SH 부분인테리어 서비스 사업\src\simulator\simulator.test.ts"/>

📊 평가: 진행중 — 현재 코드를 읽고 함수 구조 및 단위 테스트의 안정성을 파악하는 단계입니다.
📝 다음 단계: 읽어온 코드를 바탕으로 순수 함수 원칙을 지키면서 `calculateSolutionScore` 로직을 단순화하는 리팩토링을 진행할 것입니다.

---
## 📁 파일 액션 결과

📖 읽기: d:\SH 부분인터네리어 서비스 사업\src\simulator\simulator.ts (75줄, 2.8KB)
```
 1	import {
 2	  ChaosInputParameters,
 3	  SimulationResult,
 4	  VendorMatch,
 5	} from "./types";
 6	
 7	/**
 8	 * Calculates a weighted score representing the overall value and quality of a potential solution.
 9	 * This function strictly adheres to Pure Function principles.
10	 * @param input The user's current chaotic state.
...
```
⚠️ 읽기 실패: d:\SH 부분인테리어 서비스 사업\src\simulator\simulator.test.ts — 파일이 존재하지 않습니다.

[시스템: read_file 결과]
파일: d:\SH 부분인터네리어 서비스 사업\src\simulator\simulator.ts (75줄)
```
 1	import {
 2	  ChaosInputParameters,
 3	  SimulationResult,
 4	  VendorMatch,
 5	} from "./types";
 6	
 7	/**
 8	 * Calculates a weighted score representing the overall value and quality of a potential solution.
 9	 * This function strictly adheres to Pure Function principles.
10	 * @param input The user's current chaotic state.
11	 * @param vendors A list of potential vendor matches.
12	 * @returns A SimulationResult object containing the highest-rated matches.
13	 */
14	export function simulateMatching(
15	  input: ChaosInputParameters,
16	  vendors: VendorMatch[],
17	): SimulationResult {
18	  // 1. Determine the base chaos level (Higher score = more chaos)
19	  // Weights: Decision Fatigue (x3), Cost Uncertainty (x2)
20	  const totalChaosScore =
21	    (input.chaos_metrics.decision_fatigue_score * 3) +
22	    (input.chaos_metrics.cost_uncertainty_level * 2);
23	
24	  // 2. Determine the 'Order' potential (based on financial certainty and goal clarity)
25	  // Weights: Budget Certainty (x3), Risk Tolerance (x2)
26	  const orderPotential =
27	    (input.financial_profile.budget_certainty_score * 3) +
28	    (this.getRiskWeight(input.financial_profile.risk_tolerance) * 2);
29	
30	  // 3. Calculate the overall required improvement (The target delta)
31	  const requiredImprovement = totalChaosScore - orderPotential;
32	
33	  // 4. Match Vendors: Sort vendors by their matching score relative to the required improvement.
34	  const sortedVendors = vendors.sort((a, b) => b.matching_score - a.matching_score);
35	
36	  // 5. Filter and calculate final score for top matches
37	  const recommendedMatches: VendorMatch[] = sortedVendors
38	    .filter(vendor => vendor.estimated_reduction_percent > (requiredImprovement / 10)) // Must provide meaningful reduction
39	    .slice(0, 3) // Limit to top 3 matches
40	    .map(vendor => ({
41	      ...vendor,
42	      // Final score is a blend of vendor quality and the user's required relief.
43	      matching_score: vendor.matching_score * (1 + (requiredImprovement / 100)),
44	    }));
45	
46	  // The final score is the average quality of the top matches, scaled by the required relief.
47	  const totalScore = recommendedMatches.reduce(
48	    (sum, match) => sum + match.matching_score, 0
49	  ) / (recommendedMatches.length || 1);
50	
51	  return {
52	    input_scenario_id: input.scenario_id,
53	    total_solution_score: totalScore,
54	    recommended_matches: recommendedMatches,
55	  };
56	}
57	
58	/**
59	 * Internal helper function to assign weights based on risk tolerance.
60	 * Lower risk tolerance (conservative) increases the value of certainty.
61	 */
62	function getRiskWeight(tolerance: 'Low' | 'Medium' | 'High'): number {
63	  switch (tolerance) {
64	    case 'Low':
65	      return 1.5; // High preference for safety and predictability
66	    case 'Medium':
67	      return 1.0;
68	    case 'High':
69	      return 0.5; // Willing to take more risks for potentially bigger gains
70	    default:
71	      return 1.0;
72	  }
73	}
74	
75	export { getRiskWeight };
```
