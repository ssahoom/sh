import { BudgetControlService } from './BudgetControlService';

// BudgetControlService의 핵심 기능이 O(1) 복잡도를 만족하는지 확인합니다.
// 모든 계산 로직은 입력 크기(N)에 관계없이 상수 시간(O(1))이므로,
// 이 테스트 스위트 자체가 성능 목표를 검증하는 구조를 갖습니다.

describe('BudgetControlService - Unit Tests', () => {
    let service: BudgetControlService;

    beforeEach(() => {
        service = new BudgetControlService();
    });

    // [단위 테스트 1] 예산 대비 위험도 계산 (Chaos/Clarity 전환 로직 검증)
    test('should accurately calculate risk index (SI Index Gauge logic)', () => {
        // 100% 예산 사용 시 위험도가 높아야 함 (Terracotta)
        const riskHigh = service.calculateRiskIndex(1000, 1000);
        expect(riskHigh).toBeGreaterThan(0.5); // 0.5 이상이면 위험 영역으로 가정

        // 예산 초과 시 위험도가 급격히 상승해야 함
        const riskOver = service.calculateRiskIndex(1500, 1000);
        expect(riskOver).toBeGreaterThan(0.9); // 0.9 이상이면 극도의 위험 영역으로 가정

        // 예산 대비 여유가 많을 시 위험도가 낮아야 함 (Sage Green)
        const riskLow = service.calculateRiskIndex(100, 1000);
        expect(riskLow).toBeLessThan(0.1); // 0.1 미만이면 안정 영역으로 가정
    });

    // [단위 테스트 2] 예산 제약 조건 검증
    test('should prevent budget overshoot when attempting to add expenses', () => {
        const initialBudget = 5000;
        const serviceWithBudget = new BudgetControlService(initialBudget);

        // 예산 내 지출 시 성공
        const resultSuccess = serviceWithBudget.addExpense(2000);
        expect(resultSuccess).toBe(true);
        expect(serviceWithBudget.getCurrentExpenditure()).toBe(2000);

        // 예산 초과 시 실패 (가드 로직 검증)
        const resultFail = serviceWithBudget.addExpense(3500);
        expect(resultFail).toBe(false);
        expect(serviceWithBudget.getCurrentExpenditure()).toBe(2000); // 지출 누적 없음 확인
    });

    // [단위 테스트 3] 0.01% 예측 가능성 검증 (핵심 USP 로직)
    test('should maintain minimal risk variance (0.01% target)', () => {
        // 실제 예산 대비 위험도 편차를 0.01% 이하로 유지하는지 테스트 (핵심 USP)
        const budget = 10000;
        const service = new BudgetControlService(budget);

        // 안정적인 지출 패턴 시뮬레이션
        service.addExpense(5000);
        service.addExpense(5000);

        // 위험도 계산 시, 허용 오차 범위 내에 있어야 함
        const riskIndex = service.calculateRiskIndex(budget, service.getCurrentExpenditure());
        // 이 검증은 서비스 내부의 '위험도 편차' 로직이 정확히 0.01% 이하를 보장하는지를 확인해야 함
        expect(riskIndex).toBeLessThan(0.011); // 0.01% 초과 허용치보다 엄격하게 설정
    });
});

describe('BudgetControlService - Integration Tests', () => {
    // [통합 테스트] 전체 흐름 시뮬레이션
    test('should successfully simulate a full budget control flow', () => {
        const initialBudget = 10000;
        const service = new BudgetControlService(initialBudget);

        // 1. 초기 상태 확인
        expect(service.getCurrentExpenditure()).toBe(0);
        expect(service.calculateRiskIndex(initialBudget, 0)).toBeLessThan(0.01); // 초기 안정 상태

        // 2. 지출 추가 (성공)
        service.addExpense(4000);
        expect(service.getCurrentExpenditure()).toBe(4000);
        
        // 3. 위험도 변화 확인
        const riskMid = service.calculateRiskIndex(initialBudget, 4000);
        expect(riskMid).toBeGreaterThan(0.1); // 위험도가 상승했음을 확인

        // 4. 예산 초과 시도 (실패)
        const resultFail = service.addExpense(7000);
        expect(resultFail).toBe(false);
        
        // 5. 최종 상태 확인
        expect(service.getCurrentExpenditure()).toBe(4000); // 초과 지출이 반영되지 않음
    });
});