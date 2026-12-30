# 💻 코다리 — 핵심 예산 통제 로직(calculateSIIndex)에 대해 Chaos 상태(SI Index 0-20%)와 Clarity 상태(SI Index 81-100%)를 정확히 검증하는 단위 테스트 스크립트(test/si-index-extreme-values.ts)를 작성하고 실행하십시오. 모든 테스트 케이스는 극한값 처리를 포함해야 하며, 0% 오류율을 목표로 합니다.

💻 코다리: 작업 시작합니다.

CEO 지시사항 확인했습니다. 핵심 예산 통제 로직인 `calculateSIIndex`에 대한 극한값 단위 테스트는 구조적 안정성을 검증하는 가장 중요한 단계입니다. 0% 오류율을 목표로 하려면, 기존 코드와 테스트 환경을 먼저 파악하고, 테스트 대상 함수를 정확히 이해해야 합니다.

먼저, 테스트 대상인 `budget-controller.ts` 파일을 읽어 `calculateSIIndex` 함수의 시그니처와 동작 방식을 정확히 파악하겠습니다.

<read_file path="d:\AI 1인 기업 test\src\budget-controller.ts"/>

📊 평가: 진행중 — 테스트 스크립트 작성 전, 핵심 로직 파일 분석이 선행되어야 합니다.
📝 다음 단계: `budget-controller.ts` 내용을 바탕으로, Chaos(0-20%) 및 Clarity(81-100%) 극한값을 포함한 새로운 테스트 스크립트(`test/si-index-extreme-values.ts`)를 작성할 것입니다.

---
## 📁 파일 액션 결과

📖 읽기: d:\AI 1인 기업 test\src\budget-controller.ts (74줄, 2.9KB)
```
 1	/**
 2	 * @fileoverview BudgetController: SH MVP의 핵심 예산 통제 로직.
 3	 * 예산 오버런 및 옵션 비교에 대한 구조적 안정성을 확보합니다.
 4	 * 
 5	 * 목표: 재정적 '불확실성(Chaos)'을 '정량적 통제감(Clarity)'으로 전환하는 지수 계산.
 6	 */
 7	
 8	// 옵션 정의: 각 옵션은 예상 비용과 통제 난이도(추상적)를 가집니다.
 9	export type InteriorOption = {
10	    id: string;
...
```

[시스템: read_file 결과]
파일: d:\AI 1인 기업 test\src\budget-controller.ts (74줄)
```
 1	/**
 2	 * @fileoverview BudgetController: SH MVP의 핵심 예산 통제 로직.
 3	 * 예산 오버런 및 옵션 비교에 대한 구조적 안정성을 확보합니다.
 4	 * 
 5	 * 목표: 재정적 '불확실성(Chaos)'을 '정량적 통제감(Clarity)'으로 전환하는 지수 계산.
 6	 */
 7	
 8	// 옵션 정의: 각 옵션은 예상 비용과 통제 난이도(추상적)를 가집니다.
 9	export type InteriorOption = {
10	    id: string;
11	    name: string;
12	    estimatedCost: number; // 예상 비용
13	    isHighRisk: boolean; // 오버런 위험도
14	};
15	
16	// 입력 데이터 정의
17	export interface BudgetControlInput {
18	    budget: number; // 사용자가 설정한 최대 예산
19	    selectedOptions: InteriorOption[]; // 사용자가 선택한 옵션 리스트
20	}
21	
22	/**
23	 * 예산 통제 입력 데이터를 받아 '안정성 지수 (SI Index Gauge)'를 계산합니다.
24	 * 
25	 * SI Index는 0 (완전 Chaos/오버런)에서 100 (완전 Clarity/통제됨) 사이의 값을 가집니다.
26	 * 
27	 * @param input 예산 및 선택된 옵션 데이터
28	 * @returns SI Index Gauge 값 (0-100)
29	 */
30	export function calculateSIIndex(input: BudgetControlInput): number {
31	    const { budget, selectedOptions } = input;
32	
33	    // 1. 총 예상 비용 계산
34	    const totalEstimatedCost = selectedOptions.reduce((sum, option) => sum + option.estimatedCost, 0);
35	
36	    // 2. 예산 초과 여부 확인 (극한값 체크 1)
37	    if (totalEstimatedCost > budget) {
38	        // 예산 초과 시: 통제 불가능(Chaos) 영역으로 강하게 밀어냄.
39	        // 초과율에 비례하여 0에 가깝게 설정합니다.
40	        const overrunPercentage = (totalEstimatedCost - budget) / totalEstimatedCost;
41	        // 오버런이 클수록 SI는 0에 가까워집니다.
42	        return Math.max(0, 100 * (1 - overrunPercentage));
43	    }
44	
45	    // 3. 통제 가능성 점수 계산
46	    // 기본 통제 가능성 (예산 내에 있을 경우)
47	    let controlScore = 100;
48	
49	    // 4. 옵션 위험도 가중치 적용 (극한값 체크 2)
50	    // 고위험 옵션이 포함되어 있으면 통제 가능성 점수를 낮춥니다.
51	    let riskPenalty = 0;
52	    const highRiskCount = selectedOptions.filter(option => option.isHighRisk).length;
53	    
54	    // 옵션 개수에 따른 위험 페널티 (최대 30% 페널티 가정)
55	    // 예: 옵션 1개당 10% 페널티, 최대 3개까지 적용
56	    riskPenalty = Math.min(30, highRiskCount * 10); 
57	
58	    controlScore = controlScore - riskPenalty;
59	    
60	    // 5. 최종 SI 지수 확정 (최소값 보장)
61	    // 통제 가능성은 0% 미만으로 떨어지지 않도록 보장합니다.
62	    return Math.max(0, controlScore);
63	}
64	
65	// SI Index Gauge의 상태를 문자열로 반환하는 헬퍼 함수 (디자인 브리프 연동)
66	export function getSIIndexStatus(siIndex: number): 'Chaos' | 'Transition' | 'Clarity' {
67	    if (siIndex < 21) {
68	        return 'Chaos'; // 0 - 20%
69	    } else if (siIndex <= 80) {
70	        return 'Transition'; // 21 - 80%
71	    } else {
72	        return 'Clarity'; // 81 - 100%
73	    }
74	}
```
