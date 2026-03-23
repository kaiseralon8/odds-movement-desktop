import '../../styles/appHeader.css'
import partidoLogo from '../../assets/partidox2-logo.svg'

function IconSearch({ className }: { className?: string }) {
  return (
    <svg className={className} width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
      <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="1.5" />
      <path d="M16 16l5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}

export function AppTopHeader() {
  return (
    <header className="appTopHeader">
      <div className="appTopHeader__inner">
        <div className="appTopHeader__left">
          <img
            src={partidoLogo}
            alt="PartidoX2"
            className="appTopHeader__brandLogoImg"
            width={240}
            height={32}
            loading="eager"
            decoding="async"
          />
        </div>

        <div className="appTopHeader__center">
          <label className="appTopHeader__searchWrap" htmlFor="app-top-search">
            <span className="visuallyHidden">Search sport events</span>
            <IconSearch className="appTopHeader__searchIcon" />
            <input
              id="app-top-search"
              type="search"
              className="appTopHeader__searchInput"
              placeholder="Sport events and more"
            />
          </label>
        </div>

        <div className="appTopHeader__right">
          <button type="button" className="appTopHeader__linkBtn">
            Log in
          </button>
          <button type="button" className="appTopHeader__primaryBtn">
            Sign Up
          </button>
        </div>
      </div>
    </header>
  )
}
