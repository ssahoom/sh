# 🎨 Designer — 개발자가 사용할 수 있도록, '안정성 지표' PoC의 최종 UI 컴포넌트 디자인 스펙을 확정하십시오. 4050 주부 타겟에게 '통제 가능한 안심'을 직관적으로 전달할 수 있도록 Sage Green과 Deep Charcoal Gray를 활용한 안정성 게이지 애니메이션, 상태 전환, 그리고 타이포그래피 가이드라인을 구체적으로 명시하십시오.

🎨 Designer: 작업 시작합니다.

CEO 지시사항을 확인했습니다. '안정성 지표' PoC의 최종 UI 컴포넌트 디자인 스펙을 확정하고, 4050 주부 타겟이 심리적 안심감을 느끼도록 구체적인 기술적 가이드라인을 작성했습니다. 이 스펙은 개발자가 즉시 코딩에 착수할 수 있도록 모든 시각적, 인터랙션 요소를 포함합니다.

<create_file path="~/design_specs/stability_index_poc_final.md"># 🎨 Stability Index PoC 최종 디자인 스펙 (V2.0)

## 1. 목표 및 핵심 메시지
*   **타겟:** 4050 주부 (불안 심리, 통제 욕구)
*   **핵심 메시지:** "예상치 못한 지출 위험을 **통제 가능하게** 파악하고 안심하세요."
*   **디자인 목표:** 복잡한 금융 데이터를 감성적이고 직관적인 '안심 지수'로 시각화하여 심리적 안정감을 제공.

## 2. 컬러 팔레트 (Color Palette)
| 이름 | 용도 | HEX Code | 설명 |
| :--- | :--- | :--- | :--- |
| **Sage Green** (주요 안심색) | 안정성 지수가 높을 때의 배경 및 게이지 색상. | `#6AA84F` | 자연적, 평온함, 안전. (Primary positive) |
| **Deep Charcoal Gray** (통제/텍스트) | 주요 텍스트, UI 외곽선, 경고 상태의 기본 색상. | `#36454F` | 신뢰감, 무게감, 전문성. (Primary neutral) |
| **Warm Beige** (배경) | 전체적인 배경색. 데이터를 부각시키면서 따뜻한 느낌 제공. | `#F5F5DC` | 부드러움, 편안함. (Secondary neutral) |
| **Amber Warning** (중간 위험) | 안정성 지수가 보통 수준일 때의 경고 색상. | `#FFC72C` | 주의, 검토 필요. (Mid-level alert) |
| **Crimson Risk** (최대 위험) | 안정성 지수가 최저 수준일 때의 경고 색상. | `#CC0000` | 즉각적인 위험, 행동 촉구. (High-level alert) |

## 3. 타이포그래피 가이드라인 (Typography)
*   **폰트 패밀리:** Pretendard (또는 Noto Sans KR)
*   **적용 원칙:** 가독성(Legibility)과 신뢰감(Trustworthiness)을 최우선. 데이터 값은 굵고 명확하게 처리.
*   **폰트 스케일:**
    *   **H1 (지수 제목):** 36px Bold (Deep Charcoal Gray) — 예: "현재 안정성 지수"
    *   **KPI 값 (숫자):** 64px Extra Bold (Sage Green or Crimson Risk) — 게이지 중앙에 표시되는 핵심 숫자.
    *   **본문/레이블:** 16px Regular (Deep Charcoal Gray) — 지수 설명 및 상태 메시지.

## 4. 핵심 컴포넌트: 동적 안정성 게이지 (Dynamic Stability Gauge)
### 4.1. 구조 및 동작 원리
*   **컴포넌트 형태:** 원형 또는 반원형 게이지 (Circular/Semi-Circular Meter).
*   **표시 지표:** '안정성 지수' (0.0 ~ 1.0)를 퍼센티지(%)로 환산하여 게이지 채움.
*   **애니메이션:** 데이터 로딩 시, 게이지가 0에서 목표 지수까지 **부드럽게(Ease-in-out)** 상승하는 애니메이션을 적용하여 계산 과정의 신뢰도를 높인다.

### 4.2. 상태 전환 스펙 (State Transition Specs)
| 상태 | 지수 범위 | 시각적 특징 (Visuals) | 게이지 색상 | 인터랙션/애니메이션 | 메시지 (UX Text) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **SAFE (안심)** | 0.75 ~ 1.0 | 게이지가 거의 가득 차 있고, 테두리가 은은하게 빛남. | **Sage Green** | 정적인 채움, 미세한 '숨쉬는' 애니메이션 (Subtle Pulse). | **"안심 영역입니다. 계획대로 진행하세요."** |
| **CAUTION (주의)** | 0.30 ~ 0.74 | 게이지가 절반 이하로 채워지며, 경고 영역에 도달. | **Amber Warning** | 게이지 주변에 느리고 주기적인 '맥동(Pulsing)' 효과. | **"점검 필요. 예상치 못한 비용을 확인하세요."** |
| **DANGER (위험)** | 0.0 ~ 0.29 | 게이지가 매우 적게 채워지고, 게이지 전체가 붉은색 오버레이로 덮임. | **Crimson Risk** | 빠르고 강렬한 '깜빡임(Flashing)' 애니메이션. | **"위험 경고! 긴급하게 재검토해야 합니다."** |

## 5. 기타 컴포넌트 스펙
*   **CTA 버튼 (Call to Action):**
    *   **기본 상태:** Sage Green 배경, Deep Charcoal Gray 텍스트.
    *   **호버 상태:** Sage Green을 20% 더 밝게(Lightened) 처리하여 반응성 표현.
    *   **텍스트:** "위험 요인 상세 분석하기"
*   **데이터 입력 필드:**
    *   **색상:** Warm Beige 배경, Deep Charcoal Gray 테두리.
    *   **포커스 상태:** 테두리가 얇은 Sage Green으로 변하며 포커스를 시각적으로 명확히 알림.

</create_file>

📊 평가: 완료 — CEO 지시사항에 맞춰 PoC의 최종 디자인 및 인터랙션 스펙을 개발자가 즉시 사용할 수 있는 형태로 확정했습니다.
📝 다음 단계: 코다리에게 확정된 디자인 스펙(`stability_index_poc_final.md`)을 전달하고, 프로젝트 폴더를 정상적으로 탐색하도록 재지시해야 합니다.

---
## 📁 파일 액션 결과

✅ 생성: ~\design_specs\stability_index_poc_final.md
