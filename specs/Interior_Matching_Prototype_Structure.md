# 🏠 인테리어 매칭 서비스 Mid-Fi/Low-Fi 구조 스펙 (Concept C)

## 1. 디자인 원칙
- **Grounded Clarity:** 모든 디자인 요소는 '불확실성 해소'와 '정량적 통제감'을 목표로 함.
- **Chaos $\rightarrow$ Warm Beige Flow:** 사용자 여정의 심리적 변화를 색상 전환으로 명시적 표현.

## 2. 핵심 컴포넌트 정의
### A. SI Index Gauge (Chaos $\rightarrow$ Warm Beige)
- **기능:** 현재 사용자의 '인테리어 불확실성' 수준을 정량화.
- **상태 1 (Chaos):** 시각적 경고 (Chaos Red, 90% 이상) - *초기 진단 시 사용.*
- **상태 2 (Warm Beige):** 시각적 안정 (Warm Beige, 30% 이하) - *매칭 완료 시 사용.*
- **상태 3 (Transition):** 중립적 (Clarity Gray, 30-90%) - *추천 대기 시 사용.*

### B. 업체 프로필 카드
- **구조:** (Low-Fi) 텍스트 블록 $\rightarrow$ (Mid-Fi) 따뜻한 배경 + 정량적 정보 강조.
- **필수 데이터:** 업체명, 전문 분야, **예상 비용 범위 (정량적 통제)**, 평점.
- **디자인 포인트:** 배경은 Warm Beige 계열을 사용하되, 중요한 비용 정보는 대비되는 Clarity Gray로 강조.

## 3. 프로토타입 화면 목록 (Low-Fi/Mid-Fi Mapping)
| ID | 화면 이름 | 목표 단계 | 주요 시각 요소 | 디자인 레벨 |
| :--- | :--- | :--- | :--- | :--- |
| S01 | 서비스 랜딩/진입 | 🟢 문의 | Chaos Red 강조, 문제 제기 | Low-Fi |
| S02 | 진단 폼 | 🟢 문의 | 입력 필드 (Chaos Red 테두리) | Low-Fi |
| S03 | 진단 결과 및 SI Gauge | 🟢 문의 | SI Index Gauge (Chaos Red) | Mid-Fi |
| S04 | 매칭 로딩/대기 | 🟡 추천 | 프로세스 바, 통제감 메시지 | Low-Fi |
| S05 | 업체 추천 목록 | 🟡 추천 | 업체 프로필 카드 (Warm Beige) | Mid-Fi |
| S06 | 매칭 완료 | 🔵 완료 | Warm Beige 배경, Success 메시지 | Mid-Fi |

## 4. 다음 액션
- Figma 파일 내에서 위 구조(S01 $\rightarrow$ S06)를 기반으로 각 단계별 와이어프레임 및 컴포넌트 제작 시작.