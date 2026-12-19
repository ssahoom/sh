import React from 'react';

// Define the expected structure for the SI Index data
interface SIIndexData {
  siScore: number | null; // SI Index (0.0 to 1.0)
  riskLevel: 'Low' | 'Medium' | 'High' | null;
  isDataAvailable: boolean;
}

interface SIIndexVisualizationProps {
  data: SIIndexData;
}

/**
 * @description SI 지수와 위험도를 시각화하는 핵심 컴포넌트.
 * 데이터 기반의 통제감(Quantifiable Control)을 시각적으로 증명하며,
 * 모든 예외 상황(null, undefined)에서 안정성을 유지합니다.
 * @param data SI 지수 및 위험도 데이터
 */
const SIIndexVisualization: React.FC<SIIndexVisualizationProps> = ({ data }) => {
  // --- 🛡️ Guard Logic & Error Handling ---
  if (!data || !data.isDataAvailable) {
    return (
      <div style={styles.card}>
        <h3 style={styles.title}>데이터 로딩 중...</h3>
        <p style={styles.message}>정확한 재정 통제 시뮬레이션을 위해 데이터를 준비하고 있습니다. 잠시만 기다려주세요.</p>
      </div>
    );
  }

  // --- 📊 Core Visualization Logic ---
  const isHighRisk = data.riskLevel === 'High';
  const siScore = data.siScore ?? 0.0;

  // Dynamic styling based on risk level
  const riskColor = isHighRisk ? '#D32F2F' : '#4CAF50'; // Rust Red or Sage Green
  const glowColor = isHighRisk ? 'rgba(211, 47, 47, 0.3)' : 'rgba(76, 175, 80, 0.3)';

  // Determine the visual indicator style
  const indicatorStyle: React.CSSProperties = {
    width: `${Math.max(10, siScore * 100)}%`, // Ensure minimum visibility
    backgroundColor: riskColor,
    boxShadow: isHighRisk ? '0 0 15px rgba(211, 47, 47, 0.5)' : '0 0 15px rgba(76, 175, 80, 0.5)',
    transition: 'width 0.8s ease-in-out',
  };

  return (
    <div style={styles.card}>
      <h2 style={styles.title}>💰 당신의 재정 통제력 (SI 지수)</h2>
      <p style={styles.subText}>
        현재 상태: <span style={{ color: riskColor, fontWeight: 'bold' }}>{data.riskLevel}</span>
      </p>

      {/* SI Index Gauge/Slider Visualization */}
      <div style={styles.gaugeContainer}>
        <div style={styles.gaugeBackground}>
          {/* The progress bar representing the SI Score */}
          <div style={{ ...indicatorStyle, height: '100%' }}></div>
        </div>
        <div style={styles.scoreText}>{Math.round(siScore * 100)}%</div>
      </div>

      <div style={styles.legend}>
        <span style={{ color: '#4CAF50' }}>✅ 안정적 (0.7+)</span>
        <span style={{ color: '#37474F' }}>⚠️ 위험 구간 (0.3 - 0.7)</span>
        <span style={{ color: '#D32F2F' }}>❌ 위험 수준 (0.3 이하)</span>
      </div>
    </div>
  );
};

// --- 🎨 Styling based on Sage Green Glow Theme ---
const styles: { [key: string]: React.CSSProperties } = {
  card: {
    padding: '30px',
    borderRadius: '12px',
    boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)',
    backgroundColor: '#FFFFFF',
    borderLeft: '5px solid #4CAF50', // Sage Green Accent
    maxWidth: '600px',
    margin: '40px auto',
  },
  title: {
    fontSize: '1.8rem',
    color: '#1B5E20', // Deep Forest
    marginBottom: '10px',
  },
  subText: {
    fontSize: '1rem',
    marginBottom: '25px',
    color: '#37474F', // Slate Gray
  },
  gaugeContainer: {
    height: '30px',
    backgroundColor: '#E8F5E9', // Glow Light Background
    borderRadius: '15px',
    overflow: 'hidden',
    position: 'relative',
    marginBottom: '15px',
    border: '1px solid #A5D6A7',
  },
  gaugeBackground: {
    height: '100%',
    width: '100%',
    position: 'relative',
  },
  scoreText: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    fontWeight: 'bold',
    fontSize: '1.2rem',
    color: '#1B5E20',
  },
  legend: {
    display: 'flex',
    justifyContent: 'space-between',
    fontSize: '0.9rem',
    marginTop: '20px',
    paddingTop: '10px',
    borderTop: '1px dashed #E0E0E0',
  },
};

export default SIIndexVisualization;