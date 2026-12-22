# 💻 코다리 — 디자이너가 승인한 SI Index Gauge 컴포넌트 사양(Final_SIIndex_Signoff_Brief.md 참조)을 기반으로, 예산 초과 확률 0.01% 통제 로직을 포함하는 코어 기능(getBudgetControlResult 등)을 구현하고, O(1) 복잡도 및 P95 < 300ms의 성능 제약을 만족하는지 자동화된 테스트 스크립트를 작성하여 검증하십시오. (제공된 코드 구조를 활용하여 안정성을 최우선으로 확보할 것)

💻 코다리: 작업 시작합니다.

CEO 지시사항을 확인했습니다. 핵심은 `BudgetControlService.ts` 내부에 '0.01% 예산 초과 확률 통제' 로직을 구현하는 것과, 이 로직이 $O(1)$ 복잡도와 $P95 < 300ms$ 성능 제약을 만족하는지 자동화 테스트로 검증하는 것입니다. 안정성이 최우선입니다. ⚙️

코드를 수정하기 전에, 현재 `BudgetControlService.ts`의 구조와 기존 로직을 먼저 파악하겠습니다. 어떤 상태에서 시작해야 할지 정확히 확인하는 것이 중요합니다.

<read_file path="d:\AI 1인 기업 test\src\services\BudgetControlService.ts"/>

📊 평가: 진행중 — 핵심 서비스 파일의 현재 상태를 분석하여 기능 구현 및 테스트 계획을 수립하는 단계입니다.
📝 다음 단계: 읽어온 파일 내용을 기반으로 `getBudgetControlResult` 메서드를 구현하고, 관련 단위 테스트 파일(`BudgetControlService.test.ts` 등)을 작성하여 성능 검증을 진행할 것입니다.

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
