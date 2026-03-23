import type { ReactNode } from 'react'

function IconSoccer({ className }: { className?: string }) {
  return (
    <svg className={className} width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.25" />
      <path
        d="M12 3v18M3 12h18M5.5 5.5l13 13M18.5 5.5l-13 13"
        stroke="currentColor"
        strokeWidth="1"
        opacity="0.55"
      />
    </svg>
  )
}

function IconBasketball({ className }: { className?: string }) {
  return (
    <svg className={className} width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.25" />
      <path d="M12 3c3 4 3 14 0 18M12 3c-3 4-3 14 0 18" stroke="currentColor" strokeWidth="1" />
    </svg>
  )
}

function IconVolleyball({ className }: { className?: string }) {
  return (
    <svg className={className} width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.25" />
      <path d="M3 12h18M12 3v18" stroke="currentColor" strokeWidth="1" opacity="0.55" />
    </svg>
  )
}

function IconTennis({ className }: { className?: string }) {
  return (
    <svg className={className} width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
      <ellipse cx="12" cy="12" rx="5" ry="9" stroke="currentColor" strokeWidth="1.25" />
      <path d="M12 3v18" stroke="currentColor" strokeWidth="1" />
    </svg>
  )
}

function CaretUp({ className }: { className?: string }) {
  return (
    <svg className={className} width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M18 15l-6-6-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function CaretDown({ className }: { className?: string }) {
  return (
    <svg className={className} width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

type Country = {
  id: string
  label: string
  /** ISO 3166-1 alpha-2 for flagcdn.com */
  flagCode: string
  badge?: string
  selected?: boolean
}

function CountryRow({ country }: { country: Country }) {
  return (
    <div
      className={`sidebar__country ${country.selected ? 'sidebar__country--selected' : ''}`}
      aria-current={country.selected ? 'true' : undefined}
    >
      <img
        className="sidebar__flagImg"
        src={`https://flagcdn.com/w40/${country.flagCode}.png`}
        srcSet={`https://flagcdn.com/w40/${country.flagCode}.png 1x, https://flagcdn.com/w80/${country.flagCode}.png 2x`}
        alt=""
        width={20}
        height={20}
        loading="lazy"
        decoding="async"
      />
      <span className="sidebar__countryLabel">{country.label}</span>
      {country.badge ? (
        <span className="sidebar__badge">{country.badge}</span>
      ) : null}
    </div>
  )
}

type SportRowProps = {
  title: string
  icon: ReactNode
  expanded: boolean
  children?: ReactNode
}

function SportRow({ title, icon, expanded, children }: SportRowProps) {
  return (
    <div className="sidebar__sportGroup">
      <div className={`sidebar__sportHeader ${expanded ? 'sidebar__sportHeader--expanded' : ''}`}>
        <div className="sidebar__sportHeaderInner">
          <span className="sidebar__sportIcon">{icon}</span>
          <span className="sidebar__sportTitle">{title}</span>
        </div>
        {expanded ? <CaretUp className="sidebar__caret" /> : <CaretDown className="sidebar__caret" />}
      </div>
      {expanded && children ? <div className="sidebar__countryList">{children}</div> : null}
    </div>
  )
}

const FOOTBALL_COUNTRIES: Country[] = [
  { id: 'israel', label: 'Israel', flagCode: 'il', badge: '10' },
  { id: 'argentina', label: 'Argentina', flagCode: 'ar', selected: true },
  { id: 'england', label: 'England', flagCode: 'gb' },
  { id: 'italy', label: 'Italy', flagCode: 'it' },
]

export function SidebarNav() {
  return (
    <aside className="sidebar" aria-label="Sports navigation">
      <nav className="sidebar__nav">
        <SportRow title="Football" icon={<IconSoccer />} expanded>
          {FOOTBALL_COUNTRIES.map((c) => (
            <CountryRow key={c.id} country={c} />
          ))}
        </SportRow>
        <SportRow title="Basketball" icon={<IconBasketball />} expanded={false} />
        <SportRow title="Volleyball" icon={<IconVolleyball />} expanded={false} />
        <SportRow title="Tennis" icon={<IconTennis />} expanded={false} />
      </nav>
    </aside>
  )
}
