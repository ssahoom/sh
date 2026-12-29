import React from 'react';

// Design Specs Reference:
// Soft Mint (Clarity/Success): #90EE90
// Deep Navy (Chaos/Low): #000080
// Terracotta Red (Warning/Critical): #B84D33 (Custom based on request)
// Accent Yellow (Threshold): #FFD700

interface SIIndexGaugeProps {
  /** 예측 가능성 지수 (PI) 값 (0 ~ 100) */
  piValue: number;
  /** 게이지의 제목 */
  title: string;
}

/**
 * SI Index Gauge 컴포넌트
 * 복잡한 재정 데이터를 단순화된 PI 지수로 시각화하며, 상태 변화에 따라 동적인 컬러 피드백을 제공합니다.
 * 구조적 안정성 및 타입 안전성을 최우선으로 설계되었습니다.
 */
const SIIndexGauge: React.FC<SIIndexGaugeProps> = ({ piValue, title }) => {
  // 1. PI 값에 따른 상태 및 색상 결정 로직 (Structural Stability Focus)
  const getGaugeState = (value: number) => {
    if (value >= 90) {
      // Clarity Zone: Soft Mint (High Confidence)
      return { color: '#90EE90', label: '최고의 안정성 (Clarity)' };
    } else if (value >= 60) {
      // Warning Zone: Terracotta Red (Caution/Impending Chaos)
      return { color: '#B84D33', label: '주의 필요 (Warning)' };
    } else {
      // Chaos Zone: Deep Navy (Lack of Control)
      return { color: '#000080', label: '통제력 부족 (Chaos)' };
    }
  };

  const { color, label } = getGaugeState(Math.max(0, Math.min(100, piValue)));

  // 2. Gauge Ring 스타일 계산
  const gaugeStyle: React.CSSProperties = {
    // CSS 변수를 사용하여 게이지의 진행률을 동적으로 제어
    '--progress': `${Math.max(0, Math.min(100, piValue))}%`,
    // 핵심 색상 설정
    '--gauge-color': color,
    // 기본 색상 (배경 대비)
    '--base-color': '#e0e0e0', 
  };

  return (
    <div style={{ fontFamily: 'Pretendard, sans-serif', padding: '20px', border: '1px solid #ccc', borderRadius: '8px', maxWidth: '400px' }}>
      <h2 style={{ fontSize: '1.5rem', color: '#000' }}>{title}</h2>
      
      {/* Gauge Container */}
      <div style={{ 
        position: 'relative', 
        width: '250px', 
        height: '150px', 
        margin: '30px auto', 
        overflow: 'hidden' 
      }}>
        {/* Gauge Arc (The Ring) */}
        <div 
          style={{
            position: 'absolute',
            width: '100%',
            height: '100%',
            borderRadius: '125px 125px 0 0 / 100% 100% 0 0', // Semi-circle shape
            background: `conic-gradient(var(--gauge-color) var(--progress), var(--base-color) 0%)`,
            transition: 'background 0.6s ease-out', // Smooth visual feedback
            transform: 'rotate(0deg)' // Start at 0
          }}
        ></div>

        {/* Center Value Display */}
        <div style={{ 
          position: 'absolute', 
          top: '50%', 
          left: '50%', 
          transform: 'translate(-50%, -50%)',
          textAlign: 'center'
        }}>
          <span style={{ 
            fontSize: '3rem', 
            fontWeight: 'bold', 
            color: color // Dynamic color based on state
          }}>
            {piValue}%
          </span>
          <p style={{ fontSize: '0.9rem', color: '#555', marginTop: '5px' }}>
            {label}
          </p>
        </div>
      </div>

      {/* Footer Explanation */}
      <div style={{ textAlign: 'center', marginTop: '20px', fontSize: '0.85rem', color: '#666' }}>
        <p>
          *PI 지수는 고객의 '예측 가능성 지수'를 나타냅니다. 
          {piValue < 60 ? 'Chaos' : piValue < 90 ? 'Warning' : 'Clarity'} 상태를 반영합니다.
        </p>
      </div>
    </div>
  );
};

export default SIIndexGauge;