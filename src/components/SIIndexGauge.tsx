import React from 'react';

// 디자인 시스템 상수
const COLORS = {
  CHAOS_RED: '#C2384A', // 불안, 위험 상태
  WARM_BEIGE: '#E8D8C2', // 통제, 안정 상태
  CRISIS_RED: '#990000', // 극한의 위기 상태 (SI Index < 0.001)
};

interface SIIndexGaugeProps {
  /** 현재 SI Index 값 (예: 예산 준수율) */
  siIndexValue: number;
  /** Gauge의 최대값 (기준점) */
  maxValue?: number;
}

/**
 * SI Index Gauge 컴포넌트: 정량적 통제감을 시각적으로 표현
 * Value 1.00이 핵심 안정점(Warm Beige)이며, 이탈 시 Chaos Red로 전환됩니다.
 */
const SIIndexGauge: React.FC<SIIndexGaugeProps> = ({ siIndexValue, maxValue = 1.0 }) => {
  
  // 1. 상태 및 색상 결정 로직 (핵심 안정성 검증)
  let statusColor = COLORS.WARM_BEIGE;
  let animationClass = 'gauge-stable';

  if (siIndexValue < 1.0) {
    // 통제 영역 이탈: Chaos Red 전환 (불안 유발)
    statusColor = COLORS.CHAOS_RED;
    animationClass = 'gauge-unstable';
  } else if (siIndexValue <= 0.001) {
    // 극한값 시나리오: Crisis 상태 강제 정의
    statusColor = COLORS.CRISIS_RED;
    animationClass = 'gauge-crisis';
  } else if (siIndexValue > maxValue) {
    // 과도한 통제 (옵션: 너무 안정적이거나 예산을 초과하는 상황)
    statusColor = COLORS.WARM_BEIGE;
    animationClass = 'gauge-stable';
  }

  // 2. 시각적 표현 (Gauge 바)
  const gaugeWidth = Math.min(100, Math.max(0, (siIndexValue / maxValue) * 100));

  return (
    <div className={`gauge-container ${animationClass}`}>
      <div className="gauge-label">SI Index</div>
      <div className="gauge-wrapper">
        {/* Gauge 바: 상태 색상 및 크기 반영 */}
        <div 
          className="gauge-bar" 
          style={{ width: `${gaugeWidth}%`, backgroundColor: statusColor }}
          role="progressbar"
          aria-valuenow={siIndexValue * 100}
          aria-valuemin="0"
          aria-valuemax={maxValue * 100}
        ></div>
      </div>
      <div className="gauge-value-display">
        {siIndexValue.toFixed(3)}
      </div>
    </div>
  );
};

export default SIIndexGauge;