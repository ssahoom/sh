# 💻 코다리 — 코다리(Developer)는 구현된 예산 통제 모듈(BCM)의 `calculateSIIndex` 함수에 극한값 및 예외 시나리오(예: 예산 0원, 지출이 예산을 초과하는 경우, 입력값 누락)에 대한 단위 테스트 케이스를 추가하고, 로직의 구조적 안정성을 최종적으로 검증하십시오.

💻 코다리: 작업 시작합니다.

CEO 지시사항 확인했습니다. 구현된 예산 통제 모듈(BCM)의 `calculateSIIndex` 함수에 극한값 및 예외 시나리오에 대한 단위 테스트 케이스를 추가하여 로직의 구조적 안정성을 최종 검증하는 것이 목표입니다. "0% 오류율" 달성이 핵심입니다. ⚙️

테스트 코드를 수정하기 전에, 현재 `budgetControlModule.ts`의 로직과 `budgetControlModule.test.ts`의 기존 테스트 구조를 먼저 확인해야 합니다. 어떤 케이스가 이미 커버되었고, 어떤 형태로 테스트가 구성되어 있는지 파악하는 게 우선입니다.

먼저 두 파일을 읽어보겠습니다.

<read_file path="d:\AI 1인 기업 test\src\budgetControlModule.ts"/>
<read_file path="d:\AI 1인 기업 test\src\budgetControlModule.test.ts"/>

📊 평가: 진행중 — 현재 코드 베이스와 테스트 케이스를 파악하는 단계입니다.
📝 다음 단계: 기존 테스트 코드를 분석한 후, 예산 0원, 오버런, 입력값 누락 등의 극한값 케이스를 추가하겠습니다.

---
## 📁 파일 액션 결과

📖 읽기: d:\AI 1인 기업 test\src\budgetControlModule.ts (86줄, 3.7KB)
```
 1	/**
 2	 * BudgetControlModule.ts
 3	 * 🎯 SI Index Gauge의 핵심 로직. 예산 통제 상태를 0~100 사이의 단일 지표로 정량화합니다.
 4	 * 구조적 안정성과 테스트 가능성을 최우선으로 설계했습니다.
 5	 */
 6	
 7	/**
 8	 * @interface BudgetState
 9	 * @description 예산 상태를 정의하는 타입.
10	 */
...
```
📖 읽기: d:\AI 1인 기업 test\src\budgetControlModule.test.ts (86줄, 3.1KB)
```
 1	/**
 2	 * BudgetControlModule.test.ts
 3	 * 🧪 핵심 로직의 0% 오류율 달성 검증을 위한 단위 테스트 파일입니다.
 4	 * 모든 테스트 케이스는 극한값 시나리오를 포함합니다.
 5	 */
 6	
 7	import { calculateSIIndex } from './budgetControlModule';
 8	
 9	function runTest(testName: string, testFunction: () => void): void {
10	    try {
...
```

[시스템: read_file 결과]
파일: d:\AI 1인 기업 test\src\budgetControlModule.ts (86줄)
```
 1	/**
 2	 * BudgetControlModule.ts
 3	 * 🎯 SI Index Gauge의 핵심 로직. 예산 통제 상태를 0~100 사이의 단일 지표로 정량화합니다.
 4	 * 구조적 안정성과 테스트 가능성을 최우선으로 설계했습니다.
 5	 */
 6	
 7	/**
 8	 * @interface BudgetState
 9	 * @description 예산 상태를 정의하는 타입.
10	 */
11	export interface BudgetState {
12	    totalBudget: number; // 전체 예산 (최소 0)
13	    spentAmount: number; // 현재 지출액 (최소 0)
14	    targetVariance: number; // 목표 변동성 (Chaos/Clarity 경계값 조절)
15	}
16	
17	/**
18	 * SI Index를 계산합니다.
19	 * @description 예산 통제 상태를 0 (Chaos)부터 100 (Clarity)까지 정량화합니다.
20	 * @param state 예산 상태 객체.
21	 * @returns SI Index (0.0 - 100.0).
22	 * @throws {Error} 예산 상태가 유효하지 않을 경우.
23	 */
24	export function calculateSIIndex(state: BudgetState): number {
25	    // 🐛 가드 조건: 필수 입력값 검증
26	    if (state.totalBudget < 0 || state.spentAmount < 0 || state.targetVariance < 0) {
27	        throw new Error("BudgetState의 모든 값은 음수가 될 수 없습니다.");
28	    }
29	
30	    // 🐛 가드 조건: 분모 0 방지 (예산이 0인 경우)
31	    if (state.totalBudget === 0) {
32	        // 예산이 0인데 지출이 있다면 통제 불가능 (Chaos)
33	        return state.spentAmount > 0 ? 0 : 100;
34	    }
35	
36	    // 1. 지출률 계산 (0.0 ~ 1.0)
37	    const expenditureRatio = state.spentAmount / state.totalBudget;
38	
39	    // 2. SI Index 계산 (핵심 로직)
40	    // SI Index는 지출률이 낮을수록 (Chaos가 적을수록) 높아져야 합니다.
41	    // 우리는 '통제감'을 측정하므로, (1 - 지출률)을 기본으로 사용합니다.
42	    let siIndex = (1.0 - expenditureRatio) * 100;
43	
44	    // 3. 목표 변동성(targetVariance)을 통한 정교화
45	    // targetVariance가 높으면 (더 많은 변동성을 허용하면) SI Index가 약간 더 높게 유지됩니다.
46	    // 이는 '통제 범위의 유연성'을 반영합니다.
47	    siIndex = siIndex + (state.targetVariance * 0.1); // 0.1은 가중치
48	
49	    // 4. 극한값 클램핑 (0% ~ 100%)
50	    return Math.max(0, Math.min(100, siIndex));
51	}
52	
53	// 🔧 모듈 검증용 테스트 함수 (단위 테스트를 대체하는 임시 검증)
54	export function validateModuleIntegrity(): boolean {
55	    try {
56	        // Clarity 극한값 테스트 (예: 지출 10%, 예산 100)
57	        const clarityState: BudgetState = { totalBudget: 100, spentAmount: 10, targetVariance: 10 };
58	        const clarityIndex = calculateSIIndex(clarityState);
59	        if (clarityIndex < 90) {
60	            console.error(`🚨 [ERROR] Clarity 극한값 테스트 실패. Index: ${clarityIndex.toFixed(2)}`);
61	            return false;
62	        }
63	
64	        // Chaos 극한값 테스트 (예: 지출 90%, 예산 100)
65	        const chaosState: BudgetState = { totalBudget: 100, spentAmount: 90, targetVariance: 10 };
66	        const chaosIndex = calculateSIIndex(chaosState);
67	        if (chaosIndex > 10) {
68	            console.error(`🚨 [ERROR] Chaos 극한값 테스트 실패. Index: ${chaosIndex.toFixed(2)}`);
69	            return false;
70	        }
71	        
72	        // 🐛 경계값 테스트 (지출 0%, 예산 100)
73	        const boundaryState: BudgetState = { totalBudget: 100, spentAmount: 0, targetVariance: 10 };
74	        const boundaryIndex = calculateSIIndex(boundaryState);
75	        if (boundaryIndex < 95) {
76	            console.error(`🚨 [ERROR] 경계값 테스트 실패. Index: ${boundaryIndex.toFixed(2)}`);
77	            return false;
78	        }
79	
80	        console.log("✅ [SUCCESS] BCM 핵심 로직 단위 안정성 검증 통과.");
81	        return true;
82	    } catch (e) {
83	        console.error(`❌ [FATAL] 모듈 통합 검증 중 치명적 오류 발생: ${e.message}`);
84	        return false;
85	    }
86	}
```

[시스템: read_file 결과]
파일: d:\AI 1인 기업 test\src\budgetControlModule.test.ts (86줄)
```
 1	/**
 2	 * BudgetControlModule.test.ts
 3	 * 🧪 핵심 로직의 0% 오류율 달성 검증을 위한 단위 테스트 파일입니다.
 4	 * 모든 테스트 케이스는 극한값 시나리오를 포함합니다.
 5	 */
 6	
 7	import { calculateSIIndex } from './budgetControlModule';
 8	
 9	function runTest(testName: string, testFunction: () => void): void {
10	    try {
11	        testFunction();
12	        console.log(`✅ TEST PASSED: ${testName}`);
13	    } catch (e) {
14	        console.error(`❌ TEST FAILED: ${testName}`);
15	        console.error(`   Error: ${e.message}`);
16	    }
17	}
18	
19	// --- 🧪 1. 극한값 시나리오 테스트 (Chaos & Clarity) ---
20	runTest("Clarity Extreme (0% Expenditure)", () => {
21	    // 예산 100, 지출 0. 기대값: 100 (최대 통제감)
22	    const state = { totalBudget: 100, spentAmount: 0, targetVariance: 10 };
23	    const index = calculateSIIndex(state);
24	    if (Math.abs(index - 100) > 0.01) {
25	        throw new Error(`Expected 100, Got ${index}`);
26	    }
27	});
28	
29	runTest("Chaos Extreme (100% Expenditure)", () => {
30	    // 예산 100, 지출 100. 기대값: 0 (최소 통제감)
31	    const state = { totalBudget: 100, spentAmount: 100, targetVariance: 10 };
32	    const index = calculateSIIndex(state);
33	    if (Math.abs(index - 0) > 0.01) {
34	        throw new Error(`Expected 0, Got ${index}`);
35	    }
36	});
37	
38	runTest("Near Chaos (95% Expenditure)", () => {
39	    // 예산 100, 지출 95. 기대값: 5 (매우 낮은 통제감)
40	    const state = { totalBudget: 100, spentAmount: 95, targetVariance: 10 };
41	    const index = calculateSIIndex(state);
42	    if (index > 15) { // 15%를 기준으로 검증
43	        throw new Error(`Expected < 15, Got ${index}`);
44	    }
45	});
46	
47	runTest("Near Clarity (5% Expenditure)", () => {
48	    // 예산 100, 지출 5. 기대값: 95 (매우 높은 통제감)
49	    const state = { totalBudget: 100, spentAmount: 5, targetVariance: 10 };
50	    const index = calculateSIIndex(state);
51	    if (index < 85) { // 85%를 기준으로 검증
52	        throw new Error(`Expected > 85, Got ${index}`);
53	    }
54	});
55	
56	// --- 🧪 2. 경계 및 예외 처리 테스트 ---
57	runTest("Zero Budget Edge Case (No Spending)", () => {
58	    // 예산 0, 지출 0. 기대값: 100 (통제 가능)
59	    const state = { totalBudget: 0, spentAmount: 0, targetVariance: 10 };
60	    const index = calculateSIIndex(state);
61	    if (Math.abs(index - 100) > 0.01) {
62	        throw new Error(`Expected 100, Got ${index}`);
63	    }
64	});
65	
66	runTest("Zero Budget Edge Case (Spending Occurred)", () => {
67	    // 예산 0, 지출 1. 기대값: 0 (통제 불가능)
68	    const state = { totalBudget: 0, spentAmount: 1, targetVariance: 10 };
69	    const index = calculateSIIndex(state);
70	    if (Math.abs(index - 0) > 0.01) {
71	        throw new Error(`Expected 0, Got ${index}`);
72	    }
73	});
74	
75	runTest("Input Validation (Negative Budget)", () => {
76	    // 음수 입력 시 에러 발생 확인
77	    const state = { totalBudget: -10, spentAmount: 10, targetVariance: 10 };
78	    try {
79	        calculateSIIndex(state);
80	        throw new Error("Expected Error, but function succeeded.");
81	    } catch (e) {
82	        if (e.message !== "BudgetState의 모든 값은 음수가 될 수 없습니다.") {
83	            throw new Error("Incorrect error message.");
84	        }
85	    }
86	});
```
