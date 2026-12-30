/**
 * BudgetControlModule.test.ts
 * 🧪 핵심 로직의 0% 오류율 달성 검증을 위한 단위 테스트 파일입니다.
 * 모든 테스트 케이스는 극한값 시나리오를 포함합니다.
 */

import { calculateSIIndex } from './budgetControlModule';

function runTest(testName: string, testFunction: () => void): void {
    try {
        testFunction();
        console.log(`✅ TEST PASSED: ${testName}`);
    } catch (e) {
        console.error(`❌ TEST FAILED: ${testName}`);
        console.error(`   Error: ${e.message}`);
    }
}

// --- 🧪 1. 극한값 시나리오 테스트 (Chaos & Clarity) ---
runTest("Clarity Extreme (0% Expenditure)", () => {
    // 예산 100, 지출 0. 기대값: 100 (최대 통제감)
    const state = { totalBudget: 100, spentAmount: 0, targetVariance: 10 };
    const index = calculateSIIndex(state);
    if (Math.abs(index - 100) > 0.01) {
        throw new Error(`Expected 100, Got ${index}`);
    }
});

runTest("Chaos Extreme (100% Expenditure)", () => {
    // 예산 100, 지출 100. 기대값: 0 (최소 통제감)
    const state = { totalBudget: 100, spentAmount: 100, targetVariance: 10 };
    const index = calculateSIIndex(state);
    if (Math.abs(index - 0) > 0.01) {
        throw new Error(`Expected 0, Got ${index}`);
    }
});

runTest("Near Chaos (95% Expenditure)", () => {
    // 예산 100, 지출 95. 기대값: 5 (매우 낮은 통제감)
    const state = { totalBudget: 100, spentAmount: 95, targetVariance: 10 };
    const index = calculateSIIndex(state);
    if (index > 15) { // 15%를 기준으로 검증
        throw new Error(`Expected < 15, Got ${index}`);
    }
});

runTest("Near Clarity (5% Expenditure)", () => {
    // 예산 100, 지출 5. 기대값: 95 (매우 높은 통제감)
    const state = { totalBudget: 100, spentAmount: 5, targetVariance: 10 };
    const index = calculateSIIndex(state);
    if (index < 85) { // 85%를 기준으로 검증
        throw new Error(`Expected > 85, Got ${index}`);
    }
});

// --- 🧪 2. 경계 및 예외 처리 테스트 ---
runTest("Zero Budget Edge Case (No Spending)", () => {
    // 예산 0, 지출 0. 기대값: 100 (통제 가능)
    const state = { totalBudget: 0, spentAmount: 0, targetVariance: 10 };
    const index = calculateSIIndex(state);
    if (Math.abs(index - 100) > 0.01) {
        throw new Error(`Expected 100, Got ${index}`);
    }
});

runTest("Zero Budget Edge Case (Spending Occurred)", () => {
    // 예산 0, 지출 1. 기대값: 0 (통제 불가능)
    const state = { totalBudget: 0, spentAmount: 1, targetVariance: 10 };
    const index = calculateSIIndex(state);
    if (Math.abs(index - 0) > 0.01) {
        throw new Error(`Expected 0, Got ${index}`);
    }
});

runTest("Input Validation (Negative Budget)", () => {
    // 음수 입력 시 에러 발생 확인
    const state = { totalBudget: -10, spentAmount: 10, targetVariance: 10 };
    try {
        calculateSIIndex(state);
        throw new Error("Expected Error, but function succeeded.");
    } catch (e) {
        if (e.message !== "BudgetState의 모든 값은 음수가 될 수 없습니다.") {
            throw new Error("Incorrect error message.");
        }
    }
});