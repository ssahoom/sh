# 💻 코다리 — 핵심 도메인 로직 `src/domain/stability.domain.ts`에 대한 Unit Test를 완벽하게 구현하고 실행하십시오. 순수 함수 원칙(Pure Function) 준수 여부와 모든 예외 케이스를 커버하는 자기 검증 루프(Self-Verification Loop)를 실행하여 로직의 안정성을 100% 확보하십시오.

💻 코다리: 작업 시작합니다.

CEO님의 지시사항을 확인했습니다. 핵심 도메인 로직 `src/domain/stability.domain.ts`에 대한 Unit Test 완벽 구현 및 100% 안정성 확보는 제가 가장 우선시해야 할 과제입니다. 코드 한 줄도 그냥 안 넘기죠. Pure Function 원칙 준수 여부와 모든 예외 케이스 커버리지를 확인하려면, 현재 코드가 어떤 상태인지 먼저 파악해야 합니다.

테스트를 돌리기 전에, 도메인 로직과 기존 테스트 코드를 먼저 읽어보겠습니다. 로직의 구조와 테스트의 커버리지를 동시에 검토할게요. ⚙️

<read_file path="src/domain/stability.domain.ts"/>
<read_file path="src/domain/stability.test.ts"/>

📊 평가: 진행중 — 현재 로직과 테스트 코드의 상태를 파악하는 단계입니다.
📝 다음 단계: 코드를 분석하고, 누락된 예외 케이스 및 Pure Function 위반 부분을 찾아 테스트 코드를 보강하거나 도메인 로직을 수정할 것입니다.

---
## 📁 파일 액션 결과

📖 읽기: d:\SH 부분인터네리어 서비스 사업\src\domain\stability.domain.ts (55줄, 2.3KB)
```
 1	/**
 2	 * stability.domain.ts
 3	 * 도메인 핵심 로직: 재정적 안정성 지수(Stability Index) 계산
 4	 * 이 모듈의 모든 함수는 순수 함수(Pure Function) 원칙을 엄격히 준수합니다.
 5	 * 즉, 외부 상태 의존성이 없으며, 동일 입력에는 항상 동일 출력을 보장합니다.
 6	 */
 7	
 8	/**
 9	 * @interface StabilityInputs
10	 * 안정성 지수 계산을 위한 입력값 정의.
...
```
📖 읽기: d:\SH 부분인터네리어 서비스 사업\src\domain\stability.test.ts (56줄, 3.0KB)
```
 1	import { calculateStabilityIndex, StabilityInputs } from './stability.domain';
 2	
 3	describe('calculateStabilityIndex', () => {
 4	    // ✅ 테스트 케이스 1: 완벽하게 안정적인 상태 (최소 위험, 최소 변동성)
 5	    test('should return 100 when risk and variance are zero (Perfect Stability)', () => {
 6	        const inputs: StabilityInputs = { riskScore: 0, varianceScore: 0 };
 7	        const index = calculateStabilityIndex(inputs);
 8	        expect(index).toBe(100);
 9	    });
10	
...
```

[시스템: read_file 결과]
파일: d:\SH 부분인터네리어 서비스 사업\src\domain\stability.domain.ts (55줄)
```
 1	/**
 2	 * stability.domain.ts
 3	 * 도메인 핵심 로직: 재정적 안정성 지수(Stability Index) 계산
 4	 * 이 모듈의 모든 함수는 순수 함수(Pure Function) 원칙을 엄격히 준수합니다.
 5	 * 즉, 외부 상태 의존성이 없으며, 동일 입력에는 항상 동일 출력을 보장합니다.
 6	 */
 7	
 8	/**
 9	 * @interface StabilityInputs
10	 * 안정성 지수 계산을 위한 입력값 정의.
11	 * Risk Score와 Variance Score는 0.0 (최적)부터 1.0 (최악) 사이의 정규화된 값이어야 합니다.
12	 */
13	export interface StabilityInputs {
14	    /**
15	     * Risk Score: 예상치 못한 지출 위험도 (0.0 ~ 1.0)
16	     */
17	    riskScore: number;
18	    /**
19	     * Variance Score: 지출 변동성/불확실성 (0.0 ~ 1.0)
20	     */
21	    varianceScore: number;
22	}
23	
24	/**
25	 * 안정성 지수(Stability Index)를 계산합니다.
26	 * 이 지수는 4050 주부 타겟에게 '예측 가능성'과 '심리적 안정감'을 제공하는 핵심 지표입니다.
27	 * 공식: 100 - ((Risk Score * 0.65) + (Variance Score * 0.35)) * 100
28	 *
29	 * @param inputs - 계산에 필요한 정규화된 위험도 및 변동성 점수.
30	 * @returns Stability Index (0부터 100까지의 숫자).
31	 * @throws Error - 입력값이 [0, 1] 범위를 벗어났을 경우.
32	 */
33	export function calculateStabilityIndex(inputs: StabilityInputs): number {
34	    // 🛡️ 가드 클로즈: 입력값의 유효성 검증. 외부 입력에 대한 방어 로직.
35	    if (inputs.riskScore < 0 || inputs.riskScore > 1) {
36	        throw new Error("Risk Score는 반드시 0.0에서 1.0 사이여야 합니다.");
37	    }
38	    if (inputs.varianceScore < 0 || inputs.varianceScore > 1) {
39	        throw new Error("Variance Score는 반드시 0.0에서 1.0 사이여야 합니다.");
40	    }
41	
42	    // ⚖️ 가중치 적용
43	    // 위험도에 65%, 변동성(불확실성)에 35% 가중치 부여
44	    const weightedRiskPenalty = inputs.riskScore * 0.65;
45	    const weightedVariancePenalty = inputs.varianceScore * 0.35;
46	
47	    // 🚨 총 페널티 계산 (0.0 ~ 1.0)
48	    const totalPenalty = weightedRiskPenalty + weightedVariancePenalty;
49	
50	    // 🧘‍♂️ 최종 안정성 지수 계산: 100 - (총 페널티 * 100)
51	    let stabilityIndex = 100 - (totalPenalty * 100);
52	
53	    // 🎚️ 안전장치: 결과값이 [0, 100] 범위 내에 있도록 보장.
54	    return Math.max(0, Math.min(100, stabilityIndex));
55	}
```

[시스템: read_file 결과]
파일: d:\SH 부분인터네리어 서비스 사업\src\domain\stability.test.ts (56줄)
```
 1	import { calculateStabilityIndex, StabilityInputs } from './stability.domain';
 2	
 3	describe('calculateStabilityIndex', () => {
 4	    // ✅ 테스트 케이스 1: 완벽하게 안정적인 상태 (최소 위험, 최소 변동성)
 5	    test('should return 100 when risk and variance are zero (Perfect Stability)', () => {
 6	        const inputs: StabilityInputs = { riskScore: 0, varianceScore: 0 };
 7	        const index = calculateStabilityIndex(inputs);
 8	        expect(index).toBe(100);
 9	    });
10	
11	    // ✅ 테스트 케이스 2: 최악의 상태 (최대 위험, 최대 변동성)
12	    test('should return 0 when risk and variance are maximum (Maximum Instability)', () => {
13	        const inputs: StabilityInputs = { riskScore: 1, varianceScore: 1 };
14	        // Calculation: 100 - ((1 * 0.65) + (1 * 0.35)) * 100 = 100 - (1) * 100 = 0
15	        const index = calculateStabilityIndex(inputs);
16	        expect(index).toBe(0);
17	    });
18	
19	    // ✅ 테스트 케이스 3: 위험만 최대, 변동성은 없음 (High Risk, Low Variance)
20	    test('should calculate correctly when risk is max (1.0) and variance is zero (0.0)', () => {
21	        const inputs: StabilityInputs = { riskScore: 1, varianceScore: 0 };
22	        // Calculation: 100 - ((1 * 0.65) + (0 * 0.35)) * 100 = 100 - 65 = 35
23	        const index = calculateStabilityIndex(inputs);
24	        expect(index).toBe(35);
25	    });
26	
27	    // ✅ 테스트 케이스 4: 변동성만 최대, 위험은 없음 (Low Risk, High Variance)
28	    test('should calculate correctly when risk is zero (0.0) and variance is max (1.0)', () => {
29	        const inputs: StabilityInputs = { riskScore: 0, varianceScore: 1 };
30	        // Calculation: 100 - ((0 * 0.65) + (1 * 0.35)) * 100 = 100 - 35 = 65
31	        const index = calculateStabilityIndex(inputs);
32	        expect(index).toBe(65);
33	    });
34	
35	    // ✅ 테스트 케이스 5: 중간값 검증 (Mid-range check)
36	    test('should calculate correctly for mid-range inputs (0.5, 0.5)', () => {
37	        const inputs: StabilityInputs = { riskScore: 0.5, varianceScore: 0.5 };
38	        // Calculation: 100 - ((0.5 * 0.65) + (0.5 * 0.35)) * 100
39	        // Total Penalty: 0.325 + 0.175 = 0.5
40	        // Index: 100 - 50 = 50
41	        const index = calculateStabilityIndex(inputs);
42	        expect(index).toBe(50);
43	    });
44	
45	    // 💥 테스트 케이스 6: 입력값 경계 검사 (Boundary test: Negative)
46	    test('should throw an error if risk score is negative', () => {
47	        const inputs: StabilityInputs = { riskScore: -0.1, varianceScore: 0.5 };
48	        expect(() => calculateStabilityIndex(inputs)).toThrow("Risk Score는 반드시 0.0에서 1.0 사이여야 합니다.");
49	    });
50	
51	    // 💥 테스트 케이스 7: 입력값 경계 검사 (Boundary test: Over max)
52	    test('should throw an error if variance score is over 1', () => {
53	        const inputs: StabilityInputs = { riskScore: 0.5, varianceScore: 1.1 };
54	        expect(() => calculateStabilityIndex(inputs)).toThrow("Variance Score는 반드시 0.0에서 1.0 사이여야 합니다.");
55	    });
56	});
```
