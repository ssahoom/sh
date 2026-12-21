import React from 'react';
import Head from 'next/head';
import { useBudgetStatus } from '../hooks/useBudgetStatus';
import SIIndexGauge from '../components/SIIndexGauge'; // 가정된 컴포넌트
import { BudgetStatus } from '../types/BudgetTypes';

/**
 * @fileoverview pages/index.tsx - MVP 랜딩 페이지 스켈레톤
 *
 * 핵심 USP인 'Chaos -> Clarity' 내러티브와 '무료 견적 요청' CTA를 중심으로 설계됩니다.
 * SIIndexGauge 컴포넌트가 데이터 계약에 맞춰 동작하도록 바인딩합니다.
 */
const LandingPage: React.FC = () => {
  const { budgetStatus, isLoading } = useBudgetStatus();

  return (
    <>
      <Head>
        <title>SH: 재정적 불안 해소 | 1.01% 예산 통제 시스템</title>
        <meta name="description" content="예측 가능한 견적 시스템으로 인테리어 예산의 불확실성을 해소하세요." />
      </Head>

      <div className="min-h-screen bg-gray-50 font-sans">
        {/* 1. Hero Section: Chaos -> Clarity 내러티브 전달 (주요 후크) */}
        <header className="py-20 bg-sage-green">
          <div className="container mx-auto text-center text-white px-4">
            <h1 className="text-5xl font-extrabold mb-4">
              💸 인테리어, '불안함' 대신 '통제'를 선택하세요.
            </h1>
            <p className="text-xl mb-8 max-w-3xl mx-auto">
              1.01% 예산 오차율을 보장하는 예측 가능한 견적 시스템으로, 재정적 불안을 완벽히 해소합니다.
            </p>
            <button className="bg-terracotta text-white px-10 py-4 text-lg font-semibold rounded-full shadow-lg hover:bg-red-700 transition duration-300">
              ✨ 무료 견적 시뮬레이션 요청하기 (저마찰 CTA)
            </button>
          </div>
        </header>

        {/* 2. Core Feature Section: SI Index Gauge (핵심 USP 시각화) */}
        <section className="py-16 container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-10 text-gray-800">
            📈 나의 예산은 지금 어떤 상태인가요?
          </h2>
          <div className="flex justify-center">
            {isLoading ? (
              <div className="text-gray-500 text-lg">데이터 로딩 중... ⏳</div>
            ) : budgetStatus ? (
              // SIIndexGauge 컴포넌트 삽입: 데이터 계약에 따라 작동
              <SIIndexGauge data={budgetStatus} /> 
            ) : (
              <div className="text-red-500 text-lg">예산 데이터를 불러올 수 없습니다. 🐛</div>
            )}
          </div>
          <p className="text-center mt-4 text-sm text-gray-600">
            {budgetStatus ? budgetStatus.statusMessage : ''}
          </p>
        </section>

        {/* 3. Value Proposition Section: 타겟층 공감대 형성 (40-50대 주부) */}
        <section className="py-16 bg-gray-100 container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-10 text-gray-800">
            🤔 주부님들의 고민을 해결합니다.
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="p-6 bg-white rounded-lg shadow-md">
              <h3 className="text-xl font-semibold mb-2 text-sage-green">견적의 불확실성 해소</h3>
              <p className="text-gray-600">추측성 견적 대신, 1.01% 오차율로 예측 가능한 비용을 제시합니다.</p>
            </div>
            <div className="p-6 bg-white rounded-lg shadow-md">
              <h3 className="text-xl font-semibold mb-2 text-terracotta">숨겨진 비용 Zero</h3>
              <p className="text-gray-600">계약서에 없는 '꼼수'와 '추가 비용'에 대한 불안감을 없앱니다.</p>
            </div>
            <div className="p-6 bg-white rounded-lg shadow-md">
              <h3 className="text-xl font-semibold mb-2 text-sage-green">Micro-Renovation 맞춤 설계</h3>
              <p className="text-gray-600">작지만 확실한 변화를 위한, 실용적이고 따뜻한 디자인을 제안합니다.</p>
            </div>
          </div>
        </section>

        {/* 4. Final CTA Footer */}
        <footer className="py-10 bg-terracotta text-white text-center">
          <h3 className="text-3xl font-bold mb-4">더 이상 망설이지 마세요.</h3>
          <p className="mb-6">가장 정확한 견적을 지금 바로 받아보세요. 부담 없이 시작할 수 있습니다.</p>
          <button className="bg-sage-green text-white px-10 py-4 text-lg font-semibold rounded-full hover:opacity-90 transition duration-300">
            ✅ 무료 견적 시뮬레이션 요청하기
          </button>
        </footer>
      </div>
    </>
  );
};

export default LandingPage;