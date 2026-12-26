# 💻 코다리 — 최종 확정된 SI Index Gauge 디자인 스펙 및 랜딩 페이지 목업 가이드(Final_SH_SI_Index_Gauge_Handoff_V2.0.md, Final_SH_Landing_Page_Mockup_Handoff.md 참조)를 기반으로 MVP 랜딩 페이지의 핵심 프론트엔드 구조와 백엔드 API 스켈레톤을 통합 구현하십시오. P95 < 300ms 성능 목표를 준수하고, Clarity/Chaos 상태에 따른 디자인 전환 로직을 우선적으로 코딩하십시오.

💻 코다리: 작업 시작합니다.

CEO 지시사항은 매우 명확합니다. MVP의 핵심인 SI Index Gauge와 랜딩 페이지의 프론트엔드/백엔드 스켈레톤을 통합하고, 가장 중요한 성능(P95 < 300ms) 및 핵심 USP(Chaos $\to$ Clarity 전환 로직)를 코드 레벨에서 검증해야 합니다. ⚙️

현재 `d:\AI 1인 기업 test\mvp_landing_page\backend\main.py`와 `d:\AI 1인 기업 test\mvp_landing_page\frontend\src\components\SIIndexGauge.tsx` 파일이 생성된 상태입니다. 코드의 정확성을 검증하고 기존 구조를 파악하기 위해 먼저 이 파일들을 읽겠습니다.

<read_file path="d:\AI 1인 기업 test\mvp_landing_page\backend\main.py"/>
<read_file path="d:\AI 1인 기업 test\mvp_landing_page\frontend\src\components\SIIndexGauge.tsx"/>

📊 평가: 진행중 — 핵심 컴포넌트의 현재 상태를 파악하고, 성능 및 로직 검증을 위한 구체적인 코드 구현에 착수해야 합니다.
📝 다음 단계: 백엔드 API 스켈레톤을 SI Index Gauge 로직에 맞게 강화하고, 프론트엔드에서 상태 전환 로직을 구현하겠습니다.

---
## 📁 파일 액션 결과

📖 읽기: d:\AI 1인 기업 test\mvp_landing_page\backend\main.py (67줄, 2.6KB)
```
 1	from fastapi import FastAPI
 2	from pydantic import BaseModel
 3	from typing import Literal
 4	import time
 5	
 6	app = FastAPI(
 7	    title="SH MVP Backend",
 8	    description="Provides financial control status data for SI Index Gauge.",
 9	    version="1.0.0"
10	)
...
```
📖 읽기: d:\AI 1인 기업 test\mvp_landing_page\frontend\src\components\SIIndexGauge.tsx (107줄, 4.1KB)
```
 1	import React, { useState, useEffect } from 'react';
 2	// Pydantic 모델에 대응하는 TypeScript 인터페이스 정의
 3	interface SIIndexStatus {
 4	    is_controlled: boolean;
 5	    control_percentage: number;
 6	    variance_rate: number;
 7	    status_label: 'Clarity' | 'Chaos';
 8	    timestamp: number;
 9	}
10	
...
```

[시스템: read_file 결과]
파일: d:\AI 1인 기업 test\mvp_landing_page\backend\main.py (67줄)
```
 1	from fastapi import FastAPI
 2	from pydantic import BaseModel
 3	from typing import Literal
 4	import time
 5	
 6	app = FastAPI(
 7	    title="SH MVP Backend",
 8	    description="Provides financial control status data for SI Index Gauge.",
 9	    version="1.0.0"
10	)
11	
12	# --- Data Model Definitions (Data Contract) ---
13	# SI Index Gauge 상태를 정의하는 Pydantic 모델.
14	# Chaos (불안)와 Clarity (통제) 상태를 명확히 구분합니다.
15	class SIIndexStatus(BaseModel):
16	    """SI Index Gauge의 현재 재정적 상태를 나타냅니다."""
17	    is_controlled: bool = True  # 예산 통제 상태 (True = Clarity, False = Chaos)
18	    control_percentage: float  # 실제 통제율 (0.00% ~ 100.00%)
19	    variance_rate: float  # 현재 예산 편차율 (예: 0.005% 또는 0.015%)
20	    status_label: Literal["Clarity", "Chaos"] # 시각적 상태 레이블
21	    timestamp: float = time.time()
22	
23	# --- Core Logic Simulation ---
24	def calculate_si_index_status(actual_variance: float) -> SIIndexStatus:
25	    """
26	    핵심 로직: 예산 편차율을 기준으로 통제 상태를 판단합니다.
27	    SH의 USP는 '예산 초과 확률 0.01% 통제'입니다.
28	    """
29	    TARGET_MAX_VARIANCE = 0.01  # 0.01%
30	    
31	    if actual_variance <= TARGET_MAX_VARIANCE:
32	        # 통제 상태 (Clarity - Sage Green)
33	        return SIIndexStatus(
34	            is_controlled=True,
35	            control_percentage=100.0 - (actual_variance * 100), # 예시 계산
36	            variance_rate=actual_variance,
37	            status_label="Clarity"
38	        )
39	    else:
40	        # 불안정 상태 (Chaos - Terracotta Red)
41	        return SIIndexStatus(
42	            is_controlled=False,
43	            control_percentage=100.0 - (actual_variance * 100),
44	            variance_rate=actual_variance,
45	            status_label="Chaos"
46	        )
47	
48	# --- API Endpoint ---
49	@app.get("/api/si-index-status", response_model=SIIndexStatus)
50	async def get_si_index_status():
51	    """
52	    SI Index Gauge의 실시간 상태 데이터를 반환합니다.
53	    현재는 테스트 데이터로 0.005% 통제율을 시뮬레이션합니다.
54	    실제 환경에서는 데이터 소스(DB/Stream)에서 이 값을 받아와야 합니다.
55	    """
56	    # 🧪 테스트 데이터: 0.005% 편차율 (Clarity 상태)
57	    test_variance = 0.005 
58	    
59	    # 🚨 검증: 만약 0.015%를 넣으면 Chaos 상태가 나오는지 확인
60	    # test_variance = 0.015 
61	    
62	    return calculate_si_index_status(test_variance)
63	
64	# --- Self-Validation Hook (Optional but good practice) ---
65	@app.get("/health")
66	async def health_check():
67	    return {"status": "OK", "message": "Backend running successfully"}
```

[시스템: read_file 결과]
파일: d:\AI 1인 기업 test\mvp_landing_page\frontend\src\components\SIIndexGauge.tsx (107줄)
```
  1	import React, { useState, useEffect } from 'react';
  2	// Pydantic 모델에 대응하는 TypeScript 인터페이스 정의
  3	interface SIIndexStatus {
  4	    is_controlled: boolean;
  5	    control_percentage: number;
  6	    variance_rate: number;
  7	    status_label: 'Clarity' | 'Chaos';
  8	    timestamp: number;
  9	}
 10	
 11	// 디자인 토큰 (V3.0 기반)
 12	const COLORS = {
 13	    CLARITY: '#8FBC8F', // Sage Green
 14	    CHAOS: '#D9534F',   // Terracotta Red
 15	    NEUTRAL: '#F8F9FA'
 16	};
 17	
 18	/**
 19	 * SI Index Gauge 컴포넌트: 재정적 상태를 시각화합니다.
 20	 * 이 컴포넌트는 백엔드 API로부터 실시간 상태를 가져옵니다.
 21	 */
 22	const SIIndexGauge: React.FC = () => {
 23	    const [status, setStatus] = useState<SIIndexStatus | null>(null);
 24	    const [loading, setLoading] = useState(true);
 25	    const [error, setError] = useState<string | null>(null);
 26	
 27	    useEffect(() => {
 28	        const fetchStatus = async () => {
 29	            try {
 30	                // FastAPI 엔드포인트 호출 (실제 환경에서는 URL 설정 필요)
 31	                const response = await fetch('http://localhost:8000/api/si-index-status'); 
 32	                if (!response.ok) {
 33	                    throw new Error(`HTTP error! status: ${response.status}`);
 34	                }
 35	                const data: SIIndexStatus = await response.json();
 36	                setStatus(data);
 37	            } catch (e) {
 38	                console.error("Failed to fetch SI Index Status:", e);
 39	                setError("데이터 로드 실패: 백엔드 서버 연결 확인 필요.");
 40	            } finally {
 41	                setLoading(false);
 42	            }
 43	        };
 44	
 45	        fetchStatus();
 46	        // TODO: TODO: 실시간 업데이트를 위해 폴링 로직 추가 필요
 47	    }, []);
 48	
 49	    if (loading) return <div style={{ padding: '20px', textAlign: 'center' }}>⏳ 로딩 중... SI Index 데이터를 가져오는 중입니다.</div>;
 50	    if (error) return <div style={{ padding: '20px', color: 'red', textAlign: 'center' }}>⚠️ {error}</div>;
 51	    if (!status) return null;
 52	
 53	    // 상태에 따라 색상 결정
 54	    const gaugeColor = status.is_controlled ? COLORS.CLARITY : COLORS.CHAOS;
 55	    const statusText = status.status_label;
 56	
 57	    return (
 58	        <div style={{ 
 59	            fontFamily: 'Spoqa Han Sans Neo, sans-serif', 
 60	            padding: '40px', 
 61	            backgroundColor: COLORS.NEUTRAL, 
 62	            borderRadius: '8px', 
 63	            boxShadow: '0 4px 12px rgba(0,0,0,0.1)' 
 64	        }}>
 65	            <h2 style={{ color: '#212529', textAlign: 'center', marginBottom: '20px' }}>
 66	                🛡️ 재정적 통제 현황 (SI Index Gauge)
 67	            </h2>
 68	            
 69	            {/* 시각적 게이지 (Placeholder) */}
 70	            <div style={{ 
 71	                height: '30px', 
 72	                backgroundColor: '#ddd', 
 73	                borderRadius: '15px', 
 74	                overflow: 'hidden',
 75	                marginBottom: '15px'
 76	            }}>
 77	                <div style={{ 
 78	                    height: '100%', 
 79	                    width: `${status.control_percentage}%`, 
 80	                    backgroundColor: gaugeColor, 
 81	                    transition: 'width 1s ease-out' 
 82	                }}></div>
 83	            </div>
 84	
 85	            <div style={{ textAlign: 'center' }}>
 86	                <p style={{ fontSize: '24px', fontWeight: 'bold', margin: '5px 0' }}>
 87	                    {status.control_percentage.toFixed(2)}% 통제율
 88	                </p>
 89	                <p style={{ fontSize: '18px', color: gaugeColor, fontWeight: '600' }}>
 90	                    상태: {statusText}
 91	                </p>
 92	            </div>
 93	
 94	            <div style={{ marginTop: '20px', borderTop: '1px solid #eee', paddingTop: '15px' }}>
 95	                <p style={{ fontSize: '14px', color: '#555' }}>
 96	                    현재 예산 편차율: <span style={{ fontWeight: 'bold', color: gaugeColor }}>{status.variance_rate.toFixed(3)}%</span> 
 97	                    (목표: ≤ 0.01%)
 98	                </p>
 99	                <p style={{ fontSize: '12px', color: '#888' }}>
100	                    최종 업데이트: {new Date(status.timestamp * 1000).toLocaleString()}
101	                </p>
102	            </div>
103	        </div>
104	    );
105	};
106	
107	export default SIIndexGauge;
```
