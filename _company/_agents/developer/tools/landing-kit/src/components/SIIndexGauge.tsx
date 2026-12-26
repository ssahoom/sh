import React, { useState, useEffect, useCallback } from 'react';
import './SIIndexGauge.css';

// SH의 핵심 USP를 시각화하는 컴포넌트
// '예산 초과 확률 0.01% 통제' 상태를 시각적으로 표현
interface SIIndexGaugeProps {
  // 현재 통제 상태 (0.01% 통제 = Clarity, 이상 = Chaos)
  controlLevel: number; 
}

const SIIndexGauge: React.FC<SIIndexGaugeProps> = ({ controlLevel }) => {
  // 통제 레벨에 따라 색상과 상태를 결정합니다.
  // 1.001 미만: Clarity (Sage Green)
  // 1.01 이상: Chaos (Terracotta Red)
  const isClarity = controlLevel <= 1.001;
  const gaugeColor = isClarity ? '#8FBC8F' : '#D9534F'; // Sage Green / Terracotta Red
  const statusText = isClarity ? '✅ 완벽한 통제 (0.01% 이내)' : '⚠️ 재정적 불안 (예산 초과 위험)';

  // 시뮬레이션 데이터 로직 (P95 < 300ms 목표)
  // 실제 환경에서는 API 호출을 통해 실시간 데이터를 가져와야 합니다.
  const simulateData = useCallback(() => {
    // 시뮬레이션: 1.001을 중심으로 랜덤하게 변동하는 예산 초과 확률
    const randomFactor = 1.0 + (Math.random() - 0.5) * 0.03; // +/- 1.5% 변동
    return Math.max(0.99, randomFactor); // 최소 0.99 유지
  }, []);

  const [currentControlLevel, setCurrentControlLevel] = useState(1.001);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // 초기 데이터 로딩 시뮬레이션
    const timer = setTimeout(() => {
      setCurrentControlLevel(simulateData());
      setIsLoading(false);
    }, 300); // P95 < 300ms 지연 시간 목표 준수

    return () => clearTimeout(timer);
  }, [simulateData]);

  // 데이터 업데이트를 위한 핸들러 (실제 사용 시 사용자가 클릭했을 때)
  const handleUpdate = () => {
    setCurrentControlLevel(simulateData());
  };

  if (isLoading) {
    return <div className="gauge-container loading">Loading Data...</div>;
  }

  return (
    <div className="gauge-container">
      <div className={`gauge-indicator ${gaugeColor}`}>
        {/* 가상의 SI Index Gauge 시각화 요소 */}
        <div className="indicator-bar" style={{ width: `${Math.min(100, controlLevel * 100)}%` }} />
      </div>
      <div className="gauge-status">
        <p className="status-text">{statusText}</p>
        <p className="control-value">현재 통제율: {(currentControlLevel * 100).toFixed(2)}%</p>
      </div>
      <button className="update-button" onClick={handleUpdate}>
        데이터 갱신
      </button>
    </div>
  );
};

export default SIIndexGauge;