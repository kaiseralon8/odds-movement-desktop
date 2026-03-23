export type BetType = '1x2' | 'overUnder' | 'firstHalf' | 'secondHalf'

const TABS: { id: BetType; label: string }[] = [
  { id: '1x2', label: '1X2' },
  { id: 'overUnder', label: 'Over/Under' },
  { id: 'firstHalf', label: 'First Half' },
  { id: 'secondHalf', label: 'Second Half' },
]

type Props = {
  selected: BetType
  onSelect: (id: BetType) => void
}

export function BetTypeTabs({ selected, onSelect }: Props) {
  return (
    <div className="betTypeTabs" role="tablist" aria-label="Bet type">
      {TABS.map((tab) => (
        <button
          key={tab.id}
          type="button"
          role="tab"
          aria-selected={selected === tab.id}
          className={`betTypeTab ${selected === tab.id ? 'betTypeTab--active' : ''}`}
          onClick={() => onSelect(tab.id)}
        >
          {tab.label}
        </button>
      ))}
    </div>
  )
}
