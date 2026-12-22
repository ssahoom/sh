/**
 * @fileoverview assessmentTypes: 모든 API 및 서비스에서 사용되는 TypeScript 타입 정의.
 * 모든 데이터 모델을 여기에 중앙 집중화합니다.
 * @module AssessmentTypes
 */

/**
 * 🎯 무료 리스크 진단 요청 데이터 구조 (현빈 에이전트의 JSON Schema 기반)
 */
export interface AssessmentRequest {
  userId: string;
  personalInfo: {
    name: string;
    email: string;
    ageRange: '40-49' | '50-59'; // 타겟 청중 범위
  };
  budgetInfo: {
    estimatedMonthlyExpenses: number; // 예상 월 지출 금액
    riskTolerance: 'low' | 'medium' | 'high'; // 위험 회피 정도
  };
}

/**
 * 🎯 리스크 진단 및 추천 플랜 응답 데이터 구조
 * SI Index Gauge 컴포넌트의 핵심 출력 값을 포함합니다.
 */
export interface AssessmentResponse {
  userId: string;
  assessmentDate: string;
  /**
   * 1.01% 예측 가능성. 이 값이 SI Index Gauge의 시각화 기준이 됩니다.
   * 0.01 (1%) 이상일 경우 '통제감'이 있다고 정의합니다.
   */
  predictedControlRate: number; 
  riskLevel: 'Low Risk' | 'Medium Risk' | 'High Risk';
  /**
   * 추천된 패키지 플랜 (Premium / Professional).
   */
  recommendedTier: 'Premium' | 'Professional';
  /**
   * 추천된 플랜의 가격 (50000 또는 100000).
   */
  tierPrice: number;
  message: string; // 타겟층에게 보여줄 최종 메시지
}