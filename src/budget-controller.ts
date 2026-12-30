/**
 * @fileoverview BudgetController: SH MVP의 핵심 예산 통제 로직.
 * 예산 오버런 및 옵션 비교에 대한 구조적 안정성을 확보합니다.
 * 
 * 목표: 재정적 '불확실성(Chaos)'을 '정량적 통제감(Clarity)'으로 전환하는 지수 계산.
 */

// 옵션 정의: 각 옵션은 예상 비용과 통제 난이도(추상적)를 가집니다.
export type InteriorOption = {
    id: string;
    name: string;
    estimatedCost: number; // 예상 비용
    isHighRisk: boolean; // 오버런 위험도
};

// 입력 데이터 정의
export interface BudgetControlInput {
    budget: number; // 사용자가 설정한 최대 예산
    selectedOptions: InteriorOption[]; // 사용자가 선택한 옵션 리스트
}

/**
 * 예산 통제 입력 데이터를 받아 '안정성 지수 (SI Index Gauge)'를 계산합니다.
 * 
 * SI Index는 0 (완전 Chaos/오버런)에서 100 (완전 Clarity/통제됨) 사이의 값을 가집니다.
 * 
 * @param input 예산 및 선택된 옵션 데이터
 * @returns SI Index Gauge 값 (0-100)
 */
export function calculateSIIndex(input: BudgetControlInput): number {
    const { budget, selectedOptions } = input;

    // 1. 총 예상 비용 계산
    const totalEstimatedCost = selectedOptions.reduce((sum, option) => sum + option.estimatedCost, 0);

    // 2. 예산 초과 여부 확인 (극한값 체크 1)
    if (totalEstimatedCost > budget) {
        // 예산 초과 시: 통제 불가능(Chaos) 영역으로 강하게 밀어냄.
        // 초과율에 비례하여 0에 가깝게 설정합니다.
        const overrunPercentage = (totalEstimatedCost - budget) / totalEstimatedCost;
        // 오버런이 클수록 SI는 0에 가까워집니다.
        return Math.max(0, 100 * (1 - overrunPercentage));
    }

    // 3. 통제 가능성 점수 계산
    // 기본 통제 가능성 (예산 내에 있을 경우)
    let controlScore = 100;

    // 4. 옵션 위험도 가중치 적용 (극한값 체크 2)
    // 고위험 옵션이 포함되어 있으면 통제 가능성 점수를 낮춥니다.
    let riskPenalty = 0;
    const highRiskCount = selectedOptions.filter(option => option.isHighRisk).length;
    
    // 옵션 개수에 따른 위험 페널티 (최대 30% 페널티 가정)
    // 예: 옵션 1개당 10% 페널티, 최대 3개까지 적용
    riskPenalty = Math.min(30, highRiskCount * 10); 

    controlScore = controlScore - riskPenalty;
    
    // 5. 최종 SI 지수 확정 (최소값 보장)
    // 통제 가능성은 0% 미만으로 떨어지지 않도록 보장합니다.
    return Math.max(0, controlScore);
}

// SI Index Gauge의 상태를 문자열로 반환하는 헬퍼 함수 (디자인 브리프 연동)
export function getSIIndexStatus(siIndex: number): 'Chaos' | 'Transition' | 'Clarity' {
    if (siIndex < 21) {
        return 'Chaos'; // 0 - 20%
    } else if (siIndex <= 80) {
        return 'Transition'; // 21 - 80%
    } else {
        return 'Clarity'; // 81 - 100%
    }
}