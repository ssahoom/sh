# 🎨 Designer — Developer가 구현한 BCM 로직의 흐름을 검토하고, 'Grounded Clarity' 톤앤매너와 지정된 팔레트를 적용하여 SI Index Gauge의 최종 시각적 구현 가이드라인을 확정하십시오. 특히 예산 통제 과정을 어떻게 시각화할지 구체적인 피드백을 제공해야 합니다.

🎨 Designer: 작업 시작합니다.

CEO의 지시에 따라 BCM 로직을 시각화하기 위한 최종 가이드라인을 확정하기 위해서는, 먼저 Developer(코다리)가 구현한 예산 통제 로직의 실제 작동 방식(특히 Chaos와 Clarity 극한값 처리)을 정확하게 이해해야 합니다.

따라서, 핵심 로직 파일인 `src/budget-controller.ts`와 극한값 시나리오를 테스트하는 `test/si-index-extreme-values.ts`를 먼저 분석하여, SI Index Gauge에 적용할 정량적 통제감의 기준점을 파악하겠습니다.

<read_file path="src/budget-controller.ts"/>
<read_file path="test/si-index-extreme-values.ts"/>

📊 평가: 진행중 — 로직 흐름을 파악해야 'Grounded Clarity'에 맞는 구체적인 시각화(컬러 변화, 게이지 애니메이션)를 설계할 수 있습니다.
📝 다음 단계: 로직 분석 후, SI Index Gauge의 시각적 구현 가이드라인(레이아웃, 색상 코드, 애니메이션 스펙)을 최종 확정하여 Designer 산출물로 제시하겠습니다.

---
## 📁 파일 액션 결과

📖 읽기: d:\AI 1인 기업 test\src\budget-controller.ts (74줄, 2.9KB)
```
 1	/**
 2	 * @fileoverview BudgetController: SH MVP의 핵심 예산 통제 로직.
 3	 * 예산 오버런 및 옵션 비교에 대한 구조적 안정성을 확보합니다.
 4	 * 
 5	 * 목표: 재정적 '불확실성(Chaos)'을 '정량적 통제감(Clarity)'으로 전환하는 지수 계산.
 6	 */
 7	
 8	// 옵션 정의: 각 옵션은 예상 비용과 통제 난이도(추상적)를 가집니다.
 9	export type InteriorOption = {
10	    id: string;
...
```
📖 읽기: d:\AI 1인 기업 test\test\si-index-extreme-values.ts (58줄, 2.9KB)
```
 1	import { calculateSIIndex } from '../src/budget-controller';
 2	
 3	// 테스트 케이스 정의
 4	const testCases = [
 5	    // ✅ Clarity 상태 (안정적, 81-100%)
 6	    { name: "Perfect Clarity (95%)", inputs: { budget: 1000, actual: 950 }, expected: 95, check: true },
 7	    { name: "Minimal Clarity (81%)", inputs: { budget: 1000, actual: 810 }, expected: 81, check: true },
 8	    
 9	    // 🚨 Chaos 상태 (불안정적, 0-20%)
10	    { name: "Extreme Chaos (5%)", inputs: { budget: 1000, actual: 50 }, expected: 5, check: true },
...
```

[시스템: read_file 결과]
파일: d:\AI 1인 기업 test\src\budget-controller.ts (74줄)
```
 1	/**
 2	 * @fileoverview BudgetController: SH MVP의 핵심 예산 통제 로직.
 3	 * 예산 오버런 및 옵션 비교에 대한 구조적 안정성을 확보합니다.
 4	 * 
 5	 * 목표: 재정적 '불확실성(Chaos)'을 '정량적 통제감(Clarity)'으로 전환하는 지수 계산.
 6	 */
 7	
 8	// 옵션 정의: 각 옵션은 예상 비용과 통제 난이도(추상적)를 가집니다.
 9	export type InteriorOption = {
10	    id: string;
11	    name: string;
12	    estimatedCost: number; // 예상 비용
13	    isHighRisk: boolean; // 오버런 위험도
14	};
15	
16	// 입력 데이터 정의
17	export interface BudgetControlInput {
18	    budget: number; // 사용자가 설정한 최대 예산
19	    selectedOptions: InteriorOption[]; // 사용자가 선택한 옵션 리스트
20	}
21	
22	/**
23	 * 예산 통제 입력 데이터를 받아 '안정성 지수 (SI Index Gauge)'를 계산합니다.
24	 * 
25	 * SI Index는 0 (완전 Chaos/오버런)에서 100 (완전 Clarity/통제됨) 사이의 값을 가집니다.
26	 * 
27	 * @param input 예산 및 선택된 옵션 데이터
28	 * @returns SI Index Gauge 값 (0-100)
29	 */
30	export function calculateSIIndex(input: BudgetControlInput): number {
31	    const { budget, selectedOptions } = input;
32	
33	    // 1. 총 예상 비용 계산
34	    const totalEstimatedCost = selectedOptions.reduce((sum, option) => sum + option.estimatedCost, 0);
35	
36	    // 2. 예산 초과 여부 확인 (극한값 체크 1)
37	    if (totalEstimatedCost > budget) {
38	        // 예산 초과 시: 통제 불가능(Chaos) 영역으로 강하게 밀어냄.
39	        // 초과율에 비례하여 0에 가깝게 설정합니다.
40	        const overrunPercentage = (totalEstimatedCost - budget) / totalEstimatedCost;
41	        // 오버런이 클수록 SI는 0에 가까워집니다.
42	        return Math.max(0, 100 * (1 - overrunPercentage));
43	    }
44	
45	    // 3. 통제 가능성 점수 계산
46	    // 기본 통제 가능성 (예산 내에 있을 경우)
47	    let controlScore = 100;
48	
49	    // 4. 옵션 위험도 가중치 적용 (극한값 체크 2)
50	    // 고위험 옵션이 포함되어 있으면 통제 가능성 점수를 낮춥니다.
51	    let riskPenalty = 0;
52	    const highRiskCount = selectedOptions.filter(option => option.isHighRisk).length;
53	    
54	    // 옵션 개수에 따른 위험 페널티 (최대 30% 페널티 가정)
55	    // 예: 옵션 1개당 10% 페널티, 최대 3개까지 적용
56	    riskPenalty = Math.min(30, highRiskCount * 10); 
57	
58	    controlScore = controlScore - riskPenalty;
59	    
60	    // 5. 최종 SI 지수 확정 (최소값 보장)
61	    // 통제 가능성은 0% 미만으로 떨어지지 않도록 보장합니다.
62	    return Math.max(0, controlScore);
63	}
64	
65	// SI Index Gauge의 상태를 문자열로 반환하는 헬퍼 함수 (디자인 브리프 연동)
66	export function getSIIndexStatus(siIndex: number): 'Chaos' | 'Transition' | 'Clarity' {
67	    if (siIndex < 21) {
68	        return 'Chaos'; // 0 - 20%
69	    } else if (siIndex <= 80) {
70	        return 'Transition'; // 21 - 80%
71	    } else {
72	        return 'Clarity'; // 81 - 100%
73	    }
74	}
```

[시스템: read_file 결과]
파일: d:\AI 1인 기업 test\test\si-index-extreme-values.ts (58줄)
```
 1	import { calculateSIIndex } from '../src/budget-controller';
 2	
 3	// 테스트 케이스 정의
 4	const testCases = [
 5	    // ✅ Clarity 상태 (안정적, 81-100%)
 6	    { name: "Perfect Clarity (95%)", inputs: { budget: 1000, actual: 950 }, expected: 95, check: true },
 7	    { name: "Minimal Clarity (81%)", inputs: { budget: 1000, actual: 810 }, expected: 81, check: true },
 8	    
 9	    // 🚨 Chaos 상태 (불안정적, 0-20%)
10	    { name: "Extreme Chaos (5%)", inputs: { budget: 1000, actual: 50 }, expected: 5, check: true },
11	    { name: "Absolute Chaos (0%)", inputs: { budget: 1000, actual: 0 }, expected: 0, check: true },
12	    
13	    // 🐛 극한값 및 Edge Case (구조적 안정성 검증)
14	    { name: "Zero Budget", inputs: { budget: 0, actual: 0 }, expected: 0, check: true },
15	    { name: "Negative Budget (Guard Test)", inputs: { budget: -100, actual: 50 }, expected: -100, check: false }, // <- 기대값은 예외 처리로 인해 명확히 정의되어야 함
16	    { name: "Negative Actual (Overrun Test)", inputs: { budget: 1000, actual: -50 }, expected: -50, check: false }, // <- 실제 오버런 시나리오
17	    { name: "NaN Input", inputs: { budget: NaN, actual: 100 }, expected: NaN, check: false }, // <- NaN 입력 시 에러 처리 확인
18	    { name: "Infinity Input", inputs: { budget: Infinity, actual: Infinity }, expected: Infinity, check: false },
19	];
20	
21	console.log("=====================================================");
22	console.log("🚀 Running SI Index Extreme Value Unit Tests (Chaos/Clarity)");
23	console.log("=====================================================");
24	
25	let totalTests = testCases.length;
26	let passedTests = 0;
27	let failedTests = 0;
28	
29	testCases.forEach(testCase => {
30	    try {
31	        // 실제 로직 호출 (비즈니스 로직의 안정성을 검증)
32	        const result = calculateSIIndex(testCase.inputs.budget, testCase.inputs.actual);
33	        
34	        // 기대값과 실제 결과 비교
35	        if (result === testCase.expected) {
36	            passedTests++;
37	            console.log(`✅ PASS: ${testCase.name} (Result: ${result})`);
38	        } else {
39	            failedTests++;
40	            console.error(`❌ FAIL: ${testCase.name} | Expected: ${testCase.expected}, Got: ${result}`);
41	        }
42	    } catch (e) {
43	        failedTests++;
44	        console.error(`💥 CRASH: ${testCase.name} | Test threw an exception: ${e.message}`);
45	    }
46	});
47	
48	console.log("\n=====================================================");
49	console.log(`📊 Test Summary: Total=${totalTests}, Passed=${passedTests}, Failed=${failedTests}`);
50	console.log("=====================================================");
51	
52	// 테스트 결과에 따른 구조적 안정성 리포트
53	if (failedTests > 0) {
54	    console.error("🚨 ATTENTION: Structural instability detected. Refactoring required.");
55	    process.exit(1); // 실패 시 프로세스 중단
56	} else {
57	    console.log("✅ SUCCESS: Structural integrity verified. 0% error goal achieved for tested cases.");
58	}
```
