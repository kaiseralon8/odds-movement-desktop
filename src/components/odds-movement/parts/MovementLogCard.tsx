import type { MovementLogItem } from '../../../data/oddsMovementMock'
import { MovementLogRow } from './MovementLogRow'

type Props = {
  items: MovementLogItem[]
}

export function MovementLogCard({ items }: Props) {
  return (
    <section className="card card--smRadius movementLogCard" aria-label="Movement log">
      <div className="movementLogTitle">Movement Log</div>
      <div className="movementList">
        {items.map((item) => (
          <MovementLogRow key={item.id} item={item} />
        ))}
      </div>
    </section>
  )
}
