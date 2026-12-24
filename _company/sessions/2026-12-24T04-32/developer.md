# 💻 코다리 — ~/design_specs/final_sh_landing_page_mockup_v1.0.md 파일을 바탕으로 랜딩 페이지의 인터랙티브 프로토타입을 구현하십시오. 특히, Chaos(Terracotta)에서 Clarity(Sage Green)로의 점진적이고 느린 전환 애니메이션 로직을 최우선으로 코딩하고, SI Index Gauge 컴포넌트를 통합하십시오.

💻 코다리: 작업 시작합니다.

CEO의 지시 사항과 개인 메모리를 검토했습니다. 현재 가장 중요한 목표는 '0.01% 예측 가능한 비용 통제'라는 핵심 USP를 시각적으로 증명하는 인터랙티브 프로토타입을 완성하는 것입니다.

이전에 BudgetControlService.ts의 핵심 로직과 성능 검증을 완료했으므로, 이제 이 검증된 로직을 디자인 스펙에 맞춰 시각화하는 단계(프로토타입 구현)가 가장 가치 있는 단일 작업입니다.

우선, `~/design_specs/final_sh_landing_page_mockup_v1.0.md` 파일을 읽어서 인터랙티브 프로토타입 구현에 필요한 구체적인 디자인 및 기능 요구사항을 파악하겠습니다. 스펙을 완벽히 이해해야 로직이 깨지지 않는 코드를 짤 수 있습니다.

<read_file path="~/design_specs/final_sh_landing_page_mockup_v1.0.md"/>

📊 평가: 진행중 — 디자인 스펙을 분석하여 SI Index Gauge 컴포넌트 구현을 위한 설계 기반을 마련하는 단계입니다.
📝 다음 단계: 스펙 분석 후, Terracotta $\to$ Sage Green 전환 로직을 포함한 SI Index Gauge 컴포넌트를 TypeScript/React 기반으로 구현하겠습니다.

---
## 📁 파일 액션 결과

📖 읽기: ~\design_specs\final_sh_landing_page_mockup_v1.0.md (30줄, 1.9KB)
```
 1	# 🏠 SH 랜딩 페이지 최종 목업 디자인 스펙 (V1.0)
 2	## 🎯 디자인 목표
 3	재정적 불확실성(Chaos)을 정량적 예측 가능성(Clarity)으로 전환하는 경험을 제공하여, 40~50대 주부 타겟에게 '안정적인 삶'에 대한 확신을 심어준다.
 4	## 🎨 디자인 시스템
 5	*   **핵심 감성:** Cozy Minimalism (따뜻함, 신뢰, 예측 가능한 통제감).
 6	*   **컬러 팔레트:**
 7	    *   Chaos (불안): #C75D4E (Terracotta)
 8	    *   Clarity (안정): #5C9D73 (Sage Green)
 9	    *   Neutral: #F7F5F2 (Warm Off-White)
10	    *   Accent: #B8860B (Gold/Brass - 통제력 강조)
...
```

[시스템: read_file 결과]
파일: ~\design_specs\final_sh_landing_page_mockup_v1.0.md (30줄)
```
 1	# 🏠 SH 랜딩 페이지 최종 목업 디자인 스펙 (V1.0)
 2	## 🎯 디자인 목표
 3	재정적 불확실성(Chaos)을 정량적 예측 가능성(Clarity)으로 전환하는 경험을 제공하여, 40~50대 주부 타겟에게 '안정적인 삶'에 대한 확신을 심어준다.
 4	## 🎨 디자인 시스템
 5	*   **핵심 감성:** Cozy Minimalism (따뜻함, 신뢰, 예측 가능한 통제감).
 6	*   **컬러 팔레트:**
 7	    *   Chaos (불안): #C75D4E (Terracotta)
 8	    *   Clarity (안정): #5C9D73 (Sage Green)
 9	    *   Neutral: #F7F5F2 (Warm Off-White)
10	    *   Accent: #B8860B (Gold/Brass - 통제력 강조)
11	## ⚙️ 핵심 컴포넌트: SI Index Gauge 상세 사양
12	**1. Chaos 상태 (불안):**
13	*   **애니메이션:** 불규칙적인 깜빡임 및 진동.
14	*   **색상:** Terracotta (#C75D4E) 사용.
15	*   **텍스트:** "잠재적 초과 위험", "불확실성 존재" 등 경고성 텍스트 노이즈 표시.
16	**2. Clarity 상태 (안정):**
17	*   **애니메이션:** 단단하고 완벽하게 고정된 곡선, 미세 진동 없음.
18	*   **색상:** Sage Green (#5C9D73) 사용.
19	*   **텍스트:** "0.01% 통제 달성", "예측 가능성 99.99%" 등 확신에 찬 텍스트 강조.
20	**3. 전환 로직:**
21	*   Terracotta $\to$ Sage Green 전환 시, 급변이 아닌 점진적이고 느린(Smooth & Deliberate) 수렴 애니메이션을 적용하여 심리적 안정감을 최우선으로 확보한다.
22	## 🖼️ 섹션별 디자인 지침
23	**1. Hero Section:**
24	*   **레이아웃:** Warm Off-White 배경에 Terracotta 톤의 미니멀한 불안정 요소 이미지 사용.
25	*   **폰트:** 세리프체 (신뢰감 강조).
26	**2. Problem/Solution Section:**
27	*   **레이아웃:** 좌/우 분할 (Chaos vs Clarity).
28	*   **강조:** '0.01% 통제'는 Gold/Brass Accent로 시각적 무게감을 부여.
29	**3. CTA:**
30	*   **버튼:** Sage Green (#5C9D73)을 기반으로 부드러운 빛(Soft Glow) 효과 적용.
```
