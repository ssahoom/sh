# 💻 코다리 — 랜딩 페이지 Hero Section의 최종 확정된 디자인 스펙과 O(1) 복잡도를 기반으로, 'SI Index Gauge' 컴포넌트를 포함한 최소 기능 제품(MVP)의 프론트엔드 프로토타입을 구현하고, API 연동 테스트를 완료하십시오.

💻 코다리: 작업 시작합니다.

CEO의 지시와 개인 메모리를 검토했습니다. 현재 상태는 O(1) 복잡도를 만족하는 핵심 서비스 로직(`BudgetControlService.ts`)과 SI Index Gauge 컴포넌트(`SIIndexGauge.tsx`)의 MVP가 부분적으로 구현된 상태입니다. 다음 단계는 이 프론트엔드 컴포넌트를 실제 API와 연결하고, **시스템 통합 테스트**를 통해 최종적인 신뢰성(QA)을 확보하는 것입니다.

우선, 랜딩 페이지의 핵심인 `hero.tsx` 파일의 현재 구조를 확인하겠습니다.

<read_file path="d:\AI 1인 기업 test\src\pages\hero.tsx"/>

<read_file path="d:\AI 1인 기업 test\src\components\SIIndexGauge.tsx"/>

---
## 📁 파일 액션 결과

📖 읽기: d:\AI 1인 기업 test\src\pages\hero.tsx (101줄, 2.8KB)
```
 1	/**
 2	 * @fileoverview hero.tsx
 3	 * @description 랜딩 페이지 Hero Section 프로토타입.
 4	 * Chaos -> Clarity 전환 내러티브를 구현합니다.
 5	 */
 6	import React, { useState } from 'react';
 7	import SIIndexGauge from '../components/SIIndexGauge';
 8	import { BudgetInput } from '../services/BudgetControlService';
 9	
10	const initialInput: BudgetInput = {
...
```
📖 읽기: d:\AI 1인 기업 test\src\components\SIIndexGauge.tsx (83줄, 2.5KB)
```
 1	/**
 2	 * @fileoverview SIIndexGauge.tsx
 3	 * @description SI Index Gauge 컴포넌트. Chaos -> Clarity 전환을 시각적으로 표현합니다.
 4	 * 핵심 로직은 외부 서비스(calculateRiskScore)에 위임합니다.
 5	 */
 6	import React, { useState, useMemo } from 'react';
 7	import { calculateRiskScore, BudgetInput, RiskScoreResult } from '../services/BudgetControlService';
 8	
 9	interface SIIndexGaugeProps {
10	  inputData: BudgetInput;
...
```

[시스템: read_file 결과]
파일: d:\AI 1인 기업 test\src\pages\hero.tsx (101줄)
```
  1	/**
  2	 * @fileoverview hero.tsx
  3	 * @description 랜딩 페이지 Hero Section 프로토타입.
  4	 * Chaos -> Clarity 전환 내러티브를 구현합니다.
  5	 */
  6	import React, { useState } from 'react';
  7	import SIIndexGauge from '../components/SIIndexGauge';
  8	import { BudgetInput } from '../services/BudgetControlService';
  9	
 10	const initialInput: BudgetInput = {
 11	  targetBudget: 10000000, // 1000만원 목표
 12	  itemCost: [
 13	    { name: '가구 A', estimatedCost: 3500000 },
 14	    { name: '인테리어 B', estimatedCost: 4000000 },
 15	    { name: '자재 C', estimatedCost: 2500000 },
 16	  ],
 17	  riskFactors: 10, // 초기 위험 요소 (10% 가정)
 18	};
 19	
 20	const HeroSection: React.FC = () => {
 21	  const [input, setInput] = useState<BudgetInput>(initialInput);
 22	
 23	  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
 24	    const { name, value } = e.target;
 25	    const numericValue = parseFloat(value) || 0;
 26	    setInput(prev => ({ ...prev, [name]: numericValue }));
 27	  };
 28	
 29	  return (
 30	    <div style={styles.heroContainer}>
 31	      <header style={styles.header}>
 32	        <h1>Chaos $\to$ Clarity: 0.01% 예측 가능한 비용 통제</h1>
 33	        <p style={styles.subtext}>
 34	          예산 초과 공포에서 정량적 안정감으로. 당신의 인테리어 프로젝트를 완벽하게 통제하세요.
 35	        </p>
 36	      </header>
 37	
 38	      {/* 사용자 입력 인터페이스 (테스트 용도) */}
 39	      <div style={styles.inputArea}>
 40	        <label>목표 예산 (KRW):</label>
 41	        <input 
 42	          type="number" 
 43	          name="targetBudget" 
 44	          value={input.targetBudget} 
 45	          onChange={handleInputChange} 
 46	        />
 47	        <button onClick={() => { /* Input change triggers re-render & O(1) recalculation */ }} style={styles.ctaButton}>
 48	            통제력 진단 실행
 49	        </button>
 50	      </div>
 51	
 52	      {/* 핵심 프로토타입: SI Index Gauge */}
 53	      <SIIndexGauge inputData={input} />
 54	
 55	      <div style={styles.footerCTA}>
 56	        <p>재정적 불확실성 해소. 지금 무료 진단 받기.</p>
 57	      </div>
 58	    </div>
 59	  );
 60	};
 61	
 62	const styles: { [key: string]: React.CSSProperties } = {
 63	  heroContainer: {
 64	    fontFamily: 'Arial, sans-serif',
 65	    textAlign: 'center',
 66	    padding: '50px 20px',
 67	    backgroundColor: '#f9f9f9',
 68	  },
 69	  header: {
 70	    marginBottom: '40px',
 71	  },
 72	  subtext: {
 73	    fontSize: '1.2em',
 74	    color: '#666',
 75	  },
 76	  inputArea: {
 77	    marginBottom: '30px',
 78	    padding: '20px',
 79	    border: '1px solid #ccc',
 80	    borderRadius: '8px',
 81	    display: 'inline-flex',
 82	    gap: '10px',
 83	    alignItems: 'center',
 84	  },
 85	  ctaButton: {
 86	    padding: '10px 20px',
 87	    backgroundColor: '#007bff',
 88	    color: 'white',
 89	    border: 'none',
 90	    borderRadius: '5px',
 91	    cursor: 'pointer',
 92	  },
 93	  footerCTA: {
 94	    marginTop: '50px',
 95	    fontSize: '1.1em',
 96	    fontWeight: 'bold',
 97	    color: '#333',
 98	  }
 99	};
100	
101	export default HeroSection;
```

[시스템: read_file 결과]
파일: d:\AI 1인 기업 test\src\components\SIIndexGauge.tsx (83줄)
```
 1	/**
 2	 * @fileoverview SIIndexGauge.tsx
 3	 * @description SI Index Gauge 컴포넌트. Chaos -> Clarity 전환을 시각적으로 표현합니다.
 4	 * 핵심 로직은 외부 서비스(calculateRiskScore)에 위임합니다.
 5	 */
 6	import React, { useState, useMemo } from 'react';
 7	import { calculateRiskScore, BudgetInput, RiskScoreResult } from '../services/BudgetControlService';
 8	
 9	interface SIIndexGaugeProps {
10	  inputData: BudgetInput;
11	}
12	
13	const SIIndexGauge: React.FC<SIIndexGaugeProps> = ({ inputData }) => {
14	  // 1. O(1) 핵심 로직 호출 및 메모이제이션
15	  // useMemo를 사용하여 props 변경 시에만 재계산하도록 보장합니다.
16	  const riskResult: RiskScoreResult = useMemo(() => {
17	    // 이 호출 자체가 O(1) 로직을 포함하고 있습니다.
18	    return calculateRiskScore(inputData);
19	  }, [inputData]);
20	
21	  // 2. Chaos -> Clarity 시각적 상태 결정
22	  // SI Index가 높을수록 (Clarity) 초록색/안정적, 낮을수록 (Chaos) 빨간색/불안정적
23	  const isClarity = riskResult.siIndex >= 70;
24	  const riskLevel = riskResult.overBudgetProbability;
25	
26	  // 3. 렌더링 로직 (프로토타입 UI)
27	  return (
28	    <div style={styles.gaugeContainer}>
29	      <h3 style={styles.title}>재정적 통제력 지수 (SI Index)</h3>
30	      <div style={styles.gaugeBarContainer}>
31	        <div
32	          style={{
33	            width: `${riskResult.siIndex}%`,
34	            backgroundColor: isClarity ? '#4CAF50' : '#F44336', // Sage Green vs Terracotta
35	            transition: 'width 0.5s ease-in-out',
36	            height: '30px',
37	          }}
38	        ></div>
39	      </div>
40	      <p style={styles.valueText}>
41	        {riskResult.siIndex} / 100
42	      </p>
43	      <p style={{ color: isClarity ? '#4CAF50' : '#F44336' }}>
44	        {isClarity ? '✅ 정량적 통제감 확보 (Clarity)' : '⚠️ 재정적 불안정 (Chaos)'}
45	      </p>
46	      <p>
47	        예상 예산 초과 확률: {riskLevel}%
48	      </p>
49	    </div>
50	  );
51	};
52	
53	// 4. 스타일 정의 (프로토타입 목업)
54	const styles: { [key: string]: React.CSSProperties } = {
55	  gaugeContainer: {
56	    padding: '20px',
57	    border: '1px solid #ddd',
58	    borderRadius: '8px',
59	    textAlign: 'center',
60	    width: '100%',
61	    maxWidth: '400px',
62	    margin: '20px auto',
63	  },
64	  title: {
65	    fontSize: '1.5em',
66	    marginBottom: '15px',
67	    color: '#333',
68	  },
69	  gaugeBarContainer: {
70	    height: '30px',
71	    backgroundColor: '#eee',
72	    borderRadius: '15px',
73	    overflow: 'hidden',
74	    marginBottom: '10px',
75	  },
76	  valueText: {
77	    fontSize: '2em',
78	    fontWeight: 'bold',
79	    margin: '5px 0',
80	  },
81	};
82	
83	export default SIIndexGauge;
```
