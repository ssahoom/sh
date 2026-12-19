/**
 * src/components/types.ts
 * SI Index Visualization 컴포넌트에서 사용되는 타입 정의.
 */
export type SIIndexData = {
    /**
     * 안정성 지수 (SI Index). 0.0 (최저 위험) ~ 1.0 (최고 통제).
     * 이 값은 위험도 계산 로직(RiskCalculator)을 통해 산출됩니다.
     */
    siIndex: number; // 0.0 ~ 1.0
    /**
     * 현재 사용자가 직면한 주요 위험 요소 목록.
     */
    riskFactors: {
        id: string;
        name: string;
        severity: 'low' | 'medium' | 'high';
        description: string;
    }[];
    /**
     * 현재 시뮬레이션에 사용된 핵심 변수들 (DCR, IRP, TCO 등).
     */
    inputVariables: {
        dcr: number;
        irp: number;
        tco: number;
        mrrVar: number;
    };
};

/**
 * SI Index 컴포넌트의 상태 정의.
 */
export type ComponentState = {
    data: SIIndexData | null;
    isLoading: boolean;
    error: string | null;
};

/**
 * 데이터 페칭 함수 타입 정의.
 * 이 함수는 외부 API 호출을 캡슐화하며, 오류나 데이터 누락을 포함할 수 있습니다.
 */
export type DataFetcher = () => Promise<SIIndexData | null>;