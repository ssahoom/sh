# 💻 코다리 — BudgetControlService.ts에 '항목별 상세 비용 분해 시뮬레이터'의 핵심 로직을 구현하십시오. 40~50대 주부 타겟층이 입력한 항목별 비용을 받아, 정량적 통제감(Clarity)을 시뮬레이션할 수 있는 최소 기능 구현(MVP)을 우선적으로 완료하고, 테스트 및 코드 검증을 진행하십시오.

💻 코다리: 작업 시작합니다.

CEO님의 지시사항을 확인했습니다. '항목별 상세 비용 분해 시뮬레이터'의 핵심 로직을 `BudgetControlService.ts`에 구현하는 것은, 우리가 정의한 핵심 USP인 '0.01% 예산 통제'를 실질적인 고객 가치(40~50대 주부의 정량적 통제감)로 전환하는 가장 중요한 단계입니다. 코드 한 줄도 그냥 안 넘깁니다. O(1) 복잡도와 P95 < 300ms 성능 제약을 엄격히 지키면서, 이 로직이 깨지지 않도록 설계하겠습니다. ⚙️

먼저, 기존 코드 베이스를 탐색하여 `BudgetControlService.ts`의 현재 구조와 데이터 처리 흐름을 파악하는 것이 필수입니다. 현재 어떤 데이터 구조로 비용을 받고 있는지, 그리고 '0.01% 통제' 로직이 어떤 형태로 구현되어 있는지 확인해야 정확하게 확장할 수 있습니다.

<glob pattern="**/*.ts" />

<read_file path="src/services/BudgetControlService.ts"/>

📊 평가: 진행중 — 핵심 서비스의 현행 구조와 로직을 분석하는 단계입니다.
📝 다음 단계: `BudgetControlService.ts`의 현재 구현 내용을 분석한 후, 항목별 비용을 입력받을 수 있도록 함수 시그니처를 수정하고 MVP 로직을 구현하겠습니다.

---
## 📁 파일 액션 결과

📖 읽기: d:\AI 1인 기업 test\src\services\BudgetControlService.ts (103줄, 3.7KB)
```
 1	/**
 2	 * @fileoverview BudgetControlService: 예산 통제 지수(SI Index)를 계산하고 관리하는 서비스.
 3	 * O(1) 시간 복잡도를 보장하며, 핵심 위험 모델 계산 결과를 캐싱합니다.
 4	 * 이 서비스는 재정적 불안(Chaos)을 통제(Clarity)로 전환하는 핵심 로직입니다.
 5	 */
 6	
 7	// TypeScript 타입을 엄격하게 정의합니다.
 8	interface BudgetInput {
 9	    totalBudget: number;
10	    plannedSpending: number;
...
```
🔎 glob `**/*.ts` (d:\AI 1인 기업 test): 13개
```
BudgetControlService.ts
frontend/styles/GlobalStyles.ts
hooks/useBudgetStatus.ts
imported_source/connect-ai-1.0.10/src/extension.ts
src/api/budgetControlApi.ts
src/components/types.ts
src/services/AnalyticsIngestionService.ts
src/services/BudgetControlService.test.ts
src/services/BudgetControlService.ts
src/types/analyticsTypes.ts
src/types/assessmentTypes.ts
src/types/index.ts
types/BudgetTypes.ts
```

[시스템: read_file 결과]
파일: d:\AI 1인 기업 test\src\services\BudgetControlService.ts (103줄)
```
  1	/**
  2	 * @fileoverview BudgetControlService: 예산 통제 지수(SI Index)를 계산하고 관리하는 서비스.
  3	 * O(1) 시간 복잡도를 보장하며, 핵심 위험 모델 계산 결과를 캐싱합니다.
  4	 * 이 서비스는 재정적 불안(Chaos)을 통제(Clarity)로 전환하는 핵심 로직입니다.
  5	 */
  6	
  7	// TypeScript 타입을 엄격하게 정의합니다.
  8	interface BudgetInput {
  9	    totalBudget: number;
 10	    plannedSpending: number;
 11	    unforeseenExpenses: number;
 12	}
 13	
 14	interface BudgetControlResult {
 15	    siIndex: number; // SI Index (0.0 to 100.0)
 16	    riskPercentage: number; // 예산 초과 확률 (0.01%를 목표로 함)
 17	    isControlled: boolean; // 통제 상태 여부
 18	    cachedTimestamp: number;
 19	}
 20	
 21	/**
 22	 * @type {Map<string, BudgetControlResult>} 캐시 저장소. Key는 입력 데이터의 해시.
 23	 * 메모리 접근은 O(1)이므로 성능 제약 충족.
 24	 */
 25	const cache: Map<string, BudgetControlResult> = new Map();
 26	
 27	/**
 28	 * 입력 데이터를 기반으로 고유한 해시를 생성합니다.
 29	 * @param data 입력 데이터
 30	 * @returns 데이터 해시 문자열
 31	 */
 32	const generateDataHash = (data: BudgetInput): string => {
 33	    // 실제 환경에서는 더 견고한 해시 알고리즘을 사용해야 합니다.
 34	    return JSON.stringify(data);
 35	};
 36	
 37	/**
 38	 * 핵심 위험 모델을 계산합니다. 이 함수는 O(1) 복잡도를 유지하도록 설계되었습니다.
 39	 * @param input BudgetInput - 예산 관련 입력 값
 40	 * @returns BudgetControlResult - 통제 지수 및 위험 확률
 41	 */
 42	const calculateRiskModel = (input: BudgetInput): BudgetControlResult => {
 43	    // --- 핵심 계산 로직 (O(1) 보장) ---
 44	    // 위험도는 (계획된 지출 + 예상치 못한 지출) / 총 예산 을 기반으로 합니다.
 45	    const totalExposure = input.plannedSpending + input.unforeseenExpenses;
 46	    
 47	    // 예산 초과 위험률 (0.0% ~ 100.0%)
 48	    const riskRate = (totalExposure / input.totalBudget) * 100;
 49	    
 50	    // SI Index 계산: 통제율 = 100 - 위험률. 목표는 99.99%에 근접하게 만듭니다.
 51	    // 여기서는 '0.01% 통제율' 목표를 반영하여, 위험률이 1% 미만일 때 높은 점수를 부여하도록 조정합니다.
 52	    let siIndex = Math.max(0, 100 - riskRate);
 53	    
 54	    // 0.01% 통제율 목표를 시각적으로 강조하기 위해, 위험률이 1% 이내일 때 보너스를 부여합니다.
 55	    if (riskRate <= 1) {
 56	        siIndex = Math.min(100, siIndex + 0.01); // 미세 조정
 57	    }
 58	    
 59	    return {
 60	        siIndex: parseFloat(siIndex.toFixed(2)),
 61	        riskPercentage: parseFloat(riskRate.toFixed(2)),
 62	        isControlled: riskRate <= 1,
 63	        cachedTimestamp: Date.now(),
 64	    };
 65	};
 66	
 67	/**
 68	 * 예산 통제 지수를 계산하고 캐싱을 관리합니다.
 69	 * @param input BudgetInput - 예산 관련 입력 값
 70	 * @param useCache 캐시를 사용할지 여부 (테스트 용도)
 71	 * @returns Promise<BudgetControlResult> - 최종 계산 결과
 72	 * @throws Error 계산 실패 시
 73	 */
 74	export const getBudgetControlResult = async (
 75	    input: BudgetInput,
 76	    useCache: boolean = true
 77	): Promise<BudgetControlResult> => {
 78	    const hash = generateDataHash(input);
 79	
 80	    if (useCache && cache.has(hash)) {
 81	        console.log(`[Cache HIT] Hash: ${hash}`);
 82	        // 캐시된 데이터 반환 (O(1))
 83	        return cache.get(hash)!;
 84	    }
 85	
 86	    console.log(`[Cache MISS] Calculating risk model...`);
 87	    // 실제 위험 모델 계산 (O(1))
 88	    const result = calculateRiskModel(input);
 89	
 90	    if (useCache) {
 91	        cache.set(hash, result);
 92	    }
 93	
 94	    return result;
 95	};
 96	
 97	// 테스트를 위한 Export
 98	export const BudgetControlService = {
 99	    getBudgetControlResult,
100	    calculateRiskModel,
101	    clearCache: () => cache.clear(),
102	    generateDataHash
103	};
```

[시스템: glob 결과]
패턴: **/*.ts
루트: d:\AI 1인 기업 test
매치 13개:
BudgetControlService.ts
frontend/styles/GlobalStyles.ts
hooks/useBudgetStatus.ts
imported_source/connect-ai-1.0.10/src/extension.ts
src/api/budgetControlApi.ts
src/components/types.ts
src/services/AnalyticsIngestionService.ts
src/services/BudgetControlService.test.ts
src/services/BudgetControlService.ts
src/types/analyticsTypes.ts
src/types/assessmentTypes.ts
src/types/index.ts
types/BudgetTypes.ts
