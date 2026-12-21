import { calculatesBudgetControl, ProjectBudgetInput, ProjectBudgetOutput } from './BudgetControlService';

// 테스트 케이스 정의
const testCases: { 
    name: string; 
    input: ProjectBudgetInput; 
    expectedStatus: 'CLARITY' | 'CAUTION' | 'CHAOS';
    expectedVariance: number;
}[] = [
    // 1. Clarity (핵심 USP 달성): 1.01% 이내
    { name: "Case 1: Perfect Match (0% Variance)", input: { originalBudget: 1000, estimatedCost: 1000 }, expectedStatus: 'CLARITY', expectedVariance: 0.00 },
    { name: "Case 2: Clarity Boundary (1.01% Variance)", input: { originalBudget: 1000, estimatedCost: 1010.1 }, expectedStatus: 'CLARITY', expectedVariance: 1.01 },
    { name: "Case 3: Clarity Margin (0.5% Variance)", input: { originalBudget: 5000, estimatedCost: 5025 }, expectedStatus: 'CLARITY', expectedVariance: 0.50 },

    // 2. Caution (경계 중간): 1.01% 초과, 5.0% 미만
    { name: "Case 4: Caution Boundary Low (1.02% Variance)", input: { originalBudget: 1000, estimatedCost: 1010.2 }, expectedStatus: 'CAUTION', expectedVariance: 1.02 },
    { name: "Case 5: Caution Boundary High (5.0% Variance)", input: { originalBudget: 1000, estimatedCost: 1050 }, expectedStatus: 'CAUTION', expectedVariance: 5.00 },
    
    // 3. Chaos (경계 이탈): 5.0% 초과
    { name: "Case 6: Chaos Boundary Low (5.01% Variance)", input: { originalBudget: 1000, estimatedCost: 1050.1 }, expectedStatus: 'CHAOS', expectedVariance: 5.01 },
    { name: "Case 7: Significant Chaos (15% Variance)", input: { originalBudget: 1000, estimatedCost: 1150 }, expectedStatus: 'CHAOS', expectedVariance: 15.00 },
];

async function runTests() {
    console.log("--- Running Budget Control Service Unit Tests ---");
    let allPassed = true;

    for (const test of testCases) {
        const result = calculatesBudgetControl(test.input);

        const statusMatch = result.budgetStatus === test.expectedStatus;
        const varianceMatch = Math.abs(result.variancePercent - test.expectedVariance) < 0.01;

        if (statusMatch && varianceMatch) {
            console.log(`✅ PASS: ${test.name} (Status: ${result.budgetStatus}, Variance: ${result.variancePercent}%)`);
        } else {
            console.error(`❌ FAIL: ${test.name}`);
            console.error(`  -> Expected Status: ${test.expectedStatus}, Got: ${result.budgetStatus}`);
            console.error(`  -> Expected Variance: ${test.expectedVariance}%, Got: ${result.variancePercent}%`);
            allPassed = false;
        }
    }

    if (allPassed) {
        console.log("\n🎉 All tests passed successfully. Logic is robust.");
    } else {
        console.log("\n🚨 Some tests failed. Review the implementation.");
    }
}

// 테스트 실행 (실제 CI 환경에서는 jest/vitest 사용)
runTests();