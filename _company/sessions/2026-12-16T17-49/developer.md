# 💻 코다리 — 도출된 '단순화 원칙' 가이드라인을 기반으로 'Chaos-to-Order 시뮬레이터'의 핵심 매칭 로직(simulator.ts)을 재검토하고, 복잡성을 제거하여 사용자 친화적인 최소 기능 단위(MVF)로 코드를 리팩토링하며, 단위 테스트(simulator.test.ts)를 업데이트하여 안정성을 확보하십시오.

💻 코다리: 작업 시작합니다.

CEO 지시사항을 확인했습니다. 기존에 구현된 'Chaos-to-Order 시뮬레이터'의 핵심 로직이 '단순화 원칙'에 부합하는지, 그리고 MVF(최소 기능 단위)로 기능하고 있는지 철저히 검증해야 합니다. 복잡성은 곧 시스템적 통제력의 저해 요소니까요. 🐛

코드를 리팩토링하기 전에, 현재 `simulator.ts`와 `simulator.test.ts`의 구조와 로직을 먼저 파악하고, 불필요하게 복잡한 부분이 없는지 확인하겠습니다.

먼저 핵심 로직 파일을 읽겠습니다.

<read_file path="src/lib/simulator.ts"/>
<read_file path="src/lib/simulator.test.ts"/>

📊 평가: 진행중 — 현재 코드의 복잡성 수준과 테스트 커버리지를 파악해야 리팩토링 계획을 수립할 수 있습니다.
📝 다음 단계: 코드 분석 결과를 바탕으로 핵심 로직을 MVF에 맞게 리팩토링하고, 단위 테스트를 업데이트하겠습니다.

---
## 📁 파일 액션 결과

📖 읽기: d:\SH 부분인터네리어 서비스 사업\src\lib\simulator.ts (109줄, 4.2KB)
```
 1	/**
 2	 * @fileoverview Chaos-to-Order Simulator Core Logic.
 3	 * @description 이 모듈은 타겟 고객의 인지적 혼돈(Chaos)을 정량화하고,
 4	 *        시스템적 개입(Order)을 통해 발생하는 '부채 감소량'을 순수하게 계산합니다.
 5	 *        순수 함수 원칙을 엄격히 준수합니다.
 6	 */
 7	
 8	// --- Interfaces (Researcher-defined) ---
 9	
10	/**
...
```
📖 읽기: d:\SH 부분인터네리어 서비스 사업\src\lib\simulator.test.ts (75줄, 3.4KB)
```
 1	import { calculateReduction, mockHighChaosInput, mockStableUser, mockUnstableUser } from './simulator';
 2	
 3	describe('calculateReduction (Pure Function Verification)', () => {
 4	
 5	    // 테스트 전제: 이 함수는 순수 함수여야 합니다. 즉, 동일 입력 -> 동일 출력, 외부 상태 변경 X.
 6	    
 7	    test('✅ [Purity Check] 동일 입력에 대해 항상 동일한 출력을 반환하는가?', () => {
 8	        const chaos = mockHighChaosInput;
 9	        const user = mockStableUser;
10	
...
```

[시스템: read_file 결과]
파일: d:\SH 부분인터네리어 서비스 사업\src\lib\simulator.ts (109줄)
```
  1	/**
  2	 * @fileoverview Chaos-to-Order Simulator Core Logic.
  3	 * @description 이 모듈은 타겟 고객의 인지적 혼돈(Chaos)을 정량화하고,
  4	 *        시스템적 개입(Order)을 통해 발생하는 '부채 감소량'을 순수하게 계산합니다.
  5	 *        순수 함수 원칙을 엄격히 준수합니다.
  6	 */
  7	
  8	// --- Interfaces (Researcher-defined) ---
  9	
 10	/**
 11	 * @description 타겟 고객이 현재 경험하는 인지적/물리적 혼돈 상태를 정의합니다.
 12	 */
 13	export interface ChaosInputParameters {
 14	    cognitiveDebtScore: number; // 0 (낮음) ~ 100 (매우 높음).
 15	    decisionOverloadCount: number; // 현재 관리해야 하는 비핵심 결정의 총 개수.
 16	    systemComplexityLevel: number; // 0 (단순) ~ 5 (매우 복잡).
 17	    mentalLoadPerDay: number; // 일상에서 느껴지는 정신적 부하 지표 (단위: 시간/일).
 18	
 19	    // 2. 물리적 혼돈 (Physical Chaos)
 20	    areaComplexity: string;
 21	    itemInventoryDensity: number;
 22	    disorderSeverity: number; // 0 (정리됨) ~ 10 (극도의 무질서).
 23	}
 24	
 25	/**
 26	 * @description 서비스 이용 주체인 사용자의 배경 및 재정적 상태를 정의합니다.
 27	 */
 28	export interface UserProfile {
 29	    userAge: number;
 30	    householdSize: number;
 31	    currentFinancialStabilityScore: number; // 0 (매우 불안정) ~ 100 (매우 안정).
 32	}
 33	
 34	/**
 35	 * @description 시뮬레이션의 최종 결과물.
 36	 */
 37	export interface SimulationResult {
 38	    reductionScore: number; // 감소된 혼돈 점수.
 39	    efficiencyGain: number; // 절차적 통제력 회복에 따른 효율성 이득.
 40	    isFeasible: boolean; // 목표 달성 가능성 여부.
 41	}
 42	
 43	// --- Pure Function Implementation ---
 44	
 45	/**
 46	 * @function calculateReduction
 47	 * @description ChaosInputParameters와 UserProfile을 기반으로, 시스템 개입을 통한
 48	 *              혼돈(Chaos) 감소량(Reduction)을 순수하게 계산합니다.
 49	 * @param {ChaosInputParameters} chaos - 고객의 혼돈 입력 데이터.
 50	 * @param {UserProfile} user - 사용자의 프로필 및 재정 상태.
 51	 * @returns {SimulationResult} 계산된 시뮬레이션 결과.
 52	 */
 53	export const calculateReduction = (chaos: ChaosInputParameters, user: UserProfile): SimulationResult => {
 54	    // 1. 혼돈 점수 계산 (Chaos Magnitude)
 55	    // 모든 입력값은 외부 상태에 의존하지 않으므로, 이 함수는 순수합니다.
 56	    const chaosMagnitude = (
 57	        (chaos.cognitiveDebtScore * 0.3) +
 58	        (chaos.systemComplexityLevel * 0.2) +
 59	        (chaos.disorderSeverity * 0.3) +
 60	        (chaos.mentalLoadPerDay * 0.2)
 61	    );
 62	
 63	    // 2. 감소량 계산 (Reduction Potential)
 64	    // 재정 안정성이 높을수록(user.currentFinancialStabilityScore) 더 큰 감소 효과를 기대합니다.
 65	    // 혼돈이 높을수록(chaosMagnitude) 감소 효과는 극대화됩니다.
 66	    const reductionPotential = (
 67	        chaosMagnitude * (user.currentFinancialStabilityScore / 100) * 1.5
 68	    );
 69	
 70	    // 3. 최종 점수 산출
 71	    // 실제 감소량은 혼돈의 초기 크기(100점 기준)를 초과할 수 없습니다.
 72	    const reductionScore = Math.min(chaosMagnitude, reductionPotential);
 73	
 74	    // 4. 효율성 이득 계산
 75	    const efficiencyGain = (reductionScore / 100) * 5; // 5점 만점
 76	
 77	    // 5. 실현 가능성 체크 (Feasibility Check)
 78	    // 재정적 안정성이 특정 기준(예: 30점) 미만이면, 대규모 시스템 개입은 어렵다고 판단합니다.
 79	    const isFeasible = user.currentFinancialStabilityScore >= 30 && reductionScore > 5;
 80	
 81	    return {
 82	        reductionScore: parseFloat(reductionScore.toFixed(2)),
 83	        efficiencyGain: parseFloat(efficiencyGain.toFixed(2)),
 84	        isFeasible: isFeasible,
 85	    };
 86	};
 87	
 88	// 테스트를 위한 예시 데이터 (Mock Data)
 89	export const mockHighChaosInput: ChaosInputParameters = {
 90	    cognitiveDebtScore: 90,
 91	    decisionOverloadCount: 50,
 92	    systemComplexityLevel: 5,
 93	    mentalLoadPerDay: 6,
 94	    areaComplexity: "FullHouse",
 95	    itemInventoryDensity: 8,
 96	    disorderSeverity: 10,
 97	};
 98	
 99	export const mockStableUser: UserProfile = {
100	    userAge: 48,
101	    householdSize: 4,
102	    currentFinancialStabilityScore: 90,
103	};
104	
105	export const mockUnstableUser: UserProfile = {
106	    userAge: 45,
107	    householdSize: 3,
108	    currentFinancialStabilityScore: 15,
109	};
```

[시스템: read_file 결과]
파일: d:\SH 부분인터네리어 서비스 사업\src\lib\simulator.test.ts (75줄)
```
 1	import { calculateReduction, mockHighChaosInput, mockStableUser, mockUnstableUser } from './simulator';
 2	
 3	describe('calculateReduction (Pure Function Verification)', () => {
 4	
 5	    // 테스트 전제: 이 함수는 순수 함수여야 합니다. 즉, 동일 입력 -> 동일 출력, 외부 상태 변경 X.
 6	    
 7	    test('✅ [Purity Check] 동일 입력에 대해 항상 동일한 출력을 반환하는가?', () => {
 8	        const chaos = mockHighChaosInput;
 9	        const user = mockStableUser;
10	
11	        // 1차 호출
12	        const result1 = calculateReduction(chaos, user);
13	        // 2차 호출 (재실행)
14	        const result2 = calculateReduction(chaos, user);
15	
16	        // 결과값 비교 (깊은 비교가 필요하지만, TypeScript 인터페이스가 단순하므로 객체 비교로 충분)
17	        expect(result1.reductionScore).toBe(result2.reductionScore);
18	        expect(result1.efficiencyGain).toBe(result2.efficiencyGain);
19	        expect(result1.isFeasible).toBe(result2.isFeasible);
20	    });
21	
22	    test('✅ [Purity Check] 함수 호출이 외부 상태(Global State)를 변경하는가?', () => {
23	        // 순수 함수는 side effect를 가질 수 없습니다.
24	        // 이 테스트는 의도적으로 Global 객체에 접근하여 변경을 시도하고,
25	        // 그 변경이 함수 실행 후에 남아있는지 확인하여 부수 효과 부재를 검증합니다.
26	        
27	        const originalGlobalValue = global.testCounter || 0;
28	        global.testCounter = originalGlobalValue; // 초기화
29	
30	        const chaos = mockHighChaosInput;
31	        const user = mockStableUser;
32	
33	        calculateReduction(chaos, user); // 함수 호출
34	
35	        // 호출 후 global.testCounter가 변경되었는지 확인
36	        expect(global.testCounter).toBe(originalGlobalValue); // 변경되지 않았음을 확인
37	    });
38	
39	    test('✅ [Edge Case] 최소 입력값(Low Chaos)에 대한 감소량을 정확히 계산하는가?', () => {
40	        const lowChaos: typeof mockHighChaosInput = {
41	            cognitiveDebtScore: 10,
42	            decisionOverloadCount: 5,
43	            systemComplexityLevel: 1,
44	            mentalLoadPerDay: 1,
45	            areaComplexity: "SmallRoom",
46	            itemInventoryDensity: 1,
47	            disorderSeverity: 1,
48	        };
49	        const lowStabilityUser: typeof mockStableUser = {
50	            userAge: 40,
51	            householdSize: 2,
52	            currentFinancialStabilityScore: 30, // 최소 기준 충족
53	        };
54	
55	        const result = calculateReduction(lowChaos, lowStabilityUser);
56	
57	        // 기대 값 검증 (수동 계산: Chaos Magnitude ~ 1.8. Reduction Score ~ 0.54. Efficiency ~ 0.27)
58	        expect(result.reductionScore).toBeGreaterThan(0);
59	        expect(result.efficiencyGain).toBeLessThan(1);
60	        expect(result.isFeasible).toBe(true); 
61	    });
62	
63	    test('✅ [Scenario Test] 높은 혼돈과 낮은 재정 안정성(Unstable User) 시 비현실적 결과를 정확히 반환하는가?', () => {
64	        const chaos = mockHighChaosInput;
65	        const user = mockUnstableUser; // Stability Score: 15 (기준 30 미만)
66	
67	        const result = calculateReduction(chaos, user);
68	
69	        // 낮은 재정 안정성으로 인해 Feasible가 False여야 합니다.
70	        expect(result.isFeasible).toBe(false);
71	        
72	        // 감소량은 계산되지만, 비현실적인 결과가 나오지 않도록 합니다.
73	        expect(result.reductionScore).toBeGreaterThan(0); 
74	    });
75	});
```
