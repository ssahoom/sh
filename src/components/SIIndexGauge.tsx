import React, { useState, useMemo, useEffect } from 'react';

// --- 디자인 상수 (QA_SIIndexGauge_Final_Design_Brief.md 기반) ---
// Sage Green (Clarity / 안정 상태): #4CAF50
// Terracotta (Chaos / 위험 상태): #E97451
const CLARITY_COLOR = '#4CAF50';
const CHAOS_COLOR = '#E97451';
const TOLERANCE = 0.0101; // 1.01% 통제율
const CHAOS_THRESHOLD = 5.0; // 5% 이상 이탈 시 Chaos State 진입

interface SIIndexGaugeProps {
  /** 현재 예산 사용률 (0.0 ~ 1.0 사이의 값) */
  currentUsage: number;
  /** 전체 예산 범위 (최대치) */
  maxBudget: number;
}

/**
 * SI Index Gauge 컴포넌트: 1.01% 예산 통제율 기반의 재정적 안정감 시각화.
 * Chaos State 진입 시 색상 전환 및 경고 시각화가 핵심.
 * @param {SIIndexGaugeProps} props
 */
const SIIndexGauge: React.FC<SIIndexGaugeProps> = ({ currentUsage, maxBudget }) => {
  
  // 현재 상태 로직: Chaos State 경계 조건(5% 이상 이탈) 검증
  const { state, isChaos } = useMemo(() => {
    // 예산 사용률 대비 오차율 계산 (간단화된 로직, 실제로는 더 복잡한 재정 모델링 필요)
    // 가정: 현재 사용률이 maxBudget 대비 5% 이상 벗어났을 때 Chaos 발생
    const deviation = Math.abs(currentUsage * 100 - maxBudget * 100);
    
    const newState = deviation > CHAOS_THRESHOLD ? 'Chaos' : 'Clarity';
    
    return {
      state: newState,
      isChaos: newState === 'Chaos',
    };
  }, [currentUsage, maxBudget]);

  // 애니메이션을 위한 색상 상태 관리
  const [currentColor, setCurrentColor] = useState(CLARITY_COLOR);

  // 상태 변화 감지 및 색상 전환 (부드러운 Transition 구현)
  useEffect(() => {
    const targetColor = isChaos ? CHAOS_COLOR : CLARITY_COLOR;
    setCurrentColor(targetColor);
  }, [isChaos]);

  // 게이지 진행률 계산
  const progressPercentage = Math.min(100, (currentUsage / maxBudget) * 100);

  // CSS Transition 스타일링을 위한 동적 스타일 생성
  const gaugeStyle: React.CSSProperties = {
    width: `${progressPercentage}%`,
    backgroundColor: currentColor,
    transition: 'width 0.5s ease-out, background-color 0.5s ease-in-out', // P95 < 300ms 만족 목표
  };

  return (
    <div style={styles.container}>
      <div style={styles.title}>
        SI Index Gauge: 재정적 통제감 ({state})
      </div>
      <div style={styles.gaugeWrapper}>
        <div style={styles.gaugeBackground}>
          {/* 진행률이 표시되는 핵심 게이지 */}
          <div style={{ ...styles.gaugeFill, ...gaugeStyle }}></div>
        </div>
        <div style={styles.percentageText}>{Math.round(progressPercentage)}%</div>
      </div>
      {isChaos && (
        <div style={styles.chaosWarning}>
          ⚠️ 경고: 예산 오차율이 허용 범위(5%)를 초과했습니다. 즉시 검토가 필요합니다.
        </div>
      )}
    </div>
  );
};

const styles: { [key: string]: React.CSSProperties } = {
  container: {
    padding: '20px',
    borderRadius: '8px',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
    fontFamily: 'Arial, sans-serif',
    textAlign: 'center',
    border: '1px solid #ddd',
    backgroundColor: '#f9f9f9',
  },
  title: {
    fontSize: '1.5rem',
    marginBottom: '20px',
    fontWeight: 'bold',
    color: '#333',
  },
  gaugeWrapper: {
    width: '80%',
    height: '40px',
    margin: '0 auto 20px auto',
    borderRadius: '20px',
    overflow: 'hidden',
    position: 'relative',
    backgroundColor: '#e0e0e0',
    boxShadow: 'inset 0 0 10px rgba(0, 0, 0, 0.1)',
  },
  gaugeBackground: {
    width: '100%',
    height: '100%',
    position: 'relative',
  },
  gaugeFill: {
    height: '100%',
    width: '0%', // 초기값
    borderRadius: '20px 0 0 20px',
    transition: 'all 0.5s ease-out', // 애니메이션
  },
  percentageText: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    fontSize: '1.2rem',
    fontWeight: 'bold',
    color: '#333',
  },
  chaosWarning: {
    marginTop: '15px',
    padding: '10px',
    backgroundColor: '#FFDDDD',
    color: CHAOS_COLOR,
    border: '1px solid CHAOS_COLOR',
    borderRadius: '4px',
    fontWeight: 'bold',
    animation: 'pulse 1s infinite', // 위험 상태 시각적 강조
  }
};

export default SIIndexGauge;