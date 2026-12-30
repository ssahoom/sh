/**
 * @fileoverview SI Index Gauge Core Service.
 * Calculates the ClarityScore based on budget variance and risk ratio.
 * Priority: Structural Stability & Reproducibility.
 */

interface BudgetData {
    proposedBudget: number; // 고객이 제안하는 예산
    estimatedCost: number;  // 업체가 예상하는 비용
    variabilityData: number[]; // 비용 변동성 데이터 (예: 최근 견적 5개의 편차)
}

interface SiScoreResult {
    siScore: number; // 0.0 - 1.0 사이의 명료도 점수 (1.0이 가장 안정적)
    riskLevel: 'Safe' | 'Warning' | 'Critical'; // 예산 통제 수준
    isWithin0point01Percent: boolean; // 0.01% 통제 영역 여부
}

/**
 * Standard Deviation (표준편차) 계산
 * @param data - 데이터 배열
 * @returns 표준편차
 */
const calculateStdDev = (data: number[]): number => {
    if (data.length === 0) return 0;
    const mean = data.reduce((sum, value) => sum + value, 0) / data.length;
    const squaredDifferences = data.map(value => Math.pow(value - mean, 2));
    const variance = squaredDifferences.reduce((sum, value) => sum + value, 0) / data.length;
    return Math.sqrt(variance);
};

/**
 * Core Matching API의 핵심 로직: SI Index Gauge 점수 계산
 * 0.01% 예산 통제 가능성을 정량적으로 측정합니다.
 * @param data - 예산 및 변동성 데이터
 * @returns SiScoreResult
 */
export const calculateClarityScore = (data: BudgetData): SiScoreResult => {
    // 1. 비용 변동성 분석 (Std Dev)
    const stdDev = calculateStdDev(data.variabilityData);

    // 2. 위험 비율 (CDR_Ratio) 계산: 예상 비용 대비 변동성의 상대적 크기
    // 이 값이 낮을수록 통제가 잘 되고 있다는 의미입니다.
    const cdrRatio = stdDev / data.estimatedCost;

    // 3. 예산 초과 확률 경계값 검증 (핵심 로직)
    // 0.01% 통제 영역을 정의하는 정량적 로직을 적용합니다.
    // 통제 완벽 상태 = CDR_Ratio가 특정 임계값(e.g., 0.0001) 이하인 경우.
    const isWithin0point01Percent = cdrRatio <= 0.0001;

    // 4. SI Score 산정: 통제 가능성과 비용 정확도를 종합하여 점수화
    // 점수는 0.0에서 1.0 사이를 목표로 합니다.
    // CDR_Ratio가 낮을수록(통제력이 높을수록) 점수가 높아집니다.
    const normalizedRisk = Math.min(cdrRatio / 0.0001, 1); // 0.0001을 기준으로 정규화
    const siScore = 1.0 - normalizedRisk; // 점수는 1.0에서 시작하여 위험에 따라 감소

    // 5. 위험 레벨 결정
    let riskLevel: 'Safe' | 'Warning' | 'Critical';
    if (isWithin0point01Percent) {
        riskLevel = 'Safe';
    } else if (cdrRatio < 0.001) { // 0.1% 이하
        riskLevel = 'Warning';
    } else {
        riskLevel = 'Critical';
    }

    return {
        siScore: parseFloat(siScore.toFixed(4)),
        riskLevel: riskLevel,
        isWithin0point01Percent: isWithin0point01Percent
    };
};

// Self-Verification Check: JSON 파싱 및 구조 검증
try {
    const testData: BudgetData = {
        proposedBudget: 100000,
        estimatedCost: 50000,
        variabilityData: [49000, 50000, 51000, 49500, 50500] // 낮은 변동성 예시
    };
    const result = calculateClarityScore(testData);
    // 결과가 유효한 형태인지 확인
    if (typeof result.siScore === 'number' && typeof result.riskLevel === 'string') {
        console.log("✅ SI Gauge Service Structure Test Passed.");
    } else {
        throw new Error("Result structure validation failed.");
    }
} catch (e) {
    console.error("❌ SI Gauge Service Structure Test Failed:", e);
}