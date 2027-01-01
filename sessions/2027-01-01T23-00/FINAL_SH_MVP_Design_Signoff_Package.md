# 🟢 SH MVP 랜딩 페이지 및 SI Index Gauge 최종 디자인 승인 패키지 (V4.0)

**작성 목적:** Variant B 캠페인 성공 요소('99% 예측 가능성', '0.01% 초과 감지')를 완벽하게 반영한 SI Index Gauge와 MVP 랜딩 페이지의 최종 와이어프레임 및 디자인 가이드를 확정하고, 개발팀(코다리)의 코딩 착수를 위한 최종 승인(Sign-off)을 요청함.

---

## 1. 핵심 디자인 목표 (Core Directives)
1.  **메인 가치:** 재정적 불확실성(Chaos) $\to$ 정량적 통제감(Clarity) 전환.
2.  **주요 기능 시각화:** SI Index Gauge를 통해 '99% 예산 준수율'과 '0.01% 초과 감지'를 명확하게 보여줌.
3.  **톤앤매너:** 신뢰감, 안정감, 정밀함 (Clarity Beige #F5F0E8 기반). 극적 요소 배제.
4.  **타겟 청중 반응:** 감성적 안정보다 **정량적 증명**에 반응하도록 모든 UI/UX가 논리적 구조를 갖춰야 함.

## 2. SI Index Gauge 컴포넌트 최종 스펙 (Based on V3.0)
*   **파일 참조:** `d:\AI 1인 기업 test\sessions\2027-01-01T20-00\SI_Index_Gauge_Final_Handoff_Spec_V3.0.md`
*   **위치:** MVP 랜딩 페이지 (헤드 섹션, 비용 시뮬레이터 진입 직전)
*   **시각적 구현:**
    *   **기본 상태 (Chaos):** 라인 그래프/게이지는 붉은색(Chaos Red)을 띠며, '예상치 못한 변동성'을 나타냄.
    *   **안정 상태 (Clarity):** 라인 그래프/게이지는 Clarity Beige 톤의 차분한 녹색(Clarity Green)을 띠며, '99% 예측 가능성'을 시각화함.
    *   **핵심 메시지:** '99% 준수율' 텍스트와 함께, **'0.01% 초과 감지'**라는 정밀성 수치가 마이크로 인터랙션으로 강조되어야 함. (예: 게이지의 가장 미세한 움직임에 0.01% 경고 표시)
*   **API 연동 요구사항:**
    *   Input: [사용자 입력 예산], [인테리어 매칭 데이터], [실시간 시장 변동 데이터]
    *   Output: [SI Index 값 (0-100)], [Budget Variance (%)], [Chaos/Clarity State]

## 3. MVP 랜딩 페이지 와이어프레임 및 흐름 (Final Integration)
*   **화면:** MVP 랜딩 페이지 (비용 시뮬레이터 진입점)
*   **핵심 요소 배치:**
    1.  **Hero Section:** '불확실성 없는 인테리어, 99% 통제 가능한 비용' 카피 배치.
    2.  **SI Index Gauge Placement:** Hero Section 직후, 사용자의 불안(Pain Point)을 직접적으로 건드리는 위치에 배치. (Gauge는 사용자가 자신의 예산 목표를 입력하는 시뮬레이터 상단에 위치해야 함).
    3.  **Call to Action (CTA):** '정확한 견적 받아보기 (SI Index 시뮬레이션 시작)' 버튼.
*   **사용자 흐름 (Flow):**
    *   사용자 접속 $\to$ SI Index Gauge 상태 확인 (Chaos 또는 Clarity) $\to$ 예산 입력 $\to$ SI Index Gauge 실시간 업데이트 (Chaos $\to$ Clarity 전환 애니메이션) $\to$ 인테리어 매칭 결과 및 정밀 견적 제시.

## 4. 코딩 최종 승인 체크리스트 (Sign-off Checklist)
(코다리 팀은 아래 항목을 100% 구현해야 함)

1.  [ ] **[Visual Accuracy]** SI Index Gauge가 Clarity Beige (#F5F0E8) 톤앤매너를 완벽하게 준수하는가?
2.  [ ] **[Precision Implementation]** '0.01% 초과 감지'가 단순 텍스트가 아닌, 시각적/애니메이션적 요소로 정밀하게 구현되었는가?
3.  [ ] **[UX Flow]** Chaos $\to$ Clarity 전환 시, 사용자가 명확하게 정량적 통제감을 느끼는 인터랙션이 제공되는가?
4.  [ ] **[Responsiveness]** 모든 레이아웃과 컴포넌트가 모바일 및 데스크톱 환경에서 완벽하게 반응형으로 동작하는가?
5.  [ ] **[Final Check]** 모든 시각적 요소(폰트, 아이콘)가 `SH_Visual_Design_System_Guide.md` 규정을 따르는가?

---
**최종 승인자:** Designer (본인)
**승인일:** 2027-01-01
**상태:** Final Ready for Coding