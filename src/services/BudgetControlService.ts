/**
 * @fileoverview BudgetControlService.ts
 * SH의 핵심 USP인 '0.01% 예측 가능한 비용 통제' 로직을 담당하는 서비스.
 * 모든 계산은 O(1) 시간 복잡도를 엄격히 준수하도록 설계됨.
 */

interface BudgetInputs {
  /** 사용자가 입력한 예상 총 비용 (Estimated Cost) */
  estimatedCost: number;
  /** 할당된 총 예산 (Allocated Budget) */
  allocatedBudget: number;
  /** 프로젝트의 변동성/복잡도 지수 (Risk Factor: 0.0 to 1.0) */
  riskFactor: number;
  /** 외부 요인에 의한 추가 위험 가중치 (External Volatility Weight) */
  externalVolatility: number;
}

/**
 * 예산 초과 확률을 계산합니다.
 * 이 함수는 입력값의 크기에 관계없이 상수 시간(O(1))에 동작합니다.
 *
 * @param inputs - 예산 및 위험 관련 입력값
 * @returns 0.0과 1.0 사이의 예산 초과 확률 (Probability of Overrun)
 */
export class BudgetControlService {
  /**
   * O(1) 복잡도로 예산 초과 확률을 계산하는 핵심 비즈니스 로직.
   *
   * @param inputs - 예산 입력 데이터
   * @returns 예산 초과 확률
   * @throws Error if inputs are invalid.
   */
  public calculateOverrunProbability(inputs: BudgetInputs): number {
    // 1. 입력값 유효성 검증 (Guard Clause)
    if (inputs.estimatedCost < 0 || inputs.allocatedBudget < 0 || inputs.riskFactor < 0 || inputs.externalVolatility < 0) {
      throw new Error("Invalid budget inputs: All values must be non-negative.");
    }
    if (inputs.allocatedBudget <= 0) {
      // 예산 자체가 없으면 무조건 초과 확률 100%
      return 1.0;
    }

    // 2. 예산 차이 계산 (Cost Gap)
    // 비용이 예산을 초과할 경우, 그 초과 비율을 계산.
    const costGapRatio = Math.max(0, (inputs.estimatedCost - inputs.allocatedBudget) / inputs.allocatedBudget);

    // 3. 리스크 가중치 적용 (O(1) 연산)
    // 리스크 팩터와 외부 변동성을 결합하여 최종 확률에 가중치를 부여합니다.
    // 이 로직은 리스크가 높을수록 확률이 선형적으로 증가하도록 설계되었습니다.
    const weightedRisk = inputs.riskFactor * 0.5 + inputs.externalVolatility * 0.5;

    // 4. 최종 확률 계산 (O(1) 연산)
    // 확률 = (기본 초과 비율) * (1 + 가중치)
    // Math.min(1.0, ...)을 사용하여 확률이 1.0을 초과하지 않도록 보장합니다.
    const probability = costGapRatio * (1.0 + weightedRisk);

    return Math.min(1.0, probability);
  }
}

// 예시 사용 (테스트 코드에선 사용하지 않음)
/*
const service = new BudgetControlService();
const result = service.calculateOverrunProbability({
    estimatedCost: 1200,
    allocatedBudget: 1000,
    riskFactor: 0.1,
    externalVolatility: 0.05
});
console.log(`예산 초과 확률: ${result}`);
*/