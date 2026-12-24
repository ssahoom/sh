/**
 * @file SIIndexGauge.tsx
 * @description SI Index Gauge 컴포넌트. 사용자의 예산 입력에 따라
 * 'Chaos (Terracotta)'에서 'Clarity (Sage Green)'로 시각적 전환을 수행합니다.
 * O(1) 복잡도의 핵심 서비스 로직을 활용합니다.
 */
import React, { useState, useMemo } from 'react';
import { BudgetInput, BudgetControlResult, calculateRiskScore } from '../services/BudgetControlService';
import './SIIndexGauge.css'; // CSS 파일은 추후 별도 생성

interface SIIndexGaugeProps {
  /** 초기 예산 입력값 */
  initialInput?: BudgetInput;
}

const SIIndexGauge: React.FC<SIIndexGaugeProps> = ({ initialInput = { targetBudget: 10000000, currentEstimate: 5000000, uncertaintyIndex: 0.2 } }) => {
  const [input, setInput] = useState<BudgetInput>(initialInput);
  
  // useMemo를 사용하여, 입력값이 변경될 때만 위험도 계산 로직(O(1))을 실행합니다.
  const result: BudgetControlResult = useMemo(() => {
    return calculateRiskScore(input);
  }, [input]);

  // 색상 및 텍스트는 결과 상태에 따라 결정됩니다.
  const gaugeColor = result.status === 'CLARITY' ? '#5C9D73' : '#C75D4E'; // Sage Green or Terracotta
  const statusText = result.status === 'CLARITY' ? '정량적 통제감 확보 (Clarity)' : '예측 불확실성 높음 (Chaos)';
  const riskLabel = result.riskProbability.toFixed(2) + '%';

  const handleChange = (field: keyof BudgetInput, value: string | number) => {
    const newValue = typeof value === 'string' ? parseFloat(value) || 0 : value;
    setInput(prev => ({ ...prev, [field]: newValue }));
  };

  return (
    <div className="si-gauge-container">
      <h2 className={`gauge-title ${result.status === 'CLARITY' ? 'clarity-title' : 'chaos-title'}`}>
        {result.status === 'CLARITY' ? '✅ 통제 가능' : '⚠️ 불안정'}
      </h2>
      
      {/* 1. 입력 필드 (Transition Trigger) */}
      <div className="input-controls">
        <label>총 예산 (원):</label>
        <input 
          type="number" 
          value={input.targetBudget} 
          onChange={(e) => handleChange('targetBudget', e.target.value)} 
          placeholder="예산 입력"
        />
        <label>현재 견적 (원):</label>
        <input 
          type="number" 
          value={input.currentEstimate} 
          onChange={(e) => handleChange('currentEstimate', e.target.value)} 
          placeholder="견적 입력"
        />
        <label>불확실성 지수 (0-1):</label>
        <input 
          type="number" 
          step="0.1" 
          min="0" 
          max="1" 
          value={input.uncertaintyIndex} 
          onChange={(e) => handleChange('uncertaintyIndex', e.target.value)} 
        />
      </div>

      {/* 2. SI Index Gauge 시각화 */}
      <div className="gauge-wrapper">
        <div className="gauge-bar" style={{ backgroundColor: gaugeColor }}></div>
        <div className="gauge-value">
          {riskLabel}
        </div>
      </div>

      {/* 3. 결과 출력 */}
      <div className="gauge-result">
        <p className="status-description">{statusText}</p>
        <p className="risk-label">SI Index (안정성 지수)</p>
      </div>
    </div>
  );
};

export default SIIndexGauge;