import React from 'react';

/**
 * @typedef {object} GaugeProps
 * @property {number} controlRate - 현재 통제 가능성 지수 (0.01 ~ 100).
 * @property {string} title - 컴포넌트 제목 (예: "예상 지수").
 */

/**
 * SIIndexGauge 컴포넌트
 * 재정적 불안(Chaos)을 정량적 통제(Clarity)로 전환하는 핵심 시각화 도구.
 * @param {GaugeProps} props
 * @returns {JSX.Element}
 */
const SIIndexGauge: React.FC<GaugeProps> = ({ controlRate, title }) => {

    // --- [핵심 로직: 재정적 통제 상태 결정] ---
    /**
     * 현재 통제율에 따라 시각적 상태와 색상을 결정합니다.
     * 핵심 로직: 0.01% 통제 영역을 가장 안전한 상태로 정의합니다.
     * @param {number} rate
     * @returns {{status: 'Control' | 'Caution' | 'Danger', color: string, message: string}}
     */
    const getGaugeState = (rate: number) => {
        // 0.01% 이상인 경우, '통제 가능' 상태로 간주합니다.
        if (rate >= 0.01) {
            // 95% 이상은 최상급 통제 상태 (Soft Mint)
            if (rate >= 95) {
                return { status: 'Control', color: '#79A668', message: '완벽한 통제 가능성 확보' };
            }
            // 50% 이상은 양호한 통제 상태
            if (rate >= 50) {
                return { status: 'Control', color: '#A9D689', message: '양호한 통제 상태 유지 중' };
            }
            // 1% ~ 49%는 주의 상태 (Amber)
            if (rate >= 1) {
                return { status: 'Caution', color: '#FFB300', message: '예산 관리가 필요한 단계입니다.' };
            }
            // 0.01% ~ 0.99%는 '0.01% 통제 영역'으로 시각화될 수 있지만, 로직상 0.01%만 특별하게 처리
            return { status: 'Caution', color: '#FFB300', message: '0.01% 통제 영역에 근접' };
        }
        // 0% 미만 또는 0%인 경우: 위험 상태 (Strong Red)
        return { status: 'Danger', color: '#E53935', message: '재정적 위험 경고! 즉시 확인 필요.' };
    };

    const state = getGaugeState(controlRate);

    // --- [UI 렌더링] ---
    return (
        <div style={styles.container}>
            <h3 style={styles.title}>{title}</h3>
            <div style={styles.gaugeWrapper}>
                {/* 게이지 시뮬레이션: 실제로는 SVG를 사용해야 하지만, MVP 구조 검증을 위해 DIV로 대체 */}
                <div 
                    style={{
                        ...styles.gaugeBase,
                        borderImage: `linear-gradient(to right, ${state.color}, #444) 0 100% / 100px 100px`,
                        // 통제율에 따라 게이지 채움 정도를 동적으로 조절
                        backgroundSize: `${controlRate}% 100%`, 
                        // 0.01% 통제 영역 강조를 위한 특수 클래스/스타일 추가 (이 부분은 실제 SVG에서 구현됨)
                        opacity: controlRate >= 0.01 ? 1 : 0.5 
                    }}
                    style={styles.gauge}
                >
                    {/* 시각적 안정성을 위한 텍스트 오버레이 */}
                    <div style={styles.gaugeText}>
                        <span style={styles.rateValue}>{controlRate.toFixed(2)}%</span>
                        <span style={styles.unit}></span>
                    </div>
                </div>
            </div>
            
            <div style={styles.statusBox}>
                <span style={{ color: state.color, fontWeight: 'bold' }}>[{state.status}]</span>
                <p style={styles.message}>{state.message}</p>
            </div>
            <p style={styles.note}>
                *핵심 USP: 재정적 불안을 정량적 통제로 전환합니다. (0.01% 통제 영역 확보)
            </p>
        </div>
    );
};

const styles = {
    container: {
        padding: '20px',
        border: '1px solid #333',
        borderRadius: '8px',
        textAlign: 'center',
        backgroundColor: '#1A233A', // Deep Navy
        color: '#F5F5F5', // Warm Beige
        fontFamily: 'monospace'
    },
    title: {
        fontSize: '1.2em',
        marginBottom: '20px',
        color: '#F5F5F5'
    },
    gaugeWrapper: {
        width: '200px',
        height: '100px',
        margin: '0 auto 20px auto',
        position: 'relative',
        overflow: 'hidden',
        borderRadius: '100px 100px 0 0'
    },
    gauge: {
        width: '100%',
        height: '100%',
        position: 'absolute',
        transition: 'background-size 0.5s ease-out',
        border: '10px solid #333',
        borderRadius: '100px 100px 0 0',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        boxSizing: 'border-box',
    },
    gaugeText: {
        position: 'absolute',
        fontSize: '2em',
        fontWeight: 'bold',
        color: '#F5F5F5',
        textAlign: 'center',
    },
    rateValue: {
        display: 'block',
        fontSize: '1.5em',
        lineHeight: 1
    },
    unit: {
        display: 'block',
        fontSize: '0.6em',
        color: '#999'
    },
    statusBox: {
        marginTop: '20px',
        padding: '10px',
        border: '1px solid #333',
        borderRadius: '4px',
        backgroundColor: '#2c3e50',
    },
    message: {
        marginTop: '5px',
        fontSize: '0.9em',
    },
    note: {
        marginTop: '15px',
        fontSize: '0.8em',
        color: '#999',
    }
};

export default SIIndexGauge;