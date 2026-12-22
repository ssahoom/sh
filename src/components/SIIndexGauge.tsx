// SIIndexGauge.tsx
import React, { useState, useEffect, useMemo } from 'react';

/**
 * @typedef {'clarity' | 'chaos'} GaugeState
 */

/**
 * SI Index Gauge Component: 재정적 통제감(1.01% 통제율)을 시각화하는 핵심 컴포넌트.
 * P95 지연 시간 300ms 및 O(1) 복잡도 유지를 목표로 설계되었습니다.
 * 
 * @param {object} props
 * @param {number} props.currentControlRate - 현재 예산 통제율 (0.0 to 1.0)
 * @param {number} props.riskThreshold - Chaos State로 전환되는 임계치 (예: 0.05 = 5%)
 * @returns {JSX.Element}
 */
const SIIndexGauge: React.FC<{ 
    currentControlRate: number; 
    riskThreshold: number; 
}> = ({ currentControlRate, riskThreshold }) => {
    
    // O(1) 복잡도를 보장하며 상태를 결정합니다.
    const [gaugeState, setGaugeState] = useState<GaugeState>('clarity');

    useEffect(() => {
        // 현재 통제율이 임계치보다 낮으면 Chaos State로 전환됩니다.
        const isChaos = currentControlRate < riskThreshold;
        setGaugeState(isChaos ? 'chaos' : 'clarity');
    }, [currentControlRate, riskThreshold]);

    const gaugeColor = useMemo(() => {
        return gaugeState === 'clarity' ? '#7A9B74' : '#D9534F'; // Sage Green / Terracotta
    }, [gaugeState]);

    const handleTransition = () => {
        // 시뮬레이션: 외부 데이터 변화에 따른 상태 전환
        setGaugeState(prev => (prev === 'clarity' ? 'chaos' : 'clarity'));
    };

    return (
        <div 
            className="gauge-container" 
            style={{ 
                border: `2px solid ${gaugeColor}`, 
                transition: 'border-color 0.3s ease-in-out' 
            }}
        >
            <div className="gauge-display" style={{ backgroundColor: gaugeColor }}>
                {/* 게이지 내부 시각화 요소 (실제 구현 시 SVG 사용 권장) */}
                <div style={{ height: `${Math.max(0, currentControlRate * 100)}%`, width: '100%', transition: 'height 0.3s ease-out' }}></div>
            </div>
            <div className="gauge-info">
                <p>현재 통제율: {(currentControlRate * 100).toFixed(2)}%</p>
                <p className={gaugeState === 'chaos' ? 'error-text' : 'success-text'}>
                    상태: {gaugeState === 'clarity' ? '✅ 재정적 안정 (Clarity)' : '⚠️ 리스크 경고 (Chaos)'}
                </p>
                <button onClick={handleTransition} style={{ marginTop: '10px', padding: '5px 10px' }}>
                    상태 테스트 (Simulate Change)
                </button>
            </div>
        </div>
    );
};

export default SIIndexGauge;