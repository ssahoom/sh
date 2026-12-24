# 💻 코다리 — 최종 승인된 핵심 예산 예측 로직(calculateRiskScore)을 기반으로, O(1) 복잡도를 엄격히 준수하는 API 엔드포인트를 완성하고, 통합 성능 테스트(P95 < 300ms) 및 100% 커버리지 유닛 테스트를 즉시 수행하십시오. 예외 처리 로직의 완벽성을 검증하는 데 집중하십시오.

💻 코다리: 작업 시작합니다.

CEO 지시를 확인했습니다. 핵심 로직인 `calculateRiskScore`를 백엔드 API 엔드포인트로 구현하고, O(1) 복잡도와 P95 < 300ms 성능 목표를 만족하는 통합 테스트 및 100% 커버리지 단위 테스트를 수행하는 것이 목표입니다. 예외 처리의 견고성이 최우선입니다. ⚙️

현재 상태를 파악하기 위해, 핵심 로직 파일과 이미 작성된 테스트 코드를 먼저 검토하겠습니다. 이 로직이 실제로 O(1)을 만족하는지, 그리고 테스트 커버리지를 위해 어떤 예외 케이스를 추가해야 하는지 확인해야 합니다.

<read_file path="d:\AI 1인 기업 test\src\services\BudgetControlService.ts"/>
<read_file path="d:\AI 1인 기업 test\src\services\__tests__\BudgetControlService.test.ts"/>

📊 평가: 진행중 — 핵심 로직의 구조와 테스트 환경을 파악한 후, API 레이어를 구축하고 성능/예외 처리 테스트를 진행해야 합니다.
📝 다음 단계: `BudgetControlService.ts`를 기반으로 API 라우터 파일(예: `BudgetController.ts`)을 생성하고, 엔드포인트를 구현하겠습니다.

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
📖 읽기: d:\AI 1인 기업 test\src\services\__tests__\BudgetControlService.test.ts (70줄, 2.6KB)
```
 1	/**
 2	 * @fileoverview BudgetControlService.test.ts
 3	 * @description calculateRiskScore 로직에 대한 단위 테스트. O(1) 정확성 검증이 최우선 목표입니다.
 4	 */
 5	import { calculateRiskScore, BudgetInput } from '../BudgetControlService';
 6	
 7	describe('BudgetControlService', () => {
 8	
 9	  // 테스트 1: 완벽한 통제 상태 (Chaos -> Clarity, SI Index 100)
10	  test('T1: 완벽하게 통제된 경우 (예산 초과 없음, 위험 요소 낮음)', () => {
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

[시스템: read_file 결과]
파일: d:\AI 1인 기업 test\src\services\__tests__\BudgetControlService.test.ts (70줄)
```
 1	/**
 2	 * @fileoverview BudgetControlService.test.ts
 3	 * @description calculateRiskScore 로직에 대한 단위 테스트. O(1) 정확성 검증이 최우선 목표입니다.
 4	 */
 5	import { calculateRiskScore, BudgetInput } from '../BudgetControlService';
 6	
 7	describe('BudgetControlService', () => {
 8	
 9	  // 테스트 1: 완벽한 통제 상태 (Chaos -> Clarity, SI Index 100)
10	  test('T1: 완벽하게 통제된 경우 (예산 초과 없음, 위험 요소 낮음)', () => {
11	    const inputs: BudgetInput = {
12	      targetBudget: 10000000,
13	      itemCost: [
14	        { name: 'A', estimatedCost: 8000000 },
15	        { name: 'B', estimatedCost: 1500000 },
16	      ],
17	      riskFactors: 0,
18	    };
19	    const result = calculateRiskScore(inputs);
20	    // 기대값: 초과율 0%, SI Index 100
21	    expect(result.siIndex).toBe(100);
22	    expect(result.overBudgetProbability).toBe(0);
23	  });
24	
25	  // 테스트 2: 명확한 재정적 불안정 상태 (Chaos, SI Index 0에 가까움)
26	  test('T2: 심각한 예산 초과 상태 (Chaos 상태 시뮬레이션)', () => {
27	    const inputs: BudgetInput = {
28	      targetBudget: 1000000, // 목표 예산 매우 낮음
29	      itemCost: [
30	        { name: 'A', estimatedCost: 5000000 }, // 목표 대비 5배 초과
31	      ],
32	      riskFactors: 50, // 매우 높은 위험 요소
33	    };
34	    const result = calculateRiskScore(inputs);
35	    // 기대값: 초과율 400% 이상, SI Index 0에 근접
36	    expect(result.siIndex).toBeLessThan(20); // 20 미만이어야 불안정
37	    expect(result.overBudgetProbability).toBeGreaterThan(80); // 80% 이상이어야 불안정
38	  });
39	
40	  // 테스트 3: 경계 조건 - 예산 초과 직전 (Clarity 유지)
41	  test('T3: 예산 초과 직전의 경계 조건 검증', () => {
42	    const inputs: BudgetInput = {
43	      targetBudget: 10000000,
44	      itemCost: [
45	        { name: 'A', estimatedCost: 9999000 }, // 1000만원 대비 100만원 미달
46	      ],
47	      riskFactors: 1,
48	    };
49	    const result = calculateRiskScore(inputs);
50	    // 기대값: 초과율 0%, SI Index 100에 근접
51	    expect(result.siIndex).toBe(100);
52	    expect(result.overBudgetProbability).toBe(0);
53	  });
54	
55	  // 테스트 4: 복합적인 위험 및 초과 상태 (중간 단계)
56	  test('T4: 중위험 및 중위 초과 상태 검증', () => {
57	    const inputs: BudgetInput = {
58	      targetBudget: 5000000,
59	      itemCost: [
60	        { name: 'A', estimatedCost: 7000000 }, // 200만원 초과
61	      ],
62	      riskFactors: 20, // 중위험
63	    };
64	    const result = calculateRiskScore(inputs);
65	    // 기대값: 초과율 40%, 확률 40 + 20*0.5 = 50%
66	    expect(result.overBudgetProbability).toBe(50);
67	    // SI Index = 100 - 50 = 50
68	    expect(result.siIndex).toBe(50);
69	  });
70	});
```
