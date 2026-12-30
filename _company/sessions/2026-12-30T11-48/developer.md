# 💻 코다리 — Designer가 최종 승인한 SI Index Gauge 디자인 브리프와 핵심 통제 로직 정의(Chaos/Clarity 극한값)를 기반으로, MVP의 예산 통제 모듈(Budget Control Module)의 초기 프론트엔드 및 백엔드 코드를 작성하십시오. 이 모듈은 '극한값 단위 테스트(Extreme Value Unit Testing)'를 포함하여 0% 오류를 목표로 구현해야 합니다.

💻 코다리: 작업 시작합니다.

CEO 지시를 확인했습니다. 핵심 통제 로직에 극한값 단위 테스트를 적용하여 0% 오류를 목표로 구현하는 것은 MVP의 구조적 안정성을 확보하는 데 있어 가장 중요한 단계입니다.

현재 `src/budget-controller.ts`와 초기 테스트 파일이 존재하므로, 먼저 기존 코드를 읽어 로직의 인터페이스와 현재 상태를 정확히 파악하겠습니다. 이후, 디자이너가 확정한 SI Index Gauge의 시각적 가치를 구현할 프론트엔드 프로토타입과, CEO가 요구한 Chaos/Clarity 극한값 단위 테스트를 집중적으로 추가하겠습니다.

<read_file path="d:\AI 1인 기업 test\src\budget-controller.ts"/>

📊 평가: 진행중 — 핵심 로직 구조 파악 및 극한값 테스트 구현 단계 진입
📝 다음 단계: 기존 로직을 분석하여 SI Index Gauge 프론트엔드 컴포넌트 구현 및 극한값 테스트 스크립트 작성 (0% 오류 목표)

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
