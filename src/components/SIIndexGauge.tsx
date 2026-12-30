import React from 'react';

// Design Spec: Soft Sage (#A9B69B), Deep Terracotta (#C8786B), Warm Beige (#F5EFE0)
interface SIIndexGaugeProps {
  controlPercentage: number; // 0.01% 통제율 시뮬레이션
}

/**
 * SI Index Gauge: 예산 통제율을 시각적으로 표현하는 핵심 컴포넌트.
 * '0.01% 통제'의 정량적 확신을 Grounded Clarity 톤앤매너로 구현합니다.
 */
const SIIndexGauge: React.FC<SIIndexGaugeProps> = ({ controlPercentage }) => {
  // Gauge 시각화 로직 (간단화된 원형/바 형태 시뮬레이션)
  const gaugeColor = controlPercentage < 1 ? '#C8786B' : '#A9B69B'; // 0.01%는 Terracotta 강조
  const gaugeBg = '#EFEFE0'; // Warm Beige 기반 배경

  return (
    <div style={{
      fontFamily: 'Pretendard, sans-serif',
      backgroundColor: gaugeBg,
      padding: '20px',
      borderRadius: '10px',
      textAlign: 'center',
      boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
      border: '1px solid #A9B69B',
      margin: '20px 0',
    }}>
      <h3 style={{ color: '#A9B69B', fontSize: '1.5rem', marginBottom: '10px' }}>
        예측 가능한 평온함 (Predictable Serenity)
      </h3>
      <div style={{
        width: '200px',
        height: '100px',
        borderRadius: '50px',
        border: '5px solid #A9B69B',
        position: 'relative',
        margin: '0 auto 15px',
        overflow: 'hidden',
      }}>
        {/* Gauge Visualization - simulating the 0.01% control */}
        <div
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            width: '100%',
            height: `${controlPercentage * 5}px`, // 0.01%는 매우 작은 높이로 표현
            background: `linear-gradient(to top, ${gaugeColor}, #F5EFE0)`,
            transition: 'height 1s ease-out',
          }}
        />
      </div>
      <p style={{ color: '#C8786B', fontWeight: 'bold', fontSize: '2rem' }}>
        {controlPercentage.toFixed(2)}% 통제
      </p>
      <p style={{ fontSize: '0.9rem', color: '#A9B69B' }}>
        예산 초과 위험을 0.01% 수준으로 관리합니다.
      </p>
    </div>
  );
};

export default SIIndexGauge;