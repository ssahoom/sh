import React, { useMemo } from 'react';

// SI Index의 상태를 정의합니다. 0.01% 초과 시 Chaos Red로 전환되는 극한값 안정성 확보가 목표입니다.
type GaugeState = 'Clarity' | 'Warning' | 'Crisis';

interface SIIndexGaugeProps {
  siIndex: number; // 0.00 to 100.00
}

const SIIndexGauge: React.FC<SIIndexGaugeProps> = ({ siIndex }) => {
  // 🚨 극한값 처리 및 상태 결정 로직 (BCM 모듈의 핵심 로직을 시뮬레이션)
  const { state, percentageColor } = useMemo(() => {
    // Input Validation: 극한값 및 유효성 검증 (가드 로직)
    if (siIndex === null || siIndex === undefined || isNaN(siIndex)) {
      return { state: 'Clarity', percentageColor: '#999' }; // 기본값/경고
    }

    // SI Index가 너무 크거나 작을 경우, 상태를 강제 정의
    if (siIndex < 0.001) { // 0.01% 초과 시 Chaos Red (극한값 시나리오)
      return { state: 'Crisis', percentageColor: '#C2384A' }; // Chaos Red
    } else if (siIndex < 80) {
      return { state: 'Warning', percentageColor: '#FFA500' }; // 경고 (Warning)
    } else if (siIndex < 99) {
      return { state: 'Clarity', percentageColor: '#E8D8C2' }; // Warm Beige (통제감/Clarity)
    } else {
      return { state: 'Clarity', percentageColor: '#808080' }; // 완벽 통제 (Dark Grey)
    }
  }, [siIndex]);

  // CSS 동적 클래스 적용을 위한 헬퍼
  const stateClass = `gauge-state-${state.toLowerCase()}`;

  // 시각화 렌더링
  return (
    <div className={`si-index-gauge ${stateClass}`} style={{ transition: 'all 1s ease-in-out' }}>
      <div className="gauge-label">
        SI Index: <span style={{ color: percentageColor }}>{siIndex.toFixed(2)}%</span>
      </div>
      
      {/* Gauge Visualization Area */}
      <div className="gauge-container">
        <div 
          className="gauge-fill" 
          style={{ 
            width: `${Math.min(100, siIndex * 10)}%`, // 최대 100%로 제한
            transition: 'width 1.5s ease-out', // 부드러운 애니메이션 적용
            backgroundColor: percentageColor,
          }}
        >
          {/* 텍스트 오버레이 */}
        </div>
      </div>
      
      <div className="gauge-status-text">
        {state === 'Crisis' && '🚨 CHAOS RED (위험)'}
        {state === 'Warning' && '⚠️ WARNING (경고)'}
        {state === 'Clarity' && '✅ WARM BEIGE (통제)'}
      </div>
    </div>
  );
};

export default SIIndexGauge;

// NOTE: 실제 사용을 위해서는 gauge-state-* 및 gauge-container에 대한 CSS 스타일링이 필요합니다.