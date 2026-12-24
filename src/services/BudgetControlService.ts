/**
 * @file BudgetControlService.ts
 * @description 예산 초과 확률을 시뮬레이션하고, 핵심 USP인 '0.01% 예측 가능한 비용 통제' 로직을 제공하는 서비스.
 * O(1) 시간 복잡도를 엄격하게 유지하며, 순수 로직으로 구성됨.
 */

// Constants defining the stability threshold.
// 0.01% is equivalent to 0.0001. We use a percentage difference check.
const STABILITY_THRESHOLD_PERCENT = 0.0001;

/**
 * BudgetControlService.ts
 * @type {object}
 * @description 재정적 통제감을 정량적으로 계산하는 서비스.
 */
export class BudgetControlService {

    /**
     * @private
     * @description 실제 비용과 예산 간의 위험도 지수를 계산합니다.
     * @param {number} actualCost - 현재까지 발생한 실제 비용.
     * @param {number} budget - 할당된 총 예산.
     * @returns {number} 위험도 지수 (0.0 <= index <= 1.0+).
     * @throws {Error} 예산이 0일 경우 계산 불가.
     * @complexity O(1)
     */
    private calculateRiskRatio(actualCost: number, budget: number): number {
        if (budget <= 0) {
            throw new Error("Budget must be a positive value for risk calculation.");
        }
        // Simple division ensures O(1) complexity.
        return actualCost / budget;
    }

    /**
     * @public
     * @description 주어진 예산과 실제 비용을 바탕으로 SI Index Gauge의 상태를 결정합니다.
     * 'Chaos(Terracotta)'에서 'Clarity(Sage Green)'로의 전환을 결정하는 핵심 로직.
     *
     * @param {number} actualCost - 현재까지 발생한 실제 비용.
     * @param {number} budget - 할당된 총 예산.
     * @returns {{ riskIndex: number, isStable: boolean, message: string }} 분석 결과.
     * @complexity O(1)
     */
    public analyzeCostControl(actualCost: number, budget: number): { riskIndex: number, isStable: boolean, message: string } {
        try {
            const riskRatio = this.calculateRiskRatio(actualCost, budget);
            const riskIndex = riskRatio; // The ratio itself serves as the index.

            // Check for stability based on the 0.01% threshold.
            // Stability means the deviation from 1.0 (on budget) is extremely small.
            const deviation = Math.abs(riskRatio - 1.0);
            const isStable = deviation <= STABILITY_THRESHOLD_PERCENT;

            let message: string;
            if (isStable) {
                message = "✅ 통제됨: 예산 초과 위험도가 0.01% 이내로 안정적입니다. (Clarity)";
            } else if (riskRatio > 1.0) {
                message = `⚠️ 위험: 예산 초과 (${((riskRatio - 1) * 100).toFixed(2)}%)로 통제 불가능 영역에 진입했습니다. (Chaos)`;
            } else {
                message = "🟢 안전: 예산 대비 여유가 충분합니다. (Clarity)";
            }

            return {
                riskIndex: riskIndex,
                isStable: isStable,
                message: message
            };

        } catch (error) {
            // Robust error handling for external inputs (budget).
            console.error("Cost analysis failed:", error instanceof Error ? error.message : String(error));
            return {
                riskIndex: Infinity,
                isStable: false,
                message: "❌ 분석 실패: 유효한 예산 값을 제공하지 않았습니다."
            };
        }
    }
}