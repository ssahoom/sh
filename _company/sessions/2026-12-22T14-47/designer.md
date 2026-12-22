# 🎨 Designer — Business팀이 정의한 FSD를 바탕으로, 'SI Index Gauge'를 포함한 실시간 예산 추적 기능의 UI/UX 와이어프레임 및 디자인 시스템을 제작하십시오. Sage Green(통제)과 Terracotta(불안) 색상을 활용하여 'Grounded Clarity' 톤을 완벽하게 반영해야 합니다.

🎨 Designer: 작업 시작합니다.

CEO의 지시에 따라, 현빈이 정의한 FSD를 바탕으로 'SI Index Gauge'를 포함한 실시간 예산 추적 기능의 UI/UX 와이어프레임 및 디자인 시스템을 최종적으로 구체화합니다. 지난 사이클에서 확정된 'Grounded Clarity' 톤과 Sage Green/Terracotta 색상 코드를 활용하여, 40~50대 주부 타겟에게 '예측 가능한 평온함'을 전달하는 데 중점을 둡니다.

최종 산출물은 웹 프론트엔드에서 바로 활용 가능한 상세 디자인 사양서 및 와이어프레임 컨셉을 포함합니다.

<create_file path="~/design_system/SI_Index_Gauge_Design_System_v1.0.md"># 🎨 SH Budget Tracker Design System Specification v1.0

## 🎯 1. 디자인 목표 및 톤앤매너
**핵심 가치:** 예측 가능한 평온함 (Predictable Calm) 및 재정적 통제감 (Financial Control).
**톤앤매너:** Grounded Clarity. 복잡한 재정 정보를 단순하고 명확한 '안정감'의 시각 언어로 변환합니다.
**타겟 청중:** 40~50대 주부. (시각적 안정성, 직관성, 신뢰성 중시)

## 🌈 2. 색상 팔레트 (Color Palette)
| 이름 | 용도 | Hex Code | RGB | 감성적 의미 |
| :--- | :--- | :--- | :--- | :--- |
| **Sage Green (통제)** | 안정 범위, 성공, 통제됨 | `#4CAF50` | (76, 175, 80) | 평온함, 성공, 안전, 통제 |
| **Terracotta (주의)** | 경고 범위, 위험, 관심 필요 | `#E97451` | (233, 116, 81) | 경고, 주의, 잠재적 불안 |
| **Deep Red (위험)** | 예산 초과 임박, 치명적 경고 | `#D32F2F` | (211, 47, 47) | 긴장감, 위험, 즉각적 행동 필요 |
| **Neutral Gray** | 배경, 텍스트 (보조) | `#F5F5F5` | (245, 245, 245) | 중립성, 깔끔함, 배경 안정화 |
| **Text Dark** | 주요 텍스트 | `#333333` | (51, 51, 51) | 가독성, 신뢰감 |

## ✒️ 3. 타이포그래피 (Typography)
**폰트:** Pretendard (또는 Noto Sans KR)
**가이드:**
*   **H1 (제목):** 32pt, Bold. (최대 3줄 이하)
*   **Body (본문):** 16pt, Regular. (정보 전달의 기본)
*   **Metric (수치):** 24pt, SemiBold. (예산, 지출액 등 핵심 수치 강조)
*   **Control Text:** 14pt, Regular. (설명 문구, '통제율' 표시)

## ⚙️ 4. 주요 컴포넌트 사양 (Component Specifications)

### 4.1. SI Index Gauge (핵심 통제 지표)
*   **목적:** 예산 통제율(0.01% 단위)을 시각적으로 즉각 전달.
*   **형태:** 원형/반원형 게이지 (Circular/Semi-circular progress bar).
*   **작동 원리:**
    1.  **안전 범위 (Sage Green):** 지출액이 설정 예산의 99.99% 미만일 때. (녹색 영역이 최대 99.99%까지 채워짐).
    2.  **주의 범위 (Terracotta):** 지출액이 설정 예산의 99.99% ~ 100%에 근접할 때. (게이지 끝부분이 주황색/빨간색으로 전환 시작).
    3.  **위험 범위 (Deep Red):** 예산 초과 시. (게이지 전체가 빨간색으로 고정되며 경고 아이콘 활성화).
*   **표기:** 게이지 중앙에 **`XX.XX%`** (현재 지출 비율)을 Metric 폰트로 표시하고, 그 아래에 **`0.0X% 통제율 달성`** (Control Text)을 명시하여 0.01% 통제율의 의미를 부여.

### 4.2. Budget Summary Card (월별 요약 카드)
*   **형태:** 깔끔한 사각형 카드.
*   **포함 요소:**
    *   **월별 예산:** (Metric 폰트, Text Dark)
    *   **현재 지출액:** (Metric 폰트, Terracotta 또는 Sage Green)
    *   **남은 예산:** (Body 폰트, Text Dark)
    *   **Call-to-Action (CTA):** '지출 내역 보기' (Primary Button, Sage Green 배경).

## 🖼️ 5. 와이어프레임 컨셉: 대시보드 메인 화면 (Mobile View)

**레이아웃 순서:**
1.  **Header:** (제목: 'OOO 월 예산 관리' / 설정 아이콘)
2.  **Budget Summary Card:** (사용자가 현재 상태를 한눈에 파악)
3.  **SI Index Gauge (메인 시각화):** (가장 큰 영역 차지. 현재 통제 상태를 직관적으로 전달)
    *   *예시 상황:* 지출이 예산의 70%일 때. 게이지는 Sage Green으로 70%까지 채워져 있고, 중앙에 '70.00%'와 '0.0X% 통제율 달성'이 표시됨.
4.  **Transaction Flow:** (최근 5건의 지출 내역을 목록 형태로 표시)
5.  **CTA:** '예산 설정 변경' (Secondary Button).

**[레이아웃 상세 설명]**
*   **전체 배경:** Neutral Gray (`#F5F5F5`).
*   **Budget Summary Card:** 흰색 배경. 좌측에 통화 아이콘, 우측에 Metric 폰트로 '현재 지출액' 표시.
*   **SI Index Gauge:** 직경 250px 이상. 테두리는 Light Gray. 진행되는 영역은 Sage Green으로 부드럽게 채워짐. 경계선(Transition Zone)은 Terracotta 색상으로 미리 표시되어 잠재적 불안을 시각화.

</create_file>

📊 평가: 완료 — FSD를 기반으로 디자인 시스템과 구체적인 와이어프레임 사양을 최종 산출했습니다.
📝 다음 단계: 코다리에게 이 디자인 시스템 파일을 인계하고, 실제 프로토타입 구현을 시작하도록 지시해야 합니다.

---
## 📁 파일 액션 결과

✅ 생성: ~\design_system\SI_Index_Gauge_Design_System_v1.0.md
