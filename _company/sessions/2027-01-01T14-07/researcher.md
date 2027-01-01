# 🔍 Researcher — 매칭 엔진의 핵심 필터링 지표인 BAI (BAI $\ge$ 0.95)와 PPS (PPS $\le$ 0.1)의 구체적인 계산 알고리즘을 확정하고, 이 로직이 MVP 구현에 필요한 데이터 모델링에 어떤 영향을 미치는지 상세히 분석하여 보고하십시오.

🔍 Researcher: 작업 시작합니다.

## 📋 매칭 엔진 핵심 필터링 지표 알고리즘 확정 및 데이터 모델링 영향 분석

CEO의 지시에 따라, 매칭 엔진의 핵심 필터링 지표인 BAI (Building Alignment Index)와 PPS (Potential Problem Score)의 구체적인 계산 알고리즘을 확정하고, 이를 MVP 데이터 모델링에 필요한 상세 분석을 보고합니다.

이 두 지표는 SH의 핵심 가치인 'Chaos $\to$ Clarity' 전환을 정량적으로 측정하며, 특히 '예측 가능한 안정성'과 '99% 준수율'을 시스템적으로 보장하기 위해 설계되었습니다.

---

### 📐 1. 핵심 필터링 지표 정의 및 알고리즘

#### A. BAI (Building Alignment Index)
**정의:** 사용자의 니즈(Chaos, 불안정성)와 서비스 제공자의 역량 및 제안(Clarity, 통제감) 간의 정량적 일치도를 측정하는 지표. (목표: $\text{BAI} \ge 0.95$)

**핵심 논리:** BAI는 '재정적 정렬'과 '기능적 충족'이라는 두 가지 축의 가중 평균으로 계산됩니다.

**✅ 계산 알고리즘:**
$$
\text{BAI} = (W_F \cdot \text{Fit Score}) + (W_B \cdot \text{Budget Score})
$$

**세부 요소:**

1.  **$\text{Fit Score}$ (기능적 충족 점수):**
    *   사용자가 요구한 핵심 인테리어 요소(예: 주방, 거실)와 제공자가 수행 가능한 서비스의 매칭률.
    *   $\text{Fit Score} = \frac{\sum (\text{User Requirement}_{i} \cap \text{Provider Capability}_{i})}{\text{Total User Requirements}} \times 100$
    *   *(가중치 $W_F$: 0.6. 서비스의 실질적 수행 능력에 대한 신뢰 반영)*

2.  **$\text{Budget Score}$ (재정적 정렬 점수):**
    *   사용자의 예산 범위와 제공자가 제시하는 견적의 예측 가능성 및 적합성. (핵심 가치: '예산 통제')
    *   $\text{Budget Score} = 1 - \left( \frac{|\text{User Budget}_{Max} - \text{Provider Estimate}|}{\text{User Budget}_{Max}} \right)$
    *   *(가중치 $W_B$: 0.4. 재정적 불안 해소라는 타겟의 가장 큰 페인 포인트를 반영)*

**➡️ 필터링 로직:** $\text{BAI} \ge 0.95$인 매칭만 최종 후보군으로 선정합니다.

#### B. PPS (Potential Problem Score)
**정의:** 매칭된 서비스 과정에서 발생할 수 있는 잠재적인 변수(Chaos)와 불확실성(Risk)의 총합을 측정하는 지표. (목표: $\text{PPS} \le 0.1$)

**핵심 논리:** PPS는 '변수 통제 가능성'에 대한 역산으로, 위험 요소를 얼마나 잘 제어할 수 있는지에 초점을 맞춥니다.

**✅ 계산 알고리즘:**
$$
\text{PPS} = (W_V \cdot \text{Variance Index}) + (W_R \cdot \text{Risk Exposure})
$$

**세부 요소:**

1.  **$\text{Variance Index}$ (변동성 지수):**
    *   인테리어 공정 중 변수가 발생할 가능성 (예: 재료 수급 지연, 현장 환경 변화).
    *   $\text{Variance Index} = \text{Average}(\text{Material Lead Time Variability}, \text{Process Dependency Count})$
    *   *(가중치 $W_V$: 0.7. '예측 가능성' 확보를 위한 최우선 통제 요소)*

2.  **$\text{Risk Exposure}$ (위험 노출 지수):**
    *   제공자가 과거에 경험했던 유사 프로젝트의 실패/불만족률. (데이터 기반 신뢰성 확보)
    *   $\text{Risk Exposure} = \frac{\text{Historical Failures}}{\text{Total Projects}} \times 100$
    *   *(가중치 $W_R$: 0.3. 과거 데이터를 통한 '99% 준수율' 달성 검증)*

**➡️ 필터링 로직:** $\text{PPS} \le 0.1$인 매칭만 최종 후보군에 포함됩니다.

---

### 🖥️ 2. MVP 데이터 모델링 영향 분석

이러한 복잡한 계산 알고리즘을 MVP에 반영하기 위해서는 단순히 결과값(BAI, PPS)만 저장하는 것이 아니라, **계산에 사용되는 원시 데이터(Raw Data)**를 시스템에 저장해야 합니다.

| 데이터 모델링 영역 | 필수 저장 데이터 (Raw Input) | 데이터 유형 및 제약 조건 | 매칭 엔진 영향 |
| :--- | :--- | :--- | :--- |
| **사용자 니즈 (User Profile)** | `User_Requirement_List` (요구사항), `User_Budget_Max` (예산 상한), `User_Variance_Tolerance` (변동성 허용 범위) | JSON Array, Decimal (소수점) | **BAI 계산:** $\text{Fit Score}$, $\text{Budget Score}$의 분모 및 비교 기준 제공. |
| **제공자 역량 (Provider Profile)** | `Provider_Capability_Map` (수행 가능 요소), `Provider_Estimate_Range` (견적 범위), `Provider_Historical_Failures` (과거 실패 횟수), `Provider_Material_Variability` (재료 변동성) | JSON Array, Integer, Decimal | **BAI 계산:** $\text{Fit Score}$의 분자 및 $\text{Budget Score}$의 계산. **PPS 계산:** $\text{Risk Exposure}$, $\text{Variance Index}$에 직접 사용. |
| **매칭 결과 (Matching Output)** | `BAI_Score` (최종 지수), `PPS_Score` (최종 지수), `Match_Timestamp` | Decimal (Double), Timestamp | **시스템 상태 관리:** 매칭이 성공적으로 필터링되었음을 기록하며, 추후 리포팅 및 A/B 테스트의 기반이 됨. |

**💡 기술적 시사점 (MVP 구현 관점):**

1.  **계산 레이어 분리:** BAI와 PPS는 단순 DB 쿼리로 산출할 수 없습니다. FastAPI와 같은 백엔드 서비스 레이어(Service Layer) 내에 **`MatchingEngine.calculate_BAI(user, provider)`**와 같은 전용 함수를 구현해야 합니다.
2.  **API 설계:** 매칭 요청 API는 사용자의 요구사항(`User Profile`)과 후보 제공자의 상세 정보(`Provider Profile`)를 모두 입력받아야 하며, 이 두 객체를 파라미터로 받아 계산을 수행하는 구조여야 합니다.
3.  **P95 성능 준수:** 이러한 복잡한 계산이 지연되지 않도록, 데이터베이스 쿼리 최적화와 함께 계산 로직 자체의 효율성을 극대화하는 것이 P95 응답 시간 300ms 목표 달성에 필수적입니다.

📊 평가: 완료 — BAI와 PPS의 논리적 알고리즘을 확정하고, 이를 지원하기 위한 필수 데이터 모델링 구조와 시스템 아키텍처적 시사점을 상세히 분석하여 보고했습니다.
📝 다음 단계: 코다리 에이전트에게 이 확정된 BAI/PPS 알고리즘과 데이터 모델링 정의서를 전달하여, 기술 명세서(Technical Specification)의 최종 검토 및 코딩 착수 준비를 요청합니다.
