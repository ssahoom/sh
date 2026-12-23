# 🎨 SH 브랜드 및 비주얼 디자인 시스템 가이드 (Final Assets)

## 📋 1. 디자인 철학 및 톤앤매너
*   **핵심 메시지:** 예측 가능한 재정적 통제감 (0.01% 예산 초과 통제)
*   **시각적 전환:** Chaos (불안) $\rightarrow$ Clarity (통제)
*   **브랜드 톤:** 접지된 명료함 (Grounded Clarity)

## 🌈 2. 컬러 시스템 (Color Palette)
*   **주요 컬러 (Primary):** Sage Green (통제, 안정)
    *   HEX: `#5C9D73`
    *   Usage: 통제 영역, 성공 지표, 배경 (Clarity 영역)
*   **보조 컬러 (Secondary):** Terracotta (불안, 경고)
    *   HEX: `#C75D4E`
    *   Usage: 위험 영역, 불안 지표, 강조 (Chaos 영역)
*   **중립 컬러 (Neutral):** Off-White / Dark Gray
    *   HEX: `#F5F5F5` / `#333333`
    *   Usage: 기본 텍스트 및 배경

## 🔡 3. 타이포그래피 시스템 (Typography)
*   **메인 폰트:** Inter (또는 시스템 기본 산세리프)
*   **규격 (H1/USP):** 36px ExtraBold (의무 적용)
    *   Usage: 핵심 통제율 강조 (예: "0.01% 통제")
*   **규격 (Body/CTA):** 16px Regular
    *   Usage: 일반 설명, CTA 텍스트

## 📈 4. SI Index Gauge 컴포넌트 사양 (Critical Asset)
*   **역할:** 예산 초과 확률 0.01% 통제율 시각화
*   **크기 (Default):** 300px (너비) x 150px (높이)
*   **구조:**
    1.  **컨테이너 배경:** Light Gray (`#F5F5F5`)
    2.  **게이지 바 (Gauge Bar):**
        *   **Clarity (통제 상태):** Sage Green (`#5C9D73`) - 99.99% 이상 시
        *   **Chaos (위험 상태):** Terracotta (`#C75D4E`) - 임계치(예: 1%) 초과 시
    3.  **텍스트 오버레이:**
        *   **주요 지표:** "예산 통제율"
        *   **핵심 값:** `[현재 통제율]` (36px ExtraBold, 중앙 정렬)
        *   **보조 값:** "0.01% 예산 초과 확률" (16px Regular, 하단)
*   **UX/개발 참고:** 이 게이지는 O(1) 복잡도 및 P95 < 300ms 성능 제약을 만족하도록 구현되어야 합니다.

## 📱 5. 마케팅 에셋 요약 (Quick Reference)
*   **랜딩 페이지 헤드라인 강조:** "예측 가능한 재정적 통제감"
*   **릴스/피드 컨셉:** Chaos $\rightarrow$ Clarity 전환 극대화 (Terracotta $\rightarrow$ Sage Green 시각적 흐름)