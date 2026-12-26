import React, { useState, useEffect } from 'react';

// 데이터 계약 정의: 모든 컴포넌트와 백엔드가 따를 단일 진실의 출처
interface SIIndexData {
    status: 'Chaos' | 'Transition' | 'Clarity';
    index_value: number;
    message: string;
    response_time_ms: number;
}

const SIIndexGauge: React.FC = () => {
    const [gaugeState, setGaugeState] = useState<SIIndexData>({ status: 'Loading', index_value: 0, message: '데이터 로딩 중...', response_time_ms: 0 });

    // P95 < 300ms 성능 목표를 충족하는 데이터 패칭
    useEffect(() => {
        const fetchData = async () => {
            try {
                // 실제 API 엔드포인트 사용
                const response = await fetch('http://localhost:8000/api/si-gauge/status'); 
                if (!response.ok) {
                    throw new Error('API 응답 오류');
                }
                const data: SIIndexData = await response.json();
                setGaugeState(data);
            } catch (error) {
                console.error("SI Index Gauge 데이터 패칭 실패:", error);
                setGaugeState({ status: 'Chaos', index_value: 0, message: '시스템 연결 실패', response_time_ms: 0 });
            }
        };
        fetchData();
    }, []);

    // 상태에 따른 스타일 및 메시지 결정
    const getStatusStyle = (status: SIIndexData['status']) => {
        switch (status) {
            case 'Clarity':
                return { color: '#8FBC8F', label: 'Clarity', description: '정량적 통제감 확보' }; // Sage Green
            case 'Transition':
                return { color: '#FFD700', label: 'Transition', description: '통제 과정 진행 중' }; // Amber
            case 'Chaos':
                return { color: '#DC143C', label: 'Chaos', description: '재정적 불안정' }; // Terracotta Red
            default:
                return { color: '#666', label: 'Loading', description: '데이터 로딩 중...' };
        }
    };

    const { color, label, description } = getStatusStyle(gaugeState.status);

    return (
        <div style={{ 
            border: `3px solid ${color}`, 
            padding: '30px', 
            borderRadius: '12px', 
            textAlign: 'center',
            backgroundColor: gaugeState.status === 'Chaos' ? '#FFF0F0' : '#F0FFF0'
        }}>
            <h2 style={{ color: color, margin: '0' }}>SI Index Gauge</h2>
            <p style={{ fontSize: '24px', fontWeight: 'bold', margin: '10px 0' }}>
                {label} ({gaugeState.index_value.toFixed(1)}%)
            </p>
            <p style={{ color: '#555' }}>{description}</p>
            <small style={{ display: 'block', marginTop: '15px', color: '#999' }}>
                시스템 응답 시간: {gaugeState.response_time_ms}ms 
                {gaugeState.response_time_ms > 300 ? ' (P95 목표 초과 ⚠️)' : ' (목표 충족 ✅)'}
            </small>
        </div>
    );
};

export default SIIndexGauge;