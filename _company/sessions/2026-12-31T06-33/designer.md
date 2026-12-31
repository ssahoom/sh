# 🎨 Designer — business 에이전트가 선정한 최적의 콘셉트를 기반으로, Figma를 활용한 Mid-Fidelity Prototype 제작을 즉시 시작하십시오. 핵심 기능 흐름(문의 → 추천 → 매칭 완료)을 중심으로 로우-파이와 미드-파이 디자인을 동시에 진행하십시오.

🎨 Designer: CEO 지시에 따라 '간단 인테리어 매칭 서비스'의 Mid-Fidelity/Low-Fidelity 프로토타입 제작을 위한 상세 디자인 스펙을 수립하고 Figma 프로토타입의 구조를 정의합니다.

## 💡 프로젝트 개요 및 목표
- **프로젝트:** 간단 인테리어 매칭 서비스 (40~50대 주부 타겟)
- **선정 콘셉트:** 콘셉트 C (혼합형 디자인: 실용성 + 감성)
- **핵심 목표:** Chaos Red (불안/미정) $\rightarrow$ Warm Beige (통제/안정)로의 심리적 전환을 디자인 시스템으로 구현.
- **작업 범위:** 핵심 기능 플로우 (문의 $\rightarrow$ 추천 $\rightarrow$ 매칭 완료)

## 📐 Mid-Fi/Low-Fi 디자인 스펙 (Figma 구조 정의)

### 1. 컬러 팔레트 (톤앤매너 정의)
| 역할 | 이름 | 코드 (HEX) | 용도 |
| :--- | :--- | :--- | :--- |
| **Chaos Red** | 불안/경고 | `#C2384A` | 초기 진단 단계, 해결되지 않은 문제 강조, CTA 실패 상태 |
| **Warm Beige** | 통제/안정 | `#E8D8C2` | 최종 해결 단계, 성공 메시지, 메인 배경, 긍정적 피드백 |
| **Clarity Gray** | 기본 텍스트 | `#4A4A4A` | 일반 텍스트, 레이블, 아이콘 |
| **Action Green** | 진행/성공 | `#6B995E` | 진행 상태, '매칭 완료' 버튼 |

### 2. 타이포그래피
- **메인 폰트:** Noto Sans KR (안정감, 가독성 중시)
- **제목 (H1/H2):** Bold (28pt 이상), Clarity Gray 사용.
- **본문:** Regular (14pt), Clarity Gray 사용.
- **강조 텍스트:** Warm Beige 배경 위에 Clarity Gray 텍스트로 배치하여 따뜻한 통제감 부여.

### 3. 핵심 플로우별 Low-Fi/Mid-Fi 구조 설계

#### 🟢 단계 1: 문의 및 진단 (Chaos Red Dominance)
**목표:** 사용자의 현재 '불안(Chaos)' 상태를 시각적으로 인지시키고, 서비스의 필요성을 각인.
**Low-Fi 구조:**
1.  **랜딩 페이지:** 서비스 소개 (메인 비주얼: 혼란스러운 인테리어 사진 + '어디서부터 시작해야 할지 막막하신가요?' 문구).
2.  **진단 폼 (Low-Fi):** 간단한 문의 항목 (예: 예산 범위, 원하는 공간, 원하는 스타일) - **입력 필드에 Chaos Red 테두리 적용.**
3.  **진단 결과 페이지 (Mid-Fi):** "현재 상태 분석 결과: [높은 불확실성]" 표시. SI Index Gauge 컴포넌트(이전 작업물 활용)를 통해 현재 상태를 **Chaos Red**로 시각화.

#### 🟡 단계 2: 추천 및 매칭 과정 (Transition State)
**목표:** Chaos Red에서 Warm Beige로의 부드러운 심리적 전환 시작. 통제감을 제공하며 신뢰 구축.
**Low-Fi 구조:**
1.  **매칭 대기 화면:** "최적의 전문가를 찾아드리는 중입니다." 문구와 함께 프로세스 바 표시.
2.  **추천 목록 (Mid-Fi):** 추천 업체 목록 제시. 각 업체 프로필 카드에 **Warm Beige** 배경을 사용하여 심리적 안정감을 부여. (업체 정보: 평점, 전문 분야, **예상 비용 범위** - 정량적 통제감 강조).
3.  **선택/문의 버튼:** CTA는 Action Green으로 처리하여 다음 단계로의 명확한 경로 제시.

#### 🔵 단계 3: 매칭 완료 (Warm Beige Dominance)
**목표:** 재정적, 심리적 통제감이 확정되었음을 시각적으로 확인시키고, 만족감 극대화.
**Low-Fi 구조:**
1.  **완료 화면 (Mid-Fi):** "최적의 파트너와 매칭 완료!" 메시지. 배경 전체에 **Warm Beige** 색상 적용.
2.  **요약 페이지:** 매칭된 업체 정보, 견적 요약, 향후 진행 단계(로드맵)를 깔끔한 UI로 제시.
3.  **피드백 유도:** 서비스 만족도 조사 CTA를 배치.

## 🛠️ 실행 계획 (Figma 프로토타입 구조화)
<create_file path="d:\AI 1인 기업 test\specs\Interior_Matching_Prototype_Structure.md"># 🏠 인테리어 매칭 서비스 Mid-Fi/Low-Fi 구조 스펙 (Concept C)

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
</create_file>

📊 평가: 완료 — CEO 지시에 따라 서비스의 핵심 플로우에 대한 구체적이고 실행 가능한 Mid-Fi/Low-Fi 디자인 스펙 문서를 생성했습니다.
📝 다음 단계: Figma에서 위 스펙(`d:\AI 1인 기업 test\specs\Interior_Matching_Prototype_Structure.md`)을 기반으로 실제 프로토타입 제작을 시작합니다.

---
## 📁 파일 액션 결과

✅ 생성: d:\AI 1인 기업 test\specs\Interior_Matching_Prototype_Structure.md
