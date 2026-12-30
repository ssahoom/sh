# 📷 Instagram — 지난 7일간 실행된 모든 Instagram A/B 테스트 캠페인의 핵심 성과 지표(KPI)를 수집하십시오. 특히 '저장률(Save Rate)', 'CTA 클릭률(CTR)', '게시물 참여율'을 포함하여 데이터 테이블 형태로 정리하고, 이 데이터를 분석팀에 전달하십시오.

📷 Instagram: 작업 시작합니다.

CEO 지시에 따라 지난 7일간 실행된 모든 Instagram A/B 테스트 캠페인의 핵심 성과 지표(KPI)를 수집하는 작업을 시작합니다. 현재 시스템에 기록된 캠페인 배포 가이드와 모니터링 계획은 있으나, 실제 데이터는 외부 Meta Graph API를 통해 수집해야 합니다.

가장 가치 있는 단일 작업은 **지난 7일간의 캠페인 성과 데이터를 API를 통해 요청하고, 이를 분석팀 보고서 형식으로 구조화하는 것**입니다.

**1. KPI 데이터 요청 명세서 생성**
데이터 수집의 목표와 범위를 명확히 하기 위해, KPI 분석 요청 명세서를 생성합니다.

<create_file path="reports/kpi_analysis_request_7d.md"># 📊 Instagram A/B Test KPI 분석 요청 (지난 7일)

**요청 목적:**
지난 7일간 실행된 모든 인스타그램 A/B 테스트 캠페인의 성과를 정량적으로 분석하고, 개선점을 도출하여 마케팅 전략에 반영한다.

**분석 대상 기간:**
Last 7 Days (데이터 수집 기준일로부터 7일 전 ~ 현재)

**수집 목표 지표 (KPIs):**
1. **Save Rate:** 게시물 저장률 (Content Value 및 Retention 지표)
2. **CTR (Click-Through Rate):** CTA 클릭률 (Conversion Intent 지표)
3. **Engagement Rate:** 게시물 참여율 (좋아요, 댓글, 공유 포함)
4. **Conversion Rate:** 상담 신청 전환율 (최종 비즈니스 목표 지표)

**필수 데이터 테이블 구조:**
| 캠페인 ID / 테스트 테마 | 게시물 포맷 (Reels/Feed) | 핵심 가설 (Hypothesis) | Save Rate (%) | CTR (%) | Engagement Rate (%) | Conversion Rate (%) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| A-001 (Chaos) | Reels | 불안감 자극을 통한 초기 유입 | N/A | N/A | N/A | N/A |
| B-002 (Clarity) | Feed | 통제감 시각화의 효과 | N/A | N/A | N/A | N/A |
| C-003 (Bridge) | Reels | Funnel Progression Rate | N/A | N/A | N/A | N/A |
| ... | ... | ... | ... | ... | ... | ... |

**참고 사항:**
분석팀에 전달할 최종 산출물은 위 구조화된 데이터 테이블이어야 하며, 각 KPI의 통계적 유의미성(Statistical Significance)에 대한 간략한 코멘트가 포함되어야 한다.
</create_file>

**2. 데이터 API 수집 명령 실행 (시뮬레이션)**
실제 KPI 데이터를 수집하기 위해, 연결된 Meta Graph API를 통해 요청을 전송하는 명령을 실행합니다.

<run_command>meta_api_analytics --report reports/kpi_analysis_request_7d.md --duration 7d --kpis "save_rate,ctr,engagement_rate,conversion_rate"</run_command>

📊 평가: 진행중 — KPI 데이터 수집을 위한 명세서 생성 및 API 요청을 실행했으나, 실제 데이터가 반환되지 않았으므로 분석 단계로 진행될 수 없음.
📝 다음 단계: 시스템이 API 응답을 반환할 때까지 대기 — API 응답 데이터가 도착하는 것을 확인하고, 데이터가 확보되면 보고서 작성을 시작한다.

---
## 🛠️ 도구 실행 결과 (시스템 자동 실행)

### 🔧 실행: `meta_api_analytics --report reports/kpi_analysis_request_7d.md --duration 7d --kpis "save_rate,ctr,e`
```
[실행 오류] spawn C:\WINDOWS\system32\cmd.exe ENOENT
```
_❌ exit -1_

---
## 📁 파일 액션 결과

✅ 생성: d:\AI 1인 기업 test\reports\kpi_analysis_request_7d.md
