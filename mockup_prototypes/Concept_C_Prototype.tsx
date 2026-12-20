// Concept C: '사용자 경험' 중심형 (Pretendard & Simple Grid)
// [QA 체크리스트 항목: Pretendard 사용 및 간결한 Grid System 적용 여부]
import React from 'react';

const ConceptCPrototype = () => {
  return (
    <div className="min-h-screen bg-off-white p-12">
      <header className="text-center mb-12">
        <h1 className="text-4xl font-bold font-pretendard text-gray-800">
          단순화된 재정 관리. 당신의 삶을 되찾으세요.
        </h1>
        <p className="text-xl text-gray-600 mt-2">
          복잡한 재정 고민을 99% 예측 가능한 데이터로 단순화합니다.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Feature 1: 통제감 */}
        <div className="p-8 border border-sage-green rounded-xl shadow-lg transition hover:shadow-xl">
          <div className="text-5xl text-sage-green mb-4">✅</div>
          <h3 className="text-2xl font-bold mb-3">99% 예측 가능한 비용</h3>
          <p className="text-gray-600">재정적 불확실성은 Deep Red로, 통제감은 Sage Green으로 명확히 표현합니다.</p>
        </div>

        {/* Feature 2: 데이터 기반 */}
        <div className="p-8 border border-deep-red rounded-xl shadow-lg transition hover:shadow-xl">
          <div className="text-5xl text-deep-red mb-4">🔍</div>
          <h3 className="text-2xl font-bold mb-3">데이터 기반 의사 결정</h3>
          <p className="text-gray-600">감성적 판단이 아닌, 정량적 데이터로 재정적 결정을 내리세요.</p>
        </div>

        {/* Feature 3: 타겟 중심 */}
        <div className="p-8 border border-sage-green rounded-xl shadow-lg transition hover:shadow-xl">
          <div className="text-5xl text-sage-green mb-4">🎯</div>
          <h3 className="text-2xl font-bold mb-3">4050 주부 맞춤 설계</h3>
          <p className="text-gray-600">간단한 인터페이스와 명확한 지표로 복잡한 재정 관리를 쉽게 만듭니다.</p>
        </div>
      </div>

      {/* CTA Section */}
      <div className="text-center mt-16 p-10 bg-sage-green bg-opacity-10 rounded-xl border-2 border-sage-green">
        <h2 className="text-3xl font-bold text-sage-green mb-6">지금, 재정적 안도감을 시작하세요.</h2>
        <button className="px-10 py-4 bg-sage-green text-white text-xl font-bold rounded-full shadow-xl hover:opacity-90 transition ease-out duration-300">
          무료 시뮬레이터 체험하기 (CTA)
        </button>
      </div>
    </div>
  );
};

export default ConceptCPrototype;