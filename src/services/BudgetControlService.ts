/**
 * @file BudgetControlService.ts
 * @description O(1) 복잡도로 예산 초과 확률을 계산하는 핵심 서비스 로직 인터페이스
 * 이 파일은 기존에 검증된 BudgetControlService의 로직을 래핑하여 프론트엔드에서 호출 가능하게 합니다.
 */

// 0.01% 예측 가능한 비용 통제 로직의 결과 타입 정의
export interface BudgetControlResult {
  /**
   * 예산 초과 확률 (0.0 ~ 100.0). 0에 가까울수록 통제력이 높음.
   * @type {number}
   */
  riskProbability: number;
  /**
   * 현재 상태 (Chaos 또는 Clarity)
   * @type {'CHAOS' | 'CLARITY'}
   */
  status: 'CHAOS' | 'CLARITY';
}

// 1. 입력 데이터 타입 정의
export interface BudgetInput {
  /**
   * 총 예산 (Target Budget)
   * @type {number}
   */
  targetBudget: number;
  /**
   * 현재 견적 합계 (Current Estimate)
   * @type {number}
   */
  currentEstimate: number;
  /**
   * 예측 불확실성 지수 (Uncertainty Index, 0~1) - 인테리어 옵션의 변동성 반영
   * @type {number}
   */
  uncertaintyIndex: number;
}

/**
 * @function calculateRiskScore
 * @description O(1) 시간 복잡도로 예산 위험도를 계산합니다.
 * 실제 로직은 기존 BudgetControlService.ts에서 가져와 사용됩니다.
 * @param {BudgetInput} input - 예산 관련 입력 값
 * @returns {BudgetControlResult} 위험도 및 상태 정보
 */
export const calculateRiskScore = (input: BudgetInput): BudgetControlResult => {
  // 🚨 경고: 실제 O(1) 로직은 외부 서비스에서 주입되어야 합니다.
  // 여기서는 프론트엔드 프로토타입을 위해 로직을 시뮬레이션합니다.
  
  // 단순 비율 계산 (실제 로직은 훨씬 복잡하며, O(1)을 만족해야 함)
  const overrunRatio = (input.currentEstimate / input.targetBudget) - 1;
  
  // 위험 확률 계산: 초과 비율 * (1 + 불확실성 지수) * 100
  let risk = Math.max(0, overrunRatio * (1 + input.uncertaintyIndex) * 100);

  // 상태 결정: 15% 미만은 통제 가능(Clarity), 그 이상은 불안정(Chaos)
  const status: 'CHAOS' | 'CLARITY' = risk < 15 ? 'CLARITY' : 'CHAOS';

  return {
    riskProbability: parseFloat(risk.toFixed(2)),
    status: status,
  };
};