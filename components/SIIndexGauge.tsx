import React, { useMemo } from 'react';
import './SIIndexGauge.css';

// --- Type Definition (TypeScript 엄격 적용) ---
type GaugeState = 'chaos' | 'warning' | 'clarity';

interface SIIndexGaugeProps {
  /** 예산 편차율 R = |C - B| / B. 이 값을 기반으로 상태를 판별합니다. */
  deviationRateR: number;
}

/**
 * SI Index Gauge 컴포넌트: 예산 통제율을 시각화합니다.
 * R > 1.5% (Chaos) -> R <= 0.01% (Clarity)
 * @param {SIIndexGaugeProps} props
 */
const SIIndexGauge: React.FC<SIIndexGaugeProps> = ({ deviationRateR }) => {
  
  // --- 🔧 상태 판별 로직 (SRP 준수) ---
  const gaugeState: GaugeState = useMemo(() => {
    if (deviationRateR > 1.5) {
      return 'chaos'; // R > 1.5%
    } else if (deviationRateR <= 0.01) {
      return 'clarity'; // R <= 0.01%
    } else {
      return 'warning'; // 0.01% < R <= 1.5%
    }
  }, [deviationRateR]);

  // --- 🎨 스타일 및 애니메이션 적용 ---
  const stateClassName = `gauge-container ${gaugeState}`;

  // Chaos 상태일 경우, Jitter 애니메이션이 CSS에 의해 자동 적용됩니다.
  return (
    <div className={stateClassName}>
      <div className="gauge-bar" style={{ 
          // 편차율에 따라 게이지 바 너비 동적으로 조정 (예시)
          width: `${deviationRateR * 100}%` 
      }}></div>
      
      <div className="gauge-display">
        <div className="gauge-value">{deviationRateR.toFixed(2)}%</div>
        <div className="gauge-status">
          {gaugeState === 'chaos' && '🚨 재정적 불안정 (Chaos)'}
          {gaugeState === 'warning' && '⚠️ 관찰 필요 (Warning)'}
          {gaugeState === 'clarity' && '✅ 정량적 통제 (Clarity)'}
        </div>
      </div>
      <p className="gauge-metric">SI Index Value</p>
    </div>
  );
};

export default SIIndexGauge;