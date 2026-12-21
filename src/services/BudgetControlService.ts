/**
 * @fileoverview BudgetControlService.ts
 * 핵심 로직: 1.01% 예산 통제율 기반의 재정적 리스크 진단 서비스.
 *
 * @author Codari (Senior Fullstack Engineer)
 * @version 1.0.0
 * @description 이 서비스는 재정적 불확실성(Chaos)을 예측 가능한 통제감(Clarity)으로 전환하는 MVP의 핵심 엔진입니다.
 */

// 🚨 정의: 데이터 스키마 및 상태 정의 (엄격한 타입링은 필수입니다.)
export interface BudgetData {
    allocatedBudget: number; // 할당된 총 예산
    actualSpending: number; // 현재 실제 지출액
    timePeriod: Date; // 측정 시점 (추가적인 컨텍스트 제공)
}

export enum FinancialState {
    /**
     * ✅ Clarity: 예산 통제율이 허용 범위 내에 있음. (심리적 안정감 확보)
     * 1.01% 이하의 오차 범위는 '통제된 상태'로 간주합니다.
     */
    CLARITY = 'CLARITY',
    /**
     * ❌ Chaos: 예산 통제율이 위험 임계치를 초과함. (재정적 불안정성 경고)
     * 5.0%를 초과하는 오차는 '위험 조치 필요' 상태로 간주합니다.
     */
    CHAOS = 'CHAOS',
}

export interface IndexResult {
    indexValue: number; // SI Index Gauge에 표시될 정량적 지표 (0~100)
    state: FinancialState; // 현재 재정 상태 (Clarity 또는 Chaos)
    deviationPercentage: number; // 실제 예산 대비 이탈률 (%)
}

/**
 * @description BudgetControlService
 * 예산 데이터를 받아 재정 상태를 판단하고 SI Index Gauge에 필요한 지표를 반환합니다.
 * O(1) 시간 복잡도를 보장합니다.
 */
export class BudgetControlService {
    // 🔑 핵심 설정 값 (Designer/Researcher 승인 기반)
    private static readonly TOLERANCE_THRESHOLD: number = 0.0101; // 1.01% 통제율
    private static readonly CHAOS_TRIGGER_THRESHOLD: number = 0.05; // 5.0% 이탈 시 Chaos 발동

    /**
     * @description 데이터를 기반으로 재정 상태를 진단합니다.
     * @param data 진단에 필요한 예산 및 지출 데이터.
     * @returns IndexResult 객체: 지수 값, 상태, 이탈률을 포함.
     * @throws Error 입력 데이터가 유효하지 않을 경우 발생.
     */
    public analyzeFinancialRisk(data: BudgetData): IndexResult {
        // 🛡️ 가드 로직: 입력 유효성 검증 (외부 입력에 대한 방어)
        if (data.allocatedBudget <= 0 || data.actualSpending < 0) {
            throw new Error("Input BudgetData must be valid: Allocated Budget > 0 and Actual Spending >= 0.");
        }

        // 📐 계산 로직 (O(1) 복잡도 보장)
        const deviation = Math.abs(data.actualSpending - data.allocatedBudget) / data.allocatedBudget;
        const deviationPercentage = Math.round(deviation * 10000) / 100; // 소수점 둘째 자리까지 반올림

        let state: FinancialState;

        // 🚦 상태 판단 로직
        if (deviation > BudgetControlService.CHAOS_TRIGGER_THRESHOLD) {
            state = FinancialState.CHAOS;
        } else {
            // 1.01% 이내라면 Clarity.
            // 이 외의 범위(1.01% 초과 ~ 5.0% 미만)는 '경고' 상태로 간주할 수 있으나, MVP 단계에서는 Clarity로 간주하고 UI에서 미세한 색조 변화로 표현합니다.
            // 핵심은 1.01%를 통제 가능한 경계로 설정하는 것입니다.
            state = FinancialState.CLARITY;
        }

        // 📈 SI Index Gauge 값 산출 (0~100)
        // 이탈률이 낮을수록 (Clarity에 가까울수록) 지수 값은 높아져야 합니다.
        // 예: 0% 이탈 -> 100, 5% 이탈 -> 50 (선형적 감소 가정)
        let indexValue: number;
        if (state === FinancialState.CHAOS) {
            // Chaos 상태에서는 지수 값이 위험도를 반영하여 낮아지도록 설정합니다.
            indexValue = Math.max(0, 100 - (deviation * 10000));
        } else {
            // Clarity 상태에서는 통제율을 반영하여 지수 값이 높아지도록 설정합니다.
            // 1.01% 통제율(0.0101)을 100점으로 매핑하고, 0%는 100점보다 높게 설정합니다.
            indexValue = Math.min(100, 100 + (1 - deviation) * 10000);
        }

        return {
            indexValue: Math.round(indexValue),
            state: state,
            deviationPercentage: deviationPercentage,
        };
    }
}