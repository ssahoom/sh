# 💻 코다리 — 최종 승인된 SI Index Gauge 사양서(Final_SIIndex_Signoff_Brief.md)와 비즈니스 요구사항(O(1) 복잡도, P95 < 300ms 성능)을 기반으로, 핵심 리스크 진단 로직을 `BudgetControlService.ts`에 우선적으로 구현하고 성능 테스트 환경을 구축하십시오.

💻 코다리: 작업 시작합니다.

CEO 지시사항 확인했습니다. 최종 승인된 SI Index Gauge 사양서와 엄격한 성능 제약(O(1) 복잡도, P95 < 300ms)은 절대 타협 불가입니다. 핵심 리스크 진단 로직을 `BudgetControlService.ts`에 구현하고, 이를 검증할 성능 테스트 환경을 구축하는 것이 현재 가장 가치 있는 단일 작업입니다.

코드를 수정하기 전에, 현재 `BudgetControlService.ts`가 어떤 상태인지, 그리고 최종 디자인 사양서(`Final_SIIndex_Signoff_Brief.md`)에 어떤 비즈니스 규칙이 명시되어 있는지 먼저 검토하겠습니다. 코드가 깨지는 지점을 정확히 파악해야 합니다. ⚙️

먼저 관련 파일을 읽겠습니다.

<read_file path="src/services/BudgetControlService.ts"/>
<read_file path="QA_SIIndexGauge_Final_Design_Brief.md"/>

📊 평가: 진행중 — 핵심 비즈니스 로직 구현 및 성능 검증 환경 구축을 위해 기존 코드와 요구사항 정의를 검토하는 단계입니다.
📝 다음 단계: `BudgetControlService.ts`의 `calculateRiskAndPricing` 함수에 예산 초과 확률 계산 로직을 구현하고, 단위 테스트를 통해 O(1) 및 P95 < 300ms 제약을 검증합니다.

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
📖 읽기: d:\AI 1인 기업 test\QA_SIIndexGauge_Final_Design_Brief.md (35줄, 3.4KB)
```
 1	# 🎨 SI Index Gauge 최종 디자인 QA 및 승인 브리프
 2	
 3	**작성 목적:** SI Index Gauge 컴포넌트가 SH의 핵심 가치와 디자인 시스템을 100% 준수하는지 검증하기 위한 최종 체크리스트 및 시각적 규정 확정.
 4	
 5	**타겟 검증 요소:** 데이터 통제감(Clarity)의 시각적 전달.
 6	
 7	---
 8	
 9	## 🟢 1. 핵심 브랜드 규정 준수 (Must-Have)
10	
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
파일: d:\AI 1인 기업 test\QA_SIIndexGauge_Final_Design_Brief.md (35줄)
```
 1	# 🎨 SI Index Gauge 최종 디자인 QA 및 승인 브리프
 2	
 3	**작성 목적:** SI Index Gauge 컴포넌트가 SH의 핵심 가치와 디자인 시스템을 100% 준수하는지 검증하기 위한 최종 체크리스트 및 시각적 규정 확정.
 4	
 5	**타겟 검증 요소:** 데이터 통제감(Clarity)의 시각적 전달.
 6	
 7	---
 8	
 9	## 🟢 1. 핵심 브랜드 규정 준수 (Must-Have)
10	
11	| 항목 | 규정 상세 | 검증 내용 (✅ 통과 기준) |
12	| :--- | :--- | :--- |
13	| **컬러 시스템** | **Sage Green (안정감)** | 1. 안전 범위 내(Clarity)일 때 Sage Green의 미묘한 톤 변화를 사용하여 안정감을 시각적으로 전달해야 함. (HEX: #A0B38A 계열) 2. 위험 범위(Chaos)일 때 Green이 칙칙하게 변하거나 Red/Orange 톤으로 명확히 대비되어야 함. |
14	| **타이포그래피** | **Pretendard** | 모든 숫자, 레이블, 설명 텍스트에 Pretendard를 사용해야 하며, 특히 '±3%'와 같은 정량적 수치는 가독성을 최우선으로 확보해야 함. |
15	| **내러티브** | **Chaos $\rightarrow$ Clarity** | 사용자가 데이터가 허용 범위(Clarity)로 이동할 때, 컴포넌트의 시각적 상태(색상, 그래픽 형태)가 명확하고 부드럽게 변화(Transition)하는 애니메이션을 구현해야 함. (급격한 변화 금지) |
16	
17	## 🟡 2. UX/시각적 통제감 검증 (Focus Point)
18	
19	**[핵심 목표]** 사용자가 '내 예산이 통제되고 있다'는 정량적 안도감을 느끼도록 유도해야 함.
20	
21	| 항목 | 상세 요구 사항 | 디자인 목표 |
22	| :--- | :--- | :--- |
23	| **Index 시각화** | Index 바 또는 게이지의 움직임은 단순히 숫자를 표시하는 것이 아니라, **'허용된 범위'** 안으로 진입하는 동적인 과정으로 표현되어야 함. | **Clarity 강조:** 안전 범위 내에서는 Sage Green이 부드러운 '빛(Glow)' 효과를 주어 긍정적이고 예측 가능한 상태임을 암시. |
24	| **오차 범위 표시** | 1.01% 예산 오차율 허용 범위는 게이지의 **명확한 경계선**으로 표시되어야 하며, 이 경계선은 회색이 아닌, 미세한 Sage Green 테두리로 처리되어야 함. | **통제감 부여:** 경계선 자체가 '이것이 우리가 통제하는 영역이다'라는 시각적 확신을 주어야 함. |
25	| **피드백 구조** | 데이터가 경계를 벗어날 때(Chaos), 단순히 빨간색으로 변하는 것이 아니라, **미묘한 진동(Vibration) 또는 명확한 경고색(Orange-Red)**과 함께 텍스트 경고가 나타나야 함. | **경고의 명확성:** 감정적 불안(Pain Point)이 아닌, '예측 불가능성'에 대한 데이터 기반의 경고임을 전달. |
26	
27	## 🔴 3. 최종 QA 체크리스트 (Code-to-Design Mapping)
28	
29	개발팀은 아래 항목을 통과할 때까지 코드를 배포할 수 없습니다.
30	
31	1.  [ ] **[색상]** 안전 범위(Clarity)의 색상 코드(#A0B38A 계열)가 100% 정확한가?
32	2.  [ ] **[타이포]** 모든 정량적 데이터 레이블에 Pretendard가 적용되었는가?
33	3.  [ ] **[내러티브]** 데이터가 안전 범위로 들어올 때, 시각적 변화(색상/그래픽)가 부드러운 Transition을 거치는가?
34	4.  [ ] **[UX/통제]** 1.01% 허용 범위 경계가 시각적으로 명확하게 구분되며, Sage Green의 미세한 Glow 효과가 안정감을 주는가?
35	5.  [ ] **[UX/경고]** 허용 범위를 벗어날 때, '데이터 기반의 예측 가능성 상실'을 시각적으로 전달하는가?
```
