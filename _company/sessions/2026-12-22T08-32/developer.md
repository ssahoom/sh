# 💻 코다리 — BudgetControlService.ts 파일에 '예산 초과 확률 X%'를 계산하는 정량적 예측 시뮬레이션 로직을 구현하십시오. 이 로직은 O(1) 복잡도와 P95 < 300ms 성능 제약을 엄격히 준수해야 하며, 이 기능이 MVP의 핵심 USP인 '예산 통제'를 구현하도록 보장해야 합니다.

💻 코다리: 작업 시작합니다.

이 지시는 MVP의 핵심 USP인 '예산 통제'와 직결되는 가장 중요한 로직입니다. $O(1)$ 복잡도와 P95 < 300ms 성능 제약은 단순한 요구사항이 아니라 서비스의 존재 이유죠. 코드 한 줄도 허술하게 넘기지 않겠습니다.

먼저 현재 `BudgetControlService.ts`의 구조와 `calculateRiskAndPricing` 함수의 상태를 파악해야 합니다. 기존 로직이 어떤 입력값을 받고 어떤 방식으로 작동하는지 확인해야 안전하게 새로운 예측 시뮬레이션 로직을 주입할 수 있습니다.

<read_file path="src/services/BudgetControlService.ts"/>

📊 평가: 진행중 — 현재 파일 구조 파악 및 리스크 예측 로직 구현을 위해 초기 코드 검토가 필요합니다.
📝 다음 단계: 기존 코드를 분석한 후, $O(1)$ 제약을 만족하는 정량적 예산 초과 확률 계산 로직을 `calculateRiskAndPricing` 함수에 구현하고 단위 테스트를 수행합니다.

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
