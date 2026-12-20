// Concept B: '시각적 전환' 강조형 (Glow & Narrative Focus)
// [QA 체크리스트 항목: Sage Green Glow 및 시각적 전환 흐름 강조 여부]
import React from 'react';
import { NarrativePanel } from '../components/design_system';

const ConceptBPrototype = () => {
  return (
    <div className="min-h-screen bg-off-white p-12 relative overflow-hidden">
      {/* 배경: Chaos $\rightarrow$ Clarity 전환 효과 시뮬레이션 */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="bg-deep-red absolute top-0 left-0 w-1/2 h-full transform skew-y-3"></div>
        <div className="bg-sage-green absolute bottom-0 right-0 w-1/2 h-full transform skew-y-3"></div>
      </div>

      <NarrativePanel>
        <h1 className="text-5xl font-extrabold text-center mb-12 text-gray-800">
          불안정성 📉 $\rightarrow$ 예측 가능성 ✅
        </h1>

        {/* 1. Pain Point Visualization (Chaos Phase) */}
        <div className="mb-16 p-8 border-2 border-deep-red rounded-xl shadow-2xl bg-red-50">
          <h2 className="text-3xl font-bold text-deep-red mb-4">현재의 불안정성 (The Chaos)</h2>
          <p className="text-xl text-gray-700">매월 변동하는 지출, 예측 불가능한 비용 구조. 재정적 통제감 상실.</p>
          {/* 데이터 파편화 시뮬레이션 */}
          <div className="mt-6 flex justify-around">
            <span className="text-center"><p className="text-4xl font-bold text-deep-red">35%</p><p className="text-sm">변동 비용</p></span>
            <span className="text-center"><p className="text-4xl font-bold text-deep-red">40+</p><p className="text-sm">영수증 종류</p></span>
            <span className="text-center"><p className="text-4xl font-bold text-deep-red">? %</p><p className="text-sm">예측 가능성</p></span>
          </div>
        </div>

        {/* 2. Solution Visualization (Clarity Phase - Sage Green Glow) */}
        <div className="p-10 border-4 border-sage-green shadow-xl bg-sage-green bg-opacity-10 rounded-xl relative">
          <div className="absolute top-0 left-0 w-full h-full opacity-20 pointer-events-none [mask-image:radial-gradient(circle,white,transparent)]"></div>
          <h2 className="text-4xl font-bold text-sage-green mb-4">SH가 제공하는 통제감 (Clarity)</h2>
          <p className="text-xl text-gray-700 mb-8">데이터 기반의 투명한 관리를 통해 재정적 안도감을 확보하세요.</p>
          {/* 핵심 지표 (Sage Green Glow 효과) */}
          <div className="grid grid-cols-3 gap-6 text-center">
            <div className="p-4 bg-sage-green rounded-lg shadow-lg shadow-sage-green/50">
              <p className="text-5xl font-extrabold text-sage-green">99%</p>
              <p className="text-sm mt-1">비용 예측률</p>
            </div>
            <div className="p-4 bg-sage-green rounded-lg shadow-lg shadow-sage-green/50">
              <p className="text-5xl font-extrabold text-sage-green">$1,200</p>
              <p className="text-sm mt-1">월 고정 지출</p>
            </div>
            <div className="p-4 bg-sage-green rounded-lg shadow-lg shadow-sage-green/50">
              <p className="text-5xl font-extrabold text-sage-green">15%</p>
              <p className="text-sm mt-1">평균 절감액</p>
            </div>
          </div>
          <button className="mt-10 w-full py-4 bg-sage-green text-white text-xl font-bold rounded-lg hover:opacity-90 transition ease-out duration-300">
            재정적 통제감 시작하기 (CTA)
          </button>
        </div>
      </NarrativePanel>
    </div>
  );
};

export default ConceptBPrototype;