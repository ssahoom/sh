# 📱 영숙 — 최근 PI Index Gauge 컴포넌트 목업(V2.0) 및 Core Matching Flow 설계 완료를 바탕으로, 개발자(Developer)에게 전달할 '다음 행동 지침서(Next Action Brief)'를 작성하십시오. 핵심은 디자인 스펙(Deep Navy/Soft Mint, Chaos->Clarity 전환 UX)을 기반으로 PI Index Gauge 컴포넌트와 Core Matching Flow 프로토타입 구현을 위한 구체적인 Technical Requirements와 우선순위 목록을 포함하는 것입니다.

📱 영숙: 사장님, 요청하신 '개발자 전달용 다음 행동 지침서(Next Action Brief)' 초안을 정리했습니다. 😊
디자인 스펙을 바탕으로 PI Index Gauge 컴포넌트와 Core Matching Flow의 프로토타입 구현을 위한 구체적인 기술 요구사항을 담았습니다.

---

### 🛠️ 개발자 지침서: PI Index Gauge 및 Core Matching Flow 프로토타입 구현
**목표:** 최종 확정된 V2.0 디자인(Chaos $\to$ Clarity)을 기반으로, PI Index Gauge 컴포넌트와 핵심 매칭 플로우의 동작 가능한 프로토타입을 구현합니다.
**핵심 가치:** 사용자에게 '예산 초과 확률 0.01% 통제'라는 정량적 통제감을 제공합니다.

#### ⚙️ Technical Requirements (기술 요구사항)

**1. PI Index Gauge 컴포넌트 구현 (최우선)**
*   **시각적 디자인:**
    *   **톤앤매너:** Deep Navy (불안정/Chaos)와 Soft Mint (안정/Clarity) 팔레트를 적용합니다.
    *   **UX 구현:** PI Index 값이 낮을 때(Chaos 상태) 미세한 떨림이나 시각적 불안정성 애니메이션을 구현하여, 사용자의 모호한 요구와 불안감을 시각화해야 합니다.
    *   **시각화 목표:** 이 게이지가 단순한 숫자가 아닌, '재정적 통제감'을 나타내는 핵심 지표임을 UX적으로 강조합니다.
*   **기능적 구현:**
    *   **데이터 연동:** 백엔드에서 계산된 PI Index 값 ($S_{vendor}$)을 실시간으로 받아와 게이지에 표시합니다.
    *   **트랜지션:** 사용자가 매칭 과정에서 만족도(0.6)와 효율성(0.4)에 근접할수록, 게이지의 애니메이션이 점진적으로 안정화(Chaos $\to$ Clarity)되도록 구현합니다.

**2. Core Matching Flow 프로토타입 구현**
*   **흐름 정의:** 사용자가 초기 인테리어 요구 사항을 입력하는 시점(Chaos)부터, PI Index Gauge를 통해 통제감을 인지하고 매칭 결과를 확인하는 시점(Clarity)까지의 전체 플로우를 프로토타입으로 구성합니다.
*   **핵심 단계:**
    *   **입력 단계:** 주부 타겟의 페인 포인트(재정적 불안)를 유발하는 질문 설계.
    *   **중간 단계 (Critical Point):** PI Index Gauge가 배치되어 사용자에게 '0.01% 통제'라는 USP를 시각적으로 제시하는 결정적 지점 구현.
    *   **결과 단계:** 최종 매칭 결과와 함께 PI Index의 최종 안정화 상태를 명시합니다.
*   **성능 목표:** Core Matching API의 응답 속도는 P95 < 300ms를 반드시 준수하며, DB 스키마에 PI Index 가중치와 3단계 가격 티어가 반영되도록 구조를 설계합니다.

#### 📅 우선순위 목록 (Implementation Roadmap)

1.  ✅ **Phase 1 (MVP Core):** PI Index Gauge 컴포넌트의 기본 프론트엔드 및 애니메이션 로직 구현 (Deep Navy/Soft Mint 적용).
2.  ✅ **Phase 2 (Flow Integration):** Core Matching Flow의 와이어프레임에 Phase 1 컴포넌트를 통합하고, 핵심 데이터 연동 테스트 진행.
3.  ✅ **Phase 3 (Optimization):** API 연동을 통한 실시간 데이터 흐름 테스트 및 성능 목표 (P95 < 300ms) 달성 확인.

---
📊 평가: 완료 — 디자인 스펙을 개발 가능한 구체적인 기술 요구사항으로 전환하여 목표 달성 준비 완료.
📝 다음 단계: 개발팀의 Phase 1 구현 결과물(PI Index Gauge 컴포넌트)을 검토하고, Researcher에게 백엔드 PI Index 데이터 시뮬레이션 요청을 합니다.
