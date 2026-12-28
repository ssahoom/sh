import React from 'react';

/**
 * @description 가치 기반의 가격 책정 섹션.
 * '통제감'을 비용이 아닌 '안정성'으로 포지셔닝합니다.
 * @returns {React.ReactElement}
 */
const PricingSection: React.FC = () => {
  return (
    <section id="pricing" className="py-20 bg-white">
      <div className="container mx-auto px-4 max-w-4xl text-center">
        <h2 className="text-4xl font-extrabold text-gray-800 mb-4">
          통제감에 대한 투자, 합리적인 선택
        </h2>
        <p className="text-xl text-gray-600 mb-12">
          미래의 불확실성을 제거하는 비용은 가장 가치 있는 투자입니다.
        </p>
        
        {/* Pricing Card */}
        <div className="border-4 border-terracotta-red/50 p-10 rounded-xl shadow-2xl bg-white relative">
          <h3 className="text-3xl font-bold mb-4">Clarity Plan</h3>
          <p className="text-5xl font-extrabold text-terracotta-red mb-6">
            ₩9,900 <span className="text-xl font-normal text-gray-500">/ 월</span>
          </p>
          
          <ul className="text-left mb-10 space-y-4 text-lg">
            <li className="flex items-center"><span className="text-terracotta-red mr-3">✓</span> SI Index Gauge 무제한 접근</li>
            <li className="flex items-center"><span className="text-terracotta-red mr-3">✓</span> 0.01% 예산 통제 기능 활성화</li>
            <li className="flex items-center"><span className="text-terracotta-red mr-3">✓</span> 실시간 Chaos/Clarity 모니터링</li>
            <li className="flex items-center"><span className="text-terracotta-red mr-3">✓</span> 미지 비용 위험 알림 서비스</li>
          </ul>
          
          <button className="w-full bg-terracotta-red hover:bg-red-700 text-white font-bold py-3 px-8 rounded-full transition duration-300 shadow-lg">
            통제감 시작하기
          </button>
          <p className="mt-4 text-sm text-gray-500">
            결제는 언제든 해지 가능하며, 통제권은 항상 사용자에게 있습니다.
          </p>
        </div>
      </div>
    </section>
  );
};

export default PricingSection;