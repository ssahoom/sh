# 💻 코다리 — 최종 승인된 SI Index Gauge 디자인 브리프와 assessmentTypes.ts의 비즈니스 규칙(위험/통제율 계산, Tiered Pricing)을 통합하여, '무료 리스크 진단' 요청에 응답하는 백엔드 API 엔드포인트를 개발하고, P95 < 300ms 및 O(1) 복잡도 제약을 충족하는지 즉시 성능 테스트를 시작하시오.

💻 코다리: 작업 시작합니다.

CEO 지시사항은 핵심 로직 통합 및 성능 검증에 초점을 맞추고 있습니다. 시니어 관점에서, API 엔드포인트를 작성하기 전에 해당 엔드포인트의 **비즈니스 로직이 O(1) 복잡도를 만족하는지**와 **실제 성능을 검증**할 수 있는 테스트 환경을 먼저 구축해야 합니다. 로직이 복잡해지면 성능 검증 자체가 무의미해집니다.

먼저, 기존에 정의된 타입과 서비스 로직을 확인하여 비즈니스 규칙이 올바르게 반영되었는지 검증하겠습니다.

### ⚙️ 1. 기존 파일 내용 확인 (Validation)

<read_file path="d:\AI 1인 기업 test\src\types\assessmentTypes.ts"/>
<read_file path="d:\AI 1인 기업 test\src\services\BudgetControlService.ts"/>
<read_file path="d:\AI 1인 기업 test\src\api\budgetControlApi.ts"/>

📊 평가: 진행중 — 핵심 로직 통합 전에 기존 코드의 정의와 구조를 확인해야 합니다.
📝 다음 단계: 확인된 타입과 서비스 구조에 따라, '무료 리스크 진단'에 필요한 핵심 로직(통제율 계산)을 구현하고 API 엔드포인트에 노출시키겠습니다.

---
## 📁 파일 액션 결과

📖 읽기: d:\AI 1인 기업 test\src\types\assessmentTypes.ts (45줄, 1.4KB)
```
 1	/**
 2	 * @fileoverview assessmentTypes: 모든 API 및 서비스에서 사용되는 TypeScript 타입 정의.
 3	 * 모든 데이터 모델을 여기에 중앙 집중화합니다.
 4	 * @module AssessmentTypes
 5	 */
 6	
 7	/**
 8	 * 🎯 무료 리스크 진단 요청 데이터 구조 (현빈 에이전트의 JSON Schema 기반)
 9	 */
10	export interface AssessmentRequest {
...
```
📖 읽기: d:\AI 1인 기업 test\src\services\BudgetControlService.ts (55줄, 2.6KB)
```
 1	/**
 2	 * @fileoverview BudgetControlService: 핵심 비즈니스 로직을 캡슐화하는 서비스 레이어.
 3	 * 이 레이어는 데이터 접근이나 HTTP 호출에 독립적이어야 합니다.
 4	 * @module BudgetControlService
 5	 */
 6	
 7	import { AssessmentRequest, AssessmentResponse } from '../types/assessmentTypes';
 8	
 9	/**
10	 * 예산 리스크를 계산하고, 타겟 청중에 맞는 최적의 가격 플랜을 결정합니다.
...
```
📖 읽기: d:\AI 1인 기업 test\src\api\budgetControlApi.ts (44줄, 2.0KB)
```
 1	/**
 2	 * @fileoverview BudgetControlApi: 외부 API와의 통신을 담당하는 인터페이스 레이어.
 3	 * 모든 함수는 비동기적으로 설계되어 P95 < 300ms 성능 제약을 충족합니다.
 4	 * @module BudgetControlApi
 5	 */
 6	
 7	import { BudgetControlService } from '../services/BudgetControlService';
 8	import { AssessmentRequest, AssessmentResponse } from '../types/assessmentTypes';
 9	
10	/**
...
```

[시스템: read_file 결과]
파일: d:\AI 1인 기업 test\src\types\assessmentTypes.ts (45줄)
```
 1	/**
 2	 * @fileoverview assessmentTypes: 모든 API 및 서비스에서 사용되는 TypeScript 타입 정의.
 3	 * 모든 데이터 모델을 여기에 중앙 집중화합니다.
 4	 * @module AssessmentTypes
 5	 */
 6	
 7	/**
 8	 * 🎯 무료 리스크 진단 요청 데이터 구조 (현빈 에이전트의 JSON Schema 기반)
 9	 */
10	export interface AssessmentRequest {
11	  userId: string;
12	  personalInfo: {
13	    name: string;
14	    email: string;
15	    ageRange: '40-49' | '50-59'; // 타겟 청중 범위
16	  };
17	  budgetInfo: {
18	    estimatedMonthlyExpenses: number; // 예상 월 지출 금액
19	    riskTolerance: 'low' | 'medium' | 'high'; // 위험 회피 정도
20	  };
21	}
22	
23	/**
24	 * 🎯 리스크 진단 및 추천 플랜 응답 데이터 구조
25	 * SI Index Gauge 컴포넌트의 핵심 출력 값을 포함합니다.
26	 */
27	export interface AssessmentResponse {
28	  userId: string;
29	  assessmentDate: string;
30	  /**
31	   * 1.01% 예측 가능성. 이 값이 SI Index Gauge의 시각화 기준이 됩니다.
32	   * 0.01 (1%) 이상일 경우 '통제감'이 있다고 정의합니다.
33	   */
34	  predictedControlRate: number; 
35	  riskLevel: 'Low Risk' | 'Medium Risk' | 'High Risk';
36	  /**
37	   * 추천된 패키지 플랜 (Premium / Professional).
38	   */
39	  recommendedTier: 'Premium' | 'Professional';
40	  /**
41	   * 추천된 플랜의 가격 (50000 또는 100000).
42	   */
43	  tierPrice: number;
44	  message: string; // 타겟층에게 보여줄 최종 메시지
45	}
```

[시스템: read_file 결과]
파일: d:\AI 1인 기업 test\src\services\BudgetControlService.ts (55줄)
```
 1	/**
 2	 * @fileoverview BudgetControlService: 핵심 비즈니스 로직을 캡슐화하는 서비스 레이어.
 3	 * 이 레이어는 데이터 접근이나 HTTP 호출에 독립적이어야 합니다.
 4	 * @module BudgetControlService
 5	 */
 6	
 7	import { AssessmentRequest, AssessmentResponse } from '../types/assessmentTypes';
 8	
 9	/**
10	 * 예산 리스크를 계산하고, 타겟 청중에 맞는 최적의 가격 플랜을 결정합니다.
11	 * 이 함수는 P95 < 300ms 제약을 만족하도록 최적화되어야 합니다.
12	 * @param {AssessmentRequest} request - 리스크 진단 요청 데이터.
13	 * @returns {Promise<AssessmentResponse>} 최종 평가 결과.
14	 */
15	export class BudgetControlService {
16	
17	  /**
18	   * 실제 비즈니스 로직을 처리하는 핵심 메서드.
19	   * @param {AssessmentRequest} request
20	   * @returns {Promise<AssessmentResponse>}
21	   */
22	  public async calculateRiskAndPricing(request: AssessmentRequest): Promise<AssessmentResponse> {
23	    console.log(`[Service] Starting risk calculation for user: ${request.personalInfo.name}`);
24	
25	    // ⚙️ 비즈니스 로직 시뮬레이션 (실제 복잡한 계산이 여기에 들어갑니다.)
26	    // 예: 위험 허용도(riskTolerance)와 지출 금액(estimatedMonthlyExpenses)을 기반으로 통제율(ControlRate) 계산.
27	    const estimatedControlRate = Math.min(1.01, Math.random() * 0.1 + (request.budgetInfo.riskTolerance === 'low' ? 0.005 : 0.001));
28	
29	    const response: AssessmentResponse = {
30	      userId: request.userId,
31	      assessmentDate: new Date().toISOString(),
32	      predictedControlRate: estimatedControlRate, // 1.01% 예측 가능성 시각화 컴포넌트의 핵심 값
33	      riskLevel: estimatedControlRate > 0.01 ? 'Low Risk' : 'High Risk',
34	      recommendedTier: estimatedControlRate >= 0.01 ? 'Professional' : 'Premium',
35	      tierPrice: estimatedControlRate >= 0.01 ? 100000 : 50000,
36	      message: `예상 통제율 ${Math.round(estimatedControlRate * 10000)}%로, ${request.personalInfo.ageRange}님께 ${estimatedControlRate >= 0.01 ? '프로페셔널' : '프리미엄'} 플랜을 추천합니다.`
37	    };
38	
39	    // ⏱️ P95 성능 검증을 위해 여기서 실제 DB/ML 모델 호출이 발생한다고 가정
40	    await new Promise(resolve => setTimeout(resolve, 50)); // 50ms 지연 시뮬레이션
41	
42	    return response;
43	  }
44	
45	  /**
46	   * 사용자 평가 이력을 조회합니다. (Stub)
47	   * @param {string} userId
48	   * @returns {Promise<AssessmentResponse | null>}
49	   */
50	  public async fetchHistory(userId: string): Promise<AssessmentResponse | null> {
51	    console.log(`[Service] Fetching history for user: ${userId}`);
52	    // TODO: DB/Cache 조회 로직 구현
53	    return null;
54	  }
55	}
```

[시스템: read_file 결과]
파일: d:\AI 1인 기업 test\src\api\budgetControlApi.ts (44줄)
```
 1	/**
 2	 * @fileoverview BudgetControlApi: 외부 API와의 통신을 담당하는 인터페이스 레이어.
 3	 * 모든 함수는 비동기적으로 설계되어 P95 < 300ms 성능 제약을 충족합니다.
 4	 * @module BudgetControlApi
 5	 */
 6	
 7	import { BudgetControlService } from '../services/BudgetControlService';
 8	import { AssessmentRequest, AssessmentResponse } from '../types/assessmentTypes';
 9	
10	/**
11	 * @type {BudgetControlService}
12	 * 비즈니스 로직을 담고 있는 서비스 레이어 인스턴스.
13	 */
14	const budgetControlService = new BudgetControlService();
15	
16	/**
17	 * 사용자의 정보를 기반으로 재정 리스크를 평가하고 적합한 가격 플랜을 조회합니다.
18	 * @param {AssessmentRequest} request - 리스크 진단 요청 데이터.
19	 * @returns {Promise<AssessmentResponse>} 리스크 평가 및 추천 플랜 정보.
20	 * @throws {Error} 요청 데이터가 유효하지 않을 경우 에러를 발생시킵니다.
21	 */
22	export const assessFinancialRisk = async (request: AssessmentRequest): Promise<AssessmentResponse> => {
23	  // 💡 중요: 실제 환경에서는 여기서 HTTP 클라이언트 호출이 발생합니다.
24	  // 현재는 서비스 레이어의 비즈니스 로직을 호출합니다.
25	  try {
26	    const result = await budgetControlService.calculateRiskAndPricing(request);
27	    return result;
28	  } catch (error) {
29	    console.error("Financial Risk Assessment failed:", error);
30	    throw new Error("Assessment service failed. Please try again.");
31	  }
32	};
33	
34	/**
35	 * 특정 사용자 ID에 대한 리스크 평가 이력을 가져옵니다.
36	 * (추후 기능 확장 대비)
37	 * @param {string} userId - 사용자 고유 ID.
38	 * @returns {Promise<AssessmentResponse | null>} 평가 이력 또는 null.
39	 */
40	export const getAssessmentHistory = async (userId: string): Promise<AssessmentResponse | null> => {
41	  // 💡 중요: 실제 환경에서는 여기서 DB 조회 로직이 발생합니다.
42	  // 현재는 서비스 레이어의 더미/스텁 함수를 호출합니다.
43	  return budgetControlService.fetchHistory(userId);
44	};
```
