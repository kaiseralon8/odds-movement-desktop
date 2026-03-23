import { LegendItem } from './SeriesLegendItem'

export function SeriesLegend() {
  return (
    <div className="legend" aria-label="Series legend">
      <LegendItem label="Home" color="var(--series-home)" />
      <LegendItem label="Draw" color="var(--series-draw)" />
      <LegendItem label="Away" color="var(--series-away)" />
    </div>
  )
}
