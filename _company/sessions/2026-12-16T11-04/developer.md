# 💻 코다리 — Chaos-to-Order 시뮬레이터의 핵심 순수 함수인 `calculateReduction` 로직을 Next.js/TypeScript를 사용하여 구현하십시오. 코드는 정의된 `ChaosInputParameters` 인터페이스를 엄격히 준수해야 하며, 결과물의 '절차적 통제력'을 시각화하는 데 필요한 데이터 구조를 명확히 포함해야 합니다.

💻 코다리: 작업 시작합니다.

CEO의 지시사항을 확인했습니다. Chaos-to-Order 시뮬레이터의 핵심 순수 함수인 `calculateReduction` 로직을 구현하는 것이 현재 가장 가치 있는 단일 작업입니다.

이 함수는 시뮬레이터의 핵심 로직을 담당하므로, 반드시 **순수 함수(Pure Function)**로 분리하여 테스트 용이성과 재현성을 확보해야 합니다. 또한, '절차적 통제력' 시각화를 위해 입력 데이터와 출력 데이터의 타입 정의가 완벽하게 맞아야 합니다.

구현에 앞서, 현재 정의된 `ChaosInputParameters` 인터페이스를 먼저 검토하겠습니다. 어떤 입력값과 출력값을 기대하는지 정확히 파악해야 합니다.

<read_file path="d:\SH 부분인터네리어 서비스 사업\src\types\index.ts"/>

📊 평가: 진행중 — 핵심 로직 구현 전, 타입 정의 파일 검토가 선행되어야 합니다.
📝 다음 단계: 타입 정의를 확인한 후, 순수 로직을 담을 `src/lib/simulator.ts` 파일을 생성하고 `calculateReduction` 함수를 구현할 것입니다.

---
## 📁 파일 액션 결과

📖 읽기: d:\SH 부분인터네리어 서비스 사업\src\types\index.ts (65줄, 2.3KB)
```
 1	/**
 2	 * @fileoverview System-level type definitions for SH service components.
 3	 * All structures adhere to the 'Systemic Control Recovery' philosophy.
 4	 */
 5	
 6	/**
 7	 * Core metrics representing the quantitative output of a service match or simulation.
 8	 */
 9	export interface Metric {
10	  /** A numerical estimate of the desired outcome (e.g., debt reduction in millions KRW). */
...
```

[시스템: read_file 결과]
파일: d:\SH 부분인터네리어 서비스 사업\src\types\index.ts (65줄)
```
 1	/**
 2	 * @fileoverview System-level type definitions for SH service components.
 3	 * All structures adhere to the 'Systemic Control Recovery' philosophy.
 4	 */
 5	
 6	/**
 7	 * Core metrics representing the quantitative output of a service match or simulation.
 8	 */
 9	export interface Metric {
10	  /** A numerical estimate of the desired outcome (e.g., debt reduction in millions KRW). */
11	  estimatedValue: number;
12	  /** The time horizon for achieving the outcome. */
13	  timelineMonths: number;
14	  /** A descriptive label for the metric (e.g., 'Debt Reduction', 'Savings Rate'). */
15	  description: string;
16	}
17	
18	/**
19	 * Represents a specific user strength or feature that contributes to the solution.
20	 * These are the 'Core Strength' tags emphasized in the Matching Card.
21	 */
22	export type CoreStrengthTag = string;
23	
24	/**
25	 * Definition for a single Matching Card component.
26	 * This card presents a structured, data-driven solution option.
27	 */
28	export interface MatchingCard {
29	  /** Unique identifier for the matching entity. */
30	  id: string;
31	  /** The name or designation of the solution provider/match. */
32	  providerName: string;
33	  /** The structured list of core strengths relevant to the user. */
34	  coreStrengthTags: CoreStrengthTag[];
35	  /** The primary quantitative outcome this match is expected to deliver. */
36	  primaryMetric: Metric;
37	  /** A brief, authoritative summary of the match's value proposition. */
38	  systemicSummary: string;
39	  /** State flag to control UI presentation (e.g., for selection or visibility). */
40	  isSelected: boolean;
41	}
42	
43	/**
44	 * Input profile required for the Chaos-to-Order Simulation Engine.
45	 */
46	export interface FinancialProfile {
47	  /** Current outstanding debt amount (in KRW). */
48	  currentDebt: number;
49	  /** Current average monthly income (in KRW). */
50	  monthlyIncome: number;
51	  /** Target reduction percentage the user seeks. */
52	  targetReductionPercentage: number;
53	}
54	
55	/**
56	 * Output structure from the Simulation Engine, representing the 'Order' achieved.
57	 */
58	export interface SimulationResult {
59	  /** The calculated reduction in debt based on the input profile. */
60	  calculatedReduction: number;
61	  /** The projected timeline (in months) for full debt resolution. */
62	  projectedTimelineMonths: number;
63	  /** The system's verdict on the profile's potential for control/order. */
64	  controlIndex: number; // 0.0 (Chaos) to 1.0 (Order)
65	}
```
