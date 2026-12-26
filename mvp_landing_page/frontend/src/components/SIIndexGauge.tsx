import React, { useState, useEffect } from 'react';
// Pydantic 모델에 대응하는 TypeScript 인터페이스 정의
interface SIIndexStatus {
    is_controlled: boolean;
    control_percentage: number;
    variance_rate: number;
    status_label: 'Clarity' | 'Chaos';
    timestamp: number;
}

// 디자인 토큰 (V3.0 기반)
const COLORS = {
    CLARITY: '#8FBC8F', // Sage Green
    CHAOS: '#D9534F',   // Terracotta Red
    NEUTRAL: '#F8F9FA'
};

/**
 * SI Index Gauge 컴포넌트: 재정적 상태를 시각화합니다.
 * 이 컴포넌트는 백엔드 API로부터 실시간 상태를 가져옵니다.
 */
const SIIndexGauge: React.FC = () => {
    const [status, setStatus] = useState<SIIndexStatus | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchStatus = async () => {
            try {
                // FastAPI 엔드포인트 호출 (실제 환경에서는 URL 설정 필요)
                const response = await fetch('http://localhost:8000/api/si-index-status'); 
                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }
                const data: SIIndexStatus = await response.json();
                setStatus(data);
            } catch (e) {
                console.error("Failed to fetch SI Index Status:", e);
                setError("데이터 로드 실패: 백엔드 서버 연결 확인 필요.");
            } finally {
                setLoading(false);
            }
        };

        fetchStatus();
        // TODO: TODO: 실시간 업데이트를 위해 폴링 로직 추가 필요
    }, []);

    if (loading) return <div style={{ padding: '20px', textAlign: 'center' }}>⏳ 로딩 중... SI Index 데이터를 가져오는 중입니다.</div>;
    if (error) return <div style={{ padding: '20px', color: 'red', textAlign: 'center' }}>⚠️ {error}</div>;
    if (!status) return null;

    // 상태에 따라 색상 결정
    const gaugeColor = status.is_controlled ? COLORS.CLARITY : COLORS.CHAOS;
    const statusText = status.status_label;

    return (
        <div style={{ 
            fontFamily: 'Spoqa Han Sans Neo, sans-serif', 
            padding: '40px', 
            backgroundColor: COLORS.NEUTRAL, 
            borderRadius: '8px', 
            boxShadow: '0 4px 12px rgba(0,0,0,0.1)' 
        }}>
            <h2 style={{ color: '#212529', textAlign: 'center', marginBottom: '20px' }}>
                🛡️ 재정적 통제 현황 (SI Index Gauge)
            </h2>
            
            {/* 시각적 게이지 (Placeholder) */}
            <div style={{ 
                height: '30px', 
                backgroundColor: '#ddd', 
                borderRadius: '15px', 
                overflow: 'hidden',
                marginBottom: '15px'
            }}>
                <div style={{ 
                    height: '100%', 
                    width: `${status.control_percentage}%`, 
                    backgroundColor: gaugeColor, 
                    transition: 'width 1s ease-out' 
                }}></div>
            </div>

            <div style={{ textAlign: 'center' }}>
                <p style={{ fontSize: '24px', fontWeight: 'bold', margin: '5px 0' }}>
                    {status.control_percentage.toFixed(2)}% 통제율
                </p>
                <p style={{ fontSize: '18px', color: gaugeColor, fontWeight: '600' }}>
                    상태: {statusText}
                </p>
            </div>

            <div style={{ marginTop: '20px', borderTop: '1px solid #eee', paddingTop: '15px' }}>
                <p style={{ fontSize: '14px', color: '#555' }}>
                    현재 예산 편차율: <span style={{ fontWeight: 'bold', color: gaugeColor }}>{status.variance_rate.toFixed(3)}%</span> 
                    (목표: ≤ 0.01%)
                </p>
                <p style={{ fontSize: '12px', color: '#888' }}>
                    최종 업데이트: {new Date(status.timestamp * 1000).toLocaleString()}
                </p>
            </div>
        </div>
    );
};

export default SIIndexGauge;