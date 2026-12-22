# 💻 코다리 — 디자이너가 승인한 최종 SI Index Gauge 컴포넌트 사양서(Final_SIIndex_Signoff_Brief.md)를 기반으로, '1.01% 예측 가능성'을 시각화하는 핵심 컴포넌트 구현을 즉시 착수하십시오. 모든 구현은 P95 지연 시간 300ms 미만 및 O(1) 복잡도 제약을 엄격히 준수해야 합니다.

💻 코다리: 작업 시작합니다.

CEO 지시사항 확인했습니다. '1.01% 예측 가능성'을 시각화하는 SI Index Gauge 컴포넌트 구현 착수 지시. P95 < 300ms 및 O(1) 복잡도 제약은 코드 안정성의 핵심 체크포인트이므로, 구현 전에 기존 서비스 로직과 데이터 타입을 철저히 검증하겠습니다. ⚙️

가장 먼저, 예산 통제 로직을 담당하는 `BudgetControlService.ts`의 현재 구현 상태를 확인하고, 입력/출력 타입을 정의한 `assessmentTypes.ts`를 검토하겠습니다. 코어 로직이 요구되는 성능 제약을 충족하는지 확인하는 것이 선행되어야 UI 컴포넌트 작성을 시작할 수 있습니다.

<read_file path="d:\AI 1인 기업 test\src\services\BudgetControlService.ts"/>
<read_file path="d:\AI 1인 기업 test\src\types\assessmentTypes.ts"/>

📊 평가: 진행중 — 핵심 로직 구현에 앞서 기존 서비스 코드와 타입 정의의 안정성 및 제약 조건 충족 여부를 확인해야 합니다.
📝 다음 단계: BudgetControlService.ts와 assessmentTypes.ts를 분석하여, SI Index Gauge 컴포넌트 구현을 위한 정확한 인터페이스와 테스트 계획을 수립합니다.

---
## 📁 파일 액션 결과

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
