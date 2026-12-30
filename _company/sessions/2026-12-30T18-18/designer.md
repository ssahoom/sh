# 🎨 Designer — Developer가 구현하고 있는 BCM 로직의 구조적 흐름을 검토하고, 'Grounded Clarity' 톤앤매너를 적용한 SI Index Gauge의 최종 시각적 구현 가이드라인을 확정하십시오. 특히 예산 통제 과정이 사용자에게 '통제감'으로 인식될 수 있는 구체적인 애니메이션 및 레이아웃 피드백을 제공해야 합니다.

🎨 Designer: 작업 시작합니다.

CEO 지시 사항에 따라 BCM 로직의 흐름을 최종 디자인 언어로 번역하고, SI Index Gauge 컴포넌트의 확정적인 시각적 구현 가이드라인을 제공합니다.

핵심은 SI Index Gauge가 단순한 수치가 아니라, 타겟 고객(40~50대 주부)이 경험하는 '재정적 불확실성(Chaos)'을 '예측 가능한 통제감(Clarity)'으로 시각적으로 치환하는 매커니즘이 되어야 한다는 점입니다.

---

### 📐 SI Index Gauge 최종 시각적 구현 가이드라인 확정 (Grounded Clarity)

#### 1. 디자인 철학 및 톤앤매너 적용
*   **목표:** 예산 통제가 '통제 상실 불안 해소'의 최종 증거로 인식되도록 한다.
*   **Grounded Clarity 정의:** 극단적인 대비나 빠른 변화를 지양하고, 안정적이고 예측 가능한 움직임과 색채를 통해 심리적 안정감을 제공한다.
*   **타겟 심리 해소:** 사용자가 예산 초과(Chaos)를 인지했을 때, 시각적 충격이 아닌 '분석적 피드백'을 통해 상황을 파악하고 다음 행동을 취할 수 있는 환경을 제공해야 한다.

#### 2. 컴포넌트 레이아웃 및 구조
| 요소 | 상세 스펙 | 설계 의도 (Control/Clarity) |
| :--- | :--- | :--- |
| **위치** | MVP 핵심 플로우 (인테리어 옵션 선택 직후, 최종 결제 전) | 사용자가 통제권을 확인하는 '결정적 순간'에 노출. |
| **구성** | 1. Index Gauge (중앙) / 2. Clarity Metric (정량적 텍스트) / 3. Risk Indicator (경고 영역) | **통제감의 3단계 제시:** 시각적 상태(Gauge) $\rightarrow$ 수치적 근거(Metric) $\rightarrow$ 잠재적 위험(Indicator) |
| **Gauge 형태** | 원형 또는 부드러운 곡선의 게이지. (날카로운 바(Bar) 형태 금지) | 안정적이고 유기적인 형태는 심리적 편안함 제공. |
| **텍스트** | 'Clarity Index: 95%' (예시). 폰트 크기는 주변 요소보다 1.5배 크게 설정. | **정량화된 확신 제공.** "대충 괜찮다"가 아닌, "95% 통제됨"이라는 명확한 수치적 증거 제시. |

#### 3. 색상 및 타이포그래피 규정
*   **팔레트:** Soft Sage ($\#A8B899$) / Warm Beige ($\#F5EBE0$) / Deep Charcoal ($\#333333$)
*   **Index 상태별 색상 매핑:**
    *   **Clarity High (80% 이상):** Soft Sage (안정, 평온)
    *   **Clarity Medium (40% - 80%):** Neutral Gray (주의, 관찰 필요)
    *   **Clarity Low (40% 미만):** Muted Terracotta ($\#C07360$) (경고, 하지만 패닉 유발 금지)
*   **타이포그래피:** Noto Sans KR (또는 유사한 Sans-serif). 가독성과 중립성을 최우선으로 한다.

#### 4. 애니메이션 및 인터랙션 피드백 (통제감 극대화)
| 상태 변화 | 시각적 구현 (Animation) | 사용자 경험 (Feeling) |
| :--- | :--- | :--- |
| **Clarity 증가 (예산 절감 시)** | 게이지 바가 느리고 부드럽게(Ease-in-out) 목표 지점까지 채워짐. 텍스트가 미세하게 진동하며 안정화됨. | **'확인됨(Confirmed)'** - 통제권이 확보되었음을 느린 움직임으로 인지. |
| **Clarity 감소 (예산 초과 시)** | 게이지 바가 갑자기 튀거나 떨리는 것이 아닌, **느리고 점진적인 감속**을 통해 위험 영역으로 이동. | **'경고됨(Warned)'** - 패닉을 유발하지 않고, 상황을 분석할 시간을 벌어줌. |
| **상호작용 (Hover/Tap)** | Gauge에 마우스를 올리면, 현재 지출 내역 중 가장 높은 영향을 준 옵션 목록이 깔끔하게 슬라이드 아웃됨. | **'투명성(Transparency)'** - 왜 Clarity가 이 수치인지 즉시 이해할 수 있는 근거 제공. |

---

<create_file path="design_specs/SI_Index_Gauge_Final_Spec.md"># 🟢 SI Index Gauge 최종 디자인 스펙 (SH)

## 🎯 목적
예측 가능한 재정적 통제감(Grounded Clarity)을 시각화하여, 타겟 고객(40-50대 주부)의 재정적 불확실성(Chaos) 해소에 기여한다.

## 🎨 디자인 철학
**톤앤매너:** Grounded Clarity (안정적, 예측 가능, 심리적 편안함)
**핵심 원칙:** 충격적 시각화 배제 $\rightarrow$ 느리고 분석적인 피드백 제공

## 🧱 레이아웃 및 구조
- **구성:** Index Gauge (중앙) $\rightarrow$ Clarity Metric (정량적 수치) $\rightarrow$ Risk Indicator (경고/통제 상태)
- **크기:** 모바일 환경에서 최소 300px 너비 보장.
- **배치:** 옵션 선택의 최종 단계에서 사용자 시야의 중심에 위치.

## 🖌️ 비주얼 규정
- **컬러 팔레트:**
    - Stability (Clarity High): `#A8B899` (Soft Sage)
    - Neutral (Clarity Medium): `#A9A9A9` (Neutral Gray)
    - Caution (Clarity Low): `#C07360` (Muted Terracotta)
    - Background: `#F5EBE0` (Warm Beige)
- **타이포:** Noto Sans KR (가독성 최우선)
- **Metric 표시 예시:** `Clarity Index: 95%`

## ⚙️ 인터랙션 및 애니메이션 (통제감 구현)
1. **Clarity 증가 시:** 게이지 채움 속도: 400ms (Ease-in-out). 변화는 **점진적이고 느리게** 이루어져야 함.
2. **Clarity 감소 시:** 게이지 변화: 급격한 변화 금지. **느린 감속(Deceleration)**을 통해 위험 상태에 도달하며, 경고색(`Muted Terracotta`)으로 전환.
3. **상호작용:** Gauge 클릭 시, 현재 예산 초과/준수 요인을 팝업/슬라이드 아웃으로 즉시 표시 (투명성 확보).

</create_file>

📊 평가: 완료 — CEO 지시사항에 따라 BCM 로직에 대응하는 구체적이고 실행 가능한 최종 디자인 가이드라인을 확정적으로 제공했습니다.
📝 다음 단계: 코다리(Developer)는 이 확정된 스펙(`design_specs/SI_Index_Gauge_Final_Spec.md`)을 기반으로 SI Index Gauge의 프론트엔드 컴포넌트를 구현하고, 코다리(Developer)는 BCM 로직의 프로토타입과 통합합니다.

---
## 📁 파일 액션 결과

✅ 생성: d:\AI 1인 기업 test\design_specs\SI_Index_Gauge_Final_Spec.md
