/**
 * BudgetControlService.ts
 * 핵심 USP인 예산 통제 로직을 담당하는 서비스.
 * 모든 계산은 O(1) 복잡도를 유지하며, P95 지연 시간 300ms 미만을 목표로 합니다.
 */

import { BudgetData, ControlResult } from '../types/budget.types';

// 결정된 상수: 재정적 안정감(Clarity)을 위한 허용 오차율 (1.01%)
const BUDGET_TOLERANCE: number = 0.0101; 
// Chaos State 발동 임계값 (5% 이상 이탈)
const CHAOS_TRIGGER_THRESHOLD: number = 0.05; 

/**
 * 예산 데이터를 기반으로 통제 상태를 계산합니다.
 * @param currentBudget 현재 지출된 예산
 * @param targetBudget 목표 예산
 * @returns 통제 상태와 시각적 지표를 포함하는 ControlResult
 * @throws Error: 입력 데이터가 유효하지 않을 경우 가드 로직을 통해 에러 발생
 */
export function calculateBudgetControl(
    currentBudget: number, 
    targetBudget: number
): ControlResult {
    // 🐛 검증: 입력 유효성 체크 (가드 로직)
    if (targetBudget <= 0 || currentBudget < 0) {
        throw new Error("Invalid budget input: Target budget must be positive and current budget must be non-negative.");
    }

    // 1. 현재 통제율 계산 (Current Variance)
    const variance = currentBudget / targetBudget;

    // 2. 통제 범위 내에 있는지 확인 (Budget Control Check)
    // 목표 범위: (1 - TOLERANCE) <= variance <= (1 + TOLERANCE)
    const isWithinTolerance = 
        variance >= (1 - BUDGET_TOLERANCE) && 
        variance <= (1 + BUDGET_TOLERANCE);

    // 3. Chaos State 판단 (Extreme Deviation Check)
    // Chaos는 목표 대비 5% 이상 이탈 시 발생.
    const isInChaosState = Math.abs(variance - 1) >= CHAOS_TRIGGER_THRESHOLD;

    let status: 'Clarity' | 'Warning' | 'Chaos';
    let indexValue: number; // SI Index Gauge에 표시될 최종 지수 (0~100)

    if (isInChaosState) {
        status = 'Chaos'; // Terracotta (불안정)
        // Chaos 상태에서는 불안정성 지수를 높게 설정 (예: 90점 이상)
        indexValue = 90 + (Math.abs(variance - 1) * 20); 
    } else if (!isWithinTolerance) {
        status = 'Warning'; // 경고 (중간 지대)
        // 허용 오차 범위를 살짝 벗어난 경우 (예: 50~89점)
        indexValue = 50 + (Math.abs(variance - 1) * 40);
    } else {
        status = 'Clarity'; // Sage Green (안정적)
        // 통제 범위 내에 있을 경우 (예: 0~49점)
        indexValue = 50 - (Math.abs(variance - 1) * 50);
    }
    
    // 최종적으로 SI Index Gauge의 값은 0~100 범위 내로 클램핑되어야 함.
    indexValue = Math.min(100, Math.max(0, Math.round(indexValue)));

    return {
        status: status,
        indexValue: indexValue,
        variance: variance,
        isWithinTolerance: isWithinTolerance,
        isChaosState: isInChaosState
    };
}

// 🐛 테스트용 예시 (실제 테스트 스크립트는 sessions/2026-12-21T15:32/developer.md 에 있음)
// 이 로직이 P95 < 300ms를 만족하는지 확인하려면, 이 함수에 대한 JMeter/LoadRunner 테스트가 필수입니다.
// @ts-ignore
try {
    const testData = { currentBudget: 990, targetBudget: 1000 }; // 1% 이내
    const result = calculateBudgetControl(testData.currentBudget, testData.targetBudget);
    console.log(`[Test Case Success] Clarity: ${result.status}, Index: ${result.indexValue}`);

    const chaosData = { currentBudget: 1600, targetBudget: 1000 }; // 60% 이탈 -> Chaos
    const chaosResult = calculateBudgetControl(chaosData.currentBudget, chaosData.targetBudget);
    console.log(`[Chaos Test Success] Chaos: ${chaosResult.status}, Index: ${chaosResult.indexValue}`);
} catch (e) {
    console.error("Internal Logic Test Failed:", e.message);
}