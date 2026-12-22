// pages/index.tsx
import React, { useState } from 'react';
import SIIndexGauge from '../components/SIIndexGauge';

const LandingPage: React.FC = () => {
    // 핵심 KPI: 1.01% 통제율 목표 (0.0101)
    const TARGET_CONTROL_RATE = 0.0101; 
    const RISK_THRESHOLD = 0.05; // 5% 이탈 시 Chaos State 진입

    const [currentRate, setCurrentRate] = useState(TARGET_CONTROL_RATE);

    // 시뮬레이션 함수: 사용자가 진단을 요청하거나 데이터를 입력할 때 rate이 변한다고 가정
    const handleRiskSimulation = () => {
        // 리스크 상승 시뮬레이션 (Chaos 유도)
        const newRate = Math.random() * 0.04; // 4% 이하로 떨어지게 시뮬레이션
        setCurrentRate(newRate);
    };

    return (
        <div style={{ padding: '40px', maxWidth: '1000px', margin: '0 auto', fontFamily: 'Arial, sans-serif' }}>
            
            {/* 💡 Hero Section: 핵심 USP 강조 */}
            <header style={{ textAlign: 'center', marginBottom: '50px' }}>
                <h1>"예산 폭탄"을 피하는 유일한 방법: 1.01% 통제율 달성</h1>
                <p style={{ fontSize: '1.2em', color: '#555' }}>
                    40~50대 주부님, 불확실한 지출로 불안하신가요? 데이터 기반의 정량적 안정성으로 재정적 통제감을 회복하세요.
                </p>
                <button 
                    style={{ 
                        padding: '15px 30px', 
                        fontSize: '1.1em', 
                        backgroundColor: '#7A9B74', // Sage Green
                        color: 'white', 
                        border: 'none', 
                        cursor: 'pointer',
                        marginTop: '20px'
                    }}
                    onClick={handleRiskSimulation}
                >
                    💰 무료 리스크 진단 받아보기 (클릭 시 시뮬레이션)
                </button>
            </header>

            {/* 📈 SI Index Gauge: 핵심 시각화 */}
            <section style={{ textAlign: 'center', marginBottom: '60px', border: '1px solid #ddd', padding: '30px' }}>
                <h2>📊 나의 재정 상태를 정량화하세요.</h2>
                <p>현재 고객님의 예산 통제율은 얼마인가요? 이 지표가 'Clarity' 상태를 유지해야 합니다.</p>
                <SIIndexGauge 
                    currentControlRate={currentRate} 
                    riskThreshold={RISK_THRESHOLD} 
                />
            </section>

            {/* 🚀 CTA Section: 결론 및 다음 단계 유도 */}
            <section style={{ textAlign: 'center', marginTop: '50px' }}>
                <h2>불안을 통제감으로 바꾸세요.</h2>
                <p>무료 진단을 통해 귀하의 현 상태를 파악하고, 5만원 기본 패키지를 통해 재정적 안정감을 즉시 시작할 수 있습니다.</p>
                <button 
                    style={{ 
                        padding: '18px 35px', 
                        fontSize: '1.3em', 
                        backgroundColor: '#D9534F', // Terracotta
                        color: 'white', 
                        border: 'none', 
                        cursor: 'pointer',
                        marginTop: '20px'
                    }}
                    onClick={() => alert("결제 프로세스 (PayPal)로 이동합니다." )}
                >
                    ✨ 5만원 기본 패키지로 통제감 시작하기
                </button>
            </section>
        </div>
    );
}

export default LandingPage;