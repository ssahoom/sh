// Concept A: '혼돈 -> 구조' 대비형 (Grid System Focus)
// [QA 체크리스트 항목: Grid System 완벽 준수 여부]
import React from 'react';
import { ChaosBlock, ClarityGrid } from '../components/design_system';

const ConceptAPrototype = () => {
  return (
    <div className="flex min-h-screen bg-off-white p-8">
      {/* 1. Chaos Zone (Left Side - Deep Red, Asymmetric) */}
      <div className="w-1/2 p-6 border-r-4 border-deep-red">
        <h2 className="text-3xl font-bold text-deep-red mb-6">재정적 혼돈 (Chaos)</h2>
        <ChaosBlock>
          {/* 파편화된 데이터 및 비대칭 레이아웃 시뮬레이션 */}
          <div className="grid grid-cols-3 gap-y-4">
            <div className="h-40 bg-red-700 shadow-lg transform rotate-3">데이터 A (파편)</div>
            <div className="h-52 bg-red-800 shadow-lg transform -rotate-1">지출 기록 (비정렬)</div>
            <div className="h-32 bg-red-600 shadow-lg">수익원 불분명</div>
          </div>
          <p className="mt-8 text-lg text-deep-red">"어디로 돈이 가는지 예측할 수 없습니다."</p>
        </ChaosBlock>
      </div>

      {/* 2. Clarity Zone (Right Side - Sage Green, Structured Grid) */}
      <div className="w-1/2 p-6">
        <h2 className="text-3xl font-bold text-sage-green mb-6">통제된 명확성 (Clarity)</h2>
        <ClarityGrid>
          {/* 완벽한 대칭 Grid System 및 데이터 통제 시뮬레이션 */}
          <div className="grid grid-cols-4 gap-4">
            <div className="p-4 bg-sage-green bg-opacity-20 border-l-4 border-sage-green">
              <p className="text-sm text-gray-600">예측 가능성</p>
              <p className="text-4xl font-bold text-sage-green">99%</p>
            </div>
            <div className="p-4 bg-sage-green bg-opacity-20 border-l-4 border-sage-green">
              <p className="text-sm text-gray-600">월 예상 비용</p>
              <p className="text-4xl font-bold text-sage-green">$1,200</p>
            </div>
            <div className="p-4 bg-sage-green bg-opacity-20 border-l-4 border-sage-green">
              <p className="text-sm text-gray-600">최적화 영역</p>
              <p className="text-4xl font-bold text-sage-green">15% 절감</p>
            </div>
            <div className="p-4 bg-sage-green bg-opacity-20 border-l-4 border-sage-green">
              <p className="text-sm text-gray-600">안정성 지표</p>
              <p className="text-4xl font-bold text-sage-green">OK</p>
            </div>
          </div>
          <button className="mt-8 px-8 py-3 bg-sage-green text-white font-bold rounded-lg hover:bg-opacity-90 transition ease-out duration-300">
            통제감 확보하기 (CTA)
          </button>
        </ClarityGrid>
      </div>
    </div>
  );
};

export default ConceptAPrototype;