import type { OddsPoint } from '../../../data/oddsMovementMock'
import { SimpleLineChart } from './SimpleLineChart'
import { SeriesLegend } from './SeriesLegend'

type Props = {
  points: OddsPoint[]
  /** Hover or click — line emphasis / dimming */
  activeSeries: 'home' | 'draw' | 'away' | null
  /** Click-only — min/max markers when a card is selected */
  selectedSeries: 'home' | 'draw' | 'away' | null
}

export function ChartCard({ points, activeSeries, selectedSeries }: Props) {
  return (
    <section className="card chartCard" aria-label="Odds chart">
      <header className="chartHeader">
        <div className="chartHeader__title">Last 24 Hours Activity</div>
        <SeriesLegend />
      </header>

      <div className="chartArea" aria-label="Chart area">
        <SimpleLineChart
          points={points}
          activeSeries={activeSeries}
          selectedSeries={selectedSeries}
        />
      </div>
    </section>
  )
}
