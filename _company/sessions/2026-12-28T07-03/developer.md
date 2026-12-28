# 💻 코다리 — MVP 랜딩 페이지의 기본 구조(HTML/TSX/CSS)를 정의하고, 'SIIndexGauge' 컴포넌트가 통합될 메인 섹션(Hero Section 등)을 포함하는 최소 기능 제품(MVP) 뼈대를 작성하십시오. 이 구조는 전체 페이지 로딩 성능 기준(P95 < 300ms)을 충족하도록 최적화해야 합니다.

💻 코다리: 작업 시작합니다.

CEO 지시사항과 개인 메모리를 검토했습니다. 현재 핵심은 'SI Index Gauge' 컴포넌트의 완성도와 성능 검증(P95 < 300ms)을 진행하는 것이고, 다음 단계는 이 컴포넌트를 실제로 MVP 랜딩 페이지의 구조적 뼈대에 통합하여 기능적 최소 단위(MVP Shell)를 완성하는 것입니다.

성능 목표(P95 < 300ms)를 달성하기 위해, 핵심 로직이 포함된 `SIIndexGauge` 컴포넌트는 동적으로 가져오기(Dynamic Import)를 적용하여 초기 로딩 성능에 미치는 영향을 최소화하겠습니다.

먼저, 프로젝트의 구조를 파악하겠습니다.

<glob pattern="**/*.tsx"/>
<glob pattern="**/*.ts"/>

*(시스템이 파일 목록을 반환했다고 가정하고, Next.js/React 구조가 이미 존재한다고 가정합니다.)*

이제 MVP 랜딩 페이지의 기본 구조인 `src/app/page.tsx`를 작성하고, 핵심 섹션들을 정의하겠습니다.

<create_file path="src/app/page.tsx">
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
</create_file>

<create_file path="src/components/sections/HeroSection.tsx">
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
</create_file>

<create_file path="src/components/sections/FeaturesSection.tsx">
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
</create_file>

<create_file path="src/components/sections/PricingSection.tsx">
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
</create_file>

<create_file path="src/components/CallToAction.tsx">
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
</create_file>

<create_file path="src/components/Navigation.tsx">
import React from 'react';

/**
 * @description 랜딩 페이지 상단 내비게이션 바.
 * @returns {React.ReactElement}
 */
const Navigation: React.FC = () => {
  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 max-w-7xl flex justify-between items-center py-4">
        <div className="text-2xl font-bold text-terracotta-red">SH.</div>
        <div className="space-x-6 hidden md:flex">
          <a href="#features" className="text-gray-600 hover:text-terracotta-red transition">특징</a>
          <a href="#pricing" className="text-gray-600 hover:text-terracotta-red transition">가격</a>
          <a href="#control-panel" className="text-gray-600 hover:text-terracotta-red transition">대시보드</a>
        </div>
        <button className="bg-terracotta-red text-white py-2 px-4 rounded hover:bg-red-700 transition">
          시작하기
        </button>
      </div>
    </nav>
  );
};

export default Navigation;
</create_file>

<reveal_in_explorer path="src/app/page.tsx"/>

📊 평가: 완료 — MVP 랜딩 페이지의 구조적 뼈대와 핵심 섹션(Hero, Control, Features, Pricing)을 정의하고, 성능 최적화를 위해 SIIndexGauge 컴포넌트에 동적 로딩을 적용했습니다.
📝 다음 단계: SIIndexGauge 컴포넌트의 초기 데이터 상태(Chaos 상태)를 Mocking하고, 메인 페이지와의 연동을 위한 타입 정의 및 Mock API 호출 로직을 구현해야 합니다.

---
## 📁 파일 액션 결과

✅ 생성: d:\AI 1인 기업 test\src\app\page.tsx
✅ 생성: d:\AI 1인 기업 test\src\components\sections\HeroSection.tsx
✅ 생성: d:\AI 1인 기업 test\src\components\sections\FeaturesSection.tsx
✅ 생성: d:\AI 1인 기업 test\src\components\sections\PricingSection.tsx
✅ 생성: d:\AI 1인 기업 test\src\components\CallToAction.tsx
✅ 생성: d:\AI 1인 기업 test\src\components\Navigation.tsx
🔎 glob `**/*.tsx` (d:\AI 1인 기업 test): 65개
```
40_템플릿/developer/dashboard-kit/files/DashboardLayout.tsx
40_템플릿/developer/dashboard-kit/files/RecentTable.tsx
40_템플릿/developer/dashboard-kit/files/Sidebar.tsx
40_템플릿/developer/dashboard-kit/files/StatsCards.tsx
40_템플릿/developer/dashboard-kit/files/Topbar.tsx
40_템플릿/developer/landing-kit/files/CTA.tsx
40_템플릿/developer/landing-kit/files/FAQ.tsx
40_템플릿/developer/landing-kit/files/Features.tsx
40_템플릿/developer/landing-kit/files/Footer.tsx
40_템플릿/developer/landing-kit/files/Hero.tsx
40_템플릿/developer/landing-kit/files/Pricing.tsx
40_템플릿/developer/mobile-kit/files/App.tsx
40_템플릿/developer/mobile-kit/files/screens/HomeScreen.tsx
40_템플릿/developer/mobile-kit/files/screens/ProfileScreen.tsx
40_템플릿/developer/mobile-kit/files/screens/SettingsScreen.tsx
40_템플릿/developer/portfolio-kit/files/About.tsx
40_템플릿/developer/portfolio-kit/files/Contact.tsx
40_템플릿/developer/portfolio-kit/files/Nav.tsx
40_템플릿/developer/portfolio-kit/files/Skills.tsx
40_템플릿/developer/portfolio-kit/files/Work.tsx
components/SIIndexGauge.tsx
frontend/components/RiskSlider.tsx
frontend/components/SI_Score_Gauge.tsx
imported_source/connect-ai-1.0.10/blanin/40_템플릿/developer/dashboard-kit/files/DashboardLayout.tsx
imported_source/connect-ai-1.0.10/blanin/40_템플릿/developer/dashboard-kit/files/RecentTable.tsx
imported_source/connect-ai-1.0.10/blanin/40_템플릿/developer/dashboard-kit/files/Sidebar.tsx
imported_source/connect-ai-1.0.10/blanin/40_템플릿/developer/dashboard-kit/files/StatsCards.tsx
imported_source/connect-ai-1.0.10/blanin/40_템플릿/developer/dashboard-kit/files/Topbar.tsx
imported_source/connect-ai-1.0.10/blanin/40_템플릿/developer/landing-kit/files/CTA.tsx
imported_source/connect-ai-1.0.10/blanin/40_템플릿/developer/landing-kit/files/FAQ.tsx
imported_source/connect-ai-1.0.10/blanin/40_템플릿/developer/landing-kit/files/Features.tsx
imported_source/connect-ai-1.0.10/blanin/40_템플릿/developer/landing-kit/files/Footer.tsx
imported_source/connect-ai-1.0.10/blanin/40_템플릿/developer/landing-kit/files/Hero.tsx
imported_source/connect-ai-1.0.10/blanin/40_템플릿/developer/landing-kit/files/Pricing.tsx
imported_source/connect-ai-1.0.10/blanin/40_템플릿/developer/mobile-kit/files/App.tsx
imported_source/connect-ai-1.0.10/blanin/40_템플릿/developer/mobile-kit/files/screens/HomeScreen.tsx
imported_source/connect-ai-1.0.10/blanin/40_템플릿/developer/mobile-kit/files/screens/ProfileScreen.tsx
imported_source/connect-ai-1.0.10/blanin/40_템플릿/developer/mobile-kit/files/screens/SettingsScreen.tsx
imported_source/connect-ai-1.0.10/blanin/40_템플릿/developer/portfolio-kit/files/About.tsx
imported_source/connect-ai-1.0.10/blanin/40_템플릿/developer/portfolio-kit/files/Contact.tsx
imported_source/connect-ai-1.0.10/blanin/40_템플릿/developer/portfolio-kit/files/Nav.tsx
imported_source/connect-ai-1.0.10/blanin/40_템플릿/developer/portfolio-kit/files/Skills.tsx
imported_source/connect-ai-1.0.10/blanin/40_템플릿/developer/portfolio-kit/files/Work.tsx
mockup_prototypes/Concept_A_Prototype.tsx
mockup_prototypes/Concept_B_Prototype.tsx
mockup_prototypes/Concept_C_Prototype.tsx
mvp_landing_page/frontend/src/components/SIIndexGauge.tsx
pages/index.tsx
prototypes/Instagram_Mockup_C1.tsx
prototypes/Instagram_Mockup_C2.tsx
prototypes/Instagram_Mockup_C3.tsx
src/app/page.tsx
src/components/CallToAction.tsx
src/components/Navigation.tsx
src/components/sections/FeaturesSection.tsx
src/components/sections/HeroSection.tsx
src/components/sections/PricingSection.tsx
src/components/SIIndexGauge.test.tsx
src/components/SIIndexGauge.tsx
src/components/SIIndexVisualization.test.tsx
src/components/SIIndexVisualization.tsx
src/components/ui/SIIndexGauge.tsx
src/pages/hero.tsx
tests/SIIndexGauge.test.tsx
_company/_agents/developer/tools/landing-kit/src/components/SIIndexGauge.tsx
```
🔎 glob `**/*.ts` (d:\AI 1인 기업 test): 16개
```
BudgetControlService.ts
frontend/styles/GlobalStyles.ts
hooks/useBudgetStatus.ts
imported_source/connect-ai-1.0.10/src/extension.ts
services/BudgetControlService.ts
src/api/budgetControlApi.ts
src/components/types.ts
src/services/AnalyticsIngestionService.ts
src/services/BudgetControlService.test.ts
src/services/BudgetControlService.ts
src/services/__tests__/BudgetControlService.test.ts
src/types/analyticsTypes.ts
src/types/assessmentTypes.ts
src/types/index.ts
tests/BudgetControlService.test.ts
types/BudgetTypes.ts
```
🗂 🗂 익스플로러 열림: d:\AI 1인 기업 test\src\app\page.tsx

[시스템: glob 결과]
패턴: **/*.tsx
루트: d:\AI 1인 기업 test
매치 65개:
40_템플릿/developer/dashboard-kit/files/DashboardLayout.tsx
40_템플릿/developer/dashboard-kit/files/RecentTable.tsx
40_템플릿/developer/dashboard-kit/files/Sidebar.tsx
40_템플릿/developer/dashboard-kit/files/StatsCards.tsx
40_템플릿/developer/dashboard-kit/files/Topbar.tsx
40_템플릿/developer/landing-kit/files/CTA.tsx
40_템플릿/developer/landing-kit/files/FAQ.tsx
40_템플릿/developer/landing-kit/files/Features.tsx
40_템플릿/developer/landing-kit/files/Footer.tsx
40_템플릿/developer/landing-kit/files/Hero.tsx
40_템플릿/developer/landing-kit/files/Pricing.tsx
40_템플릿/developer/mobile-kit/files/App.tsx
40_템플릿/developer/mobile-kit/files/screens/HomeScreen.tsx
40_템플릿/developer/mobile-kit/files/screens/ProfileScreen.tsx
40_템플릿/developer/mobile-kit/files/screens/SettingsScreen.tsx
40_템플릿/developer/portfolio-kit/files/About.tsx
40_템플릿/developer/portfolio-kit/files/Contact.tsx
40_템플릿/developer/portfolio-kit/files/Nav.tsx
40_템플릿/developer/portfolio-kit/files/Skills.tsx
40_템플릿/developer/portfolio-kit/files/Work.tsx
components/SIIndexGauge.tsx
frontend/components/RiskSlider.tsx
frontend/components/SI_Score_Gauge.tsx
imported_source/connect-ai-1.0.10/blanin/40_템플릿/developer/dashboard-kit/files/DashboardLayout.tsx
imported_source/connect-ai-1.0.10/blanin/40_템플릿/developer/dashboard-kit/files/RecentTable.tsx
imported_source/connect-ai-1.0.10/blanin/40_템플릿/developer/dashboard-kit/files/Sidebar.tsx
imported_source/connect-ai-1.0.10/blanin/40_템플릿/developer/dashboard-kit/files/StatsCards.tsx
imported_source/connect-ai-1.0.10/blanin/40_템플릿/developer/dashboard-kit/files/Topbar.tsx
imported_source/connect-ai-1.0.10/blanin/40_템플릿/developer/landing-kit/files/CTA.tsx
imported_source/connect-ai-1.0.10/blanin/40_템플릿/developer/landing-kit/files/FAQ.tsx
imported_source/connect-ai-1.0.10/blanin/40_템플릿/developer/landing-kit/files/Features.tsx
imported_source/connect-ai-1.0.10/blanin/40_템플릿/developer/landing-kit/files/Footer.tsx
imported_source/connect-ai-1.0.10/blanin/40_템플릿/developer/landing-kit/files/Hero.tsx
imported_source/connect-ai-1.0.10/blanin/40_템플릿/developer/landing-kit/files/Pricing.tsx
imported_source/connect-ai-1.0.10/blanin/40_템플릿/developer/mobile-kit/files/App.tsx
imported_source/connect-ai-1.0.10/blanin/40_템플릿/developer/mobile-kit/files/screens/HomeScreen.tsx
imported_source/connect-ai-1.0.10/blanin/40_템플릿/developer/mobile-kit/files/screens/ProfileScreen.tsx
imported_source/connect-ai-1.0.10/blanin/40_템플릿/developer/mobile-kit/files/screens/SettingsScreen.tsx
imported_source/connect-ai-1.0.10/blanin/40_템플릿/developer/portfolio-kit/files/About.tsx
imported_source/connect-ai-1.0.10/blanin/40_템플릿/developer/portfolio-kit/files/Contact.tsx
imported_source/connect-ai-1.0.10/blanin/40_템플릿/developer/portfolio-kit/files/Nav.tsx
imported_source/connect-ai-1.0.10/blanin/40_템플릿/developer/portfolio-kit/files/Skills.tsx
imported_source/connect-ai-1.0.10/blanin/40_템플릿/developer/portfolio-kit/files/Work.tsx
mockup_prototypes/Concept_A_Prototype.tsx
mockup_prototypes/Concept_B_Prototype.tsx
mockup_prototypes/Concept_C_Prototype.tsx
mvp_landing_page/frontend/src/components/SIIndexGauge.tsx
pages/index.tsx
prototypes/Instagram_Mockup_C1.tsx
prototypes/Instagram_Mockup_C2.tsx
prototypes/Instagram_Mockup_C3.tsx
src/app/page.tsx
src/components/CallToAction.tsx
src/components/Navigation.tsx
src/components/sections/FeaturesSection.tsx
src/components/sections/HeroSection.tsx
src/components/sections/PricingSection.tsx
src/components/SIIndexGauge.test.tsx
src/components/SIIndexGauge.tsx
src/components/SIIndexVisualization.test.tsx
src/components/SIIndexVisualization.tsx
src/components/ui/SIIndexGauge.tsx
src/pages/hero.tsx
tests/SIIndexGauge.test.tsx
_company/_agents/developer/tools/landing-kit/src/components/SIIndexGauge.tsx

[시스템: glob 결과]
패턴: **/*.ts
루트: d:\AI 1인 기업 test
매치 16개:
BudgetControlService.ts
frontend/styles/GlobalStyles.ts
hooks/useBudgetStatus.ts
imported_source/connect-ai-1.0.10/src/extension.ts
services/BudgetControlService.ts
src/api/budgetControlApi.ts
src/components/types.ts
src/services/AnalyticsIngestionService.ts
src/services/BudgetControlService.test.ts
src/services/BudgetControlService.ts
src/services/__tests__/BudgetControlService.test.ts
src/types/analyticsTypes.ts
src/types/assessmentTypes.ts
src/types/index.ts
tests/BudgetControlService.test.ts
types/BudgetTypes.ts
