import React, { useState, useEffect } from 'react';

// --- TYPES ---
interface SIIndexData {
  budgetEstimate: number; // 견적 금액
  actualCost: number;    // 실제 지출 금액
  lastUpdated: Date;
}

interface SIIndexState {
  ratio: number; // actualCost / budgetEstimate
  status: 'Chaos' | 'Clarity';
}

// --- CONSTANTS (Grounded Clarity Design) ---
const CLARITY_THRESHOLD = 1.01;
const CHAOS_THRESHOLD = 1.2;
const COLORS = {
  clarity: '#38a169', // Sage Green
  chaos: '#e53e3e',   // Terracotta Red (for contrast)
  text: '#2d3748',
};

/**
 * @description SI Index Gauge 컴포넌트. 재정적 불안(Chaos)에서 정량적 통제감(Clarity)으로 전환되는 시각화를 담당합니다.
 * @param data - SI Index 데이터
 * @returns React.ReactElement
 */
const SIIndexGauge: React.FC<{ data: SIIndexData }> = ({ data }) => {
  const [indexState, setIndexState] = useState<SIIndexState>({
    ratio: 1,
    status: 'Clarity',
  });

  // Core Logic: Ratio Calculation and Status Determination
  useEffect(() => {
    if (data.budgetEstimate <= 0) {
      setIndexState({ ratio: 0, status: 'Chaos' });
      return;
    }

    const calculatedRatio = data.actualCost / data.budgetEstimate;
    let newStatus: 'Chaos' | 'Clarity' = 'Clarity';

    if (calculatedRatio > CHAOS_THRESHOLD) {
      newStatus = 'Chaos';
    } else if (calculatedRatio > CLARITY_THRESHOLD) {
      // Warning state, but still leaning towards Chaos if over 1.01
      newStatus = 'Chaos';
    }
    
    setIndexState({ ratio: calculatedRatio, status: newStatus });
  }, [data]);

  // Helper function for visualization (Circular Gauge representation)
  const renderGauge = () => {
    const { ratio, status } = indexState;
    const percentage = Math.min(ratio * 100, 200); // Max visualization at 200%
    const color = status === 'Clarity' ? COLORS.clarity : COLORS.chaos;

    return (
      <div style={{
        position: 'relative',
        width: '200px',
        height: '200px',
        borderRadius: '50%',
        border: '10px solid #cbd5e0',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
      }}>
        {/* Background Arc (Chaos State) */}
        <svg width="100%" height="100%" viewBox="0 0 200 200" style={{ position: 'absolute' }}>
          <path
            d="M 10 150 A 100 100 0 0 1 190 150"
            fill="none"
            stroke="#cbd5e0"
            strokeWidth="15"
          />
        </svg>
        
        {/* Foreground Arc (Current Ratio Visualization) */}
        <svg width="100%" height="100%" viewBox="0 0 200 200" style={{ position: 'absolute' }}>
          <path
            d="M 10 150 A 100 100 0 0 1 190 150"
            fill="none"
            stroke={color}
            strokeWidth="15"
            strokeDasharray={`${percentage} ${200 - percentage}`}
            strokeLinecap="round"
            transform="rotate(-90 100 100)"
          />
        </svg>

        {/* Text Overlay */}
        <div style={{ position: 'relative', textAlign: 'center' }}>
          <h2 style={{ color: color, fontSize: '36px', fontWeight: 'bold' }}>
            {ratio.toFixed(2)}x
          </h2>
          <p style={{ color: COLORS.text, fontSize: '16px' }}>
            {status === 'Clarity' ? '통제 상태 (✅)' : '불안 상태 (⚠️)'}
          </p>
        </div>
      </div>
    );
  };

  return (
    <div style={{ padding: '20px', border: '1px solid #e2e8f0', borderRadius: '8px', textAlign: 'center' }}>
      <h3 style={{ marginBottom: '15px', color: COLORS.text }}>
        SI Index Gauge: 예산 통제율 ({data.lastUpdated.toLocaleDateString()})
      </h3>
      {renderGauge()}
      <div style={{ marginTop: '20px', fontSize: '14px', color: COLORS.text }}>
        <p>견적 대비 실제 지출 비율: {indexState.ratio.toFixed(2)}</p>
        <p style={{ fontWeight: 'bold', color: indexState.status === 'Clarity' ? COLORS.clarity : COLORS.chaos }}>
          {indexState.status === 'Clarity' ? '✨ 1.01% 예산 통제 보장 달성' : '🚨 1.01% 초과, 통제 필요'}
        </p>
      </div>
    </div>
  );
};

export default SIIndexGauge;