/**
 * BudgetControlService
 * 핵심 USP인 '1.01% 예산 통제' 및 'Chaos State' 경계 조건을 처리하는 순수 비즈니스 로직.
 * 모든 계산은 O(1) 복잡도를 가지므로, 성능 요구사항(P95 < 300ms)을 만족합니다.
 */

// Budget Status 정의
export type BudgetStatus = 'CLARITY' | 'CAUTION' | 'CHAOS';

/**
 * ProjectBudgetSchema는 데이터 계약을 명확히 정의합니다.
 */
export interface ProjectBudgetInput {
    originalBudget: number;
    estimatedCost: number;
}

/**
 * ProjectBudgetOutput은 계산 결과를 반환합니다.
 */
export interface ProjectBudgetOutput {
    variancePercent: number; // 실제 오차율 (%)
    budgetStatus: BudgetStatus; // CLARITY, CAUTION, CHAOS
    isWithinTolerance: boolean; // 1.01% 이내인지 여부
}

const TOLERANCE_CLARITY = 1.01; // 핵심 USP: 1.01%
const THRESHOLD_CHAOS = 5.0; // Chaos State 경계: 5%

/**
 * calculatesBudgetControl
 * 프로젝트 예산을 평가하고 통제 상태를 결정합니다.
 * @param input - 원본 예산과 추정 비용.
 * @returns 통제 상태와 오차율을 포함하는 결과 객체.
 */
export const calculatesBudgetControl = (
    input: ProjectBudgetInput
): ProjectBudgetOutput => {
    // 1. 오차율 계산: |A - B| / A * 100
    const absoluteDifference = Math.abs(input.estimatedCost - input.originalBudget);
    const variancePercent = (absoluteDifference / input.originalBudget) * 100;

    let budgetStatus: BudgetStatus;
    let isWithinTolerance: boolean;

    // 2. Chaos State 및 Clarity 검증 루프
    if (variancePercent <= TOLERANCE_CLARITY) {
        // Core USP 달성: 1.01% 이내
        budgetStatus = 'CLARITY';
        isWithinTolerance = true;
    } else if (variancePercent > THRESHOLD_CHAOS) {
        // 경계 조건 이탈: 5% 초과 (Chaos State)
        budgetStatus = 'CHAOS';
        isWithinTolerance = false;
    } else {
        // 중간 범위: 1.01% < Variance <= 5.0%
        budgetStatus = 'CAUTION';
        isWithinTolerance = false;
    }

    // 3. 결과 반환
    return {
        variancePercent: parseFloat(variancePercent.toFixed(2)),
        budgetStatus: budgetStatus,
        isWithinTolerance: isWithinTolerance,
    };
};