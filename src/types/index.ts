/**
 * @fileoverview SI Index Gauge 컴포넌트가 사용하는 모든 타입 정의.
 * 데이터 기반 확신(Data-Driven Assurance)을 위한 정량적 지표를 명확히 정의합니다.
 */

export interface GaugeValue {
  /**
   * 현재 SI 지표의 정량적 값. 0 (최악의 불안정)부터 100 (최고의 통제감) 사이의 값.
   */
  indexValue: number;
  /**
   * 현재 상태. Chaos (불안정) 또는 Clarity (통제감)로 전환되어야 함.
   */
  isClarityState: boolean;
  /**
   * 상태 전환 시 필요한 애니메이션 지연 시간 (ms).
   */
  transitionDelay?: number;
}