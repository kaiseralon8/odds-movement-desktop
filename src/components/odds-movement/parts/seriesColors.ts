import type { OddsSeriesKey } from '../../../data/oddsMovementMock'

export function seriesColorVar(series: OddsSeriesKey) {
  switch (series) {
    case 'home':
      return 'var(--series-home)'
    case 'draw':
      return 'var(--series-draw)'
    case 'away':
      return 'var(--series-away)'
  }
}

export function seriesBadgeBg(series: OddsSeriesKey) {
  switch (series) {
    case 'home':
      return 'rgba(0,85,254,0.65)'
    case 'draw':
      return 'rgba(154,154,154,0.3)'
    case 'away':
      return 'rgba(245,158,11,0.3)'
  }
}
