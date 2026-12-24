/**
 * @fileoverview SIIndexGauge.tsx
 * @description SI Index Gauge 컴포넌트. Chaos -> Clarity 전환을 시각적으로 표현합니다.
 * 핵심 로직은 외부 서비스(calculateRiskScore)에 위임합니다.
 */
import React, { useState, useMemo } from 'react';
import { calculateRiskScore, BudgetInput, RiskScoreResult } from '../services/BudgetControlService';

interface SIIndexGaugeProps {
  inputData: BudgetInput;
}

const SIIndexGauge: React.FC<SIIndexGaugeProps> = ({ inputData }) => {
  // 1. O(1) 핵심 로직 호출 및 메모이제이션
  // useMemo를 사용하여 props 변경 시에만 재계산하도록 보장합니다.
  const riskResult: RiskScoreResult = useMemo(() => {
    // 이 호출 자체가 O(1) 로직을 포함하고 있습니다.
    return calculateRiskScore(inputData);
  }, [inputData]);

  // 2. Chaos -> Clarity 시각적 상태 결정
  // SI Index가 높을수록 (Clarity) 초록색/안정적, 낮을수록 (Chaos) 빨간색/불안정적
  const isClarity = riskResult.siIndex >= 70;
  const riskLevel = riskResult.overBudgetProbability;

  // 3. 렌더링 로직 (프로토타입 UI)
  return (
    <div style={styles.gaugeContainer}>
      <h3 style={styles.title}>재정적 통제력 지수 (SI Index)</h3>
      <div style={styles.gaugeBarContainer}>
        <div
          style={{
            width: `${riskResult.siIndex}%`,
            backgroundColor: isClarity ? '#4CAF50' : '#F44336', // Sage Green vs Terracotta
            transition: 'width 0.5s ease-in-out',
            height: '30px',
          }}
        ></div>
      </div>
      <p style={styles.valueText}>
        {riskResult.siIndex} / 100
      </p>
      <p style={{ color: isClarity ? '#4CAF50' : '#F44336' }}>
        {isClarity ? '✅ 정량적 통제감 확보 (Clarity)' : '⚠️ 재정적 불안정 (Chaos)'}
      </p>
      <p>
        예상 예산 초과 확률: {riskLevel}%
      </p>
    </div>
  );
};

// 4. 스타일 정의 (프로토타입 목업)
const styles: { [key: string]: React.CSSProperties } = {
  gaugeContainer: {
    padding: '20px',
    border: '1px solid #ddd',
    borderRadius: '8px',
    textAlign: 'center',
    width: '100%',
    maxWidth: '400px',
    margin: '20px auto',
  },
  title: {
    fontSize: '1.5em',
    marginBottom: '15px',
    color: '#333',
  },
  gaugeBarContainer: {
    height: '30px',
    backgroundColor: '#eee',
    borderRadius: '15px',
    overflow: 'hidden',
    marginBottom: '10px',
  },
  valueText: {
    fontSize: '2em',
    fontWeight: 'bold',
    margin: '5px 0',
  },
};

export default SIIndexGauge;