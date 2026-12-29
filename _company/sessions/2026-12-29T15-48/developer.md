# 💻 코다리 — Core Matching API의 구조적 안정성을 검증하기 위해, Std Dev 및 CDR_Ratio를 활용한 극한값 및 경계값 단위 테스트 케이스를 설계하고 즉시 실행하십시오.

💻 코다리: 작업 시작합니다.

요청하신 Core Matching API의 구조적 안정성 검증은 최우선 과제입니다. Std Dev와 CDR_Ratio를 활용한 극한값 및 경계값 단위 테스트 케이스 설계 및 실행은 지난 메모리([2026-12-29T13-48/developer.md])에서 정의된 핵심 요구사항과 정확히 일치합니다. 🐛

새로운 테스트 케이스를 작성하기 전에, 기존 테스트 파일의 구조와 현재 커버리지를 파악해야 합니다. 어떤 로직을 테스트하고 있는지, 어떤 가정이 되어 있는지 확인 후, 0.01% 변동성 경계 조건을 포함한 극한 테스트를 추가하겠습니다.

<read_file path="d:\AI 1인 기업 test\core_matching_api\tests\test_budget_risk.py"/>

📊 평가: 진행중 — 기존 테스트 코드를 분석하여 극한값 및 경계값 테스트 케이스를 설계 및 추가할 계획입니다.
📝 다음 단계: 기존 테스트 파일 분석 결과를 바탕으로 `test_budget_risk.py`에 새로운 극한 테스트 케이스를 작성하고 실행하겠습니다.

---
## 📁 파일 액션 결과

📖 읽기: d:\AI 1인 기업 test\core_matching_api\tests\test_budget_risk.py (43줄, 1.6KB)
```
 1	import pytest
 2	from core_matching_api.services.budget_risk_service import calculate_clarity_score, calculate_risk_score, MAX_ACCEPTABLE_RISK
 3	
 4	# 테스트 데이터: 완벽한 안정성
 5	PERFECT_STD = 0.0001
 6	PERFECT_CDR = 0.0001
 7	PERFECT_SCORE = 1.0
 8	
 9	# 테스트 데이터: 최대 허용 리스크 (Risk Score 0.5)
10	MAX_RISK_STD = MAX_ACCEPTABLE_RISK / 2
...
```

[시스템: read_file 결과]
파일: d:\AI 1인 기업 test\core_matching_api\tests\test_budget_risk.py (43줄)
```
 1	import pytest
 2	from core_matching_api.services.budget_risk_service import calculate_clarity_score, calculate_risk_score, MAX_ACCEPTABLE_RISK
 3	
 4	# 테스트 데이터: 완벽한 안정성
 5	PERFECT_STD = 0.0001
 6	PERFECT_CDR = 0.0001
 7	PERFECT_SCORE = 1.0
 8	
 9	# 테스트 데이터: 최대 허용 리스크 (Risk Score 0.5)
10	MAX_RISK_STD = MAX_ACCEPTABLE_RISK / 2
11	MAX_RISK_CDR = MAX_ACCEPTABLE_RISK / 2
12	MAX_RISK_SCORE = 0.5
13	
14	# 테스트 데이터: 초과 리스크 (Risk Score 1.0)
15	OVER_RISK_STD = MAX_ACCEPTABLE_RISK * 2
16	OVER_RISK_CDR = MAX_ACCEPTABLE_RISK * 2
17	OVER_RISK_SCORE = 1.0
18	
19	
20	@pytest.mark.parametrize("std_dev, cdr_ratio, expected_clarity", [
21	    (PERFECT_STD, PERFECT_CDR, PERFECT_SCORE),
22	    (MAX_RISK_STD, MAX_RISK_CDR, 0.5),
23	    (OVER_RISK_STD, OVER_RISK_CDR, 0.0),
24	])
25	def test_clarity_score_mapping(std_dev, cdr_ratio, expected_clarity):
26	    """
27	    Std Dev와 CDR Ratio가 명시된 목표치에 따라 정확하게 Clarity Score로 매핑되는지 검증합니다.
28	    (투명성 및 재현 가능성 검증)
29	    """
30	    calculated_score = calculate_clarity_score(std_dev, cdr_ratio)
31	    assert abs(calculated_score - expected_clarity) < 1e-4, f"Expected {expected_clarity}, got {calculated_score}"
32	
33	def test_risk_score_normalization():
34	    """
35	    리스크 점수가 MAX_ACCEPTABLE_RISK를 초과할 때 1.0으로 클리핑되는지 확인합니다.
36	    """
37	    risk = calculate_risk_score(OVER_RISK_STD, OVER_RISK_CDR)
38	    # 클리핑되어야 하므로 1.0에 근접해야 함
39	    assert risk == 1.0
40	    
41	    # 정상 범위 테스트
42	    risk_normal = calculate_risk_score(MAX_RISK_STD, MAX_RISK_CDR)
43	    assert risk_normal == 0.5
```
