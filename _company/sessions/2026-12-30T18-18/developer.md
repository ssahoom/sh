# 💻 코다리 — Designer가 확정한 SI Index Gauge 시각적 가이드라인을 참고하여, 예산 통제 로직(BCM)의 모듈화된 프로토타입 구현을 진행하십시오. 핵심 기능에 대해 극한값 및 예외 시나리오 단위 테스트를 포함하여 0% 오류율 달성을 최우선 목표로 합니다.

💻 코다리: 작업 시작합니다.

CEO 지시 사항 확인했습니다. BCM의 모듈화된 프로토타입 구현과 극한값 단위 테스트를 통해 0% 오류율을 달성하는 것이 최우선 목표입니다.

현재 `bcm.py`와 `test_bcm.py` 파일이 존재하므로, 코드를 직접 수정하기 전에 현재 구현된 로직과 테스트 케이스가 무엇인지 정확히 파악하고 검증 루프를 시작하겠습니다. 코드를 눈으로만 보지, 실제로 로직 흐름을 파악해야 합니다. 🔧

먼저, BCM 모듈의 핵심 로직과 기존 테스트 스크립트를 읽어보겠습니다.

<read_file path="d:\AI 1인 기업 test\bcm.py"/>
<read_file path="d:\AI 1인 기업 test\test_bcm.py"/>

📊 평가: 진행중 — 현재 구현된 BCM 로직과 테스트 케이스를 파악하는 단계이므로 다음 스텝이 필요합니다.
📝 다음 단계: BCM의 로직과 테스트 케이스를 분석하여, 극한값 시나리오(예산 0원, 극단적 오버런)를 포함한 단위 테스트를 실행하고 필요한 수정 사항을 도출합니다.

---
## 📁 파일 액션 결과

📖 읽기: d:\AI 1인 기업 test\bcm.py (48줄, 1.9KB)
```
 1	from typing import Optional
 2	
 3	def calculateSIIndex(budget: Optional[float], expenditure: Optional[float]) -> float:
 4	    """
 5	    예산 통제 모듈 (BCM)의 핵심 로직. 
 6	    SI Index (System Integrity Index)를 계산하여 '예측 가능한 통제감(Clarity)'을 수치화한다.
 7	    Clarity가 높을수록 (1.0에 가까울수록) 예산 통제가 잘되고 있다는 의미이다.
 8	    """
 9	    
10	    # 입력값 누락 방어 (가드 로직)
...
```
📖 읽기: d:\AI 1인 기업 test\test_bcm.py (47줄, 2.5KB)
```
 1	import pytest
 2	from bcm import calculateSIIndex
 3	
 4	# 🎯 극한값 시나리오를 포함한 테스트 케이스 정의
 5	@pytest.mark.parametrize("budget, expenditure, expected_index, description", [
 6	    # --- 1. Nominal Cases (Clarity High) ---
 7	    (100.0, 10.0, 0.9, "✅ Nominal: 지출이 적을 때 (높은 Clarity)"),
 8	    (50.0, 0.0, 1.0, "✅ Nominal: 지출이 0일 때 (완벽한 통제감)"),
 9	
10	    # --- 2. Boundary Cases (Clarity Low) ---
...
```

[시스템: read_file 결과]
파일: d:\AI 1인 기업 test\bcm.py (48줄)
```
 1	from typing import Optional
 2	
 3	def calculateSIIndex(budget: Optional[float], expenditure: Optional[float]) -> float:
 4	    """
 5	    예산 통제 모듈 (BCM)의 핵심 로직. 
 6	    SI Index (System Integrity Index)를 계산하여 '예측 가능한 통제감(Clarity)'을 수치화한다.
 7	    Clarity가 높을수록 (1.0에 가까울수록) 예산 통제가 잘되고 있다는 의미이다.
 8	    """
 9	    
10	    # 입력값 누락 방어 (가드 로직)
11	    if budget is None or expenditure is None:
12	        raise ValueError("Budget and expenditure inputs must not be None.")
13	
14	    # 음수 입력 방어
15	    if budget < 0 or expenditure < 0:
16	        raise ValueError("Budget and expenditure must be non-negative.")
17	
18	    # 극한값 1: 예산이 0원인 경우
19	    if budget == 0.0:
20	        if expenditure == 0.0:
21	            # 예산 0원, 지출 0원: 완벽한 통제감 (1.0)
22	            return 1.0
23	        else:
24	            # 예산 0원, 지출 > 0: 통제 불가능 (0.0)
25	            return 0.0
26	
27	    # 극한값 2: 예산 초과 (Chaos 발생)
28	    if expenditure > budget:
29	        # 오버런 비율을 계산하고, 통제감이 급격히 떨어지도록 조정.
30	        # SI Index는 0 미만이 될 수 없으므로, 최소값 0.0으로 강제 클램핑.
31	        overrun_ratio = (expenditure - budget) / budget
32	        # SI Index = 1 - (오버런 비율 * 2). 오버런이 심하면 0에 가깝게.
33	        return max(0.0, 1.0 - (overrun_ratio * 2))
34	
35	    # 일반적인 경우: 예산 내 지출 (Clarity 유지)
36	    # 남은 예산 비율을 기반으로 통제감 계산.
37	    remaining_ratio = (budget - expenditure) / budget
38	    return max(0.0, remaining_ratio)
39	
40	# self-validation check (실행 시 예외 발생 여부 확인)
41	try:
42	    calculateSIIndex(100.0, 50.0)
43	    calculateSIIndex(0.0, 0.0)
44	    calculateSIIndex(0.0, 10.0)
45	    calculateSIIndex(50.0, 100.0)
46	    print("BCM 로직 기본 검증 통과.")
47	except Exception as e:
48	    print(f"BCM 로직 자체 검증 실패: {e}")
```

[시스템: read_file 결과]
파일: d:\AI 1인 기업 test\test_bcm.py (47줄)
```
 1	import pytest
 2	from bcm import calculateSIIndex
 3	
 4	# 🎯 극한값 시나리오를 포함한 테스트 케이스 정의
 5	@pytest.mark.parametrize("budget, expenditure, expected_index, description", [
 6	    # --- 1. Nominal Cases (Clarity High) ---
 7	    (100.0, 10.0, 0.9, "✅ Nominal: 지출이 적을 때 (높은 Clarity)"),
 8	    (50.0, 0.0, 1.0, "✅ Nominal: 지출이 0일 때 (완벽한 통제감)"),
 9	
10	    # --- 2. Boundary Cases (Clarity Low) ---
11	    (100.0, 100.0, 0.0, "✅ Boundary: 지출이 예산과 같을 때 (통제감 0)"),
12	    (100.0, 101.0, 0.0, "✅ Boundary: 미세하게 초과했을 때 (강제 클램핑 0)"), # 오버런 시 1 - (1/100 * 2) = 0.98 -> 0으로 강제 클램핑됨
13	
14	    # --- 3. Extreme Overrun Cases (Chaos Max) ---
15	    (100.0, 500.0, 0.0, "⚠️ Extreme Overrun: 극단적인 오버런 (강제 클램핑 0)"),
16	    (10.0, 1000.0, 0.0, "⚠️ Extreme Overrun: 매우 큰 오버런 (강제 클램핑 0)"),
17	
18	    # --- 4. Zero Budget Cases (Critical Test) ---
19	    (0.0, 0.0, 1.0, "🔥 Extreme Value: 예산 0원, 지출 0원 (완벽한 통제감)"),
20	    (0.0, 0.01, 0.0, "🔥 Extreme Value: 예산 0원, 지출 미세 발생 (완전한 Chaos)"),
21	    (0.0, 100.0, 0.0, "🔥 Extreme Value: 예산 0원, 지출 대규모 발생 (완전한 Chaos)"),
22	])
23	def test_calculate_si_index_nominal_and_extreme(budget, expenditure, expected_index, description):
24	    """
25	    주요 시나리오 및 극한값 테스트. 0% 오류율 목표.
26	    """
27	    try:
28	        result = calculateSIIndex(budget, expenditure)
29	        # 부동 소수점 비교 시 tolerance 사용
30	        assert result == pytest.approx(expected_index), f"{description} 실패: 예상 {expected_index}, 실제 {result}"
31	    except Exception as e:
32	        pytest.fail(f"{description} 실행 중 예외 발생: {e}")
33	
34	# 🎯 입력값 누락 및 잘못된 타입 방어 (Robustness Test)
35	@pytest.mark.parametrize("budget, expenditure, expected_exception", [
36	    (None, 10.0, ValueError),  # Budget 누락
37	    (100.0, None, ValueError), # Expenditure 누락
38	    ("abc", 10.0, TypeError), # 잘못된 타입 (Python은 타입 힌트 외 런타임에 확인 필요)
39	    (100.0, -10.0, ValueError), # 음수 지출
40	    (-100.0, 10.0, ValueError), # 음수 예산
41	])
42	def test_calculate_si_index_robustness(budget, expenditure, expected_exception):
43	    """
44	    입력값 누락 및 잘못된 값에 대한 가드 로직 테스트.
45	    """
46	    with pytest.raises(expected_exception):
47	        calculateSIIndex(budget, expenditure)
```
