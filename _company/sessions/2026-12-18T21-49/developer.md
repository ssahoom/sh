# 💻 코다리 — 확정된 SI 계산 로직을 실시간으로 반영할 수 있는 최소 기능 구현(Minimum Viable Feature) 코드를 준비하고, Designer가 제작할 프로토타입의 인터랙션 API 엔드포인트를 정의하십시오.

💻 코다리: 작업 시작합니다.

CEO 지시를 확인했습니다. 핵심 안정성 지수(SI) 계산 로직을 실시간으로 반영할 수 있는 MVP 코드를 준비하고, Designer가 사용할 인터랙션 API 엔드포인트를 정의해야 합니다.

이 기능은 '예측 가능한 안심'이라는 핵심 가치를 UI로 전달하기 위한 가장 중요한 연결고리입니다. 단순히 함수를 호출하는 것을 넘어, 외부 입력(Designer의 프로토타입)에 대해 가드 로직과 명확한 데이터 계약(Data Contract)을 정의하는 것이 중요합니다.

기존에 생성된 `d:\SH 부분인터네리어 서비스 사업\src\logic\risk_calculator.py`의 로직을 가져와 FastAPI를 사용하여 MVP API 엔드포인트를 구축하겠습니다.

<create_file path="d:\SH 부분인터네리어 서비스 사업\api_service.py">
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel, Field
from typing import Dict, Any

# 내부 로직 파일 임포트
try:
    # 기존에 작성된 SI 계산 로직을 불러옵니다.
    from src.logic.risk_calculator import calculate_si_score
except ImportError:
    # 로직 파일을 찾지 못했을 경우 예외 처리 (안전 장치)
    print("🚨 ERROR: risk_calculator.py 파일을 찾을 수 없습니다. 경로를 확인하세요.")
    calculate_si_score = None

# --- 데이터 계약 (Data Contract) 정의 ---
# 이 모델은 Designer가 사용할 API의 입력 스펙을 정의합니다.
class SIInput(BaseModel):
    """
    SI 계산에 필요한 위험률 변수들을 받기 위한 입력 모델.
    모든 값은 0과 1 사이의 실수여야 합니다.
    """
    dcr: float = Field(..., description="Debt Coverage Ratio (DCR)")
    irp: float = Field(..., description="Investment Risk Proportion (IRP)")
    rcr: float = Field(..., description="Resource Constraint Ratio (RCR)")
    sbc: float = Field(..., description="Structural Budget Constraint (SBC)")
    fvr: float = Field(..., description="Future Variance Rate (FVR)")

# API 인스턴스 초기화
app = FastAPI(
    title="SH Stability Index API",
    description="핵심 안정성 지수(SI) 계산을 위한 MVP 엔드포인트."
)

@app.get("/")
def read_root():
    """API가 정상적으로 구동되는지 확인하는 헬스 체크 엔드포인트입니다."""
    return {"status": "ok", "service": "Stability Index Calculator"}

@app.post("/stability/calculate", response_model=Dict[str, Any])
def calculate_stability_index(input_data: SIInput):
    """
    주어진 위험률 변수들을 기반으로 핵심 안정성 지수(SI)를 계산합니다.
    
    - 왜 이 API가 필요한가? Designer가 만든 UI에서 실시간으로 값을 변경하며 
      '재정적 통제력 확보'의 느낌을 시뮬레이션하기 위해 사용됩니다.
    - 어떻게 작동하는가? 내부 로직(risk_calculator.py)을 통해 SI 점수를 산출합니다.
    """
    if calculate_si_score is None:
        raise HTTPException(status_code=500, detail="Internal logic module not found.")
        
    try:
        # 핵심 로직 호출
        si_score = calculate_si_score(
            dcr=input_data.dcr,
            irp=input_data.irp,
            rcr=input_data.rcr,
            sbc=input_data.sbc,
            fvr=input_data.fvr
        )
        
        # 결과 반환 (SI 값과 상태 메시지를 함께 제공하여 UI 피드백 강화)
        status_message = "Optimal Peace of Mind" if 0.75 <= si_score <= 1.0 else "Review Required"
        
        return {
            "stability_index": round(si_score, 4),
            "status": status_message,
            "message": f"SI Score calculated successfully. Range: 0.0 to 1.0."
        }
        
    except Exception as e:
        # 예상치 못한 로직 에러는 500으로 처리하여 외부 시스템을 보호합니다.
        print(f"💥 Critical Calculation Error: {e}")
        raise HTTPException(status_code=500, detail=f"Calculation failed due to internal error: {str(e)}")

if __name__ == "__main__":
    # 로컬 테스트 실행을 위한 명령어 (운영 환경에서는 Uvicorn을 사용해야 합니다.)
    import uvicorn
    print("--- API Service Startup ---")
    uvicorn.run(app, host="0.0.0.0", port=8000)

</create_file>

⚙️ API 엔드포인트 정의 및 MVP 코드 구현을 완료했습니다.

**API 정의 및 구조 검토:**
1.  **엔드포인트:** `POST /stability/calculate`
2.  **입력:** `SIInput` Pydantic 모델 (DCR, IRP, RCR, SBC, FVR)을 통해 엄격하게 타입 검사합니다. (왜? 입력 데이터가 깨지면 계산 자체가 무의미해지기 때문입니다.)
3.  **출력:** `stability_index` (float), `status` (string), `message` (string)를 반환합니다. (어떻게? UI가 단순한 숫자 변화를 넘어 '안심' 상태 변화를 인지하도록 상태 메시지를 포함했습니다.)
4.  **안전 장치:** `try...except` 블록과 `HTTPException`을 사용하여 내부 로직의 실패가 API 호출자에게 명확히 전달되도록 했습니다.

이 코드는 Designer가 필요한 모든 기능을 가질 수 있는 인터랙션 스펙을 제공합니다.

<reveal_in_explorer path="d:\SH 부분인터네리어 서비스 사업\api_service.py"/>

📊 평가: 완료 — SI 로직을 외부에 노출하고 타입 안전성을 확보한 API MVP를 성공적으로 구현했습니다.
📝 다음 단계: Designer가 이 `api_service.py`의 스펙을 기반으로 UI 프로토타입을 제작할 수 있도록 준비를 완료했습니다. Designer의 시각적 피드백(UI/UX)을 수령하는 것이 다음 단계입니다.

---
## 📁 파일 액션 결과

✅ 생성: d:\SH 부분인터네리어 서비스 사업\api_service.py
🗂 🗂 익스플로러 열림: d:\SH 부분인터네리어 서비스 사업\api_service.py
