import React from 'react';

/**
 * @description 랜딩 페이지의 최상단 히어로 섹션.
 * Chaos(불안)와 Clarity(통제)의 대비를 시각적으로 전달합니다.
 * @returns {React.ReactElement}
 */
const HeroSection: React.FC = () => {
  return (
    <header className="bg-gray-900 text-white py-32">
      <div className="container mx-auto px-4 max-w-5xl text-center">
        <p className="text-lg text-terracotta-red mb-4 font-semibold uppercase">
          예측 불가능성에 대한 통제권 회복
        </p>
        <h1 className="text-6xl font-extrabold mb-6 leading-tight">
          당신의 일상을 <span className="text-terracotta-red">0.01%</span> 통제하십시오.
        </h1>
        <p className="text-xl text-gray-300 mb-10 max-w-3xl mx-auto">
          갑작스러운 지출 폭주, 미지 비용의 공포를 정량적 데이터로 해소합니다. 불안을 Clarity로 전환하세요.
        </p>
        <button className="bg-terracotta-red hover:bg-red-700 text-white font-bold py-3 px-8 rounded-full transition duration-300 shadow-xl">
          지금 통제감 경험하기
        </button>
      </div>
    </header>
  );
};

export default HeroSection;