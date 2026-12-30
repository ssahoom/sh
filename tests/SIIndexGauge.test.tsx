import { getGaugeState } from '../components/SIIndexGauge/SIIndexGauge'; // 가상의 모듈 구조 가정

// 테스트 함수 (실제 환경에서는 Jest/Vitest 등을 사용해야 하지만, 구조 검증 목적으로 작성)
const runTest = (description, testFn) => {
    try {
        testFn();
        console.log(`✅ PASS: ${description}`);
    } catch (e) {
        console.error(`❌ FAIL: ${description} - ${e.message}`);
        throw e; // 테스트 실패 시 강제 종료
    }
};

console.log("--- 🛠️ SIIndexGauge 핵심 로직 단위 테스트 시작 ---");

// 테스트 케이스 1: 최대 통제 (완벽한 Clarity)
runTest("Test 1: 100% 통제 상태 (Max Clarity)", () => {
    const state = getGaugeState(100);
    if (state.status !== 'Control' || state.color !== '#79A668' || state.message !== '완벽한 통제 가능성 확보') {
        throw new Error(`Expected Control/Mint, Got ${state.status}/${state.color}`);
    }
});

// 테스트 케이스 2: 위험 경고 (Max Chaos)
runTest("Test 2: 0% 통제 상태 (Max Chaos/Danger)", () => {
    const state = getGaugeState(0);
    if (state.status !== 'Danger' || state.color !== '#E53935' || state.message !== '재정적 위험 경고! 즉시 확인 필요.') {
        throw new Error(`Expected Danger/Red, Got ${state.status}/${state.color}`);
    }
});

// 테스트 케이스 3: 주의/경고 상태 (Near Limit)
runTest("Test 3: 10% 통제 상태 (Caution/Amber)", () => {
    const state = getGaugeState(10);
    if (state.status !== 'Caution' || state.color !== '#FFB300') {
        throw new Error(`Expected Caution/Amber, Got ${state.status}/${state.color}`);
    }
});

// 테스트 케이스 4: 경계값 테스트 (Critical 0.01% Zone)
// 이 지점이 핵심 USP의 물리적 경계입니다.
runTest("Test 4: 0.01% 통제 상태 (Critical Boundary Check)", () => {
    const state = getGaugeState(0.01);
    // 0.01%는 최소 통제 영역에 속하며, 주의(Caution) 상태로 분류되지만, 명확히 '0.01% 근접' 메시지를 가져야 함.
    if (state.status !== 'Caution' || state.color !== '#FFB300' || state.message !== '0.01% 통제 영역에 근접') {
        throw new Error(`Expected Caution/0.01% message, Got ${state.status}/${state.message}`);
    }
});

// 테스트 케이스 5: 0.00% 미만 (Danger Zone, 0.01% 미만)
runTest("Test 5: 0.00% 통제 상태 (Danger Zone Check)", () => {
    const state = getGaugeState(0.00);
    if (state.status !== 'Danger' || state.color !== '#E53935') {
        throw new Error(`Expected Danger/Red for 0.00%, Got ${state.status}/${state.color}`);
    }
});

console.log("--- 🛠️ SIIndexGauge 핵심 로직 단위 테스트 완료 ---");