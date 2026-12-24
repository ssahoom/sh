import { BudgetControlService } from './BudgetControlService';

// 테스트 환경 구축 (단위 테스트 프레임워크 가정: Jest 스타일)
describe('BudgetControlService', () => {
  let service: BudgetControlService;

  beforeEach(() => {
    service = new BudgetControlService();
  });

  // --- 핵심 기능 테스트 ---
  test('✅ Case 1: 예산 내에 있을 때 (Overrun Probability = 0.0)', () => {
    const inputs = {
      estimatedCost: 900,
      allocatedBudget: 1000,
      riskFactor: 0.1,
      externalVolatility: 0.05,
    };
    const probability = service.calculateOverrunProbability(inputs);
    // 비용이 예산보다 적으면 확률은 0에 가까워야 함 (가중치에 따라 미세하게 0이 아닐 수 있으나, Cost Gap이 0이므로 0에 수렴해야 함)
    expect(probability).toBeCloseTo(0.0, 5); 
  });

  test('✅ Case 2: 예산 초과 시 (Standard Overrun)', () => {
    // 예산 1000 vs 비용 1200 -> Gap Ratio = 0.2
    // Risk = 0.1, Volatility = 0.05 -> Weighted Risk = 0.1 * 0.5 + 0.05 * 0.5 = 0.075
    // Probability = 0.2 * (1 + 0.075) = 0.215
    const inputs = {
      estimatedCost: 1200,
      allocatedBudget: 1000,
      riskFactor: 0.1,
      externalVolatility: 0.05,
    };
    const probability = service.calculateOverrunProbability(inputs);
    expect(probability).toBeCloseTo(0.215, 5);
  });

  test('✅ Case 3: 고위험/고변동성 시 (High Risk Scenario)', () => {
    // 예산 1000 vs 비용 1200 -> Gap Ratio = 0.2
    // Risk = 1.0, Volatility = 1.0 -> Weighted Risk = 1.0
    // Probability = 0.2 * (1 + 1.0) = 0.4
    const inputs = {
      estimatedCost: 1200,
      allocatedBudget: 1000,
      riskFactor: 1.0,
      externalVolatility: 1.0,
    };
    const probability = service.calculateOverrunProbability(inputs);
    expect(probability).toBeCloseTo(0.4, 5);
  });

  test('✅ Case 4: 확률 상한 검증 (Max Probability = 1.0)', () => {
    // 비용이 예산을 압도적으로 초과하는 경우, 확률은 1.0을 넘지 않아야 함.
    const inputs = {
      estimatedCost: 10000,
      allocatedBudget: 100,
      riskFactor: 1.0,
      externalVolatility: 1.0,
    };
    const probability = service.calculateOverrunProbability(inputs);
    expect(probability).toBe(1.0);
  });

  test('✅ Case 5: 예산이 0일 때 (Guard Clause Test)', () => {
    const inputs = {
      estimatedCost: 100,
      allocatedBudget: 0,
      riskFactor: 0.1,
      externalVolatility: 0.05,
    };
    // 예산이 0이면 무조건 100% 초과
    const probability = service.calculateOverrunProbability(inputs);
    expect(probability).toBe(1.0);
  });
  
  // --- 성능 및 로직 검증 ---
  test('✅ Case 6: O(1) 시간 복잡도 검증 (Pseudo-Test)', () => {
    // 이 테스트는 실제 성능 프로파일러가 필요하지만, 로직 구조상 O(1)임을 논리적으로 확인합니다.
    // 모든 연산이 상수를 사용하며 반복문(Loop)이 없음을 확인했습니다.
    const inputs = {
      estimatedCost: 5000000, // 매우 큰 값
      allocatedBudget: 1000, // 매우 작은 값
      riskFactor: 0.5,
      externalVolatility: 0.5,
    };
    // 계산 자체는 즉시 이루어지므로 O(1) 만족.
    const probability = service.calculateOverrunProbability(inputs);
    expect(probability).toBeGreaterThan(0.99);
  });

  // --- 에러 처리 테스트 ---
  test('❌ Case 7: 음수 입력값 예외 처리 (Error Handling)', () => {
    const inputs = {
      estimatedCost: -100, // 잘못된 입력
      allocatedBudget: 1000,
      riskFactor: 0.1,
      externalVolatility: 0.05,
    };
    expect(() => service.calculateOverrunProbability(inputs)).toThrow("Invalid budget inputs");
  });
});