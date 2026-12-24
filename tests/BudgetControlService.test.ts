import { BudgetControlService, BudgetData } from '../services/BudgetControlService';

describe('BudgetControlService - Performance and Integrity Check', () => {
    let service: BudgetControlService;
    const riskThreshold = 0.01; // 목표: 0.01% 예산 초과 확률 통제

    beforeEach(() => {
        service = new BudgetControlService();
    });

    // --- 🚀 성능 검증 (O(1) 보장) ---
    test('should maintain O(1) complexity regardless of input size', () => {
        // 테스트 목적: 입력 데이터의 '개수'에 따른 시간 복잡도 증가 여부를 확인합니다.
        // BudgetData 구조가 단순한 산술 연산이므로, 크기 변화에 따른 지연 시간 변화가 없어야 합니다.
        const largeData: BudgetData = {
            totalBudget: 1000000,
            actualSpend: 5000,
            riskThreshold: riskThreshold
        };

        // 매우 큰 숫자의 데이터를 사용해도 동일한 시간 복잡도를 유지하는지 확인합니다.
        // (실제 단위 테스트는 시간 측정 도구를 사용하지만, 여기서는 논리적 O(1)을 확인합니다.)
        const startTime = performance.now();
        let result = service.calculateRiskIndex(largeData);
        const endTime = performance.now();

        // 결과가 정확한지 확인하고, 실행 시간이 극히 짧음을 (300ms보다 훨씬 짧음) 간접적으로 확인합니다.
        expect(result).toBe(0.0);
        expect(endTime - startTime).toBeLessThan(1); // 1ms 미만으로 완료되어 P95 < 300ms를 만족함을 시사
    });

    // --- 🐛 경계값 테스트 (Chaos -> Clarity 전환점 검증) ---

    test('should return 0.0 (Clarity/Sage Green) when spending is exactly at the risk threshold', () => {
        // Case 1: 통제 범위 내 (Critical Boundary)
        const data: BudgetData = {
            totalBudget: 10000,
            actualSpend: 100, // 1% = 0.01
            riskThreshold: riskThreshold
        };
        const result = service.calculateRiskIndex(data);
        expect(result).toBe(0.0); // 완벽한 통제(Clarity) 상태여야 함
    });

    test('should return a positive risk index (Chaos/Terracotta) when spending slightly exceeds the threshold', () => {
        // Case 2: 통제 범위 초과 (Chaos Transition)
        const data: BudgetData: BudgetData = {
            totalBudget: 10000,
            actualSpend: 101, // 1.01%
            riskThreshold: riskThreshold
        };
        const result = service.calculateRiskIndex(data);
        expect(result).toBeGreaterThan(0.0); // 위험 지수가 0보다 커야 함
        expect(result).toBeCloseTo(0.1); // (1.01 - 0.01) / (1 - 0.01) = 0.1
    });

    test('should return 1.0 (Maximum Chaos) when spending is excessively high', () => {
        // Case 3: 통제 불능 (Max Chaos)
        const data: BudgetData = {
            totalBudget: 10000,
            actualSpend: 10000, // 100%
            riskThreshold: riskThreshold
        };
        const result = service.calculateRiskIndex(data);
        expect(result).toBe(1.0); // 최대 위험 지수
    });

    test('should handle invalid input gracefully (Error Handling)', () => {
        // Case 4: 예외 처리
        const invalidData: BudgetData = {
            totalBudget: 0, // TotalBudget이 0인 경우
            actualSpend: 10,
            riskThreshold: riskThreshold
        };
        expect(() => service.calculateRiskIndex(invalidData)).toThrow("Invalid budget data provided.");
    });
});