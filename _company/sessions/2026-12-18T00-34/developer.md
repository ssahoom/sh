# 💻 코다리 — Designer가 확정한 최종 TDS를 기반으로, '안정성 지표(Stability Index)' 컴포넌트의 핵심 로직을 구현하기 시작하십시오. 모든 계산 로직은 '순수 함수(Pure Function)' 원칙을 엄격히 준수해야 하며, 시각화 스펙(색상, 애니메이션)도 통합하여 초기 버전 코드를 작성하십시오.

💻 코다리: 작업 시작합니다.

시니어 엔지니어로서, 코드 한 줄도 그냥 넘기지 않습니다. CEO 지시사항처럼 '안정성 지표'의 핵심 로직 구현은 전체 시스템 안정성의 기반이 되는 작업입니다. 특히 '순수 함수(Pure Function)' 원칙을 엄격히 준수하는 것이 가장 중요합니다. 입력값이 같으면 항상 같은 출력을 내고, 외부 상태에 의존하지 않는 함수를 작성해야 합니다.

디자이너가 제시한 Dynamic Stability Gauge 및 Worst-Case Scenario Simulation 로직을 개발 단계에서 논리적으로 반영하기 위해, 기존 TCO 시뮬레이터의 핵심 로직을 먼저 파악하겠습니다.

먼저, 핵심 로직 파일과 테스트 파일을 탐색하고 내용을 확인하겠습니다.

<glob pattern="src/lib/simulator.ts tests/simulator.test.ts"/>
<read_file path="src/lib/simulator.ts"/>
<read_file path="tests/simulator.test.ts"/>

📊 평가: 진행중 — 핵심 로직 파일의 현재 상태를 파악하고, 새로운 Stability Index 계산 로직을 순수 함수로 구현할 준비를 하고 있습니다.
📝 다음 단계: 기존 코드를 분석한 후, Stability Index 계산을 위한 순수 함수 `calculateStabilityIndex(variables: CostVariables)`를 구현하고, 관련 단위 테스트를 작성하겠습니다.

---
## 📁 파일 액션 결과

📖 읽기: d:\SH 부분인터네리어 서비스 사업\src\lib\simulator.ts (118줄, 5.0KB)
```
 1	/**
 2	 * @fileoverview TCO 시뮬레이터의 핵심 로직. 모든 함수는 순수 함수 원칙을 준수합니다.
 3	 * 외부 상태 의존성 없이 오직 입력 인수에만 의존하여 계산의 예측 가능성을 보장합니다.
 4	 */
 5	
 6	// --- Typescript Interfaces for Strict Typing ---
 7	
 8	/**
 9	 * 비용 변수 정의: TCO 계산에 사용되는 모든 변수들의 집합.
10	 * 이 객체는 외부에서 주입되는 '상태'가 아닌, 계산에 필요한 '입력값'입니다.
...
```
📖 읽기: d:\SH 부분인터네리어 서비스 사업\tests\simulator.test.ts (113줄, 4.8KB)
```
 1	import {
 2	    CostVariables,
 3	    PricingTier,
 4	    TCOResult,
 5	    PricingTiers,
 6	    calculateTotalTCO,
 7	    calculateWeightedCost
 8	} from '../src/lib/simulator';
 9	
10	// Mocking the Jest environment
...
```
🔎 glob `src/lib/simulator.ts tests/simulator.test.ts` (d:\SH 부분인터네리어 서비스 사업): 0개
```
_(매칭 없음)_
```

[시스템: read_file 결과]
파일: d:\SH 부분인터네리어 서비스 사업\src\lib\simulator.ts (118줄)
```
  1	/**
  2	 * @fileoverview TCO 시뮬레이터의 핵심 로직. 모든 함수는 순수 함수 원칙을 준수합니다.
  3	 * 외부 상태 의존성 없이 오직 입력 인수에만 의존하여 계산의 예측 가능성을 보장합니다.
  4	 */
  5	
  6	// --- Typescript Interfaces for Strict Typing ---
  7	
  8	/**
  9	 * 비용 변수 정의: TCO 계산에 사용되는 모든 변수들의 집합.
 10	 * 이 객체는 외부에서 주입되는 '상태'가 아닌, 계산에 필요한 '입력값'입니다.
 11	 */
 12	export interface CostVariables {
 13	    initialSetupCost: number;       // 초기 설치 및 진입 비용
 14	    monthlyOperationalCost: number; // 월별 유지 보수 및 운영 비용
 15	    adaptabilityFactor: number;     // 시스템 적응성 계수 (0.0 ~ 1.0)
 16	    riskPremium: number;             // 예측 불가능 비용에 대한 프리미엄 (불확실성 반영)
 17	    targetLifespanMonths: number;   // 사용 예상 기간 (개월)
 18	}
 19	
 20	/**
 21	 * 가격 패키지 정의: 3단계 가격 구조를 명시합니다.
 22	 */
 23	export interface PricingTier {
 24	    name: 'Basic' | 'Standard' | 'Premium';
 25	    basePrice: number; // 패키지 기본 가격
 26	    tierMultiplier: number; // 티어별 기본 가격 배율
 27	}
 28	
 29	/**
 30	 * 최종 TCO 계산 결과를 담는 인터페이스.
 31	 */
 32	export interface TCOResult {
 33	    totalTCO: number;
 34	    tcoNarrative: string; // 계산 결과를 사용자 친화적으로 설명
 35	}
 36	
 37	// --- Pure Functions ---
 38	
 39	/**
 40	 * @function calculateWeightedCost
 41	 * @description 주어진 비용 변수들을 기반으로 가중치가 적용된 순수 비용 합계를 계산합니다.
 42	 * @param variables TCO 계산에 필요한 모든 비용 변수.
 43	 * @returns 가중치가 적용된 총 순수 비용.
 44	 */
 45	export const calculateWeightedCost = (variables: CostVariables): number => {
 46	    // 순수 함수: 입력값 변수들만 사용하여 계산하고, 외부 상태에 영향을 주지 않습니다.
 47	    const weightedCost = variables.initialSetupCost +
 48	                         (variables.monthlyOperationalCost * variables.targetLifespanMonths) +
 49	                         (variables.riskPremium * (1 - variables.adaptabilityFactor));
 50	    return weightedCost;
 51	};
 52	
 53	/**
 54	 * @function calculateTieredCost
 55	 * @description 특정 가격 패키지(Tier)의 기본 가격을 TCO에 맞게 조정합니다.
 56	 * @param variables TCO 계산에 사용되는 모든 비용 변수.
 57	 * @param tier 현재 선택된 가격 패키지.
 58	 * @returns 티어와 변수가 적용된 조정된 비용.
 59	 */
 60	export const calculateTieredCost = (variables: CostVariables, tier: PricingTier): number => {
 61	    // 순수 함수: 입력된 tier와 variables만 사용하여 결과가 결정됩니다.
 62	    const adjustedTierCost = tier.basePrice * tier.tierMultiplier;
 63	    return adjustedTierCost + calculateWeightedCost(variables);
 64	};
 65	
 66	/**
 67	 * @function calculateTotalTCO
 68	 * @description 최종 TCO를 계산하고, 결과를 사용자 친화적인 서사(Narrative)와 함께 반환합니다.
 69	 * @param variables TCO 계산에 필요한 모든 비용 변수.
 70	 * @param tier 선택된 가격 패키지.
 71	 * @returns 최종 TCO 값과 설명이 포함된 TCOResult 객체.
 72	 */
 73	export const calculateTotalTCO = (variables: CostVariables, tier: PricingTier): TCOResult => {
 74	    // 순수 함수: 전체 계산의 최종 집계점.
 75	    const totalTCO = calculateTieredCost(variables, tier);
 76	
 77	    let narrative = `선택하신 ${tier.name} 패키지의 예측 가능 총 소유 비용(TCO)은 ${totalTCO.toFixed(0)}원 입니다.`;
 78	
 79	    // 적응성 계수에 따른 조언 추가 (순수 로직 내에서 결정)
 80	    if (variables.adaptabilityFactor < 0.3) {
 81	        narrative += " ⚠️ 주의: 시스템 적응성이 낮아 예측 불가능 비용이 높게 산출되었습니다. 리스크 관리가 필요합니다.";
 82	    } else if (variables.adaptabilityFactor > 0.8) {
 83	        narrative += " ✅ 최적화: 시스템 적응성이 높아 불확실성이 낮습니다. 안정적인 운영이 예상됩니다.";
 84	    }
 85	
 86	    return {
 87	        totalTCO: totalTCO,
 88	        tcoNarrative: narrative
 89	    };
 90	};
 91	
 92	// --- Example Data & Configuration (Mockup) ---
 93	
 94	export const PricingTiers: Record<PricingTier['name'], PricingTier> = {
 95	    Basic: { name: 'Basic', basePrice: 100000, tierMultiplier: 1.0 },
 96	    Standard: { name: 'Standard', basePrice: 250000, tierMultiplier: 1.5 },
 97	    Premium: { name: 'Premium', basePrice: 400000, tierMultiplier: 2.0 },
 98	};
 99	
100	// --- Self-Verification (Basic Check) ---
101	// TCO 계산이 제대로 작동하는지 간단히 확인합니다.
102	const testVars: CostVariables = {
103	    initialSetupCost: 50000,
104	    monthlyOperationalCost: 10000,
105	    adaptabilityFactor: 0.5,
106	    riskPremium: 20000,
107	    targetLifespanMonths: 12,
108	};
109	
110	const testTier: PricingTier = PricingTiers.Basic;
111	
112	const result = calculateTotalTCO(testVars, testTier);
113	
114	// 예상 값 검증:
115	// 1. Weighted Cost: 50000 + (10000 * 12) + (20000 * (1 - 0.5)) = 50000 + 120000 + 10000 = 180000
116	// 2. Tiered Cost: 100000 * 1.0 + 180000 = 280000
117	// 3. TCOResult: { totalTCO: 280000, ... }
118	// 이 검증은 내부 테스트 케이스에서 더욱 철저히 진행됩니다.
```

[시스템: read_file 결과]
파일: d:\SH 부분인터네리어 서비스 사업\tests\simulator.test.ts (113줄)
```
  1	import {
  2	    CostVariables,
  3	    PricingTier,
  4	    TCOResult,
  5	    PricingTiers,
  6	    calculateTotalTCO,
  7	    calculateWeightedCost
  8	} from '../src/lib/simulator';
  9	
 10	// Mocking the Jest environment
 11	describe('TCO Simulator Core Logic (Pure Functions)', () => {
 12	
 13	    // --- Test Suite 1: calculateWeightedCost (Pure Function) ---
 14	    describe('calculateWeightedCost', () => {
 15	        test('should correctly calculate weighted cost for a standard scenario', () => {
 16	            const variables: CostVariables = {
 17	                initialSetupCost: 50000,
 18	                monthlyOperationalCost: 10000,
 19	                adaptabilityFactor: 0.5,
 20	                riskPremium: 20000,
 21	                targetLifespanMonths: 12,
 22	            };
 23	            // Expected: 50000 + (10000 * 12) + (20000 * 0.5) = 50000 + 120000 + 10000 = 180000
 24	            expect(calculateWeightedCost(variables)).toBe(180000);
 25	        });
 26	
 27	        test('should handle low adaptability factor (high risk)', () => {
 28	            const variables: CostVariables = {
 29	                initialSetupCost: 10000,
 30	                monthlyOperationalCost: 5000,
 31	                adaptabilityFactor: 0.1, // Low adaptability -> high risk premium impact
 32	                riskPremium: 10000,
 33	                targetLifespanMonths: 6,
 34	            };
 35	            // Expected: 10000 + (5000 * 6) + (10000 * 0.9) = 10000 + 30000 + 9000 = 49000
 36	            expect(calculateWeightedCost(variables)).toBe(49000);
 37	        });
 38	
 39	        test('should handle perfect adaptability factor (low risk)', () => {
 40	            const variables: CostVariables = {
 41	                initialSetupCost: 10000,
 42	                monthlyOperationalCost: 5000,
 43	                adaptabilityFactor: 1.0, // Perfect adaptability -> zero risk premium impact
 44	                riskPremium: 10000,
 45	                targetLifespanMonths: 6,
 46	            };
 47	            // Expected: 10000 + (5000 * 6) + (10000 * 0.0) = 10000 + 30000 + 0 = 40000
 48	            expect(calculateWeightedCost(variables)).toBe(40000);
 49	        });
 50	    });
 51	
 52	    // --- Test Suite 2: calculateTotalTCO (Integrated Pure Function) ---
 53	    describe('calculateTotalTCO', () => {
 54	
 55	        test('should correctly calculate TCO for Basic tier with medium risk', () => {
 56	            const variables: CostVariables = {
 57	                initialSetupCost: 50000,
 58	                monthlyOperationalCost: 10000,
 59	                adaptabilityFactor: 0.5,
 60	                riskPremium: 20000,
 61	                targetLifespanMonths: 12,
 62	            };
 63	            const tier: PricingTier = PricingTiers.Basic;
 64	            // Expected TCO: (100000 * 1.0) + 180000 = 280000
 65	            const result = calculateTotalTCO(variables, tier);
 66	            expect(result.totalTCO).toBe(280000);
 67	            expect(result.tcoNarrative).toContain('280000원');
 68	        });
 69	
 70	        test('should correctly calculate TCO for Premium tier with perfect adaptability', () => {
 71	            const variables: CostVariables = {
 72	                initialSetupCost: 100000,
 73	                monthlyOperationalCost: 5000,
 74	                adaptabilityFactor: 1.0,
 75	                riskPremium: 10000,
 76	                targetLifespanMonths: 24,
 77	            };
 78	            const tier: PricingTier = PricingTiers.Premium;
 79	            // Weighted Cost: 100000 + (5000 * 24) + (10000 * 0.0) = 100000 + 120000 = 220000
 80	            // Expected TCO: (400000 * 2.0) + 220000 = 800000 + 220000 = 1020000
 81	            const result = calculateTotalTCO(variables, tier);
 82	            expect(result.totalTCO).toBe(1020000);
 83	        });
 84	
 85	        test('should trigger the high-risk warning narrative when adaptability is low', () => {
 86	            const variables: CostVariables = {
 87	                initialSetupCost: 10000,
 88	                monthlyOperationalCost: 10000,
 89	                adaptabilityFactor: 0.1,
 90	                riskPremium: 50000,
 91	                targetLifespanMonths: 1,
 92	            };
 93	            const tier: PricingTier = PricingTiers.Basic;
 94	            const result = calculateTotalTCO(variables, tier);
 95	            // Narrative must contain the specific warning message
 96	            expect(result.tcoNarrative).toContain('⚠️ 주의: 시스템 적응성이 낮아 예측 불가능 비용이 높게 산출되었습니다.');
 97	        });
 98	
 99	        test('should trigger the optimized narrative when adaptability is high', () => {
100	            const variables: CostVariables = {
101	                initialSetupCost: 10000,
102	                monthlyOperationalCost: 10000,
103	                adaptabilityFactor: 0.9,
104	                riskPremium: 50000,
105	                targetLifespanMonths: 1,
106	            };
107	            const tier: PricingTier = PricingTiers.Basic;
108	            const result = calculateTotalTCO(variables, tier);
109	            // Narrative must contain the specific optimization message
110	            expect(result.tcoNarrative).toContain('✅ 최적화: 시스템 적응성이 높아 불확실성이 낮습니다.');
111	        });
112	    });
113	});
```

[시스템: glob 결과]
패턴: src/lib/simulator.ts tests/simulator.test.ts
루트: d:\SH 부분인터네리어 서비스 사업
매치 0개:
_(매칭 없음)_
