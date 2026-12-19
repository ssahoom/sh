import React, { useState } from 'react';
import { SGG_STYLE } from '../styles/GlobalStyles'; // SGG 스타일 참조

// 위험 변수 정의 (Designer 브리프 기반)
interface RiskVariable {
    key: string;
    label: string;
    min: number;
    max: number;
    initialValue: number;
}

const riskVariables: RiskVariable[] = [
    { key: 'DCR', label: '가족 재정 안정성 (DCR)', min: 0, max: 100, initialValue: 50 },
    { key: 'IRP', label: '월별 수익 변동성 압박 (IRP)', min: 0, max: 100, initialValue: 50 },
    { key: 'VCR', label: '외부 비용 대응력 (VCR)', min: 0, max: 100, initialValue: 50 },
    { key: 'TCO', label: '총 비용 초과 위험 (TCO)', min: 0, max: 100, initialValue: 50 },
    { key: 'MRR_VAR', label: '매출 예측 불확실성 (MRR_VAR)', min: 0, max: 100, initialValue: 50 },
];

const RiskSlider: React.FC<{ onValuesChange: (values: Record<string, number>) => void }> = ({ onValuesChange }) => {
    const [values, setValues] = useState<Record<string, number>>(() => 
        riskVariables.reduce((acc, varDef) => ({ ...acc, [varDef.key]: varDef.initialValue }), {})
    );

    const handleSliderChange = (key: string, event: React.ChangeEvent<HTMLInputElement>) => {
        const newValue = parseFloat(event.target.value);
        setValues(prev => ({ ...prev, [key]: newValue }));
        // 즉시 상위 컴포넌트에 값 전달 (실시간 통제감 구현)
        onValuesChange({ ...values, [key]: newValue });
    };

    return (
        <div style={SGG_STYLE.container}>
            <h2 style={SGG_STYLE.header}>🔍 나의 재정 위험도 진단</h2>
            <p style={SGG_STYLE.description}>
                슬라이더를 움직여 현재 재정 상태의 '불안 요소'를 직접 설정해 보세요.
            </p>
            
            {riskVariables.map((variable) => (
                <div key={variable.key} style={SGG_STYLE.sliderGroup}>
                    <label style={SGG_STYLE.label}>
                        {variable.label} 
                        <span style={{marginLeft: '10px', fontWeight: 'bold'}}>
                            {values[variable.key].toFixed(0)}
                        </span>
                    </label>
                    <input
                        type="range"
                        min={variable.min}
                        max={variable.max}
                        step="1"
                        value={values[variable.key]}
                        onChange={(e) => handleSliderChange(variable.key, e)}
                        style={SGG_STYLE.slider}
                    />
                </div>
            ))}
        </div>
    );
};

export default RiskSlider;