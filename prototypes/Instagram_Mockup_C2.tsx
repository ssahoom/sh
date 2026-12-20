// Final Instagram Mockup Prototype - Concept 2: The Data Proof
// Focus: Presenting the quantitative data (SI Index) as the ultimate solution to financial anxiety. Less dramatic, more analytical.
import React from 'react';
import './Mockup_Styles.css';

const MockupC2 = () => {
  // Component structure adheres to Final_Instagram_Design_Brief.md
  return (
    <div className="mockup-container concept-2">
      <div className="scene data-focus">
        <h1 className="text-pretendard-bold">🔍 데이터로 증명하는 재정적 통제감.</h1>
        <div className="si-data-card">
          <p>평균 비용 예측 정확도:</p>
          <span className="data-number text-sage-green">99.2%</span>
        </div>
        <p className="text-gray-600">불확실성은 이제 데이터로 해소됩니다.</p>
      </div>
      <div className="scene call-to-action">
        <img src="/placeholder_design_asset_c2.jpg" alt="Data Visualization" />
        <p className="text-sage-green-glow">가장 예측 가능한 비용을 확인하세요.</p>
        <button className="cta-button secondary">시뮬레이터 사용하기 🔧</button>
      </div>
    </div>
  );
};

export default MockupC2;