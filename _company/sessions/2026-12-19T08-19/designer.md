# 🎨 Designer — 이전 단계에서 확정된 핵심 가치(안정감, 통제감)와 Sage Green Glow 컬러 시스템을 기반으로, 코다리(Developer)가 즉시 코딩에 착수할 수 있도록 3단계 매칭 여정의 모든 UI/UX 컴포넌트와 인터랙션을 기술적 언어(CSS, JS, API 요구사항)로 최종 정의한 QA 브리프를 산출하십시오.

🎨 Designer: QA 최종 브리프 작성을 시작합니다.

핵심 가치인 '안정감'과 '통제감'을 기술적으로 구현하고, Sage Green Glow 시스템을 즉시 코딩에 적용할 수 있도록 3단계 매칭 여정의 최종 QA 브리프를 정의합니다. 이 브리프는 SI 시뮬레이터 MVP의 모든 컴포넌트와 인터랙션에 초점을 맞춥니다.

---

# 📐 SH MVP 최종 QA 및 구현 브리프 (Codari용)

**목표:** 4050 타겟에게 '재정적 통제감'을 극대화하는 3단계 매칭 여정 구현.
**핵심 가치:** 통제감 (Control) $\rightarrow$ 안정감 (Safety)
**디자인 시스템:** Sage Green Glow (SGG)

## 🟢 1. 디자인 시스템 및 스타일 가이드

| 요소 | 명칭 | Hex Code | 용도 | 비고 |
| :--- | :--- | :--- | :--- | :--- |
| **Primary** | SGG (Base) | `#A9C7B4` | 안정적인 배경, 성공 상태 | 낮은 채도의 녹색 |
| **Accent** | SGG (Highlight) | `#4A7A6A` | 버튼, 주요 CTA, Active State | 깊고 신뢰감 있는 녹색 |
| **Glow** | SGG (Glow Effect) | `0 0 20px 5px rgba(74, 122, 106, 0.6)` | SI $\ge 0.75$ 달성 시 시각적 증명 | CSS `box-shadow` 활용 |
| **Neutral** | Background | `#F7F9F6` | 기본 페이지 배경 | 깨끗하고 편안한 톤 |
| **Text** | Primary | `#333333` | 본문 텍스트 | 가독성 최우선 (Min 16px) |

**타이포그래피:**
*   **Font Family:** Noto Sans KR (또는 유사한 고딕 계열, 따뜻하고 전문적인 느낌)
*   **Heading (H1/H2):** 28px - 36px (Bold)
*   **Body:** 16px - 18px (Regular)

## ⚙️ 2. 3단계 매칭 여정 컴포넌트 정의

### ➡️ Stage 1: 위험 변수 입력 (Input Phase)

**목표:** 사용자가 복잡한 재정적 불안을 직관적인 슬라이더 조작으로 '통제'하도록 유도.

| 컴포넌트 | 명칭 | 기술적 요구사항 | 인터랙션 정의 (JS) |
| :--- | :--- | :--- | :--- |
| `RiskSlider` | 위험 변수 슬라이더 (DCR, IRP 등 5개) | `<input type="range">` (Min 0, Max 100). 각 슬라이더 옆에 현재 값 표시. | `onInput` 이벤트 발생 시, 해당 변수 값을 `gameState`에 즉시 업데이트하고, Stage 2의 `CalculateSI` 함수에 입력 파라미터로 전달. |
| `InputLabel` | 변수 설명 레이블 | 4050 타겟에게 이해하기 쉬운 용어 사용. (예: "월평균 지출 변동성" 대신 "가족 생활비 변동 정도") | 정적 텍스트. 하지만, 값이 변할 때 슬라이더가 움직이는 방향에 따라 **아이콘 애니메이션** (`<svg>`)이 함께 움직여 직관적인 통제감을 부여. |
| `CTA Button` | '안심 진단 시작' 버튼 | `#4A7A6A` 배경, `hover` 시 `box-shadow` 미세 증가. | `onClick` 시, Stage 2로 전이. 버튼 비활성화 상태 (Disabled State)를 구현하여 재입력 방지. |

### 🔄 Stage 2: SI 지수 계산 (Processing Phase)

**목표:** 사용자의 입력이 전문적인 계산을 통해 '정량적 안심'으로 변환되는 과정을 시각화.

| 컴포넌트 | 명칭 | 기술적 요구사항 | 인터랙션 정의 (JS/API) |
| :--- | :--- | :--- | :--- |
| `LoadingState` | 로딩 인디케이터 | `<div class="spinner">` (Sage Green Glow 애니메이션 적용). | Stage 1 완료 후, `isLoading: true` 상태로 전환. **API 호출 중** 사용자에게 지루함 대신 '전문가가 신중하게 검토 중'이라는 톤앤매너 메시지 제공. |
| `API Endpoint` | SI 계산 API | `/api/v1/calculateSI` (POST). **요구사항:** 5개 위험 변수 값 (JSON array) 수신. **반환값:** `{ si_score: float, analysis_text: string }`. | `fetch` API를 사용하여 비동기 호출. 호출 성공 시, `si_score`를 받아 Stage 3의 `ScoreDisplay` 컴포넌트에 상태 업데이트. |

### ✨ Stage 3: 결과 및 매칭 제안 (Output Phase)

**목표:** SI 지수라는 '통제력'을 시각적 '안정감'으로 치환하여 사용자에게 확신 제공.

| 컴포넌트 | 명칭 | 기술적 요구사항 | 인터랙션 정의 (CSS/JS) |
| :--- | :--- | :--- | :--- |
| `ScoreDisplay` | SI 지수 시각화 컴포넌트 | **핵심 컴포넌트.** 원형 또는 게이지 형태. SI 점수(0-100%)를 시각화. | **조건부 렌더링 (Conditional Rendering):**<br>1. **SI $\ge 0.75$ (안심 범위):** 배경색 `#A9C7B4` 적용 + `Glow` CSS 클래스(`box-shadow`) 활성화. <br>2. **SI $< 0.75$ (주의 필요):** 배경색 `#F7F9F6` 적용 + `Warning` 톤앤매너 (SGG Base의 연한 주황색 톤 사용). |
| `MatchProposal` | 맞춤형 인테리어 제안 | SI 점수 분석 텍스트 (`analysis_text`)를 기반으로 동적 생성. | SI 점수가 높을수록, 제안되는 인테리어/매칭 서비스가 더 '정확'하고 '안정적'이라는 문구(`Analysis Text`)를 함께 노출. |
| `Final CTA` | '맞춤 서비스 시작' 버튼 | SI $\ge 0.75$일 경우, `SGG (Accent)` 색상 활성화. | 최종 전환 지점. 버튼 클릭 시, 매칭 프로세스 상세 페이지로 이동. |

## 🛠️ 3. 기술 요구사항 요약 (Checklist)

| 항목 | 설명 | 상태 |
| :--- | :--- | :--- |
| **React/Vue 컴포넌트** | `RiskSlider`, `ScoreDisplay`, `LoadingState` 3개 필수 구현. | $\square$ |
| **State Management** | 모든 위험 변수와 SI 지수는 단일 상태 관리(Redux/Zustand 등)를 통해 중앙 집중화. | $\square$ |
| **API 연동** | `/api/v1/calculateSI`와 성공/실패 핸들링 로직 구현. | $\square$ |
| **Glow Effect** | SI $\ge 0.75$ 조건 만족 시, `ScoreDisplay`에 동적 CSS `box-shadow` 적용. | $\square$ |
| **UX Flow** | Stage 1 $\to$ Stage 2 (Loading) $\to$ Stage 3 (Result)의 끊김 없는 전환 구현. | $\square$ |

---
📊 평가: 완료 — 핵심 가치(안정감, 통제감)를 기술적 언어로 치환한 최종 QA 브리프를 산출하여 Codari의 즉시 실행이 가능한 상태로 정의했습니다.
📝 다음 단계: Codari가 본 브리프를 기반으로 프론트엔드 컴포넌트 개발을 시작하고, API 엔드포인트 구현을 진행할 것.
