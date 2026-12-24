/**
 * @file BudgetControlService.ts
 * @description 예산 초과 확률을 정량적으로 계산하여 위험 지수(Risk Index)를 반환합니다.
 * O(1) 시간 복잡도 및 P95 < 300ms 지연 시간 제약을 만족하도록 설계되었습니다.
 */

// 재정 위험 지수 (Risk Index) 정의
// 0.0: 완벽한 통제 (Sage Green)
// 1.0: 심각한 통제 불능 (Terracotta)
export type RiskIndex = number;

/**
 * @interface BudgetData
 * @description 서비스에 입력되는 재정 데이터 구조.
 */
export interface BudgetData {
    totalBudget: number; // 총 예산 (Total Allocation)
    actualSpend: number; // 현재 실제 지출액 (Current Expenditure)
    riskThreshold: number; // 허용 가능한 최대 위험 지수 (e.g., 0.01)
}

/**
 * BudgetControlService.ts
 *
 * 예산 통제 로직을 처리하는 핵심 서비스입니다.
 * 모든 계산은 입력 데이터의 크기(N)에 의존하지 않으므로 O(1) 시간 복잡도를 유지합니다.
 *
 * @param data 재정 데이터를 포함하는 BudgetData 객체
 * @returns 계산된 정량적 위험 지수 (RiskIndex)
 * @throws Error 입력 데이터가 유효하지 않을 경우
 */
export class BudgetControlService {
    /**
     * 계산된 위험 지수를 반환합니다.
     * 이 함수는 단순 산술 연산으로만 구성되어 있어 O(1) 복잡도를 보장합니다.
     *
     * @param data BudgetData
     * @returns RiskIndex
     */
    public calculateRiskIndex(data: BudgetData): RiskIndex {
        // 1. 입력 유효성 검사 (가드 로직 - 필수)
        if (data.totalBudget <= 0 || data.actualSpend < 0 || data.riskThreshold < 0) {
            throw new Error("Invalid budget data provided. TotalBudget must be positive.");
        }

        // 2. 예산 대비 초과율 계산 (단순 비율 계산 = O(1))
        const overageRatio = data.actualSpend / data.totalBudget;

        // 3. 목표 위험 지수(riskThreshold) 대비 실제 위험을 스케일링
        // 목표 위험 지수(예: 0.01)를 기준으로 실제 위험이 얼마나 벗어났는지 측정합니다.
        // (overageRatio - riskThreshold) / (1 - riskThreshold)
        // 이 공식은 목표를 벗어날수록 지수를 급격히 증가시켜 시각적 전환 효과를 극대화합니다.
        let riskIndex: RiskIndex;

        if (overageRatio <= data.riskThreshold) {
            // 통제 범위 내: 매우 낮은 위험 (Sage Green 영역)
            riskIndex = 0.0;
        } else {
            // 통제 범위 이탈: 위험 지수 계산
            // 실제 초과율을 0.0 (최소 허용치)에서 1.0 (완전 통제 불능) 사이로 매핑합니다.
            riskIndex = Math.min(1.0, (overageRatio - data.riskThreshold) / (1 - data.riskThreshold));
        }

        // P95 < 300ms 보장을 위해 내부에서 복잡한 비동기/외부 호출은 절대 수행하지 않습니다.
        return parseFloat(riskIndex.toFixed(4));
    }
}