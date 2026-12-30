/**
 * BudgetControlModule.ts
 * 🎯 SI Index Gauge의 핵심 로직. 예산 통제 상태를 0~100 사이의 단일 지표로 정량화합니다.
 * 구조적 안정성과 테스트 가능성을 최우선으로 설계했습니다.
 */

/**
 * @interface BudgetState
 * @description 예산 상태를 정의하는 타입.
 */
export interface BudgetState {
    totalBudget: number; // 전체 예산 (최소 0)
    spentAmount: number; // 현재 지출액 (최소 0)
    targetVariance: number; // 목표 변동성 (Chaos/Clarity 경계값 조절)
}

/**
 * SI Index를 계산합니다.
 * @description 예산 통제 상태를 0 (Chaos)부터 100 (Clarity)까지 정량화합니다.
 * @param state 예산 상태 객체.
 * @returns SI Index (0.0 - 100.0).
 * @throws {Error} 예산 상태가 유효하지 않을 경우.
 */
export function calculateSIIndex(state: BudgetState): number {
    // 🐛 가드 조건: 필수 입력값 검증
    if (state.totalBudget < 0 || state.spentAmount < 0 || state.targetVariance < 0) {
        throw new Error("BudgetState의 모든 값은 음수가 될 수 없습니다.");
    }

    // 🐛 가드 조건: 분모 0 방지 (예산이 0인 경우)
    if (state.totalBudget === 0) {
        // 예산이 0인데 지출이 있다면 통제 불가능 (Chaos)
        return state.spentAmount > 0 ? 0 : 100;
    }

    // 1. 지출률 계산 (0.0 ~ 1.0)
    const expenditureRatio = state.spentAmount / state.totalBudget;

    // 2. SI Index 계산 (핵심 로직)
    // SI Index는 지출률이 낮을수록 (Chaos가 적을수록) 높아져야 합니다.
    // 우리는 '통제감'을 측정하므로, (1 - 지출률)을 기본으로 사용합니다.
    let siIndex = (1.0 - expenditureRatio) * 100;

    // 3. 목표 변동성(targetVariance)을 통한 정교화
    // targetVariance가 높으면 (더 많은 변동성을 허용하면) SI Index가 약간 더 높게 유지됩니다.
    // 이는 '통제 범위의 유연성'을 반영합니다.
    siIndex = siIndex + (state.targetVariance * 0.1); // 0.1은 가중치

    // 4. 극한값 클램핑 (0% ~ 100%)
    return Math.max(0, Math.min(100, siIndex));
}

// 🔧 모듈 검증용 테스트 함수 (단위 테스트를 대체하는 임시 검증)
export function validateModuleIntegrity(): boolean {
    try {
        // Clarity 극한값 테스트 (예: 지출 10%, 예산 100)
        const clarityState: BudgetState = { totalBudget: 100, spentAmount: 10, targetVariance: 10 };
        const clarityIndex = calculateSIIndex(clarityState);
        if (clarityIndex < 90) {
            console.error(`🚨 [ERROR] Clarity 극한값 테스트 실패. Index: ${clarityIndex.toFixed(2)}`);
            return false;
        }

        // Chaos 극한값 테스트 (예: 지출 90%, 예산 100)
        const chaosState: BudgetState = { totalBudget: 100, spentAmount: 90, targetVariance: 10 };
        const chaosIndex = calculateSIIndex(chaosState);
        if (chaosIndex > 10) {
            console.error(`🚨 [ERROR] Chaos 극한값 테스트 실패. Index: ${chaosIndex.toFixed(2)}`);
            return false;
        }
        
        // 🐛 경계값 테스트 (지출 0%, 예산 100)
        const boundaryState: BudgetState = { totalBudget: 100, spentAmount: 0, targetVariance: 10 };
        const boundaryIndex = calculateSIIndex(boundaryState);
        if (boundaryIndex < 95) {
            console.error(`🚨 [ERROR] 경계값 테스트 실패. Index: ${boundaryIndex.toFixed(2)}`);
            return false;
        }

        console.log("✅ [SUCCESS] BCM 핵심 로직 단위 안정성 검증 통과.");
        return true;
    } catch (e) {
        console.error(`❌ [FATAL] 모듈 통합 검증 중 치명적 오류 발생: ${e.message}`);
        return false;
    }
}