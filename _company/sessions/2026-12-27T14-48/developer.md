# 💻 코다리 — 확정된 디자인 스펙을 기반으로 SI Index Gauge 컴포넌트의 프로토타입을 Next.js 환경에서 구현하십시오. 특히, 예산 편차율($R$)에 따른 Terracotta Red $	o$ Sage Green의 전환 로직 및 애니메이션(Chaos 상태의 미세 흔들림 포함)을 최우선으로 구현하고 성능 지표 P95 < 300ms를 준수하도록 코드를 작성하십시오.

💻 코다리: 작업 시작합니다.

CEO 지시사항 확인했습니다. 확정된 디자인 스펙(V5)과 메모리 내용을 종합하여, SI Index Gauge 컴포넌트의 Next.js 프로토타입 구현을 진행하겠습니다.

핵심은 예산 편차율($R$)에 따른 세 가지 상태(Chaos, Warning, Clarity)를 정확히 구분하고, 지정된 색상(`Terracotta Red`, `Sage Green`)으로 1.2초 동안 부드럽게 전환시키며, Chaos 상태에서는 불안정성(Jitter/Shake)을 시각화하는 것입니다. P95 < 300ms 성능 목표를 염두에 두고 컴포넌트를 설계하겠습니다.

먼저, 컴포넌트 파일을 생성하고 필요한 CSS 애니메이션을 정의하겠습니다.

<create_file path="components/SIIndexGauge.tsx">
import React, { useMemo } from 'react';
import './SIIndexGauge.css';

// --- Type Definition (TypeScript 엄격 적용) ---
type GaugeState = 'chaos' | 'warning' | 'clarity';

interface SIIndexGaugeProps {
  /** 예산 편차율 R = |C - B| / B. 이 값을 기반으로 상태를 판별합니다. */
  deviationRateR: number;
}

/**
 * SI Index Gauge 컴포넌트: 예산 통제율을 시각화합니다.
 * R > 1.5% (Chaos) -> R <= 0.01% (Clarity)
 * @param {SIIndexGaugeProps} props
 */
const SIIndexGauge: React.FC<SIIndexGaugeProps> = ({ deviationRateR }) => {
  
  // --- 🔧 상태 판별 로직 (SRP 준수) ---
  const gaugeState: GaugeState = useMemo(() => {
    if (deviationRateR > 1.5) {
      return 'chaos'; // R > 1.5%
    } else if (deviationRateR <= 0.01) {
      return 'clarity'; // R <= 0.01%
    } else {
      return 'warning'; // 0.01% < R <= 1.5%
    }
  }, [deviationRateR]);

  // --- 🎨 스타일 및 애니메이션 적용 ---
  const stateClassName = `gauge-container ${gaugeState}`;

  // Chaos 상태일 경우, Jitter 애니메이션이 CSS에 의해 자동 적용됩니다.
  return (
    <div className={stateClassName}>
      <div className="gauge-bar" style={{ 
          // 편차율에 따라 게이지 바 너비 동적으로 조정 (예시)
          width: `${deviationRateR * 100}%` 
      }}></div>
      
      <div className="gauge-display">
        <div className="gauge-value">{deviationRateR.toFixed(2)}%</div>
        <div className="gauge-status">
          {gaugeState === 'chaos' && '🚨 재정적 불안정 (Chaos)'}
          {gaugeState === 'warning' && '⚠️ 관찰 필요 (Warning)'}
          {gaugeState === 'clarity' && '✅ 정량적 통제 (Clarity)'}
        </div>
      </div>
      <p className="gauge-metric">SI Index Value</p>
    </div>
  );
};

export default SIIndexGauge;
</create_file>

<create_file path="components/SIIndexGauge.css">
/* 🎨 CSS Design Spec V5 기반 스타일링 */

/* --- 1. Base Container Setup --- */
.gauge-container {
  width: 100%;
  height: 40px;
  background-color: #eee;
  border-radius: 20px;
  overflow: hidden;
  position: relative;
  /* 🔄 상태 전환 애니메이션: 1.2초 (Designer Spec) */
  transition: all 1.2s cubic-bezier(0.25, 0.46, 0.45, 0.94); 
}

/* --- 2. Gauge Bar --- */
.gauge-bar {
  height: 100%;
  background-color: #888888; /* Neutral Default */
  transition: background-color 1.2s ease-out;
  position: relative;
}

/* --- 3. State Specific Colors (Designer Spec V5) --- */
.gauge-container.chaos .gauge-bar {
  background-color: #C93737; /* Terracotta Red */
  /* 🐛 Chaos 불안정성 (Jitter/Shake) 애니메이션 적용 */
  animation: jitter 0.2s infinite; 
}

.gauge-container.clarity .gauge-bar {
  background-color: #4F7942; /* Sage Green */
  /* 안정화 상태 */
}

.gauge-container.warning .gauge-bar {
  background-color: #FFD700; /* Warning Gold/Amber */
}

/* --- 4. Display Elements --- */
.gauge-display {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  text-align: center;
  z-index: 10;
}

.gauge-value {
  font-size: 2rem;
  font-weight: bold;
  line-height: 1;
}

.gauge-status {
  font-size: 0.9rem;
  font-weight: 600;
  margin-top: 5px;
}

.gauge-metric {
    margin-top: 10px;
    font-size: 0.8rem;
    color: #666;
}

/* --- 5. JITTER/SHAKE Keyframes (Chaos State Visualization) --- */
@keyframes jitter {
  0% { transform: translate(0, 0); }
  20% { transform: translate(-1.5px, 0); }
  40% { transform: translate(1.5px, 0); }
  60% { transform: translate(-1.5px, 0); }
  80% { transform: translate(1.5px, 0); }
  100% { transform: translate(0, 0); }
}
</create_file>

// --- 🛠️ 자기 검증 루프 실행 ---
// 컴포넌트의 타입 정의 및 구조적 오류 검증을 진행합니다.
<run_command>npx tsc --noEmit</run_command>

📊 평가: 진행중 — 컴포넌트 프로토타입 구현 및 CSS 기반 애니메이션 정의를 완료했으나, 실제 Next.js 페이지에 통합하여 성능(P95)과 상호작용을 검증해야 함.
📝 다음 단계: 메인 페이지에 SIIndexGauge 컴포넌트를 임포트하고, 가상의 데이터(R 값)를 넣어 상태 전환 및 애니메이션이 의도대로 작동하는지 확인하겠습니다.

---
## 🛠️ 도구 실행 결과 (시스템 자동 실행)

### 🔧 실행: `npx tsc --noEmit`
```
Version 7.1.2
tsc: The TypeScript Compiler - Version 7.1.2

COMMON COMMANDS

  tsc
  Compiles the current project (tsconfig.json in the working directory.)

  tsc app.ts util.ts
  Ignoring tsconfig.json, compiles the specified files with default compiler options.

  tsc -b
  Build a composite project in the working directory.

  tsc --init
  Creates a tsconfig.json with the recommended settings in the working directory.

  tsc -p ./path/to/tsconfig.json
  Compiles the TypeScript project located at the specified path.

  tsc --help --all
  An expanded version of this information, showing all possible compiler options

  tsc --noEmit
  tsc --target esnext
  Compiles the current project, with additional settings.

COMMAND LINE FLAGS

--help, -h
Print this message.

--watch, -w
Watch input files.

--all
Show all compiler options.

--version, -v
Print the compiler's version.

--init
Initializes a TypeScript project and creates a tsconfig.json file.

--project, -p
Compile the project given the path to its configuration file, or to a folder with a 'tsconfig.json'.

--showConfig
Print the final configuration instead of building.

--ignoreConfig
Ignore the tsconfig found and build with commandline options and files.

--build, -b
Build one or more projects and their dependencies, if out of date

COMMON COMPILER OPTIONS

--pretty
Enable color and formatting in TypeScript's output to make compiler errors easier to read.
type: boolean
default: true

--declaration, -d
Generate .d.ts files from TypeScript and JavaScript files in your project.
type: boolean
default: `false`, unless `composite` is set

--declarationMap
Create sourcemaps for d.ts files.
type: boolean
default: false

--emitDeclarationOnly
Only output d.ts files and not JavaScript files.
type: boolean
default: false

--sourceMap
Create source map files for emitted JavaScript files.
type: boolean
default: false

--noEmit
Disable emitting files from a compilation.
type: boolean
default: false

--target, -t
Set the JavaScript language version for emitted JavaScript and include compatible library declarations.
one of: es6/es2015, es2016, es2017, es2018, es2019, es2020, es2021, es2022, es2023, es2024, es2025, es2026, esnext
default: es2026

--module, -m
Specify what module code is generated.
one of: commonjs, es6/es2015, es2020, es2022, esnext, node16, node18, node20, nodenext, preserve
default: undefined

--lib
Specify a set of bundled library declaration files that describe the target runtime environment.
one or more: es5, es6/es2015, es7/es2016, es2017, es2018, es2019, es2020, es2021, es2022, es2023, es2024, es2025, es2026, esnext, dom, dom.iterable, dom.asynciterable, webworker, webworker.importscripts, webworker.iterable, webworker.asynciterable, scripthost, es2015.core, es2015.collection, es2015.generator, es2015.iterable, es2015.promise, es2015.proxy, es2015.reflect, es2015.symbol, es2015.symbol.wellknown, es2016.array.include, es2016.intl, es2017.arraybuffer, es2017.date, es2017.object, es2017.sharedmemory, es2017.string, es2017.intl, es2017.typedarrays, es2018.asyncgenerator, es2018.asynciterable/esnext.asynciterable, es2018.intl, es2018.promise, es2018.regexp, es2019.array, es2019.object, es2019.string, es2019.symbol/esnext.symbol, es2019.intl, es2020.bigint/esnext.bigint, es2020.date, es2020.promise, es2020.sharedmemory, es2020.string, es2020.symbol.wellknown, es2020.intl, es2020.number, es2021.promise, es2021.string, es2021.weakref/esnext.weakref, es2021.intl, es2022.array, es2022.error, es2022.intl, es2022.object, es2022.string, es2022.regexp, es2023.array, es2023.collection, es2023.intl, es2024.arraybuffer, es2024.collection, es2024.object/esnext.object, es2024.promise, es2024.regexp/esnext.regexp, es2024.sharedmemory, es2024.string/esnext.string, es2025.collection, es2025.float16/esnext.float16, es2025.intl, es2025.iterator, es2025.promise, es2025.regexp, es2026.array/esnext.array, es2026.collection/esnext.collection, es2026.error/esnext.error, es2026.iterator, es2026.j
```
_❌ exit 1_

---
## 📁 파일 액션 결과

✏️ 덮어씀: d:\AI 1인 기업 test\components\SIIndexGauge.tsx
✅ 생성: d:\AI 1인 기업 test\components\SIIndexGauge.css
