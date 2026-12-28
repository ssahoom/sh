# 🎯 SH Instagram A/B 테스트 최종 디자인 사양서 (V3.0)

## 1. 프로젝트 목표 및 핵심 가치
**프로젝트명:** Chaos $\to$ Clarity 인스타그램 A/B 테스트 캠페인
**타겟:** 40~50대 주부 (재정적 불확실성에 민감)
**핵심 USP:** '0.01% 예산 초과 통제'를 통한 재정적 통제감 회복
**디자인 목표:** 고객의 불안(Chaos)을 정량적 안정감(Clarity)으로 전환하는 시각적 내러티브 극대화.

## 2. 디자인 시스템 참조 (V2.0)
| 요소 | Chaos (불안/혼돈) | Clarity (통제/안정) |
| :--- | :--- | :--- |
| **주요 색상** | Terracotta Red (`#B84338`) | Sage Green (`#8A9A5B`) |
| **보조 색상** | Slate Gray (`#4A4A4A`) | Warm Beige (`#F5F5DC`) |
| **브랜드 톤** | 긴장감, 예측 불가능성, 심리적 압박 | 명확성, 신뢰감, 정량적 안전 |
| **주요 메시지** | "혹시 모를 지출, 불안하신가요?" | "99% 예측 가능한 비용, 이제 통제하세요." |

## 3. 🖼️ 디자인 목업 1: Chaos 변수 (Campaign A)
**목적:** 타겟의 '재정적 불안(Emotional Fear)'을 극대화하여 문제 인식을 유발.
**레이아웃 컨셉:** 혼돈(Chaos)의 시각화. 데이터가 불안정하게 움직이는 애니메이션을 중심에 배치.

**[Visual Elements]**
*   **배경:** 깊고 어두운 Slate Gray (`#4A4A4A`) 또는 미묘한 노이즈 필터 적용.
*   **핵심 시각 요소:** SI Index Gauge가 급격히 요동치거나(Jitter/Shake), 기준선(Threshold)을 초과하는 순간의 클로즈업.
*   **컬러 활용:** Terracotta Red (`#B84338`)를 주요 데이터 라인 및 임계값 위반 표시에 사용.
*   **텍스트:** 강렬한 Sans-serif 폰트 (예: Pretendard Bold) 사용.
*   **카피 배치:** 상단에 공포 유발 문구 배치 후, 중앙에 '불안한 데이터' 이미지와 함께 배치.

**[Technical Specs]**
*   **컬러 코드:** Terracotta Red (`#B84338`), Slate Gray (`#4A4A4A`)
*   **폰트:** Pretendard Bold (H1), Pretendard Medium (Body)
*   **SI Index Gauge:** 불안정 상태 시, 데이터 선에 1.5px $\to$ 3.0px 범위의 Jitter/Shake 애니메이션 적용.
*   **KPI 유도:** "이대로 방치하면...?" (질문형 CTA)

## 4. 🖼️ 디자인 목업 2: Clarity 변수 (Campaign B)
**목적:** SH 서비스가 제공하는 '정량적 통제감(Quantitative Control)'을 명확하게 제시.
**레이아웃 컨셉:** 명확성(Clarity)의 시각화. 데이터가 안정적으로 특정 목표치에 수렴하는 깔끔한 UI.

**[Visual Elements]**
*   **배경:** Warm Beige (`#F5F5DC`) 또는 밝고 차분한 Sage Green 톤.
*   **핵심 시각 요소:** SI Index Gauge가 안정적인 목표치(0.01% 통제)에 수렴하여 녹색 영역에 머무르는 모습.
*   **컬러 활용:** Sage Green (`#8A9A5B`)을 주 색상 및 성공적인 데이터 흐름에 사용.
*   **텍스트:** 차분하고 신뢰감을 주는 Sans-serif 폰트 (예: Pretendard Regular) 사용.
*   **카피 배치:** 중앙에 정량적 성과 수치('0.01% 이하 통제')를 강조하고, 하단에 서비스 CTA 배치.

**[Technical Specs]**
*   **컬러 코드:** Sage Green (`#8A9A5B`), Warm Beige (`#F5F5DC`)
*   **폰트:** Pretendard Medium (H1), Pretendard Regular (Body)
*   **SI Index Gauge:** 안정 상태 시, 데이터 선에 잔잔한 'Smooth Curve' 애니메이션 적용.
*   **KPI 유도:** "99%의 예측 가능성 확보", "지금 통제하세요" (해결책 제시형 CTA)

## 5. 💡 최종 실행 가이드라인 (Codary Handoff)
1.  **반응형 고려:** 모든 목업은 모바일 환경(iOS/Android)의 9:16 비율에 최적화되어야 합니다.
2.  **애니메이션 전환:** Chaos $\to$ Clarity 전환 시, Terracotta Red에서 Sage Green으로의 색상 전환이 **부드럽고 확신에 찬** 방식으로 이루어져야 합니다 (갑작스러운 전환 금지).
3.  **Asset 명명 규칙:** 모든 이미지 및 컴포넌트 파일은 `SH_AB_Test_A_Chaos` 및 `SH_AB_Test_B_Clarity` 규칙을 준수해야 합니다.