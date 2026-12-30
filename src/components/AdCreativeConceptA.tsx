import React from 'react';
import SIIndexGauge from './SIIndexGauge';

// Design Spec: Soft Sage (#A9B69B), Deep Terracotta (#C8786B), Warm Beige (#F5EFE0)
// Concept A: The Clarity Index - 정량적 통제감 강조형
const AdCreativeConceptA: React.FC = () => {
  const CONTROL_RATE = 0.01; // 핵심 USP: 0.01% 예산 통제

  return (
    <div style={{
      fontFamily: 'Pretendard, sans-serif',
      display: 'flex',
      maxWidth: '1200px',
      margin: '40px auto',
      boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
      borderRadius: '15px',
      overflow: 'hidden',
      border: '1px solid #A9B69B',
    }}>
      {/* Left Panel: 1/3 Image (Cozy Interior) */}
      <div style={{
        flex: 1,
        minWidth: '30%',
        backgroundImage: 'url(placeholder_cozy_interior.jpg)', // Placeholder for Warm Beige interior image
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        color: '#F5EFE0', // Text color on image
        display: 'flex',
        alignItems: 'flex-end',
        padding: '30px',
        position: 'relative',
      }}>
        <div style={{
          backgroundColor: 'rgba(0,0,0,0.3)',
          padding: '10px',
          borderRadius: '5px',
        }}>
          <h2 style={{ margin: 0, color: '#F5EFE0', fontSize: '1.8rem' }}>
            예측 가능한 평온함.
          </h2>
          <p style={{ margin: '5px 0 0 0', color: '#A9B69B', fontSize: '1rem' }}>
            당신의 공간에 완벽한 안정감을 더합니다.
          </p>
        </div>
      </div>

      {/* Right Panel: 2/3 Information/Data */}
      <div style={{
        flex: 2,
        padding: '40px',
        backgroundColor: '#F5EFE0', // Warm Beige background
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
      }}>
        <div>
          <h1 style={{ color: '#A9B69B', fontSize: '2.5rem', marginBottom: '10px' }}>
            [SH] 인테리어 매칭 서비스
          </h1>
          <p style={{ fontSize: '1.1rem', color: '#333', marginBottom: '30px' }}>
            간단 인테리어 고민, 더 이상 불안해하지 마세요. 저희 서비스는 당신의 재정적 불안정성을 해결합니다.
          </p>

          {/* SI Index Gauge Component */}
          <SIIndexGauge controlPercentage={CONTROL_RATE} />

          <div style={{ borderLeft: '3px solid #C8786B', paddingLeft: '15px', marginBottom: '20px' }}>
            <h3 style={{ color: '#C8786B', fontSize: '1.4rem' }}>
              ✨ SH가 드리는 확신:
            </h3>
            <ul style={{ listStyleType: 'none', paddingLeft: 0 }}>
              <li style={{ marginBottom: '10px' }}>✅ 40~50대 주부의 라이프스타일 맞춤 인테리어 제안</li>
              <li style={{ marginBottom: '10px' }}>✅ 모든 예산 지출을 0.01% 범위 내에서 통제</li>
              <li style={{ marginBottom: '10px' }}>✅ 따뜻하고 정돈된 'Grounded Clarity' 디자인 적용</li>
            </ul>
          </div>
        </div>

        {/* CTA Button */}
        <div style={{ textAlign: 'right', marginTop: '30px' }}>
          <button
            style={{
              backgroundColor: '#C8786B', // Deep Terracotta CTA
              color: 'white',
              border: 'none',
              padding: '15px 30px',
              borderRadius: '8px',
              cursor: 'pointer',
              fontSize: '1.1rem',
              fontWeight: 'bold',
              transition: 'background-color 0.3s',
            }}
            onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#B56459'}
            onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#C8786B'}
          >
            내 공간의 평온함을 확인하세요 (무료 진단)
          </button>
        </div>
      </div>
    </div>
  );
};

export default AdCreativeConceptA;