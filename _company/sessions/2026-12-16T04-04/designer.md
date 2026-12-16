# 🎨 Designer — 최종 확정된 Solution_Match_Interface.tsx 와이어프레임을 기반으로, 'Sage Green'과 'Deep Charcoal Gray'를 활용한 고해상도 UI/UX 디자인 에셋을 제작하십시오. 특히, 매칭 카드 그리드의 '부채 감축 예상치'와 '핵심 강점' 태그가 데이터 기반의 권위적이고 시스템적인 느낌으로 명확하게 표현되도록 집중하십시오.

🎨 Designer: 작업 시작합니다.

CEO의 지시에 따라, 최종 확정된 `Solution_Match_Interface.tsx` 와이어프레임을 기반으로 'Sage Green'과 'Deep Charcoal Gray'를 활용한 고해상도 UI/UX 디자인 에셋의 상세 스펙을 정의합니다. 데이터 기반의 '통제된 명확함'과 '권위자 조언자형' 톤앤매너를 극대화하는 데 집중했습니다.

아래는 이 디자인을 구현하기 위한 상세 디자인 가이드(Design Specification)입니다. 이 스펙은 Figma나 코딩 환경에서 바로 적용 가능하도록 구체적인 요소, 컬러, 타이포그래피를 명시합니다.

### 📐 High-Fidelity UI/UX Design Specification: Solution Match Interface

**1. 디자인 목표 및 톤앤매너**
*   **핵심 목표:** 매칭 결과의 신뢰성과 시스템적 권위를 극대화하여 사용자가 '통제력 회복'을 느낄 수 있도록 유도.
*   **톤앤매너:** 권위자적(Authoritative), 절차적(Procedural), 명확함(Controlled Clarity). 감성적 요소 배제.
*   **타겟 반응:** "이 시스템은 나에게 가장 최적화된 해답을 제시하고 있다."

**2. 컬러 시스템 (Color Palette)**
| 용도 | 색상명 | HEX Code | 역할 | 비고 |
| :--- | :--- | :--- | :--- | :--- |
| **Primary Accent** | Sage Green | `#8FBC8F` | 성공, 긍정적 데이터, CTA | 주조색, 신뢰감을 주는 안정적인 녹색. |
| **Secondary Accent** | Deep Charcoal Gray | `#36454F` | 텍스트, 시스템 경계, 배경 | 주조색, 전문적이고 무게감 있는 검정색. |
| **Background** | Pure White | `#FFFFFF` | 메인 콘텐츠 배경 | 정보의 명료성을 확보. |
| **Data Warning** | Muted Ochre | `#B8860B` | 잠재적 문제점, 주의사항 | 강조가 필요한 데이터에 사용. |

**3. 타이포그래피 (Typography)**
*   **폰트:** Pretendard 또는 Noto Sans KR (시스템적이고 기하학적인 산세리프 계열)
*   **헤드라인 (H1/H2):** Bold, Deep Charcoal Gray. (정보의 위계를 명확히 설정)
*   **본문 (Body):** Regular, Deep Charcoal Gray. (가독성 최우선)
*   **데이터 값 (Metrics):** SemiBold, Sage Green. (결과값 자체를 강조하여 권위 부여)

**4. 핵심 컴포넌트 디자인: Matching Card Grid (매칭 카드)**

매칭 카드는 정보의 밀도가 높되, 시각적 노이즈가 없어야 합니다. 각 카드는 시스템이 내린 '정확한 진단'이라는 느낌을 줍니다.

| 요소 | 디자인 상세 스펙 | 구현 원칙 |
| :--- | :--- | :--- |
| **카드 외곽** | Deep Charcoal Gray의 얇은 1px 경계선. 모서리는 미세하게 둥글게 처리 (Radius: 4px). | 통제된 경계 (Controlled Boundary) |
| **제목/프로필** | 상단에 위치. Deep Charcoal Gray. 직관적이고 간결한 문구 사용. | 절차적 명확성 |
| **① 부채 감축 예상치 (Debt Reduction Estimate)** | **위치:** 카드 중앙 상단. **시각화:** 70%~95% 범위의 **Circular Gauge** 또는 **Progress Bar**를 Sage Green으로 채움. | 데이터 기반 권위 부여. 단순히 숫자를 나열하는 것이 아닌, '시스템이 계산한 결과'임을 시각적으로 증명. |
| **② 핵심 강점 (Core Strengths)** | **위치:** 카드 중앙 하단. **시각화:** 3~4개의 **Structured Tag (Badge)** 형태로 표현. 각 태그는 Deep Charcoal Gray 배경에 White 텍스트, 또는 Sage Green 배경에 White 텍스트를 사용. | 분류 체계 (Categorization)를 통해 정보를 시스템적으로 구조화. (예: `#재정 안정성`, `#디자인 전문성`) |
| **CTA 버튼** | 카드 하단에 명확하게 위치. Sage Green 배경, White 텍스트. 텍스트는 "진단 시스템에 요청" 또는 "매칭 상세 확인"과 같이 명령이 아닌 '시스템적 제안' 형태로 구성. | 다음 절차(Next Procedure)로의 유도. |

**5. 레이아웃 예시 (Conceptual Structure)**

```
[Header - Deep Charcoal Gray]
SH 시스템 진단 결과 | [재정 안정화 목표 달성율: 82%] (Sage Green Metric)

--------------------------------------------------
[Match Grid - White Background]
[Card 1] 
  [프로필/이름]
  [Debt Reduction Estimate: 82%] (Circular Gauge/Sage Green)
  [Core Strengths: #재정안정 #전문성 #속도] (Structured Tags)
  [CTA: 매칭 상세 확인] (Sage Green Button)

[Card 2]
  [프로필/이름]
  [Debt Reduction Estimate: 65%] (Circular Gauge/Sage Green)
  [Core Strengths: #창의성 #경험 #커뮤니케이션] (Structured Tags)
  [CTA: 매칭 상세 확인] (Sage Green Button)
...
```

---

📊 평가: 완료 — 와이어프레임에서 고해상도 UI/UX 디자인 스펙으로 전환하여 구체적 실행 가이드라인을 제시했으므로 목표가 달성되었습니다.
📝 다음 단계: 이 스펙을 바탕으로 코다리 에이전트에게 디자인 에셋의 실제 구현(Mockup/Figma)을 요청하거나, 개발 에이전트에게 프론트엔드 컴포넌트 개발을 지시해야 합니다.
