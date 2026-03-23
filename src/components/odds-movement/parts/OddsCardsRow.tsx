import { OddsCard } from './OddsCard'
import type { OddsSeriesKey } from '../../../data/oddsMovementMock'

type Props = {
  activeSeries: OddsSeriesKey | null
  hoverSeries: OddsSeriesKey | null
  onHoverSeries: (series: OddsSeriesKey | null) => void
  onSelectSeries: (series: OddsSeriesKey) => void
}

export function OddsCardsRow({
  activeSeries,
  hoverSeries,
  onHoverSeries,
  onSelectSeries,
}: Props) {
  const effective = hoverSeries ?? activeSeries

  return (
    <div className="oddsCardsRow" aria-label="Odds cards">
      <OddsCard
        series="home"
        badgeText="1"
        heading="HOME WIN"
        value="1.80"
        changeText="0.96%"
        changeDirection="down"
        lowValue="1.10"
        highValue="2.15"
        isSelected={activeSeries === 'home'}
        isEmphasized={effective === 'home'}
        isDimmed={effective !== null && effective !== 'home'}
        onHover={(on) => onHoverSeries(on ? 'home' : null)}
        onClick={() => onSelectSeries('home')}
      />
      <OddsCard
        series="draw"
        badgeText="X"
        heading="DRAW"
        value="3.45"
        changeText="2.4%"
        changeDirection="up"
        lowValue="2.15"
        highValue="4.45"
        isSelected={activeSeries === 'draw'}
        isEmphasized={effective === 'draw'}
        isDimmed={effective !== null && effective !== 'draw'}
        onHover={(on) => onHoverSeries(on ? 'draw' : null)}
        onClick={() => onSelectSeries('draw')}
      />
      <OddsCard
        series="away"
        badgeText="2"
        heading="AWAY WIN"
        value="3.15"
        changeText="0.68"
        changeDirection="up"
        lowValue="2.95"
        highValue="4.15"
        isSelected={activeSeries === 'away'}
        isEmphasized={effective === 'away'}
        isDimmed={effective !== null && effective !== 'away'}
        onHover={(on) => onHoverSeries(on ? 'away' : null)}
        onClick={() => onSelectSeries('away')}
      />
    </div>
  )
}
