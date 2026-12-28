import React from 'react';

const FeatureCard: React.FC<{ title: string; description: string }> = ({ title, description }) => (
  <div className="p-6 bg-white rounded-lg shadow-md border border-gray-200 transition duration-300 hover:shadow-lg">
    <h4 className="text-xl font-bold mb-2 text-terracotta-red">{title}</h4>
    <p className="text-gray-600">{description}</p>
  </div>
);

/**
 * @description 서비스의 핵심 기능들을 소개하는 섹션.
 * @returns {React.ReactElement}
 */
const FeaturesSection: React.FC = () => {
  return (
    <section id="features" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 max-w-6xl text-center">
        <h2 className="text-4xl font-extrabold text-gray-800 mb-4">
          우리가 제공하는 통제감의 가치
        </h2>
        <p className="text-xl text-gray-600 mb-12">
          단순 절약이 아닌, 심리적 안정감을 위한 시스템 설계.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <FeatureCard 
            title="📊 0.01% 정량적 통제" 
            description="극단적인 비용 폭주 시나리오까지 예측하여, 미지의 위험을 최소화합니다." 
          />
          <FeatureCard 
            title="💖 심리적 안전망 구축" 
            description="재정적 불안감을 Clarity로 전환하며, 주부들의 일상에 평온함을 선사합니다." 
          />
          <FeatureCard 
            title="⚙️ 실시간 가시화" 
            description="SI Index Gauge를 통해 모든 지출 흐름을 즉각적이고 명확하게 모니터링합니다." 
          />
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;