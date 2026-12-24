/**
 * @fileoverview hero.tsx
 * @description 랜딩 페이지 Hero Section 프로토타입.
 * Chaos -> Clarity 전환 내러티브를 구현합니다.
 */
import React, { useState } from 'react';
import SIIndexGauge from '../components/SIIndexGauge';
import { BudgetInput } from '../services/BudgetControlService';

const initialInput: BudgetInput = {
  targetBudget: 10000000, // 1000만원 목표
  itemCost: [
    { name: '가구 A', estimatedCost: 3500000 },
    { name: '인테리어 B', estimatedCost: 4000000 },
    { name: '자재 C', estimatedCost: 2500000 },
  ],
  riskFactors: 10, // 초기 위험 요소 (10% 가정)
};

const HeroSection: React.FC = () => {
  const [input, setInput] = useState<BudgetInput>(initialInput);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    const numericValue = parseFloat(value) || 0;
    setInput(prev => ({ ...prev, [name]: numericValue }));
  };

  return (
    <div style={styles.heroContainer}>
      <header style={styles.header}>
        <h1>Chaos $\to$ Clarity: 0.01% 예측 가능한 비용 통제</h1>
        <p style={styles.subtext}>
          예산 초과 공포에서 정량적 안정감으로. 당신의 인테리어 프로젝트를 완벽하게 통제하세요.
        </p>
      </header>

      {/* 사용자 입력 인터페이스 (테스트 용도) */}
      <div style={styles.inputArea}>
        <label>목표 예산 (KRW):</label>
        <input 
          type="number" 
          name="targetBudget" 
          value={input.targetBudget} 
          onChange={handleInputChange} 
        />
        <button onClick={() => { /* Input change triggers re-render & O(1) recalculation */ }} style={styles.ctaButton}>
            통제력 진단 실행
        </button>
      </div>

      {/* 핵심 프로토타입: SI Index Gauge */}
      <SIIndexGauge inputData={input} />

      <div style={styles.footerCTA}>
        <p>재정적 불확실성 해소. 지금 무료 진단 받기.</p>
      </div>
    </div>
  );
};

const styles: { [key: string]: React.CSSProperties } = {
  heroContainer: {
    fontFamily: 'Arial, sans-serif',
    textAlign: 'center',
    padding: '50px 20px',
    backgroundColor: '#f9f9f9',
  },
  header: {
    marginBottom: '40px',
  },
  subtext: {
    fontSize: '1.2em',
    color: '#666',
  },
  inputArea: {
    marginBottom: '30px',
    padding: '20px',
    border: '1px solid #ccc',
    borderRadius: '8px',
    display: 'inline-flex',
    gap: '10px',
    alignItems: 'center',
  },
  ctaButton: {
    padding: '10px 20px',
    backgroundColor: '#007bff',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
  },
  footerCTA: {
    marginTop: '50px',
    fontSize: '1.1em',
    fontWeight: 'bold',
    color: '#333',
  }
};

export default HeroSection;