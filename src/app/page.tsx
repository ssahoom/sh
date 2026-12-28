"use client";

import React, { lazy, Suspense } from 'react';
import Head from 'next/head';
import Navigation from '@/components/Navigation'; // Assuming a Navigation component exists
import HeroSection from '@/components/sections/HeroSection';
import ControlSection from '@/components/sections/ControlSection';
import FeaturesSection from '@/components/sections/FeaturesSection';
import PricingSection from '@/components/sections/PricingSection';
import CallToAction from '@/components/CallToAction';

// P95 < 300ms 달성을 위해 SIIndexGauge 컴포넌트를 동적 로딩합니다.
// 이로써 초기 번들 사이즈를 최소화하고, 로딩 시 성능 부하를 줄입니다.
const DynamicSIIndexGauge = lazy(() => import('@/components/SIIndexGauge'));

/**
 * @description 메인 랜딩 페이지 컴포넌트. MVP 뼈대와 주요 섹션들을 포함합니다.
 * @returns {React.ReactElement}
 */
const LandingPage: React.FC = () => {
  return (
    <>
      <Head>
        <title>SH - 예측 불가능성에 대한 통제권 회복</title>
        <meta name="description" content="일상의 불확실성으로부터 0.01%의 정량적 통제감을 확보하세요." />
        {/* SEO 최적화를 위한 메타태그 정의 */}
      </Head>
      <Navigation />
      
      <main className="min-h-screen bg-gray-50">
        {/* 1. Hero Section: 불안감(Chaos)과 희망(Clarity)을 제시하는 핵심 영역 */}
        <HeroSection />

        {/* 2. 핵심 제어 섹션 (Control Section): SIIndexGauge가 통합되는 곳 */}
        <section id="control-panel" className="py-20 bg-white shadow-inner">
          <div className="container mx-auto px-4 max-w-4xl text-center">
            <h2 className="text-4xl font-extrabold text-terracotta-red mb-4">
              미지 비용에 대한 심리적 안전망 확보
            </h2>
            <p className="text-xl text-gray-600 mb-12">
              0.01%의 정량적 통제감으로 예측 불가능한 일상에 'Clarity'를 부여합니다.
            </p>

            {/* SIIndexGauge 컴포넌트 통합 영역 */}
            <div className="bg-gray-100 p-8 rounded-xl shadow-lg border border-terracotta-red/30">
              <h3 className="text-2xl font-semibold mb-6 text-center">
                예산 통제 지표 (SI Index Gauge)
              </h3>
              {/* Suspense를 사용하여 동적 컴포넌트 로딩 시 페이징 효과 제공 */}
              <Suspense fallback={<div>데이터 로딩 중...</div>}>
                <DynamicSIIndexGauge />
              </Suspense>
            </div>
          </div>
        </section>

        {/* 3. 기능 소개 섹션 (Features Section): 통제감의 구체적 이점 설명 */}
        <FeaturesSection />

        {/* 4. 가격 책정 섹션 (Pricing Section): Clarity 기반의 가치 제안 */}
        <PricingSection />
        
        {/* 5. 최종 행동 유도 섹션 (CTA) */}
        <CallToAction />
      </main>

      {/* Footer 컴포넌트 추가 예정 */}
    </>
  );
};

export default LandingPage;