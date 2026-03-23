import { useMemo, useState } from 'react'
import { oddsSeries, movementLog } from '../../data/oddsMovementMock'
import type { OddsSeriesKey } from '../../data/oddsMovementMock'
import { BetTypeTabs, type BetType } from './parts/BetTypeTabs'
import { ChartCard } from './parts/ChartCard'
import { MatchCard } from './parts/MatchCard'
import { MovementLogCard } from './parts/MovementLogCard'
import { OddsCardsRow } from './parts/OddsCardsRow'

export function OddsMovementSection() {
  const [selectedBetType, setSelectedBetType] = useState<BetType>('1x2')
  const [activeSeries, setActiveSeries] = useState<OddsSeriesKey | null>(null)
  const [hoverSeries, setHoverSeries] = useState<OddsSeriesKey | null>(null)

  const effectiveSeries = useMemo(
    () => hoverSeries ?? activeSeries,
    [hoverSeries, activeSeries],
  )

  return (
    <section className="oddsSection" aria-label="Odds movement">
      <MatchCard />
      <BetTypeTabs selected={selectedBetType} onSelect={setSelectedBetType} />
      <OddsCardsRow
        activeSeries={activeSeries}
        hoverSeries={hoverSeries}
        onHoverSeries={setHoverSeries}
        onSelectSeries={(s) => setActiveSeries((prev) => (prev === s ? null : s))}
      />
      <ChartCard
        points={oddsSeries}
        activeSeries={effectiveSeries}
        selectedSeries={activeSeries}
      />
      <MovementLogCard items={movementLog} />
    </section>
  )
}
