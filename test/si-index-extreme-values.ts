import { calculateSIIndex } from '../src/budget-controller';

// 테스트 케이스 정의
const testCases = [
    // ✅ Clarity 상태 (안정적, 81-100%)
    { name: "Perfect Clarity (95%)", inputs: { budget: 1000, actual: 950 }, expected: 95, check: true },
    { name: "Minimal Clarity (81%)", inputs: { budget: 1000, actual: 810 }, expected: 81, check: true },
    
    // 🚨 Chaos 상태 (불안정적, 0-20%)
    { name: "Extreme Chaos (5%)", inputs: { budget: 1000, actual: 50 }, expected: 5, check: true },
    { name: "Absolute Chaos (0%)", inputs: { budget: 1000, actual: 0 }, expected: 0, check: true },
    
    // 🐛 극한값 및 Edge Case (구조적 안정성 검증)
    { name: "Zero Budget", inputs: { budget: 0, actual: 0 }, expected: 0, check: true },
    { name: "Negative Budget (Guard Test)", inputs: { budget: -100, actual: 50 }, expected: -100, check: false }, // <- 기대값은 예외 처리로 인해 명확히 정의되어야 함
    { name: "Negative Actual (Overrun Test)", inputs: { budget: 1000, actual: -50 }, expected: -50, check: false }, // <- 실제 오버런 시나리오
    { name: "NaN Input", inputs: { budget: NaN, actual: 100 }, expected: NaN, check: false }, // <- NaN 입력 시 에러 처리 확인
    { name: "Infinity Input", inputs: { budget: Infinity, actual: Infinity }, expected: Infinity, check: false },
];

console.log("=====================================================");
console.log("🚀 Running SI Index Extreme Value Unit Tests (Chaos/Clarity)");
console.log("=====================================================");

let totalTests = testCases.length;
let passedTests = 0;
let failedTests = 0;

testCases.forEach(testCase => {
    try {
        // 실제 로직 호출 (비즈니스 로직의 안정성을 검증)
        const result = calculateSIIndex(testCase.inputs.budget, testCase.inputs.actual);
        
        // 기대값과 실제 결과 비교
        if (result === testCase.expected) {
            passedTests++;
            console.log(`✅ PASS: ${testCase.name} (Result: ${result})`);
        } else {
            failedTests++;
            console.error(`❌ FAIL: ${testCase.name} | Expected: ${testCase.expected}, Got: ${result}`);
        }
    } catch (e) {
        failedTests++;
        console.error(`💥 CRASH: ${testCase.name} | Test threw an exception: ${e.message}`);
    }
});

console.log("\n=====================================================");
console.log(`📊 Test Summary: Total=${totalTests}, Passed=${passedTests}, Failed=${failedTests}`);
console.log("=====================================================");

// 테스트 결과에 따른 구조적 안정성 리포트
if (failedTests > 0) {
    console.error("🚨 ATTENTION: Structural instability detected. Refactoring required.");
    process.exit(1); // 실패 시 프로세스 중단
} else {
    console.log("✅ SUCCESS: Structural integrity verified. 0% error goal achieved for tested cases.");
}