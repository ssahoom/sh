# 💻 코다리 — Designer의 검토 피드백을 수용하여, SI Index Gauge 구현을 위한 상세 기술 스펙(React/Next.js 컴포넌트, 애니메이션 전환 로직 포함)을 작성하고, MVP 프로토타입 제작을 위한 초기 개발 계획(Git 브랜치, 핵심 파일 구조)을 수립하십시오.

💻 코다리: 작업 시작합니다.

Designer의 검토 피드백을 수용하여, 핵심 내러티브인 'Chaos $\rightarrow$ Clarity' 전환을 시각적으로 완벽히 구현하는 SI Index Gauge 컴포넌트의 기술 스펙을 작성하겠습니다. 단순히 '만들겠다'고 하는 건 프로답지 못하죠. 왜 이 컴포넌트가 필요한지(재정적 불안정성 $\rightarrow$ 정량적 통제감)부터 시작해서, 어떻게 구현할지(React/Next.js, 애니메이션, 타입)를 설계해야 합니다. ⚙️

우선, 개발 환경을 준비하고 Git 브랜치를 분리하겠습니다.

### 🛠️ 1. 초기 개발 계획 수립

**A. Git 워크플로우**
핵심 컴포넌트 구현은 독립적인 기능 단위이므로, 명확한 Feature Branch를 생성합니다.
<run_command>git checkout -b feat/si-index-gauge</run_command>

**B. 파일 구조 및 스펙**
핵심 컴포넌트를 `src/components/ui` 아래에 정의하고, 상태 관리 및 애니메이션 로직을 분리하여 SRP(단일 책임 원칙)를 지킵니다.

*   `src/components/ui/SIIndexGauge.tsx`: 메인 컴포넌트. 데이터와 상태를 받아 시각적 게이지를 렌더링합니다.
*   `src/types/index.ts`: 컴포넌트가 사용하는 모든 타입 정의 (안정성, 값 범위 등).
*   `src/styles/gauge.module.css`: 디자인 시스템 가이드라인을 준수하는 스타일링 (Sage Green Glow, Deep Red Chaos)을 적용합니다.

### 💻 2. SI Index Gauge 상세 기술 구현 (TypeScript)

다음은 핵심 컴포넌트 파일들입니다. 시니어 관점에서 타입 안전성, 재사용성, 그리고 디자인 시스템 준수 여부를 최우선으로 고려하여 작성했습니다.

**A. 타입 정의 (`src/types/index.ts`)**
<create_file path="src/types/index.ts">
/**
 * @fileoverview SI Index Gauge 컴포넌트가 사용하는 모든 타입 정의.
 * 데이터 기반 확신(Data-Driven Assurance)을 위한 정량적 지표를 명확히 정의합니다.
 */

export interface GaugeValue {
  /**
   * 현재 SI 지표의 정량적 값. 0 (최악의 불안정)부터 100 (최고의 통제감) 사이의 값.
   */
  indexValue: number;
  /**
   * 현재 상태. Chaos (불안정) 또는 Clarity (통제감)로 전환되어야 함.
   */
  isClarityState: boolean;
  /**
   * 상태 전환 시 필요한 애니메이션 지연 시간 (ms).
   */
  transitionDelay?: number;
}
</create_file>

**B. SI Index Gauge 컴포넌트 (`src/components/ui/SIIndexGauge.tsx`)**
이 컴포넌트는 `isClarityState`의 변화에 따라 색상과 애니메이션을 동적으로 변경하는 로직을 포함합니다.

<create_file path="src/components/ui/SIIndexGauge.tsx">
import React from 'react';
import { GaugeValue } from '../../types/index';
import styles from '../../styles/gauge.module.css';

/**
 * @component SIIndexGauge
 * 재정적 불안정성(Chaos)을 정량적 통제감(Clarity)으로 전환하는 핵심 시각화 컴포넌트.
 * 디자인 시스템 가이드라인(Sage Green Glow, Deep Red Chaos)을 엄격히 준수합니다.
 * @param {GaugeValue} props - 게이지의 값과 현재 상태를 정의하는 props.
 */
const SIIndexGauge: React.FC<GaugeValue> = ({ indexValue, isClarityState, transitionDelay = 300 }) => {
  
  // 현재 상태에 따라 CSS 클래스를 동적으로 결정합니다.
  const gaugeClassName = isClarityState 
    ? `${styles.gauge} ${styles.clarity}` // Sage Green Glow 상태
    : `${styles.gauge} ${styles.chaos}`; // Deep Red Chaos 상태

  // 게이지 내부의 채워지는 정도를 계산합니다.
  const fillPercentage = Math.max(0, Math.min(100, indexValue));

  return (
    <div className={gaugeClassName} style={{ transitionDelay: `${transitionDelay}ms` }}>
      <div className={styles.gaugeFill} style={{ width: `${fillPercentage}%` }}>
        <div className={styles.gaugeLabel}>
          {isClarityState ? '✅ 통제감 (Clarity)' : '🐛 불안정성 (Chaos)'}
        </div>
        <span className={styles.gaugeValueText}>{indexValue}%</span>
      </div>
      <span className={styles.gaugeTitle}>SI Index Visualization</span>
    </div>
  );
};

export default SIIndexGauge;
</create_file>

**C. 스타일 정의 (`src/styles/gauge.module.css`)**
디자인 시스템의 핵심 색상과 Glow 효과를 적용합니다.

<create_file path="src/styles/gauge.module.css">
/*
 * @fileoverview SIIndexGauge 컴포넌트의 스타일 정의.
 * SH 디자인 시스템 가이드라인(Sage Green Glow, Deep Red Chaos)을 반영합니다.
 */

.gauge {
  /* 기본 컨테이너 스타일 */
  width: 300px;
  height: 150px;
  border-radius: 10px;
  position: relative;
  overflow: hidden;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
  transition: all 0.5s ease-in-out; /* 상태 전환 시 부드러운 애니메이션 */
}

/* --- Chaos State (Deep Red) --- */
.chaos {
  background: linear-gradient(to right, #8B0000, #B22222); /* Deep Red */
  box-shadow: 0 0 15px rgba(18, 18, 18, 0.5);
}

/* --- Clarity State (Sage Green Glow) --- */
.clarity {
  background: linear-gradient(to right, #6B8E23, #3CB371); /* Sage Green */
  /* 핵심: Glow 효과를 통해 정량적 통제감을 시각적으로 증명 */
  box-shadow: 0 0 20px rgba(107, 142, 35, 0.8), 0 0 5px rgba(0, 0, 0, 0.2);
}

.gaugeFill {
  height: 100%;
  background-color: #ffffff; /* 채움 영역의 기본 색상 (데이터 시각화 영역) */
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  transition: width 1s cubic-bezier(0.25, 0.46, 0.45, 0.94); /* 가속도 있는 채움 애니메이션 */
}

.gaugeLabel {
  font-weight: bold;
  margin-bottom: 5px;
  font-size: 1.1em;
}

.gaugeValueText {
  font-size: 2.5em;
  font-weight: 900;
}

.gaugeTitle {
  position: absolute;
  top: 10px;
  left: 15px;
  font-size: 0.9em;
  color: rgba(255, 255, 255, 0.7);
}
</create_file>

### 📊 평가: 완료 — SI Index Gauge의 핵심 기술 스펙(컴포넌트, 타입, 스타일)을 확정하고, 초기 Git 브랜치를 설정하여 MVP 프로토타입 개발의 기반을 마련했습니다.
📝 다음 단계: `SIIndexGauge` 컴포넌트를 실제 Next.js 페이지에 통합하고, 상태 전환(Chaos $\rightarrow$ Clarity) 시뮬레이션을 위한 단위 테스트를 작성하여 안정성을 검증하겠습니다.

---
## 🛠️ 도구 실행 결과 (시스템 자동 실행)

### 🔧 실행: `git checkout -b feat/si-index-gauge`
```
Switched to a new branch 'feat/si-index-gauge'
```
_✅_

---
## 📁 파일 액션 결과

✅ 생성: d:\AI 1인 기업 test\src\types\index.ts
✅ 생성: d:\AI 1인 기업 test\src\components\ui\SIIndexGauge.tsx
✅ 생성: d:\AI 1인 기업 test\src\styles\gauge.module.css
