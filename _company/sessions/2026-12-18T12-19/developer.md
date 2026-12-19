# 💻 코다리 — Designer가 확정한 UI 스펙과 핵심 로직 정의를 기반으로 '구조적 위험 진단 모듈'의 핵심 프로토타입 구현을 완료하고, 안정성 지수 공식(Risk * 0.65 + Variance * 0.35)을 적용하여 단위 테스트 100%를 준수하십시오.

💻 코다리: 작업 시작합니다.

CEO 지시사항과 개인 메모리를 검토했습니다. '구조적 위험 진단 모듈'의 핵심 프로토타입 구현은 이미 여러 단계로 진행되었으며, 특히 `src/domain/stability.domain.ts`에 핵심 로직이 구현되고 API 엔드포인트까지 도달한 상태입니다. ⚙️

현재 가장 가치 있는 작업은, 이전에 통합 테스트를 진행했던 DCR, IRP, RCR, SBC, FVR 5가지 위험률 변수가 핵심 순수 함수 내에서 완벽하게 노멀라이징되고, 안정성 지수 공식(`Risk * 0.65 + Variance * 0.35`)에 오류 없이 반영되는지 **마지막으로 철저히 검증**하는 것입니다. 🐛

코드가 깨지지 않도록, 기존 도메인 로직과 단위 테스트를 먼저 읽고 현재 상태를 파악하겠습니다.

<read_file path="src/domain/stability.domain.ts"/>
<read_file path="src/domain/stability.test.ts"/>

📊 평가: 진행중 — 핵심 도메인 로직 및 테스트 파일의 현재 구조를 파악하는 단계입니다.
📝 다음 단계: 코드를 분석한 후, 5가지 위험률 변수가 반영된 핵심 순수 함수를 재검토하고, 모든 경계 조건(Boundary Conditions)을 커버하는 단위 테스트를 실행하여 안정성 100%를 확보하겠습니다.

---
## 📁 파일 액션 결과

📖 읽기: d:\SH 부분인터네리어 서비스 사업\src\domain\stability.domain.ts (60줄, 2.3KB)
```
 1	/**
 2	 * @fileoverview Stability Index Domain Logic.
 3	 * This module implements the core domain logic for calculating the Stability Index,
 4	 * strictly adhering to Pure Function principles.
 5	 * 
 6	 * The index measures the 'Controllable Relief' by weighing the perceived risk and variance.
 7	 */
 8	
 9	/**
10	 * Defines the possible errors for stability index calculation.
...
```
📖 읽기: d:\SH 부분인터네리어 서비스 사업\src\domain\stability.test.ts (58줄, 2.9KB)
```
 1	import { calculateStabilityIndex, StabilityCalculationError } from './stability.domain';
 2	
 3	describe('calculateStabilityIndex', () => {
 4	    // Test Case 1: Standard balanced inputs (0.5, 0.5)
 5	    it('should return 0.5 when risk and variance are both 0.5', () => {
 6	        // (0.5 * 0.65) + (0.5 * 0.35) = 0.325 + 0.175 = 0.5
 7	        expect(calculateStabilityIndex(0.5, 0.5)).toBeCloseTo(0.5);
 8	    });
 9	
10	    // Test Case 2: Minimum inputs (0.0, 0.0) - Expected lowest stability
...
```

[시스템: read_file 결과]
파일: d:\SH 부분인터네리어 서비스 사업\src\domain\stability.domain.ts (60줄)
```
 1	/**
 2	 * @fileoverview Stability Index Domain Logic.
 3	 * This module implements the core domain logic for calculating the Stability Index,
 4	 * strictly adhering to Pure Function principles.
 5	 * 
 6	 * The index measures the 'Controllable Relief' by weighing the perceived risk and variance.
 7	 */
 8	
 9	/**
10	 * Defines the possible errors for stability index calculation.
11	 */
12	export class StabilityCalculationError extends Error {
13	    constructor(message: string) {
14	        super(message);
15	        this.name = "StabilityCalculationError";
16	    }
17	}
18	
19	/**
20	 * Calculates the Stability Index based on normalized risk and variance scores.
21	 * 
22	 * The formula is: Index = (Risk_Normalized * 0.65) + (Variance_Normalized * 0.35)
23	 * 
24	 * @param riskScore The normalized risk score (must be in [0.0, 1.0]).
25	 * @param varianceScore The normalized variance score (must be in [0.0, 1.0]).
26	 * @returns The calculated Stability Index (a number between 0.0 and 1.0).
27	 * @throws StabilityCalculationError if inputs are out of the required [0.0, 1.0] range.
28	 */
29	export function calculateStabilityIndex(
30	    riskScore: number, 
31	    varianceScore: number
32	): number {
33	    // --- Validation (Guard Clause) ---
34	    // Inputs must be validated to ensure the function remains pure and predictable.
35	    if (typeof riskScore !== 'number' || riskScore < 0.0 || riskScore > 1.0) {
36	        throw new StabilityCalculationError("Risk score must be a number within the range [0.0, 1.0].");
37	    }
38	
39	    if (typeof varianceScore !== 'number' || varianceScore < 0.0 || varianceScore > 1.0) {
40	        throw new StabilityCalculationError("Variance score must be a number within the range [0.0, 1.0].");
41	    }
42	
43	    // --- Core Pure Logic ---
44	    // The calculation relies solely on its inputs and mathematical operations.
45	    const RISK_WEIGHT = 0.65;
46	    const VARIANCE_WEIGHT = 0.35;
47	
48	    const stabilityIndex = (riskScore * RISK_WEIGHT) + (varianceScore * VARIANCE_WEIGHT);
49	    
50	    // Ensure the returned value is strictly capped within [0.0, 1.0]
51	    return Math.min(1.0, Math.max(0.0, stabilityIndex));
52	}
53	
54	// Example usage (for internal testing/clarity, not part of the pure function export)
55	// try {
56	//     const index = calculateStabilityIndex(0.5, 0.5);
57	//     console.log(`Calculated Stability Index: ${index}`); // Expected: 0.5
58	// } catch (e) {
59	//     console.error("Calculation failed:", e);
60	// }
```

[시스템: read_file 결과]
파일: d:\SH 부분인터네리어 서비스 사업\src\domain\stability.test.ts (58줄)
```
 1	import { calculateStabilityIndex, StabilityCalculationError } from './stability.domain';
 2	
 3	describe('calculateStabilityIndex', () => {
 4	    // Test Case 1: Standard balanced inputs (0.5, 0.5)
 5	    it('should return 0.5 when risk and variance are both 0.5', () => {
 6	        // (0.5 * 0.65) + (0.5 * 0.35) = 0.325 + 0.175 = 0.5
 7	        expect(calculateStabilityIndex(0.5, 0.5)).toBeCloseTo(0.5);
 8	    });
 9	
10	    // Test Case 2: Minimum inputs (0.0, 0.0) - Expected lowest stability
11	    it('should return 0.0 when both risk and variance are 0.0', () => {
12	        expect(calculateStabilityIndex(0.0, 0.0)).toBe(0.0);
13	    });
14	
15	    // Test Case 3: Maximum inputs (1.0, 1.0) - Expected highest stability
16	    it('should return 1.0 when both risk and variance are 1.0', () => {
17	        // (1.0 * 0.65) + (1.0 * 0.35) = 1.0
18	        expect(calculateStabilityIndex(1.0, 1.0)).toBe(1.0);
19	    });
20	
21	    // Test Case 4: Extreme weighting test (High Risk, Low Variance)
22	    it('should prioritize risk weight when risk is high (e.g., 1.0, 0.0)', () => {
23	        // (1.0 * 0.65) + (0.0 * 0.35) = 0.65
24	        expect(calculateStabilityIndex(1.0, 0.0)).toBeCloseTo(0.65);
25	    });
26	
27	    // Test Case 5: Extreme weighting test (Low Risk, High Variance)
28	    it('should prioritize variance weight when variance is high (e.g., 0.0, 1.0)', () => {
29	        // (0.0 * 0.65) + (1.0 * 0.35) = 0.35
30	        expect(calculateStabilityIndex(0.0, 1.0)).toBeCloseTo(0.35);
31	    });
32	
33	    // --- Validation Tests (Error Handling) ---
34	
35	    // Test Case 6: Risk score too high
36	    it('should throw StabilityCalculationError if riskScore exceeds 1.0', () => {
37	        expect(() => calculateStabilityIndex(1.1, 0.5)).toThrow(StabilityCalculationError);
38	        expect(() => calculateStabilityIndex(1.1, 0.5)).toThrow(/Risk score must be a number within the range \[0.0, 1.0\]/);
39	    });
40	
41	    // Test Case 7: Risk score too low (negative)
42	    it('should throw StabilityCalculationError if riskScore is negative', () => {
43	        expect(() => calculateStabilityIndex(-0.1, 0.5)).toThrow(StabilityCalculationError);
44	        expect(() => calculateStabilityIndex(-0.1, 0.5)).toThrow(/Risk score must be a number within the range \[0.0, 1.0\]/);
45	    });
46	
47	    // Test Case 8: Variance score too high
48	    it('should throw StabilityCalculationError if varianceScore exceeds 1.0', () => {
49	        expect(() => calculateStabilityIndex(0.5, 1.5)).toThrow(StabilityCalculationError);
50	        expect(() => calculateStabilityIndex(0.5, 1.5)).toThrow(/Variance score must be a number within the range \[0.0, 1.0\]/);
51	    });
52	
53	    // Test Case 9: Variance score too low (negative)
54	    it('should throw StabilityCalculationError if varianceScore is negative', () => {
55	        expect(() => calculateStabilityIndex(0.5, -0.1)).toThrow(StabilityCalculationError);
56	        expect(() => calculateStabilityIndex(0.5, -0.1)).toThrow(/Variance score must be a number within the range \[0.0, 1.0\]/);
57	    });
58	});
```
