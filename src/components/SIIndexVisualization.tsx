/**
 * src/components/SIIndexVisualization.tsx
 * 핵심 SI Index 시각화 컴포넌트. 모든 Edge Case를 대비한 가드 로직이 포함되어 있습니다.
 * 
 * @param {DataFetcher} fetchData - 데이터를 가져오는 비동기 함수.
 */
import React, { useState, useEffect } from 'react';
import { SIIndexData, ComponentState, DataFetcher } from './types';

// --- 디자인 상수 (Sage Green Glow 기준) ---
const COLORS = {
    sageGreen: '#4CAF50', // 1.0 (완벽 통제)
    amber: '#FFC107',     // 0.0 (통제 주의)
    gray: '#E0E0E0',      // Empty State/Loading
    danger: '#D32F2F',    // System Error
};

// --- 헬퍼 컴포넌트 ---

/**
 * SI 지수 게이지 시각화 컴포넌트
 * @param {number} siIndex - 0.0에서 1.0 사이의 지수.
 */
const SIIndexGauge: React.FC<{ siIndex: number }> = ({ siIndex }) => {
    // 지수를 퍼센트로 변환하여 게이지 폭에 적용
    const percentage = Math.max(0, Math.min(100, siIndex * 100));
    const color = siIndex >= 0.8 ? COLORS.sageGreen : (siIndex >= 0.3 ? COLORS.amber : COLORS.danger);
    
    return (
        <div className="si-gauge-container" style={{ width: '100%', height: '30px', backgroundColor: COLORS.gray, borderRadius: '15px' }}>
            <div 
                className="si-gauge-fill" 
                style={{ 
                    height: '100%', 
                    width: `${percentage}%`, 
                    backgroundColor: color, 
                    borderRadius: '15px',
                    transition: 'width 0.5s ease-in-out'
                }}
            ></div>
        </div>
    );
};

/**
 * 위험 요인 목록을 보여주는 컴포넌트
 */
const RiskFactorsList: React.FC<{ factors: SIIndexData['riskFactors'] }> = ({ factors }) => (
    <div className="risk-list" style={{ marginTop: '20px' }}>
        <h3>⚠️ 주요 위험 요소 ({factors.length}개)</h3>
        {factors.map(factor => (
            <div key={factor.id} style={{ borderLeft: `4px solid ${factor.severity === 'high' ? COLORS.danger : factor.severity === 'medium' ? COLORS.amber : COLORS.sageGreen}`, padding: '10px', marginBottom: '10px', backgroundColor: '#FFF' }}>
                <strong>{factor.name}</strong>: {factor.description}
                <span style={{ float: 'right', fontSize: '0.8em' }}>({factor.severity})</span>
            </div>
        ))}
    </div>
);

// --- 메인 컴포넌트 ---

export const SIIndexVisualization: React.FC<React.PropsWithChildren<{ fetchData: DataFetcher }>> = ({ children, fetchData }) => {
    const [state, setState] = useState<ComponentState>({
        data: null,
        isLoading: true,
        error: null,
    });

    // 데이터 페칭 로직
    useEffect(() => {
        const loadData = async () => {
            setState(s => ({ ...s, isLoading: true, error: null }));
            try {
                // fetchData는 Promise<SIIndexData | null>을 반환합니다.
                const result = await fetchData(); 

                if (result === null) {
                    // 🐛 Edge Case: 데이터 자체가 누락된 경우 (Empty State)
                    setState(s => ({ ...s, isLoading: false, data: null, error: '데이터를 불러올 수 없습니다. 필요한 정보를 입력해주세요.' }));
                } else {
                    // ✅ Success State
                    setState(s => ({ ...s, isLoading: false, data: result, error: null }));
                }
            } catch (e) {
                // 💥 Edge Case: API 호출 중 시스템 오류가 발생한 경우 (System Error)
                console.error("SI Index API Fetch Error:", e);
                setState(s => ({ ...s, isLoading: false, data: null, error: '시스템 오류가 발생했습니다. 잠시 후 다시 시도해주세요.' }));
            }
        };
        loadData();
    }, [fetchData]);

    // 📊 로딩 상태
    if (state.isLoading) {
        return <div style={{ textAlign: 'center', padding: '50px', fontSize: '1.2em', color: COLORS.gray }}>⚙️ 데이터 로딩 중...</div>;
    }

    // 🚨 시스템 오류 상태 (API Error)
    if (state.error && !state.data) {
        return (
            <div style={{ textAlign: 'center', padding: '50px', border: `2px solid ${COLORS.danger}`, backgroundColor: '#FFF0F0' }}>
                <h2 style={{ color: COLORS.danger }}>❌ 시스템 오류 발생</h2>
                <p>{state.error}</p>
                <p>가드 로직에 의해 시스템 안정성이 확보되었습니다. 재시도를 권장합니다.</p>
            </div>
        );
    }

    // 🪦 빈 상태 (Empty State - 데이터가 Null인 경우)
    if (!state.data) {
        return (
            <div style={{ textAlign: 'center', padding: '50px', border: `1px dashed ${COLORS.gray}`, backgroundColor: '#FAFAFA' }}>
                <h3>🌫️ 통제 정보 없음</h3>
                <p>충분한 인테리어 관련 데이터를 입력해야 SI 지수를 계산할 수 있습니다. (Empty State)</p>
            </div>
        );
    }

    // ✅ 정상 데이터 표시 상태 (1.0 또는 0.0)
    return (
        <div className="si-index-visualization-card" style={{ padding: '30px', border: '1px solid #DDD', borderRadius: '8px' }}>
            <h1 style={{ color: COLORS.sageGreen }}>🏡 재정적 통제 가능성 지수 (SI Index)</h1>
            
            <div style={{ textAlign: 'center', margin: '30px 0' }}>
                <SIIndexGauge siIndex={state.data.siIndex} />
                <h2 style={{ marginTop: '15px', color: state.data.siIndex >= 0.8 ? COLORS.sageGreen : (state.data.siIndex >= 0.3 ? COLORS.amber : COLORS.danger)}}>
                    {state.data.siIndex.toFixed(2)}
                </h2>
                <p>최대 통제 가능 지수: 1.0</p>
            </div>

            <RiskFactorsList factors={state.data.riskFactors} />
        </div>
    );
};