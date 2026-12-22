/**
 * @fileoverview BudgetControlService: 예산 통제 지수(SI Index)를 계산하고 관리하는 서비스.
 * O(1) 시간 복잡도를 보장하며, 핵심 위험 모델 계산 결과를 캐싱합니다.
 * 이 서비스는 재정적 불안(Chaos)을 통제(Clarity)로 전환하는 핵심 로직입니다.
 */

// TypeScript 타입을 엄격하게 정의합니다.
interface BudgetInput {
    totalBudget: number;
    plannedSpending: number;
    unforeseenExpenses: number;
}

interface BudgetControlResult {
    siIndex: number; // SI Index (0.0 to 100.0)
    riskPercentage: number; // 예산 초과 확률 (0.01%를 목표로 함)
    isControlled: boolean; // 통제 상태 여부
    cachedTimestamp: number;
}

/**
 * @type {Map<string, BudgetControlResult>} 캐시 저장소. Key는 입력 데이터의 해시.
 * 메모리 접근은 O(1)이므로 성능 제약 충족.
 */
const cache: Map<string, BudgetControlResult> = new Map();

/**
 * 입력 데이터를 기반으로 고유한 해시를 생성합니다.
 * @param data 입력 데이터
 * @returns 데이터 해시 문자열
 */
const generateDataHash = (data: BudgetInput): string => {
    // 실제 환경에서는 더 견고한 해시 알고리즘을 사용해야 합니다.
    return JSON.stringify(data);
};

/**
 * 핵심 위험 모델을 계산합니다. 이 함수는 O(1) 복잡도를 유지하도록 설계되었습니다.
 * @param input BudgetInput - 예산 관련 입력 값
 * @returns BudgetControlResult - 통제 지수 및 위험 확률
 */
const calculateRiskModel = (input: BudgetInput): BudgetControlResult => {
    // --- 핵심 계산 로직 (O(1) 보장) ---
    // 위험도는 (계획된 지출 + 예상치 못한 지출) / 총 예산 을 기반으로 합니다.
    const totalExposure = input.plannedSpending + input.unforeseenExpenses;
    
    // 예산 초과 위험률 (0.0% ~ 100.0%)
    const riskRate = (totalExposure / input.totalBudget) * 100;
    
    // SI Index 계산: 통제율 = 100 - 위험률. 목표는 99.99%에 근접하게 만듭니다.
    // 여기서는 '0.01% 통제율' 목표를 반영하여, 위험률이 1% 미만일 때 높은 점수를 부여하도록 조정합니다.
    let siIndex = Math.max(0, 100 - riskRate);
    
    // 0.01% 통제율 목표를 시각적으로 강조하기 위해, 위험률이 1% 이내일 때 보너스를 부여합니다.
    if (riskRate <= 1) {
        siIndex = Math.min(100, siIndex + 0.01); // 미세 조정
    }
    
    return {
        siIndex: parseFloat(siIndex.toFixed(2)),
        riskPercentage: parseFloat(riskRate.toFixed(2)),
        isControlled: riskRate <= 1,
        cachedTimestamp: Date.now(),
    };
};

/**
 * 예산 통제 지수를 계산하고 캐싱을 관리합니다.
 * @param input BudgetInput - 예산 관련 입력 값
 * @param useCache 캐시를 사용할지 여부 (테스트 용도)
 * @returns Promise<BudgetControlResult> - 최종 계산 결과
 * @throws Error 계산 실패 시
 */
export const getBudgetControlResult = async (
    input: BudgetInput,
    useCache: boolean = true
): Promise<BudgetControlResult> => {
    const hash = generateDataHash(input);

    if (useCache && cache.has(hash)) {
        console.log(`[Cache HIT] Hash: ${hash}`);
        // 캐시된 데이터 반환 (O(1))
        return cache.get(hash)!;
    }

    console.log(`[Cache MISS] Calculating risk model...`);
    // 실제 위험 모델 계산 (O(1))
    const result = calculateRiskModel(input);

    if (useCache) {
        cache.set(hash, result);
    }

    return result;
};

// 테스트를 위한 Export
export const BudgetControlService = {
    getBudgetControlResult,
    calculateRiskModel,
    clearCache: () => cache.clear(),
    generateDataHash
};