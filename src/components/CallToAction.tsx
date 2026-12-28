import React from 'react';

/**
 * @description 최종 행동 유도 컴포넌트.
 * 사용자에게 즉각적인 전환(Conversion)을 유도합니다.
 * @returns {React.ReactElement}
 */
const CallToAction: React.FC = () => {
  return (
    <section className="bg-terracotta-red py-16">
      <div className="container mx-auto px-4 max-w-3xl text-center">
        <h2 className="text-4xl font-extrabold text-white mb-4">
          더 이상 불확실성 속에서 헤매지 마세요.
        </h2>
        <p className="text-xl text-red-200 mb-8">
          0.01%의 통제감으로 평온한 일상을 되찾으세요. 지금 바로 시작하세요.
        </p>
        <button className="bg-white text-terracotta-red hover:bg-gray-100 font-bold py-3 px-10 rounded-full transition duration-300 text-lg shadow-xl">
          무료로 통제권 확보하기
        </button>
      </div>
    </section>
  );
};

export default CallToAction;