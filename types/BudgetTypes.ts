/**
 * @fileoverview BudgetTypes.ts - SI Index Gauge 컴포넌트 및 랜딩 페이지의 데이터 계약 정의
 *
 * 모든 예산 데이터는 1.01% 통제 기준을 중심으로 정의됩니다.
 * Chaos 상태는 통제가 불가능한 상황(Ratio > 1.2)으로 정의됩니다.
 */

/**
 * @typedef {object} BudgetStatus
 * @property {number} currentRatio - 현재 예산 지수 (1.00은 완벽한 통제, 1.2 이상은 Chaos).
 * @property {string} statusMessage - 현재 예산 상태에 대한 사용자 친화적인 메시지.
 * @property {string} trend - 최근 변화 추이 ('up', 'down', 'stable').
 * @property {number} totalBudget - 총 예산 규모 (사용자에게 맥락 제공).
 * @property {number} spentAmount - 현재까지 지출된 금액.
 */

/**
 * BudgetStatus 데이터의 유효성 검사를 수행합니다.
 * @param {BudgetStatus} data - 검증할 예산 상태 객체.
 * @returns {boolean} 유효성 검사 성공 여부.
 */
export const validateBudgetStatus = (data) => {
  return !!data && 
         typeof data.currentRatio === 'number' && data.currentRatio >= 0 &&
         typeof data.statusMessage === 'string' &&
         typeof data.trend === 'string' && ['up', 'down', 'stable'].includes(data.trend) &&
         typeof data.totalBudget === 'number' && data.totalBudget > 0 &&
         typeof data.spentAmount === 'number' && data.spentAmount >= 0;
};

export type BudgetStatus = BudgetStatus;