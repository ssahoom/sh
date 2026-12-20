// Final Instagram Mockup Prototype - Concept 3: The Transformation Journey
// Focus: Showing the user journey from initial confusion (Deep Red visual) to final satisfaction (Sage Green visual).
import React from 'react';
import './Mockup_Styles.css';

const MockupC3 = () => {
  // Component structure adheres to Final_Instagram_Design_Brief.md
  return (
    <div className="mockup-container concept-3">
      <div className="scene transition-start">
        <h1 className="text-deep-red">❓ 어디서부터 시작해야 할지 막막하신가요?</h1>
        <p className="text-gray-700">인테리어 비용, 견적, 예산... 모든 것이 불투명합니다.</p>
      </div>
      <div className="scene transition-end">
        <div className="transition-arrow">➡️</div>
        <div className="si-summary-box">
          <p className="text-sage-green-glow">✨ SH 서비스로 불확실성을 구조화하세요.</p>
          <p className="text-pretendard-bold">통제감 확보: 📈 99% 예측 가능</p>
        </div>
        <button className="cta-button primary">내 예산 통제 시작하기 ⚙️</button>
      </div>
    </div>
  );
};

export default MockupC3;