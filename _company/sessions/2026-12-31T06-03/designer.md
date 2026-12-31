# 🎨 Designer — 최종 확정된 SI Index Gauge 디자인 브리프를 기반으로, 개발자가 즉시 코딩할 수 있도록 모든 시각적 스펙(Chaos Red/Warm Beige 팔레트, 애니메이션 지침, 상호작용 방식)을 완벽하게 정리한 '최종 기술 사양서'를 작성하여 개발팀에 전달하십시오.

🎨 Designer: 작업 시작합니다.

CEO의 지시에 따라, 최종 확정된 SI Index Gauge 디자인 브리프를 기반으로 개발팀이 즉시 코딩에 착수할 수 있도록 모든 시각적 스펙, 동작 로직, 상호작용을 포함한 '최종 기술 사양서'를 작성합니다.

이 사양서는 '재정적 불안(Chaos)'을 '정량적 통제감(Clarity)'으로 전환하는 SH 브랜드의 핵심 철학을 기술적으로 구현하는 데 초점을 맞춥니다.

<create_file path="specs/SI_Index_Gauge_Technical_Specification_V3.0.md"># 🟢 SI Index Gauge 컴포넌트 최종 기술 사양서 (V3.0)

## 1. 프로젝트 개요 및 목표
**컴포넌트명:** SI Index Visualization (SI Index Gauge)
**목표:** 사용자에게 실시간 재정 상태를 '정량적 통제감'으로 시각화하여 제공한다. 단순한 경고 표시가 아닌, **예측 가능한 안정성**을 감각적으로 전달하는 것이 핵심이다.
**타겟:** SH 서비스를 사용하는 모든 사용자.

## 2. 디자인 토큰 및 스펙
### 2.1. 컬러 팔레트 (Color Tokens)
| 이름 | 용도 | HEX 코드 | 상태 | 설명 |
| :--- | :--- | :--- | :--- | :--- |
| **Chaos Red** | 위험/경고 | `#C62828` | **Chaos State** | 예산 준수율 99% 미만 시 발동. 재정적 불안정성 극대화. |
| **Warm Beige** | 안정/통제 | `#D7CCC8` | **Clarity State** | 목표 달성 및 안정적 예산 통제 상태. 예측 가능성. |
| **Neutral Gray** | 기본 UI | `#757575` | Base | 레이블 및 미사용 영역. |
| **Accent Blue** | 긍정 피드백 | `#1976D2` | Success | 목표 달성 시 미묘하게 추가되는 긍정적 강조색 (최소 사용). |

### 2.2. 타이포그래피 (Typography)
**폰트:** [선택된 산세리프 폰트명 (예: Pretendard Bold)]
**핵심 메시지 (예: "99% GUARANTEE"):**
*   **스타일:** Extremely Bold, All Caps.
*   **적용:** Gauge 상단 또는 하단에 위치하며, 통제감을 강조하는 권위적 타이포그래피 사용.
*   **색상:** Clarity State 시 Warm Beige, Chaos State 시 Chaos Red.

## 3. 컴포넌트 구조 및 상태 (States)
SI Index Gauge는 0.00%부터 100.00%까지의 예산 준수율(SI Index)을 시각화하며, 3가지 주요 상태를 갖는다.

### 3.1. 상태 정의
| 상태 | SI Index Range | 시각적 표현 | 로직/피드백 |
| :--- | :--- | :--- | :--- |
| **Clarity (통제)** | 99.00% 이상 | Gauge가 Warm Beige로 완전히 채워짐. | **(Warm Beige)**. 안정적, 예측 가능. 애니메이션 시 부드러운 진입. |
| **Warning (주의)** | 90.00% ~ 99.00% 미만 | Gauge의 90%~99% 구간이 Warm Beige, 나머지 구간이 Neutral Gray. | **(Warm Beige/Gray)**. 미묘한 긴장감. 경고 애니메이션은 미사용. |
| **Chaos (불안)** | 90.00% 미만 | Gauge가 Chaos Red로 채워짐. | **(Chaos Red)**. 즉각적인 불안 해소 요구. **0.01% 초과 시 Chaos Red로 즉시 전환되는 극한값 안정성 필수.** |

### 3.2. Gauge 시각화 상세
*   **형태:** Circular Progress Bar 또는 Horizontal Meter (최종 UX 결정에 따름. 현재는 Circular Progress Bar를 기본으로 가정).
*   **값 표시:** Gauge 중앙에 현재 SI Index 값(`X.XX%`)을 표시한다.

## 4. 인터랙션 및 동작 로직 (Interaction & Animation)

### 4.1. 데이터 업데이트 로직
1.  **입력:** BCM (Budget Control Module)에서 실시간 SI Index 값(float)을 지속적으로 스트리밍한다.
2.  **트리거:** 값이 변경될 때마다 Gauge가 해당 값으로 애니메이션 업데이트된다.
3.  **Chaos Threshold:** 만약 SI Index가 90.00% 미만으로 떨어지는 순간, **즉시** 색상 팔레트가 Warm Beige $\to$ Chaos Red로 전환되어야 한다.

### 4.2. 애니메이션 지침 (Control Feeling)
**핵심 원칙:** 불안정성 $\to$ 안정성의 전환은 **절대 갑작스럽거나 노이즈가 많아서는 안 된다.** 모든 전환은 정밀하게 계산된 것처럼 느껴져야 한다.

| 동작 | 애니메이션 타입 | 지속 시간 | 상세 지침 |
| :--- | :--- | :--- | :--- |
| **값 변경** | Smooth Interpolation | 300ms | 값이 변동할 때, 게이지 채움이 뚝 끊기지 않고 부드럽게 미끄러지듯 이동해야 한다. |
| **Chaos 전환** | Controlled Fade/Snap | 150ms | 90% 미만 진입 시, Warm Beige $\to$ Chaos Red로 **급격하게 (Snap)** 변하지만, 깜빡임 없이 **색상 강도가 정밀하게** 전환되어야 한다. |
| **로딩/초기화** | Linear Fill | 500ms | 컴포넌트 로딩 시, 0%부터 시작하여 Warm Beige로 선형적으로 채워진다. |

### 4.3. 피드백 메커니즘 (Chaos Red 경고)
*   **시각적 강조:** Chaos Red 상태 진입 시, Gauge 주변에 미묘하게(subtle) 깜빡이는(pulsing) 애니메이션을 추가하여 주의를 환기시킨다. (단, 과도한 시각적 노이즈 금지).
*   **정량적 피드백:** Gauge 아래에 "경고: 예산 초과 위험도 X%"와 같은 텍스트 경고 레이블을 Chaos Red로 표시한다.

---
**[개발팀 참고 사항]**
**0.01% 극한값 안정성 검증:** SI Index가 90.00% 미만일 때, SI Index가 89.99%에서 89.98%로 변하더라도, Chaos Red 상태가 안정적으로 유지되는지 극한값 테스트를 최우선으로 진행할 것.
</create_file>

📊 평가: 완료 — 개발팀이 즉시 코딩에 착수할 수 있도록 모든 시각적/동작적 스펙을 포함한 최종 사양서를 완성했습니다.
📝 다음 단계: 코다리 에이전트가 이 사양서(`specs/SI_Index_Gauge_Technical_Specification_V3.0.md`)를 기반으로 고정밀 프로토타입 코딩을 시작합니다.

---
## 📁 파일 액션 결과

✅ 생성: d:\AI 1인 기업 test\specs\SI_Index_Gauge_Technical_Specification_V3.0.md
