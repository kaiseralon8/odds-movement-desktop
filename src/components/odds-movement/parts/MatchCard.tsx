const TABS = ['Match', 'Odds', 'Statistics', 'H2H', 'Lineup'] as const

const LOGO_BOCA = 'https://a.espncdn.com/i/teamlogos/soccer/500/5.png'
const LOGO_RIVER = 'https://a.espncdn.com/i/teamlogos/soccer/500/16.png'

export function MatchCard() {
  return (
    <article className="matchCard card" aria-label="Match details">
      <header className="matchCard__header">
        <nav className="matchCard__breadcrumb" aria-label="Breadcrumb">
          <span>Football</span>
          <span className="matchCard__sep">/</span>
          <span>Liga Professional</span>
          <span className="matchCard__sep">/</span>
          <span className="matchCard__breadcrumbCurrent">Round 8</span>
        </nav>
        <div className="matchCard__actions">
          <button type="button" className="matchCard__iconBtn" aria-label="Add to favorites">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <polygon points="12 2 15 9 22 9 17 14 19 22 12 17 5 22 7 14 2 9 9 9" />
            </svg>
          </button>
          <button type="button" className="matchCard__iconBtn" aria-label="Share">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" />
              <polyline points="16 6 12 2 8 6" />
              <line x1="12" y1="2" x2="12" y2="15" />
            </svg>
          </button>
        </div>
      </header>

      <div className="matchCard__teams">
        <div className="matchCard__team matchCard__team--home">
          <span className="matchCard__teamName">Boca Juniors</span>
          <div className="matchCard__teamLogo" aria-hidden>
            <img src={LOGO_BOCA} alt="" width={48} height={48} loading="lazy" decoding="async" />
          </div>
        </div>

        <div className="matchCard__center">
          <div className="matchCard__tag">
            <span className="matchCard__tagIcon" aria-hidden>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
              </svg>
            </span>
            El Classico
          </div>
          <div className="matchCard__date">WED 25, FEB</div>
          <div className="matchCard__time">20:00 GMT</div>
        </div>

        <div className="matchCard__team matchCard__team--away">
          <div className="matchCard__teamLogo" aria-hidden>
            <img src={LOGO_RIVER} alt="" width={48} height={48} loading="lazy" decoding="async" />
          </div>
          <span className="matchCard__teamName">River Plate</span>
        </div>
      </div>

      <nav className="matchCard__tabs" role="tablist" aria-label="Match sections">
        {TABS.map((tab) => (
          <button
            key={tab}
            type="button"
            role="tab"
            aria-selected={tab === 'Odds'}
            className={`matchCard__tab ${tab === 'Odds' ? 'matchCard__tab--active' : ''}`}
          >
            {tab}
          </button>
        ))}
      </nav>
    </article>
  )
}
