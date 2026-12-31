import React, { useState } from 'react';
import { useBudgetState, ColorTokens, GaugeState } from '../hooks/useBudgetState';

// SI Index Gauge 컴포넌트 (프로토타입)
interface SIIndexGaugeProps {
  siIndex: number; // 0.0 to 100.0
}

const SIIndexGauge: React.FC<SIIndexGaugeProps> = ({ siIndex }) => {
  // 훅을 사용하여 상태 및 색상 로직을 분리
  const { state, color } = useBudgetState(siIndex);

  // 시각화에 사용할 현재 색상
  const gaugeColor = color;

  // 상태별 타이포그래피 메시지 (권위적 타이포그래피 적용)
  const getStatusMessage = (gaugeState: GaugeState): string => {
    switch (gaugeState) {
      case 'Clarity':
        return '99% GUARANTEE'; // 통제감 강조
      case 'Warning':
        return 'ATTENTION: Budget Drift Detected';
      case 'Chaos':
        return 'CRITICAL: Budget Overrun Imminent'; // 재정적 불안 극대화
      default:
        return 'Analyzing...';
    }
  };

  return (
    <div style={styles.gaugeContainer}>
      {/* Gauge Visualization Area */}
      <div style={{ ...styles.gaugeArc, backgroundColor: ColorTokens.NeutralGray }}>
        {/* Index Fill (현재 SI Index에 비례하여 채워짐) */}
        <div
          style={{
            ...styles.gaugeFill,
            width: `${siIndex}%`,
            backgroundColor: gaugeColor,
          }}
        />
      </div>
      
      {/* Value Display */}
      <div style={styles.valueDisplay}>
        <span style={styles.valueText}>{siIndex.toFixed(2)}%</span>
      </div>

      {/* Status Message (권위적 타이포그래피) */}
      <div style={{ ...styles.statusText, color: gaugeColor }}>
        {getStatusMessage(state)}
      </div>
    </div>
  );
};

// --- 스타일링 (간결한 CSS-in-JS 프로토타입용) ---
const styles: { [key: string]: React.CSSProperties } = {
  gaugeContainer: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    width: '300px',
    margin: '50px auto',
    textAlign: 'center',
    fontFamily: 'Pretendard, sans-serif',
  },
  gaugeArc: {
    width: '100%',
    height: '100px',
    borderRadius: '50px',
    position: 'relative',
    overflow: 'hidden',
    border: '2px solid #ccc',
  },
  gaugeFill: {
    height: '100%',
    width: '0%', // 동적으로 변경됨
    transition: 'width 1s ease-in-out', // 부드러운 전환 애니메이션
  },
  valueDisplay: {
    marginTop: '20px',
    fontSize: '3rem',
    fontWeight: 'bold',
    color: ColorTokens.NeutralGray,
  },
  statusText: {
    marginTop: '10px',
    fontSize: '1.2rem',
    fontWeight: '900', // Extremely Bold
    letterSpacing: '1px', // All Caps 강조
  },
};

export default SIIndexGauge;