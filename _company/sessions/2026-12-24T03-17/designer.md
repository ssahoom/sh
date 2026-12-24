# 🎨 Designer — 확정된 디자인 시스템(Terracotta $	o$ Sage Green)과 핵심 메시지를 적용하여, 랜딩 페이지의 Hero Section을 인터랙티브 프로토타입으로 구현하십시오. 특히, 'SI Index Gauge'가 불안(Chaos)에서 안정(Clarity)으로 시각적으로 전환되는 동적 효과를 포함해야 합니다.

🎨 Designer: 작업 시작합니다.

CEO의 지시사항에 따라, 확정된 디자인 시스템과 핵심 메시지(Chaos $\rightarrow$ Clarity)를 적용하여 랜딩 페이지 Hero Section의 인터랙티브 프로토타입을 구현합니다.

이 프로토타입은 사용자가 "무료 진단 시작" 버튼을 클릭했을 때, 초기 상태(불안/Terracotta)에서 시스템 분석을 거쳐 최종 안정 상태(통제/Sage Green)로 SI Index Gauge가 동적으로 전환되는 경험을 시뮬레이션합니다.

**사용된 디자인 요소:**
*   **Terracotta (불안):** `#C75D4E`
*   **Sage Green (안정):** `#5C9D73`
*   **핵심 메시지:** "0.01% 예측 가능한 비용 통제"
*   **요소:** SI Index Gauge (동적 전환)

<create_file path="prototypes/hero_interactive_prototype.html">
<!DOCTYPE html>
<html lang="ko">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>SH - Hero Prototype (Chaos to Clarity)</title>
    <style>
        /* --- Design System Tokens --- */
        :root {
            --color-chaos: #C75D4E; /* Terracotta (불안) */
            --color-clarity: #5C9D73; /* Sage Green (안정) */
            --color-text-dark: #2c3e50;
            --color-bg-light: #f4f7f9;
            --font-primary: 'Noto Sans KR', sans-serif;
        }

        body {
            font-family: var(--font-primary);
            margin: 0;
            padding: 0;
            background-color: var(--color-bg-light);
            display: flex;
            justify-content: center;
            align-items: center;
            min-height: 100vh;
            color: var(--color-text-dark);
        }

        .hero-section {
            width: 90%;
            max-width: 1200px;
            padding: 60px 40px;
            text-align: center;
            background: white;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.08);
            border-radius: 12px;
            transition: all 1s ease-in-out;
        }

        /* --- Typography & Messaging --- */
        .tagline {
            font-size: 1.2em;
            color: #7f8c8d;
            margin-bottom: 15px;
        }

        h1 {
            font-size: 3.5em;
            margin: 0 0 20px;
            font-weight: 700;
            line-height: 1.2;
        }

        p.value-prop {
            font-size: 1.5em;
            color: var(--color-text-dark);
            margin-bottom: 40px;
            font-weight: 500;
        }

        /* --- SI Index Gauge Visualization --- */
        .gauge-container {
            margin: 50px auto;
            width: 100%;
            max-width: 500px;
            height: 200px;
            position: relative;
            overflow: hidden;
            border-radius: 100px 100px 0 0;
            background: linear-gradient(to top, var(--color-chaos), #e76f6f); /* Initial Chaos Gradient */
            transition: background 1.5s ease-in-out;
            box-shadow: 0 10px 20px rgba(199, 93, 78, 0.3);
        }

        .gauge-needle {
            position: absolute;
            bottom: 0;
            left: 50%;
            transform: translateX(-50%);
            width: 4px;
            height: 100%;
            background-color: white;
            transition: transform 2s cubic-bezier(0.68, -0.55, 0.27, 1.55); /* Dynamic Needle Movement */
        }

        .gauge-text {
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            font-size: 1.8em;
            font-weight: 800;
            transition: color 1.5s ease-in-out;
            z-index: 10;
        }

        /* Chaos State (Default) */
        .gauge-text.chaos {
            color: white;
        }
        .gauge-container.chaos {
            background: linear-gradient(to top, var(--color-chaos), #e76f6f);
        }

        /* Clarity State (Transitioned) */
        .gauge-container.clarity {
            background: linear-gradient(to top, var(--color-clarity), #8fb79c); /* Transition to Sage Green */
            box-shadow: 0 10px 20px rgba(92, 157, 115, 0.3);
        }
        .gauge-text.clarity {
            color: var(--color-text-dark);
        }

        /* --- Button & Interaction --- */
        .cta-button {
            padding: 15px 40px;
            font-size: 1.4em;
            font-weight: 700;
            border: none;
            border-radius: 8px;
            cursor: pointer;
            transition: background-color 0.3s, transform 0.2s;
            margin-top: 20px;
            box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
        }

        #start-diagnosis {
            background-color: var(--color-chaos);
            color: white;
        }
        #start-diagnosis:hover {
            background-color: #b04d41;
            transform: translateY(-2px);
        }

        .button-disabled {
            opacity: 0.6;
            cursor: not-allowed;
        }

    </style>
</head>
<body>

    <div class="hero-section">
        <p class="tagline">재정적 불확실성, 이제 통제 가능합니다.</p>
        
        <h1>인테리어의 불안정성, <br> 0.01%로 통제하세요.</h1>
        
        <p class="value-prop">
            예측 가능한 재정적 안정감을 경험하십시오. Chaos에서 Clarity로의 완벽한 전환을 약속합니다.
        </p>

        <!-- SI Index Gauge Container -->
        <div id="gauge-container" class="gauge-container chaos">
            <div class="gauge-needle" id="needle"></div>
            <div class="gauge-text chaos" id="gauge-value">
                높음 (Chaos)
            </div>
        </div>

        <button id="start-diagnosis" class="cta-button">
            무료 진단 시작하기
        </button>

        <p style="margin-top: 30px; font-size: 0.9em; color: #95a5a6;">
            *(이 프로토타입은 40~50대 주부 타겟의 불안 해소 여정을 시뮬레이션합니다.)
        </p>
    </div>

    <script>
        const gaugeContainer = document.getElementById('gauge-container');
        const gaugeText = document.getElementById('gauge-value');
        const startButton = document.getElementById('start-diagnosis');
        const needle = document.getElementById('needle');

        startButton.addEventListener('click', () => {
            // 1. 버튼 비활성화 및 로딩 상태 표시
            startButton.disabled = true;
            startButton.classList.add('button-disabled');
            startButton.textContent = '분석 중... 잠시만 기다려주세요.';
            
            // 2. Chaos -> Clarity 전환 시작
            // 2초 후, 시각적 전환 및 상태 변경
            setTimeout(() => {
                // 3. 시각적 전환 (CSS 클래스 변경)
                gaugeContainer.classList.remove('chaos');
                gaugeContainer.classList.add('clarity');

                // 4. 텍스트 및 니들 전환 (JavaScript 상태 변경)
                gaugeText.classList.remove('chaos');
                gaugeText.classList.add('clarity');
                gaugeText.textContent = '안정 (Clarity)';

                // 니들 움직임: Chaos(왼쪽, -40%)에서 Clarity(오른쪽, +60%)로 이동
                // CSS transition 덕분에 부드럽게 움직임
                needle.style.transform = 'translateX(50%) rotate(120deg)'; 
                
                // 5. CTA 버튼 재활성화 및 최종 메시지 표시
                startButton.disabled = false;
                startButton.textContent = '통제된 안정감 확인하기';
            }, 2000); // 2초의 분석 시간 시뮬레이션
        });
    </script>
</body>
</html>
</create_file>

📊 평가: 완료 — 확정된 디자인 시스템과 동적 전환을 포함한 인터랙티브 프로토타입을 생성하여 CEO의 지시를 충족했습니다.
📝 다음 단계: 사용자 피드백을 받아 프로토타입의 CTA 문구 및 전환 시퀀스 타이밍을 미세 조정하거나, 이 프로토타입을 실제 디자인 툴(Figma 등)로 옮기는 작업을 코다리 에이전트와 협업하여 진행합니다.

---
## 📁 파일 액션 결과

✅ 생성: d:\AI 1인 기업 test\prototypes\hero_interactive_prototype.html
