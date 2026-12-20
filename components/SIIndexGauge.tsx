/**
 * @file SIIndexGauge.tsx
 * @description SI Index Visualization Component. 재정적 불안(Chaos)을 정량적 통제감(Clarity)으로 전환하는 시각적 게이지.
 * @author Codary (Senior Fullstack Engineer)
 * @version 1.0.0
 */

import React, { FC } from 'react';
import styles from './SIIndexGauge.module.css';

// --- Design Principles Compliance ---
// 1. Narrative: Chaos (Deep Red/Unstable) -> Clarity (Sage Green/Stable)
// 2. Metric: Ratio <= 1.01 (Clarity/Success)
// 3. Typography: Pretendard (Implicitly used via global CSS)

interface SIIndexGaugeProps {
  /** 현재 지출 대비 견적 비율 (예: 0.98, 1.01, 1.20) */
  currentRatio: number;
  /** 게이지의 최대 가시적 범위 (예: 1.2) */
  maxRange: number;
}

const SIIndexGauge: FC<SIIndexGaugeProps> = ({ currentRatio, maxRange }) => {
  
  // 비율 기반 상태 정의: 통제 가능 여부 판단
  // 1.01 이하: Clarity (Success/Sage Green)
  // 1.01 초과 ~ 1.2: Warning (Amber/Transition)
  // 1.2 초과: Chaos (Failure/Deep Red)
  const getGaugeState = (ratio: number): 'clarity' | 'warning' | 'chaos' => {
    if (ratio <= 1.01) return 'clarity'; // 예산 오차율 제로 구간
    if (ratio <= maxRange) return 'warning'; // 통제 가능한 범위 내
    return 'chaos'; // 통제 불능 구간
  };

  const state = getGaugeState(currentRatio);

  // 게이지의 시각적 채움 정도 (0.0 ~ 1.0)
  const fillPercentage = Math.min(1, Math.max(0, (currentRatio / maxRange)));

  // Tailwind/Styled CSS를 대체할 간단한 동적 스타일 적용 (실제 환경에서는 CSS Module 사용)
  const gaugeClass = `${styles.gaugeContainer} ${styles[state]}`;

  return (
    <div className={styles.container}>
      <div className={gaugeClass}>
        {/* 핵심 시각화: 현재 비율 표시 */}
        <div className={styles.ratioDisplay}>
          {currentRatio.toFixed(2)}
          <span className={styles.ratioUnit}>x</span>
        </div>

        {/* 시각적 게이지 채움 (Chaos -> Clarity 애니메이션 구현 예정) */}
        <div 
          className={styles.gaugeFill} 
          style={{ width: `${fillPercentage * 100}%` }}
        ></div>
      </div>
      
      {/* 상태 설명 텍스트: WHY를 설명 */}
      <p className={styles.statusText}>
        {state === 'clarity' && '✅ 예산 오차율 제로: 완벽히 통제됩니다.'}
        {state === 'warning' && '⚠️ 통제 범위 내: 예산에 주의가 필요합니다.'}
        {state === 'chaos' && '❌ 통제 불능: 예산 초과 위험이 높습니다.'}
      </p>
    </div>
  );
};

export default SIIndexGauge;