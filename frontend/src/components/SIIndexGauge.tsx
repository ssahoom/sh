import React, { useState, useEffect } from 'react';
import './SIIndexGauge.css';

/**
 * @typedef {'chaos' | 'clarity'} GaugeState
 */

/**
 * SI Index Gauge Component
 * 핵심 가치: 재정적 불안정(Chaos)을 정량적 통제감(Clarity)으로 전환하는 시각적 증명.
 * @param {object} props
 * @param {number} props.complianceRate - 현재 예산 준수율 (0.0 to 1.0)
 * @param {GaugeState} [props.initialState='chaos'] - 초기 상태 (Chaos 또는 Clarity)
 */
const SIIndexGauge: React.FC<{ complianceRate: number; initialState?: 'chaos' | 'clarity' }> = ({ complianceRate, initialState = 'chaos' }) => {
    const [state, setState] = useState<GaugeState>(initialState);
    const [isTransitioning, setIsTransitioning] = useState(false);

    // 99% 준수율이 달성되면 Clarity 상태로 전환하는 로직
    useEffect(() => {
        if (complianceRate >= 0.99 && state === 'chaos') {
            // Transitioning 상태를 거치며 부드럽게 상태 변화 유도
            setIsTransitioning(true);
            const timer = setTimeout(() => {
                setState('clarity');
                setIsTransitioning(false);
                console.log("✅ SI Index Gauge: Chaos -> Clarity 전환 완료. 99% 준수율 달성.");
            }, 1500); // 1.5초 애니메이션 시간
            return () => clearTimeout(timer);
        }
    }, [complianceRate, state]);

    // 상태에 따른 색상 결정 (Clarity Beige 및 Chaos Red)
    const gaugeColor = state === 'clarity' ? '#E0D8C8' : '#C0392B'; // Clarity Beige / Chaos Red
    const labelText = state === 'clarity' ? '통제감 (Clarity)' : '불안정 (Chaos)';

    return (
        <div className={`si-index-gauge ${state}`}>
            <div className="gauge-display" style={{ backgroundColor: gaugeColor }}>
                {/* 시각적 증명: 99% 준수율 텍스트를 강조 */}
                <div className="gauge-value">
                    {complianceRate >= 0.99 ? '99.0%' : `${Math.round(complianceRate * 100)}%`}
                    <span className="label">예산 준수율</span>
                </div>
            </div>
            <div className="gauge-status">
                <span className="status-label">{labelText}</span>
                {isTransitioning && <span className="transition-indicator">🔄 전환 중...</span>}
            </div>
        </div>
    );
};

export default SIIndexGauge;