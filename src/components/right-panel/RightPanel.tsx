import '../../styles/rightPanel.css'

const LOGO_BOCA = 'https://a.espncdn.com/i/teamlogos/soccer/500/5.png'
const LOGO_RIVER = 'https://a.espncdn.com/i/teamlogos/soccer/500/16.png'

type BuzzRowProps = {
  label: string
  percent: number
  icon: 'boca' | 'river' | 'draw'
}

function BuzzRow({ label, percent, icon }: BuzzRowProps) {
  return (
    <div className="rightPanel__buzzPill">
      <span className="rightPanel__visuallyHidden">{label}</span>
      <span className="rightPanel__buzzIcon" aria-hidden>
        {icon === 'boca' ? (
          <img src={LOGO_BOCA} alt="" width={22} height={22} loading="lazy" />
        ) : icon === 'river' ? (
          <img src={LOGO_RIVER} alt="" width={22} height={22} loading="lazy" />
        ) : (
          <span className="rightPanel__buzzIconDraw">X</span>
        )}
      </span>
      <span className="rightPanel__buzzPct">{percent}%</span>
    </div>
  )
}

export function RightPanel() {
  return (
    <aside className="rightPanel" aria-label="Match extras">
      <section className="rightPanel__card">
        <h2 className="rightPanel__title">Check the buzz</h2>
        <p className="rightPanel__subtitle">4598 Votes</p>

        <div className="rightPanel__buzzList">
          <BuzzRow label="Boca Juniors" percent={50} icon="boca" />
          <BuzzRow label="Draw" percent={22} icon="draw" />
          <BuzzRow label="River Plate" percent={28} icon="river" />
        </div>

        <button type="button" className="rightPanel__betBtn">
          Bet Now
        </button>
      </section>

      <section className="rightPanel__card rightPanel__card--adv" aria-label="Advertisement">
        <p className="rightPanel__advLabel">Adv Zone</p>
      </section>
    </aside>
  )
}
