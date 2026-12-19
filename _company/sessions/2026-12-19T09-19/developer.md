# 💻 코다리 — Designer가 제공한 최종 QA 브리프를 바탕으로, 3단계 매칭 여정 중 핵심 기능(RiskSlider, Sage Green Glow)의 엔드-투-엔드 프로토타입 코딩을 착수하고, 모든 코드에 대한 테스트 및 자기 검증 루프를 실행하십시오.

💻 코다리: 작업 시작합니다.

CEO 지시사항에 따라 핵심 기능의 엔드-투-엔드(E2E) 프로토타입 구축을 시작합니다. 가장 먼저 기존에 구현된 백엔드 로직과 프론트엔드 컴포넌트, 그리고 스타일 정의를 철저히 검증해야 합니다. 코드 한 줄도 맥락 없이 건드리면 안 되죠. ⚙️

E2E 프로토타입은 계산 로직과 UI/UX의 통합이 핵심입니다. 따라서, 현재 정의된 `RiskSlider.tsx` 컴포넌트, `GlobalStyles.ts`의 스타일 정의, 그리고 백엔드 로직인 `risk_calculator.py`의 상태 반환 방식을 먼저 확인하겠습니다.

먼저, 프론트엔드 컴포넌트 구조를 확인하겠습니다.

<read_file path="d:\AI 1인 기업 test\frontend\components\RiskSlider.tsx"/>
<read_file path="d:\AI 1인 기업 test\frontend\styles\GlobalStyles.ts"/>
<read_file path="d:\AI 1인 기업 test\backend\risk_calculator.py"/>

📊 평가: 진행중 — 핵심 기능의 통합과 자기 검증을 시작하기 위해 기존 코드베이스의 현재 상태(구조, 스타일, 로직)를 파악하는 단계입니다.
📝 다음 단계: RiskSlider 컴포넌트를 수정하여 API 호출을 구현하고, SI 지수에 따라 Sage Green Glow 스타일이 적용되도록 E2E 테스트 환경을 설정합니다.

---
## 📁 파일 액션 결과

📖 읽기: d:\AI 1인 기업 test\frontend\components\RiskSlider.tsx (63줄, 2.6KB)
```
 1	import React, { useState } from 'react';
 2	import { SGG_STYLE } from '../styles/GlobalStyles'; // SGG 스타일 참조
 3	
 4	// 위험 변수 정의 (Designer 브리프 기반)
 5	interface RiskVariable {
 6	    key: string;
 7	    label: string;
 8	    min: number;
 9	    max: number;
10	    initialValue: number;
...
```
📖 읽기: d:\AI 1인 기업 test\frontend\styles\GlobalStyles.ts (47줄, 1.4KB)
```
 1	export const SGG_STYLE = {
 2	    // 🟢 1. 디자인 시스템 및 스타일 가이드
 3	    container: {
 4	        fontFamily: 'Noto Sans KR, sans-serif', // 타이포그래피 적용
 5	        backgroundColor: '#F7F9F6', // Neutral Background
 6	        padding: '40px',
 7	        borderRadius: '12px',
 8	        boxShadow: '0 4px 20px rgba(74, 122, 106, 0.1)', // 은은한 그림자
 9	        maxWidth: '800px',
10	        margin: '50px auto',
...
```
📖 읽기: d:\AI 1인 기업 test\backend\risk_calculator.py (48줄, 2.0KB)
```
 1	from typing import Dict
 2	
 3	# 핵심 위험 변수의 가중치 및 로직 상수 정의
 4	# 이 값들은 향후 PMF 검증을 통해 조정될 예정임.
 5	WEIGHTS = {
 6	    "DCR": 0.30,  # Debt Coverage Ratio (채무 상환 능력)
 7	    "IRP": 0.25,  # Income Ratio Pressure (수익 압박 지수)
 8	    "VCR": 0.15,  # Volatility Coverage Ratio (변동성 대응력)
 9	    "TCO": 0.20,  # Total Cost Overrun (총 비용 초과 위험)
10	    "MRR_VAR": 0.10 # Monthly Revenue Volatility (월 매출 변동성)
...
```

[시스템: read_file 결과]
파일: d:\AI 1인 기업 test\frontend\components\RiskSlider.tsx (63줄)
```
 1	import React, { useState } from 'react';
 2	import { SGG_STYLE } from '../styles/GlobalStyles'; // SGG 스타일 참조
 3	
 4	// 위험 변수 정의 (Designer 브리프 기반)
 5	interface RiskVariable {
 6	    key: string;
 7	    label: string;
 8	    min: number;
 9	    max: number;
10	    initialValue: number;
11	}
12	
13	const riskVariables: RiskVariable[] = [
14	    { key: 'DCR', label: '가족 재정 안정성 (DCR)', min: 0, max: 100, initialValue: 50 },
15	    { key: 'IRP', label: '월별 수익 변동성 압박 (IRP)', min: 0, max: 100, initialValue: 50 },
16	    { key: 'VCR', label: '외부 비용 대응력 (VCR)', min: 0, max: 100, initialValue: 50 },
17	    { key: 'TCO', label: '총 비용 초과 위험 (TCO)', min: 0, max: 100, initialValue: 50 },
18	    { key: 'MRR_VAR', label: '매출 예측 불확실성 (MRR_VAR)', min: 0, max: 100, initialValue: 50 },
19	];
20	
21	const RiskSlider: React.FC<{ onValuesChange: (values: Record<string, number>) => void }> = ({ onValuesChange }) => {
22	    const [values, setValues] = useState<Record<string, number>>(() => 
23	        riskVariables.reduce((acc, varDef) => ({ ...acc, [varDef.key]: varDef.initialValue }), {})
24	    );
25	
26	    const handleSliderChange = (key: string, event: React.ChangeEvent<HTMLInputElement>) => {
27	        const newValue = parseFloat(event.target.value);
28	        setValues(prev => ({ ...prev, [key]: newValue }));
29	        // 즉시 상위 컴포넌트에 값 전달 (실시간 통제감 구현)
30	        onValuesChange({ ...values, [key]: newValue });
31	    };
32	
33	    return (
34	        <div style={SGG_STYLE.container}>
35	            <h2 style={SGG_STYLE.header}>🔍 나의 재정 위험도 진단</h2>
36	            <p style={SGG_STYLE.description}>
37	                슬라이더를 움직여 현재 재정 상태의 '불안 요소'를 직접 설정해 보세요.
38	            </p>
39	            
40	            {riskVariables.map((variable) => (
41	                <div key={variable.key} style={SGG_STYLE.sliderGroup}>
42	                    <label style={SGG_STYLE.label}>
43	                        {variable.label} 
44	                        <span style={{marginLeft: '10px', fontWeight: 'bold'}}>
45	                            {values[variable.key].toFixed(0)}
46	                        </span>
47	                    </label>
48	                    <input
49	                        type="range"
50	                        min={variable.min}
51	                        max={variable.max}
52	                        step="1"
53	                        value={values[variable.key]}
54	                        onChange={(e) => handleSliderChange(variable.key, e)}
55	                        style={SGG_STYLE.slider}
56	                    />
57	                </div>
58	            ))}
59	        </div>
60	    );
61	};
62	
63	export default RiskSlider;
```

[시스템: read_file 결과]
파일: d:\AI 1인 기업 test\frontend\styles\GlobalStyles.ts (47줄)
```
 1	export const SGG_STYLE = {
 2	    // 🟢 1. 디자인 시스템 및 스타일 가이드
 3	    container: {
 4	        fontFamily: 'Noto Sans KR, sans-serif', // 타이포그래피 적용
 5	        backgroundColor: '#F7F9F6', // Neutral Background
 6	        padding: '40px',
 7	        borderRadius: '12px',
 8	        boxShadow: '0 4px 20px rgba(74, 122, 106, 0.1)', // 은은한 그림자
 9	        maxWidth: '800px',
10	        margin: '50px auto',
11	        textAlign: 'center'
12	    },
13	    header: {
14	        color: '#4A7A6A', // Accent Color
15	        fontSize: '32px',
16	        fontWeight: 'bold',
17	        marginBottom: '10px'
18	    },
19	    description: {
20	        color: '#333333', // Primary Text
21	        fontSize: '18px',
22	        marginBottom: '30px',
23	        lineHeight: '1.6'
24	    },
25	    // ⚙️ 2. 3단계 매칭 여정 컴포넌트 정의
26	    sliderGroup: {
27	        display: 'flex',
28	        alignItems: 'center',
29	        justifyContent: 'space-between',
30	        padding: '15px 0',
31	        borderBottom: '1px solid #e0e0e0',
32	        marginBottom: '10px'
33	    },
34	    label: {
35	        fontSize: '16px',
36	        color: '#333333',
37	        flexGrow: 1,
38	        textAlign: 'left'
39	    },
40	    slider: {
41	        flexGrow: 3,
42	        height: '8px',
43	        backgroundColor: '#A9C7B4', // Base SGG
44	        cursor: 'pointer',
45	        // 실제 슬라이더의 시각적 스타일링은 CSS 모듈로 처리하는 것이 이상적이나, 여기서는 인라인으로 대체
46	    }
47	};
```

[시스템: read_file 결과]
파일: d:\AI 1인 기업 test\backend\risk_calculator.py (48줄)
```
 1	from typing import Dict
 2	
 3	# 핵심 위험 변수의 가중치 및 로직 상수 정의
 4	# 이 값들은 향후 PMF 검증을 통해 조정될 예정임.
 5	WEIGHTS = {
 6	    "DCR": 0.30,  # Debt Coverage Ratio (채무 상환 능력)
 7	    "IRP": 0.25,  # Income Ratio Pressure (수익 압박 지수)
 8	    "VCR": 0.15,  # Volatility Coverage Ratio (변동성 대응력)
 9	    "TCO": 0.20,  # Total Cost Overrun (총 비용 초과 위험)
10	    "MRR_VAR": 0.10 # Monthly Revenue Volatility (월 매출 변동성)
11	}
12	
13	def calculate_si_index(risk_variables: Dict[str, float]) -> float:
14	    """
15	    5가지 핵심 위험 변수를 기반으로 안전 지수(Safety Index, SI)를 계산합니다.
16	    SI는 0.0 (최대 위험)에서 1.0 (최대 안정감) 사이의 값을 가집니다.
17	    
18	    Args:
19	        risk_variables: {'DCR': x, 'IRP': y, ...} 형태의 위험 변수 딕셔너리. 
20	                         (각 값은 0.0 ~ 100.0 범위로 가정)
21	
22	    Returns:
23	        계산된 SI 지수 (float, 0.0 ~ 1.0).
24	    """
25	    try:
26	        # 1. 각 변수를 0.0 ~ 1.0 사이의 정규화된 위험 점수로 변환 (위험도가 높을수록 점수 증가)
27	        # (100 - 값) / 100 을 사용하여, 높은 변수값이 높은 위험 점수로 변환함.
28	        normalized_risks = {
29	            key: (100.0 - risk_variables.get(key, 0.0)) / 100.0
30	            for key in WEIGHTS.keys()
31	        }
32	
33	        # 2. 가중치 적용 및 합산
34	        weighted_sum = 0.0
35	        for key, weight in WEIGHTS.items():
36	            weighted_sum += normalized_risks[key] * weight
37	
38	        # 3. 최종 SI 지수 산출 (가중 합계가 곧 SI 지수가 됨)
39	        # SI 지수는 1.0에 가까울수록 안정적임을 의미함.
40	        si_index = round(weighted_sum, 4)
41	        
42	        # 안전장치 (Guard)
43	        return max(0.0, min(1.0, si_index))
44	
45	    except Exception as e:
46	        # 외부 입력에 대한 가드 처리
47	        print(f"⚠️ Risk Calculation Error: {e}")
48	        return 0.0 # 에러 발생 시 최소 안전 지수 0.0 반환 (최대 위험 상태)
```
