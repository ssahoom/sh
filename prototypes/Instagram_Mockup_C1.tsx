// Final Instagram Mockup Prototype - Concept 1: The Shock of Uncertainty
// Focus: Highlighting the initial chaotic state (Deep Red) and the immediate relief (Sage Green) upon viewing the SI Index.
import React from 'react';
import './Mockup_Styles.css';

const MockupC1 = () => {
  // Component structure adheres to Final_Instagram_Design_Brief.md
  return (
    <div className="mockup-container concept-1">
      {/* Visual Narrative: Chaos (Deep Red) -> Clarity (Sage Green) */}
      <div className="scene chaotic-state">
        <h1 className="text-deep-red">🚨 💸 언제 돈이 얼마나 들지 예측할 수 없나요?</h1>
        <p className="text-gray-700">매달 예상치 못한 비용에 스트레스 받고 계신가요?</p>
      </div>
      <div className="scene clarity-state">
        <h2 className="text-sage-green-glow">✅ 99% 예측 가능한 비용을 경험하세요.</h2>
        <div className="si-gauge-visualization">
          {/* SI Index Visualization - Highlighting Control */}
          <div className="si-gauge-bar control-bar"></div>
          <span className="si-value">SI Index: 98% (완벽 통제)</span>
        </div>
        <button className="cta-button">지금 통제력을 확보하세요 🟢</button>
      </div>
    </div>
  );
};

export default MockupC1;