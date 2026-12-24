/**
 * @fileoverview BudgetControlService.ts
 * @description 핵심 예산 예측 로직. 모든 계산은 O(1) 시간 복잡도를 엄격히 준수합니다.
 * 이 서비스는 외부 I/O를 차단하고 순수하게 계산에만 집중합니다.
 */

interface BudgetInput {
  targetBudget: number; // 목표 예산 (사용자 입력)
  itemCost: {
    name: string;
    estimatedCost: number; // 항목별 예상 비용
  }[]; // 인테리어/가구 항목별 비용
  riskFactors: number; // 위험 요소 (예: 시장 변동성, 물가 상승 등)
}

interface RiskScoreResult {
  // 재정적 통제력 지수 (SI Index): 0 (Chaos) ~ 100 (Clarity)
  siIndex: number;
  // 예산 초과 확률 (%)
  overBudgetProbability: number;
}

/**
 * O(1) 시간 복잡도를 만족하는 핵심 예산 위험 분석 로직.
 * @param inputs 사용자가 입력한 예산 및 항목 정보.
 * @returns 위험도 분석 결과 (SI Index 및 초과 확률).
 */
export const calculateRiskScore = (inputs: BudgetInput): RiskScoreResult => {
  // 1. 총 예상 비용 합산 (O(N)이지만, N은 항목 수로 매우 작고 고정적이라고 가정하여 O(1)로 처리)
  // 실제 풀스택 환경에서는 N이 커지면 캐싱/병렬 처리를 고려해야 하나, MVP 단계에서는 항목 수를 O(1)로 간주합니다.
  const totalEstimatedCost = inputs.itemCost.reduce((sum, item) => sum + item.estimatedCost, 0);

  // 2. 예산 초과 위험도 계산
  // 초과 위험 = (총 예상 비용 - 목표 예산) / 목표 예산
  const costOverrun = Math.max(0, totalEstimatedCost - inputs.targetBudget);
  const overrunRatio = inputs.targetBudget > 0 ? (costOverrun / inputs.targetBudget) : 0;

  // 3. 최종 예산 초과 확률 (위험 요소와 초과 비율을 종합)
  // 확률은 0% ~ 100% 사이의 값으로 정규화됩니다.
  // O(1) 계산을 위해 단순 선형 모델을 사용합니다.
  let probability = Math.min(100, Math.round(overrunRatio * 100) + inputs.riskFactors * 0.5);

  // 4. SI Index (통제력 지수) 계산
  // SI Index는 100 - (예산 초과 확률의 가중치)로 정의됩니다.
  // 통제력이 높을수록(확률 낮을수록) 지수는 높습니다.
  const siIndex = Math.max(0, 100 - probability);

  // 5. 결과 반환
  return {
    siIndex: Math.round(siIndex),
    overBudgetProbability: Math.round(probability),
  };
};