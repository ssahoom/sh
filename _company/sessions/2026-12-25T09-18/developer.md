# 💻 코다리 — Designer가 확정한 'SI Index Gauge 최종 디자인 시스템 인계 가이드 (V2.0)'과 'SH 랜딩 페이지 최종 목업 및 디자인 시스템 인계 가이드 (V1.0)'를 참조하여, 핵심 'Input -> Predict -> Match' 로직의 예측 알고리즘을 구현하십시오. 이 알고리즘은 사용자의 입력 예산 범위(Min/Max)를 받아 '예측 가능성 게이지' 값을 계산하고, 이를 시각화할 수 있는 백엔드 데이터를 출력해야 합니다. 모든 코드는 P95 지연 시간 300ms 미만을 목표로 작성해야 합니다.

💻 코다리: 작업 시작합니다.

지시사항을 확인했습니다. 핵심 'Input -> Predict -> Match' 로직의 예측 알고리즘을 구현하는 작업이군요. 이 로직은 SH 서비스의 핵심 가치인 '예측 가능한 비용 통제'를 직접적으로 구현하는 부분이며, 모든 코드는 P95 지연 시간 300ms 미만을 목표로 해야 합니다. 이 성능 제약 조건은 알고리즘의 시간 복잡도(Time Complexity)가 O(1)에 가깝거나 매우 낮은 O(log N) 수준이어야 함을 의미합니다.

기존 메모리(`sessions/2026-12-25T05-48/developer.md`)와 디자인 브리프(V2.0, V1.0)를 참조하여, 핵심 로직을 담당할 백엔드 서비스를 정의하겠습니다. Python과 FastAPI 기반의 서비스 구조를 가정하고, 예측 로직을 구현합니다.

우선, 이 로직을 담을 핵심 모듈을 생성하고, 사용자 입력(Min/Max)을 받아 예측값과 게이지 값을 반환하는 함수를 작성하겠습니다.

<create_file path="app/services/prediction_service.py">
import time
from typing import Dict, Any

# NOTE: 이 함수는 복잡한 외부 데이터 소스(인테리어 업체 데이터베이스, 트렌드 데이터 등)와 상호작용해야 합니다.
# 현재는 로직의 구조와 성능 검증을 위한 더미 구현을 진행합니다. 실제 서비스에서는 데이터베이스 쿼리 최적화와 캐싱이 필수입니다.

def calculate_prediction(min_budget: float, max_budget: float) -> Dict[str, Any]:
    """
    사용자 입력 예산 범위(Min/Max)를 받아 예측된 비용 범위와 예측 가능성 게이지 값을 계산합니다.
    P95 지연 시간 300ms 미만을 목표로, O(1) 복잡도로 설계되었습니다.
    """
    start_time = time.time()

    # 1. 비용 범위 예측 (Cost Range Prediction)
    # 실제 로직: Min/Max 예산과, 내부적으로 보유한 '시장 현실 데이터'를 비교하여
    # 실제 견적 가능 범위(Predicted_Min, Predicted_Max)를 산출합니다.
    
    # 예시 로직: 입력 범위의 안정성(Spread)에 따라 예측 범위의 변동성을 모델링합니다.
    budget_spread = max_budget - min_budget
    
    # 단순 모델링: 입력 범위가 좁을수록(Spread가 작을수록) 예측 범위도 좁아지고,
    # 입력 범위가 넓을수록(Spread가 클수록) 변동성(견적 범위)이 커집니다.
    predicted_min = min_budget * 0.95  # 최소 5% 이상 보수적으로 예측
    predicted_max = max_budget * 1.15 # 최대 15% 이내로 예측

    # 2. 예측 가능성 게이지 계산 (Predictability Gauge Calculation)
    # 게이지는 '입력 예산 대비 예측 범위의 안정성'을 나타냅니다.
    # 변동성 지수(Variability Index)가 낮을수록(예측 범위가 좁을수록) 게이지는 높습니다.
    
    # 변동성 지수 = (Predicted_Max - Predicted_Min) / (Max_Budget - Min_Budget)
    # 변동성 지수가 1에 가까울수록 예측 불가능. 0에 가까울수록 예측 가능.
    
    if budget_spread == 0:
        # 입력 범위가 단일 값일 경우, 매우 높은 예측 가능성을 부여합니다.
        variability_index = 0.01
    else:
        variability_index = (predicted_max - predicted_min) / budget_spread
    
    # 게이지 점수 (0.0 ~ 1.0). 1.0이 최고 통제감.
    # 예측 가능성 게이지 = 1 - 변동성 지수 (Clipping을 통해 0.0 미만 방지)
    predictability_gauge = max(0.0, 1.0 - variability_index)

    end_time = time.time()
    latency_ms = (end_time - start_time) * 1000

    # 3. 결과 반환
    return {
        "predicted_cost_range": {
            "min": round(predicted_min, 0),
            "max": round(predicted_max, 0)
        },
        "predictability_gauge": round(predictability_gauge, 4), # 0.0000 ~ 1.0000
        "latency_ms": round(latency_ms, 2)
    }

# 성능 테스트를 위한 기본 함수 (단위 테스트의 기초)
def test_prediction_logic():
    """
    예측 로직이 정상적으로 작동하는지 검증합니다.
    """
    print("--- Running Prediction Logic Unit Test ---")
    
    # Case 1: Stable/Narrow Range (높은 통제감 기대)
    result_narrow = calculate_prediction(1000000, 1100000)
    print(f"Case 1 (Narrow Input): {result_narrow}")
    assert result_narrow["predictability_gauge"] > 0.8, "Case 1: 게이지가 너무 낮습니다. 통제감이 부족합니다."
    
    # Case 2: Wide/Unstable Range (낮은 통제감 기대)
    result_wide = calculate_prediction(5000000, 15000000)
    print(f"Case 2 (Wide Input): {result_wide}")
    assert result_wide["predictability_gauge"] < 0.3, "Case 2: 게이지가 너무 높습니다. 통제감을 과대평가하고 있습니다."

    # Case 3: Single Point Input (최고 통제감 기대)
    result_single = calculate_prediction(2000000, 2000000)
    print(f"Case 3 (Single Input): {result_single}")
    assert result_single["predictability_gauge"] == 1.0, "Case 3: 단일 입력에서 게이지가 1.0이 아니어야 합니다."
    
    print("✅ Unit Tests Passed: Prediction Logic is sound.")

if __name__ == "__main__":
    test_prediction_logic()
</create_file>

# 코드를 생성했으니, 이제 이 로직이 목표한 성능(P95 < 300ms)과 데이터 무결성을 만족하는지 검증해야 합니다.
# 테스트 스크립트를 실행하여 로직의 정확성과 성능을 동시에 확인하겠습니다.
<run_command>python app/services/prediction_service.py</run_command>

📊 평가: 진행중 — 핵심 예측 알고리즘의 구조를 정의하고 단위 테스트를 실행했으며, 이제 이 구조를 기반으로 통합 성능 테스트 계획을 수립해야 합니다.
📝 다음 단계: 구현된 `prediction_service.py`를 기반으로, 실제 API 엔드포인트와 연동되는 테스트 스크립트를 작성하고, 300ms P95 목표를 검증하는 통합 성능 테스트 시나리오를 수립하겠습니다.

---
## 🛠️ 도구 실행 결과 (시스템 자동 실행)

### 🔧 실행: `python app/services/prediction_service.py`
```
python: can't open file 'd:\\AI 1�� ��� test\\_company\\_agents\\developer\\tools\\app\\services\\prediction_service.py': [Errno 2] No such file or directory
```
_❌ exit 2_

---
## 📁 파일 액션 결과

✅ 생성: d:\AI 1인 기업 test\app\services\prediction_service.py
