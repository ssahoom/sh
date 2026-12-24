/**
 * @fileoverview BudgetControlService.test.ts
 * @description calculateRiskScore 로직에 대한 단위 테스트. O(1) 정확성 검증이 최우선 목표입니다.
 */
import { calculateRiskScore, BudgetInput } from '../BudgetControlService';

describe('BudgetControlService', () => {

  // 테스트 1: 완벽한 통제 상태 (Chaos -> Clarity, SI Index 100)
  test('T1: 완벽하게 통제된 경우 (예산 초과 없음, 위험 요소 낮음)', () => {
    const inputs: BudgetInput = {
      targetBudget: 10000000,
      itemCost: [
        { name: 'A', estimatedCost: 8000000 },
        { name: 'B', estimatedCost: 1500000 },
      ],
      riskFactors: 0,
    };
    const result = calculateRiskScore(inputs);
    // 기대값: 초과율 0%, SI Index 100
    expect(result.siIndex).toBe(100);
    expect(result.overBudgetProbability).toBe(0);
  });

  // 테스트 2: 명확한 재정적 불안정 상태 (Chaos, SI Index 0에 가까움)
  test('T2: 심각한 예산 초과 상태 (Chaos 상태 시뮬레이션)', () => {
    const inputs: BudgetInput = {
      targetBudget: 1000000, // 목표 예산 매우 낮음
      itemCost: [
        { name: 'A', estimatedCost: 5000000 }, // 목표 대비 5배 초과
      ],
      riskFactors: 50, // 매우 높은 위험 요소
    };
    const result = calculateRiskScore(inputs);
    // 기대값: 초과율 400% 이상, SI Index 0에 근접
    expect(result.siIndex).toBeLessThan(20); // 20 미만이어야 불안정
    expect(result.overBudgetProbability).toBeGreaterThan(80); // 80% 이상이어야 불안정
  });

  // 테스트 3: 경계 조건 - 예산 초과 직전 (Clarity 유지)
  test('T3: 예산 초과 직전의 경계 조건 검증', () => {
    const inputs: BudgetInput = {
      targetBudget: 10000000,
      itemCost: [
        { name: 'A', estimatedCost: 9999000 }, // 1000만원 대비 100만원 미달
      ],
      riskFactors: 1,
    };
    const result = calculateRiskScore(inputs);
    // 기대값: 초과율 0%, SI Index 100에 근접
    expect(result.siIndex).toBe(100);
    expect(result.overBudgetProbability).toBe(0);
  });

  // 테스트 4: 복합적인 위험 및 초과 상태 (중간 단계)
  test('T4: 중위험 및 중위 초과 상태 검증', () => {
    const inputs: BudgetInput = {
      targetBudget: 5000000,
      itemCost: [
        { name: 'A', estimatedCost: 7000000 }, // 200만원 초과
      ],
      riskFactors: 20, // 중위험
    };
    const result = calculateRiskScore(inputs);
    // 기대값: 초과율 40%, 확률 40 + 20*0.5 = 50%
    expect(result.overBudgetProbability).toBe(50);
    // SI Index = 100 - 50 = 50
    expect(result.siIndex).toBe(50);
  });
});