/**
 * @fileoverview SI Index Gauge Component
 * @description 재정적 불확실성(Chaos)을 정량적 통제감(Clarity)으로 전환하는 핵심 지표 시각화 컴포넌트.
 * @module SIIndexGauge
 */
import React from 'react';

// Design Specification Constants
const COLORS = {
    CLARITY: '#4CAF50',     // Grounded Sage (안정/통제)
    CHAOS: '#E97451',       // Muted Terracotta (경고/불안)
    NEUTRAL_BASE: '#F7F7F2',// Soft Cream (배경)
    TEXT_DETAIL: '#333333', // Deep Charcoal (텍스트)
};

// State Definitions based on Design Brief
type GaugeStatus = 'Clarity' | 'Caution' | 'Chaos';

interface SIIndexGaugeProps {
    /**
     * 현재 지표 값 (예: 최종 지출 비율). 1.01이 통제 상태의 기준점입니다.
     * @type {number}
     */
    ratio: number;
    /**
     * 지표 단위 (예: 'Ratio', '%').
     * @type {string}
     */
    unit: string;
}

/**
 * Ratio를 기반으로 현재 재정 상태를 판단합니다.
 * 1.01 이하: 통제 (Clarity)
 * 1.01 ~ 1.2: 주의 (Caution)
 * 1.2 초과: 불안 (Chaos)
 * @param {number} value - 현재 비율 값
 * @returns {GaugeStatus} 현재 상태
 */
const getGaugeStatus = (value: number): GaugeStatus => {
    if (value <= 1.01) {
        return 'Clarity';
    } else if (value <= 1.2) {
        return 'Caution';
    } else {
        return 'Chaos';
    }
};

/**
 * SI Index Gauge 컴포넌트
 * @param {SIIndexGaugeProps} props
 * @returns {JSX.Element}
 */
const SIIndexGauge: React.FC<SIIndexGaugeProps> = ({ ratio, unit }) => {
    const status = getGaugeStatus(ratio);
    
    // Status-based dynamic styling
    const statusStyles = {
        Clarity: { color: COLORS.CLARITY, label: '통제됨 (Clarity)' },
        Caution: { color: COLORS.CHAOS, label: '주의 필요 (Caution)' },
        Chaos: { color: COLORS.CHAOS, label: '재정적 불안 (Chaos)' },
    };
    
    const theme = statusStyles[status];
    
    return (
        <div style={{ 
            backgroundColor: COLORS.NEUTRAL_BASE, 
            padding: '30px', 
            borderRadius: '12px', 
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.05)',
            fontFamily: 'Pretendard, sans-serif' 
        }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h3 style={{ color: COLORS.TEXT_DETAIL, fontSize: '18px', fontWeight: '500' }}>
                    최종 지출 비율
                </h3>
                <span style={{ 
                    fontSize: '14px', 
                    color: theme.color, 
                    fontWeight: '700' 
                }}>
                    {theme.label}
                </span>
            </div>
            
            {/* Index Value Display */}
            <div style={{ margin: '20px 0' }}>
                <span 
                    style={{ 
                        fontSize: '64px', // Index Value Size
                        fontWeight: '700', 
                        color: theme.color,
                        display: 'block'
                    }}
                >
                    {ratio.toFixed(2)}
                </span>
                <span 
                    style={{ 
                        fontSize: '24px', 
                        fontWeight: '500', 
                        color: COLORS.TEXT_DETAIL 
                    }}
                >
                    {unit}
                </span>
            </div>
            
            {/* Core Message/Narrative */}
            <p style={{ 
                fontSize: '16px', 
                color: COLORS.TEXT_DETAIL, 
                borderTop: `2px solid ${theme.color}40`, // Light border for separation
                paddingTop: '15px'
            }}>
                {status === 'Clarity' 
                    ? '✅ 예산 통제 상태입니다. 1.01% 오차율 이하로 안정적인 재무 구조를 유지하고 있습니다.'
                    : status === 'Caution'
                    ? '⚠️ 예산 초과가 감지되었습니다. 계획 대비 재정적 주의가 필요합니다.'
                    : '🚨 재정적 불안 상태입니다. 즉시 예산 및 지출 관리가 필요합니다.'
                }
            </p>
        </div>
    );
};

export default SIIndexGauge;