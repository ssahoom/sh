import { calculateClarityScore } from './si-gauge-service';

describe('SI Index Gauge Boundary Value Testing', () => {

    // Helper function to create stable data for testing
    const createTestData = (stdDev: number, estimatedCost: number): BudgetData => ({
        proposedBudget: 100000,
        estimatedCost: estimatedCost,
        // StdDev를 재현할 수 있는 데이터 배열 생성 (간소화된 시뮬레이션)
        variabilityData: Array.from({ length: 10 }, () => estimatedCost + (Math.random() * 2 * stdDev - stdDev))
    });

    // --- 경계값 테스트 그룹: 0.01% 통제 영역 (CDR_Ratio <= 0.0001) ---
    describe('Boundary Case: 0.01% Control Zone (Safe)', () => {
        test('Should classify as Safe when CDR_Ratio is exactly 0.0001', () => {
            // CDR_Ratio = 0.0001 => StdDev = 0.0001 * EstimatedCost
            const estimatedCost = 100000;
            const stdDev = 0.0001 * estimatedCost;
            const data = createTestData(stdDev, estimatedCost);
            const result = calculateClarityScore(data);

            // 기대값: Safe, isWithin0point01Percent = true
            expect(result.riskLevel).toBe('Safe');
            expect(result.isWithin0point01Percent).toBe(true);
        });

        test('Should classify as Safe when CDR_Ratio is slightly less than 0.0001', () => {
            const estimatedCost = 100000;
            const stdDev = 0.00005 * estimatedCost; // 0.01%보다 작음
            const data = createTestData(stdDev, estimatedCost);
            const result = calculateClarityScore(data);

            // 기대값: Safe, isWithin0point01Percent = true
            expect(result.riskLevel).toBe('Safe');
            expect(result.isWithin0point01Percent).toBe(true);
        });
    });

    // --- 비경계값 테스트 그룹: 위험 영역 (Critical/Warning) ---
    describe('Boundary Case: Risk Zone (Critical/Warning)', () => {
        test('Should classify as Warning when CDR_Ratio is just above 0.01%', () => {
            const estimatedCost = 100000;
            const stdDev = 0.00015 * estimatedCost; // 0.01% 초과, 0.1% 미만
            const data = createTestData(stdDev, estimatedCost);
            const result = calculateClarityScore(data);

            // 기대값: Warning, isWithin0point01Percent = false
            expect(result.riskLevel).toBe('Warning');
            expect(result.isWithin0point01Percent).toBe(false);
        });

        test('Should classify as Critical when CDR_Ratio is significantly high (e.g., 10%)', () => {
            const estimatedCost = 100000;
            const stdDev = 0.1 * estimatedCost; // 10%
            const data = createTestData(stdDev, estimatedCost);
            const result = calculateClarityScore(data);

            // 기대값: Critical, isWithin0point01Percent = false
            expect(result.riskLevel).toBe('Critical');
            expect(result.isWithin0point01Percent).toBe(false);
        });
    });

    // --- 기타 유효성 테스트 ---
    describe('General Functionality Check', () => {
        test('Should return 1.0 score for zero variance (Perfect Control)', () => {
            const estimatedCost = 50000;
            const data = createTestData(0, estimatedCost); // StdDev = 0
            const result = calculateClarityScore(data);
            // 기대값: 완벽 통제 시 최고 점수
            expect(result.siScore).toBeCloseTo(1.0);
            expect(result.riskLevel).toBe('Safe');
        });
    });
});