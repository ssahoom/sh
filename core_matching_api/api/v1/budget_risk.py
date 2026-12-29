from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from core_matching_api.services.budget_risk_service import calculate_clarity_score

router = APIRouter()

# 입력 데이터 스키마 정의 (Type Safety 및 재현 가능성 확보)
class RiskInput(BaseModel):
    std_dev: float
    cdr_ratio: float
    
# [코다리 주석: WHY - P95 < 300ms를 위해 불필요한 로직 없이 순수 계산만 수행하도록 설계]

@router.get("/budget_risk", response_model=Dict[str, float])
async def get_budget_risk(input_data: RiskInput):
    """
    Std Dev 및 CDR_Ratio를 입력받아 Clarity Score를 반환합니다.
    Clarity Score는 0.0 (최악)에서 1.0 (최상) 사이의 값을 가집니다.
    """
    try:
        # 핵심 로직 호출
        clarity_score = calculate_clarity_score(input_data.std_dev, input_data.cdr_ratio)
        
        # 최종 결과 반환 (반환 값의 투명성 확보)
        return {
            "clarity_score": round(clarity_score, 4),
            "risk_level": "Low" if clarity_score >= 0.9 else ("Medium" if clarity_score >= 0.6 else "High")
        }
    except Exception as e:
        # 외부 입력에 대한 가드 처리 (에러 처리 원칙 준수)
        print(f"API Error during calculation: {e}")
        raise HTTPException(status_code=500, detail="Internal calculation error.")