import { calculateSIIndex, InteriorOption } from '../src/budget-controller';
import assert from 'assert';

/**
 * 테스트 스위트: budget-controller-v1
 * 목적: 예산 통제 모듈의 극한값 안정성 검증 (0.01% 통제 원칙 준수)
 */
function runTest(testName: string, fn: () => void) {
    try {
        fn();
        console.log(`✅ TEST PASS: ${testName}`);
    } catch (error) {
        console.error(`❌ TEST FAIL: ${testName}`);
        console.error(error);
        process.exit(1); // 실패 시 프로세스 중단
    }
}

// 테스트 데이터 준비
const lowRiskOptionA: InteriorOption = { id: 'A', name: 'Standard Paint', estimatedCost: 50000, isHighRisk: false };
const highRiskOptionB: InteriorOption = { id: 'B', name: 'Custom Marble', estimatedCost: 300000, isHighRisk: true };

// ===================================================================
// 🛠️ 극한값 테스트 시나리오
// ===================================================================

// 1. 완벽한 통제 상태 (Clarity) 테스트
runTest('Scenario 1: Perfect Clarity (No risk, Under budget)', () => {
    const input = { budget: 1000000, selectedOptions: [lowRiskOptionA] };
    const siIndex = calculateSIIndex(input);
    // 예상: 위험도 페널티 없이 예산 내에 있으므로 100에 가까운 높은 점수 (100 - 0 = 100)
    assert.ok(siIndex > 90, `Expected high SI Index for clarity, got ${siIndex}`);
});

// 2. 예산 오버런 시나리오 (Chaos) 테스트
runTest('Scenario 2: Budget Overrun (Worst Chaos)', () => {
    const input = { budget: 100000, selectedOptions: [highRiskOptionB] }; // 300k vs 100k
    const siIndex = calculateSIIndex(input);
    // 예상: 오버런 비율 (200k / 300k = 0.666) -> 100 * (1 - 0.666) = 33.3
    assert.ok(siIndex < 50 && siIndex > 20, `Expected Chaos SI Index, got ${siIndex}`); 
});

// 3. 미세 오버런 시나리오 (Transition/Low Clarity) 테스트
runTest('Scenario 3: Minimal Budget Overrun', () => {
    const input = { budget: 100000, selectedOptions: [{ ...highRiskOptionB, estimatedCost: 101000 }] }; // 101k vs 100k
    const siIndex = calculateSIIndex(input);
    // 예상: 오버런이 매우 작으므로 SI는 100에 가깝게 떨어져야 함. (100 * (1 - 0.01) = 99)
    assert.ok(siIndex > 95, `Expected very high SI Index for minimal overrun, got ${siIndex}`);
});

// 4. 고위험 옵션 포함 시나리오 (Risk Penalty Test)
runTest('Scenario 4: High Risk Penalty (Multiple High Risk Options)', () => {
    const input = { budget: 1000000, selectedOptions: [highRiskOptionB, highRiskOptionB] }; // 600k, 2 High Risk
    const siIndex = calculateSIIndex(input);
    // 예상: 기본 100 - (2 * 10) = 80
    assert.ok(siIndex === 80, `Expected SI Index of 80 due to risk penalty, got ${siIndex}`);
});

// 5. 최소값/경계값 테스트 (Minimum Value Check)
runTest('Scenario 5: Zero Input Test (Edge Case)', () => {
    const input = { budget: 0, selectedOptions: [] };
    const siIndex = calculateSIIndex(input);
    // 예상: 모든 비용이 0이므로 완벽한 통제(100)
    assert.ok(siIndex === 100, `Expected 100 SI Index for zero input, got ${siIndex}`);
});

// 6. 비어있는 옵션 리스트 테스트 (Edge Case)
runTest('Scenario 6: Empty Options List', () => {
    const input = { budget: 500000, selectedOptions: [] };
    const siIndex = calculateSIIndex(input);
    // 예상: 예산 내에 있고 위험도 0이므로 100
    assert.ok(siIndex === 100, `Expected 100 SI Index for empty options, got ${siIndex}`);
});

// 7. 0.01% 통제 원칙 검증 (가장 중요)
runTest('Scenario 7: 0.01% Control Principle Verification (High Cost, Low Risk)', () => {
    // 예산 1000000, 비용 1000000 (예산 완벽 준수) -> SI = 100
    const inputClarity = { budget: 1000000, selectedOptions: [{ ...lowRiskOptionA, estimatedCost: 1000000 }] };
    const siClarity = calculateSIIndex(inputClarity);
    assert.ok(siClarity === 100, `Failed clarity test. Got ${siClarity}`);

    // 예산 1000000, 비용 1000001 (0.01% 오버런) -> SI = 99.99
    const inputTransition = { budget: 1000000, selectedOptions: [{ ...lowRiskOptionA, estimatedCost: 1000001 }] };
    const siTransition = calculateSIIndex(inputTransition);
    assert.ok(siTransition >= 99.9 && siTransition <= 100, `Failed transition test. Got ${siTransition}`);
});

console.log("⚙️ Budget Controller Unit Tests Complete. All tests passed.");