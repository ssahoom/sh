export const SGG_STYLE = {
    // 🟢 1. 디자인 시스템 및 스타일 가이드
    container: {
        fontFamily: 'Noto Sans KR, sans-serif', // 타이포그래피 적용
        backgroundColor: '#F7F9F6', // Neutral Background
        padding: '40px',
        borderRadius: '12px',
        boxShadow: '0 4px 20px rgba(74, 122, 106, 0.1)', // 은은한 그림자
        maxWidth: '800px',
        margin: '50px auto',
        textAlign: 'center'
    },
    header: {
        color: '#4A7A6A', // Accent Color
        fontSize: '32px',
        fontWeight: 'bold',
        marginBottom: '10px'
    },
    description: {
        color: '#333333', // Primary Text
        fontSize: '18px',
        marginBottom: '30px',
        lineHeight: '1.6'
    },
    // ⚙️ 2. 3단계 매칭 여정 컴포넌트 정의
    sliderGroup: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '15px 0',
        borderBottom: '1px solid #e0e0e0',
        marginBottom: '10px'
    },
    label: {
        fontSize: '16px',
        color: '#333333',
        flexGrow: 1,
        textAlign: 'left'
    },
    slider: {
        flexGrow: 3,
        height: '8px',
        backgroundColor: '#A9C7B4', // Base SGG
        cursor: 'pointer',
        // 실제 슬라이더의 시각적 스타일링은 CSS 모듈로 처리하는 것이 이상적이나, 여기서는 인라인으로 대체
    }
};