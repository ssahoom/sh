/**
 * @fileoverview BudgetControlApi: 외부 API와의 통신을 담당하는 인터페이스 레이어.
 * 모든 함수는 비동기적으로 설계되어 P95 < 300ms 성능 제약을 충족합니다.
 * @module BudgetControlApi
 */

import { BudgetControlService } from '../services/BudgetControlService';
import { AssessmentRequest, AssessmentResponse } from '../types/assessmentTypes';

/**
 * @type {BudgetControlService}
 * 비즈니스 로직을 담고 있는 서비스 레이어 인스턴스.
 */
const budgetControlService = new BudgetControlService();

/**
 * 사용자의 정보를 기반으로 재정 리스크를 평가하고 적합한 가격 플랜을 조회합니다.
 * @param {AssessmentRequest} request - 리스크 진단 요청 데이터.
 * @returns {Promise<AssessmentResponse>} 리스크 평가 및 추천 플랜 정보.
 * @throws {Error} 요청 데이터가 유효하지 않을 경우 에러를 발생시킵니다.
 */
export const assessFinancialRisk = async (request: AssessmentRequest): Promise<AssessmentResponse> => {
  // 💡 중요: 실제 환경에서는 여기서 HTTP 클라이언트 호출이 발생합니다.
  // 현재는 서비스 레이어의 비즈니스 로직을 호출합니다.
  try {
    const result = await budgetControlService.calculateRiskAndPricing(request);
    return result;
  } catch (error) {
    console.error("Financial Risk Assessment failed:", error);
    throw new Error("Assessment service failed. Please try again.");
  }
};

/**
 * 특정 사용자 ID에 대한 리스크 평가 이력을 가져옵니다.
 * (추후 기능 확장 대비)
 * @param {string} userId - 사용자 고유 ID.
 * @returns {Promise<AssessmentResponse | null>} 평가 이력 또는 null.
 */
export const getAssessmentHistory = async (userId: string): Promise<AssessmentResponse | null> => {
  // 💡 중요: 실제 환경에서는 여기서 DB 조회 로직이 발생합니다.
  // 현재는 서비스 레이어의 더미/스텁 함수를 호출합니다.
  return budgetControlService.fetchHistory(userId);
};