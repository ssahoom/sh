// SIIndexGauge.tsx
import React, { useState, useMemo } from 'react';

// --- 상수 정의: FSD V2.0 기반 ---
// Chaos State: R > 0.5% (엄격 정의에 따라 1.5% 이상을 초기 Chaos로 정의할 수도 있지만, 여기서는 핵심 경쟁 우위인 0.01%를 중심으로 상태를 정의합니다.)
const CLARITY_THRESHOLD = 0.01; // R <= 0.01%
const CHAOS_THRESHOLD = 0.5; // R > 0.5%
const ANIMATION_DURATION_MS = 1200; // 1.2초

// 색상 정의 (Chaos -> Clarity)
const COLORS = {
  chaos: '#B33A2D', // Terracotta Red (불안정성)
  clarity: '#74A86D', // Sage Green (통제감)
};

// 타입 정의
interface SIIndexGaugeProps {
  // 예산 사용 편차율 (R). R = |C - B| / B
  budgetDeviationRatio: number; 
}

/**
 * @description SI Index Gauge 컴포넌트: 예산 편차율을 시각적으로 Chaos -> Clarity로 전환하여 표시합니다.
 * P95 < 300ms 목표를 충족하도록 순수 로직을 최적화합니다.
 */
const SIIndexGauge: React.FC<SIIndexGaugeProps> = ({ budgetDeviationRatio }) => {
  
  // 1. 핵심 상태 로직 (순수 함수)
  const { currentState, isChaos } = useMemo(() => {
    let status: 'Chaos' | 'Clarity' = 'Chaos';
    
    // 엣지 케이스 처리: 편차율이 유효한지 먼저 확인
    if (budgetDeviationRatio < 0) {
        // 데이터 오류 시 안전하게 Chaos 상태 유지
        return { status: 'Chaos', isChaos: true }; 
    }

    // FSD 기반 상태 정의 (R <= 0.01%는 최적 상태)
    if (budgetDeviationRatio <= CLARITY_THRESHOLD) {
      status = 'Clarity';
    } else if (budgetDeviationRatio <= CHAOS_THRESHOLD) {
      status = 'Warning'; // 경고 영역 (통제 가능하지만 최적 아님)
    } else {
      status = 'Chaos'; // 불안정 영역
    }

    return { status, isChaos: status === 'Chaos' };
  }, [budgetDeviationRatio]);

  // 2. 시각적 상태 결정 (애니메이션 적용)
  const gaugeColor = isChaos ? COLORS.chaos : COLORS.clarity;

  // 3. Gauge 시각화 (Placeholder - 실제 구현 시 SVG 또는 Canvas 사용 필요)
  const renderGauge = () => {
    // 애니메이션 구현을 위해 상태 변화에 따라 CSS transition을 사용합니다.
    const gaugeStyle: React.CSSProperties = {
      backgroundColor: gaugeColor,
      transition: `background-color ${ANIMATION_DURATION_MS}ms cubic-bezier(0.25, 0.46, 0.45, 0.94)`, // ease-out-cubic
      // Placeholder for visual representation
      height: '150px',
      width: '100%',
      borderRadius: '8px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: 'white',
      fontSize: '1.5em',
      fontWeight: 'bold',
    };

    return (
      <div style={gaugeStyle}>
        <p>Status: {currentState}</p>
        <p>R: {(budgetDeviationRatio * 100).toFixed(2)}%</p>
      </div>
    );
  };

  return (
    <div style={{ padding: '20px', border: '1px solid #ddd', borderRadius: '8px' }}>
      <h2>SI Index Gauge</h2>
      <p>핵심 USP: 예산 통제율 ({CLARITY_THRESHOLD * 100}% 이하)</p>
      {renderGauge()}
    </div>
  );
};

export default SIIndexGauge;