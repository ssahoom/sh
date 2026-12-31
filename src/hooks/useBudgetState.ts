/**
 * @fileoverview useBudgetState.ts
 * @description SI Index Gauge의 상태 결정 로직을 담당합니다.
 * 예산 준수율(SI Index)을 기반으로 시각적 상태(Clarity, Warning, Chaos)와 색상을 결정합니다.
 * @module useBudgetState
 */

import { useState, useMemo } from 'react';

// --- 2.1. 컬러 팔레트 (Color Tokens) ---
export const ColorTokens = {
  ChaosRed: '#C62828',
  WarmBeige: '#D7CCC8',
  NeutralGray: '#757575',
  AccentBlue: '#1976D2',
};

// --- 3.1. 상태 정의 및 임계값 ---
// SI Index Range (0.00% ~ 100.00%)
export type GaugeState = 'Clarity' | 'Warning' | 'Chaos';

/**
 * @description SI Index 상태를 계산하는 훅.
 * @param {number} siIndex - 현재 예산 준수율 (0.0 to 100.0)
 * @returns {{ state: GaugeState, color: string }}
 */
export const useBudgetState = (siIndex: number): { state: GaugeState, color: string } => {
  const state = useMemo(() => {
    if (siIndex >= 99.00) {
      return 'Clarity'; // 99.00% 이상: 안정/통제 (Warm Beige)
    }
    if (siIndex >= 80.00) {
      return 'Warning'; // 80.00% ~ 99.00% 미만: 경고 (이 범위에 대한 명시적 색상 토큰은 없으나, Chaos Red 이전에 Warning 상태가 존재해야 하므로 일단 Warning으로 처리)
    }
    // 80.00% 미만: 위험/경고 (Chaos Red)
    return 'Chaos'; 
  }, [siIndex]);

  // 상태에 따른 최종 색상 결정
  const color = useMemo(() => {
    switch (state) {
      case 'Clarity':
        return ColorTokens.WarmBeige;
      case 'Warning':
        // Warning 상태는 Chaos Red 직전의 불안정한 상태이므로, Chaos Red의 중간 지점을 사용하거나 별도의 토큰을 정의해야 함.
        // 우선, 시각적 불안정성을 나타내는 중간 톤을 사용하겠습니다.
        return '#FF9800'; // 주황색 (Transition/Warning)
      case 'Chaos':
        return ColorTokens.ChaosRed; // 80.00% 미만: Chaos Red
      default:
        return ColorTokens.NeutralGray;
    }
  }, [state]);

  return { state, color };
};