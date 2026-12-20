import React from 'react';
import { GaugeValue } from '../../types/index';
import styles from '../../styles/gauge.module.css';

/**
 * @component SIIndexGauge
 * 재정적 불안정성(Chaos)을 정량적 통제감(Clarity)으로 전환하는 핵심 시각화 컴포넌트.
 * 디자인 시스템 가이드라인(Sage Green Glow, Deep Red Chaos)을 엄격히 준수합니다.
 * @param {GaugeValue} props - 게이지의 값과 현재 상태를 정의하는 props.
 */
const SIIndexGauge: React.FC<GaugeValue> = ({ indexValue, isClarityState, transitionDelay = 300 }) => {
  
  // 현재 상태에 따라 CSS 클래스를 동적으로 결정합니다.
  const gaugeClassName = isClarityState 
    ? `${styles.gauge} ${styles.clarity}` // Sage Green Glow 상태
    : `${styles.gauge} ${styles.chaos}`; // Deep Red Chaos 상태

  // 게이지 내부의 채워지는 정도를 계산합니다.
  const fillPercentage = Math.max(0, Math.min(100, indexValue));

  return (
    <div className={gaugeClassName} style={{ transitionDelay: `${transitionDelay}ms` }}>
      <div className={styles.gaugeFill} style={{ width: `${fillPercentage}%` }}>
        <div className={styles.gaugeLabel}>
          {isClarityState ? '✅ 통제감 (Clarity)' : '🐛 불안정성 (Chaos)'}
        </div>
        <span className={styles.gaugeValueText}>{indexValue}%</span>
      </div>
      <span className={styles.gaugeTitle}>SI Index Visualization</span>
    </div>
  );
};

export default SIIndexGauge;