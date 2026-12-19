# 🔍 Researcher — 4050 주부 타겟의 심리적 안정감(Stability)과 재정적 예측 가능성(Predictability)을 정량적으로 측정할 수 있는 핵심 파라미터와 가중치(Risk 0.65, Variance 0.35)를 기반으로, 안정성 지수(Index Score)의 최종 계산 로직 명세서(Functional Spec)를 작성하십시오.

🔍 Researcher: 작업 시작합니다.

## 📑 기능 명세서: 안정성 지수 (Stability Index) 최종 계산 로직

본 명세서는 SH의 핵심 가치인 '심리적 안정감' 및 '재정적 예측 가능성'을 정량적으로 측정하는 안정성 지수(Index Score)의 최종 계산 로직과 시스템 요구사항을 정의합니다. 타겟 고객(4050 주부)의 '통제 가능한 안심'을 시각적으로 구현하는 것이 목표입니다.

### 1. 핵심 목표 및 정의

| 항목 | 내용 | 비고 |
| :--- | :--- | :--- |
| **목표** | 사용자가 인테리어/리모델링 계획의 '불확실성'을 정량화하고, 그에 따른 '심리적 안정감'을 직관적으로 인지하게 한다. | 데이터 기반의 감성적 경험 제공 |
| **지수명** | 안정성 지수 (Index Score) | 범위: 0 (최대 불안정) ~ 100 (최대 안정) |
| **핵심 원칙** | 예측 가능성 기반의 재정적 안심 제공. | 지수 계산은 불확실성(Uncertainty)을 측정하고, 이를 100에서 차감하는 방식으로 진행됨. |

### 2. 계산 공식 및 가중치 (Functional Spec)

**A. 기본 공식 (Base Formula)**

```
Uncertainty_Score = (Risk_Normalized * 0.65) + (Variance_Normalized * 0.35)
Index_Score = 100 - (Uncertainty_Score * 100)
```

**B. 가중치 정의**

| 변수 | 가중치 | 의미 |
| :--- | :--- | :--- |
| **Risk (위험도)** | **0.65 (65%)** | 예상치 못한 비용 발생, 설계/시공 실패, 법적 문제 등 **부정적 사건**이 발생할 확률 및 파급력. |
| **Variance (분산)** | **0.35 (35%)** | 계획 대비 시간 지연, 예산 초과 범위의 **변동성** (추이의 일관성 부족). |

### 3. 입력 파라미터 정의 및 정규화 (Data Input & Normalization)

모든 입력값(Risk, Variance)은 **0과 1 사이**로 정규화되어야 합니다.

| 파라미터 | 정의 (Definition) | 데이터 입력 소스 (Source) | 정규화 기준 (Normalization) |
| :--- | :--- | :--- | :--- |
| **Risk** | 프로젝트 진행 과정에서 예상되는 **최대 비용 초과 위험**과 **성공 실패 위험**의 결합된 정량적 지표. | 사용자가 입력한 변수 (자재, 인건비, 시공 난이도) 및 SH 시스템의 과거 데이터. | $\text{Risk}_{\text{Norm}} = \frac{\text{Calculated\_Risk} - \text{Min\_Risk}}{\text{Max\_Risk} - \text{Min\_Risk}}$ |
| **Variance** | 계획된 일정 및 예산 대비 **변동폭의 크기**. (시간적/재정적 예측의 불일치) | 프로젝트 일정표, 견적서의 표준편차 분석. | $\text{Variance}_{\text{Norm}} = \frac{\text{Calculated\_Variance} - \text{Min\_Variance}}{\text{Max\_Variance} - \text{Min\_Variance}}$ |

### 4. 시스템 출력 및 시각화 스펙 (Output & Visualization Spec)

| 지수 범위 | 상태 | 색상 (Color Code) | 감성적 메시지 (Tone) |
| :--- | :--- | :--- | :--- |
| **$\ge 80$** | **최고 안정 (High Stability)** | Sage Green (안심, 통제) | "완벽하게 통제 가능한 안심" |
| **$60 \sim 80$** | **안정적 (Stable)** | Warm Beige (편안함, 균형) | "계획대로 진행될 가능성이 높습니다." |
| **$40 \sim 60$** | **주의 필요 (Caution)** | Burnt Orange (경고, 점검) | "일부 변수가 불안정합니다. 재검토가 필요합니다." |
| **$< 40$** | **불안정 (Unstable)** | Deep Charcoal Gray (위험, 불안) | "불확실성이 높습니다. 재정적 검토가 시급합니다." |

***

📊 평가: 완료 — 안정성 지수의 최종 계산 공식, 가중치, 입력값 정의 및 시각화 스펙을 모두 확정하여 CEO의 지시를 충족했습니다.
📝 다음 단계: 코다리 에이전트에게 이 기능 명세서(Functional Spec)를 전달하여 핵심 로직(PoC)의 아키텍처 구현을 시작하도록 지시합니다.
