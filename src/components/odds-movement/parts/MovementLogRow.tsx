import type { MovementLogItem } from '../../../data/oddsMovementMock'
import { seriesColorVar } from './seriesColors'

const LOGO_BOCA = 'https://a.espncdn.com/i/teamlogos/soccer/500/5.png'
const LOGO_RIVER = 'https://a.espncdn.com/i/teamlogos/soccer/500/16.png'

function DrawIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 21 21" fill="none" aria-hidden>
      <circle cx="10.5" cy="10.5" r="10.5" fill="#989898" />
      <g transform="translate(10.5,10.5) scale(0.65) translate(-10.5,-10.5)">
        <path
          d="M15.9156 14.7732C16.0673 14.9249 16.1525 15.1306 16.1525 15.3451C16.1525 15.5596 16.0673 15.7653 15.9156 15.917C15.7639 16.0686 15.5582 16.1538 15.3437 16.1538C15.1292 16.1538 14.9235 16.0686 14.7718 15.917L10.5 11.6441L6.22686 15.9156C6.07518 16.0673 5.86946 16.1525 5.65495 16.1525C5.44044 16.1525 5.23472 16.0673 5.08305 15.9156C4.93137 15.764 4.84615 15.5582 4.84615 15.3438C4.84615 15.1293 4.93137 14.9235 5.08305 14.7719L9.35619 10.5003L5.08439 6.22745C4.93271 6.07578 4.8475 5.87007 4.8475 5.65557C4.8475 5.44108 4.93271 5.23537 5.08439 5.0837C5.23607 4.93203 5.44179 4.84683 5.6563 4.84683C5.8708 4.84683 6.07652 4.93203 6.2282 5.0837L10.5 9.35659L14.7731 5.08303C14.9248 4.93136 15.1305 4.84615 15.345 4.84615C15.5596 4.84615 15.7653 4.93136 15.917 5.08303C16.0686 5.2347 16.1538 5.44041 16.1538 5.6549C16.1538 5.8694 16.0686 6.0751 15.917 6.22677L11.6438 10.5003L15.9156 14.7732Z"
          fill="#0a0a0a"
        />
      </g>
    </svg>
  )
}

type Props = {
  item: MovementLogItem
}

export function MovementLogRow({ item }: Props) {
  const dotColor = seriesColorVar(item.series)
  const chipDown = item.chipVariant === 'decrease'

  return (
    <article className="movementItem">
      <span className="movementDot" style={{ background: dotColor }} aria-hidden />

      <div className="movementLogoSlot" aria-hidden>
        {item.series === 'home' && (
          <img src={LOGO_BOCA} alt="" width={36} height={36} loading="lazy" decoding="async" />
        )}
        {item.series === 'away' && (
          <img src={LOGO_RIVER} alt="" width={36} height={36} loading="lazy" decoding="async" />
        )}
        {item.series === 'draw' && <DrawIcon />}
      </div>

      <div className="movementMain">
        <div className="movementTopRow">
          <div className="movementTitle">{item.title}</div>
          {item.chipValue ? (
            <span className={chipDown ? 'chip chip--danger' : 'chip'}>
              {chipDown ? (
                <svg
                  className="chipDangerIcon"
                  width="12"
                  height="12"
                  viewBox="0 0 12 12"
                  fill="none"
                  aria-hidden
                >
                  <path
                    d="M2.75 2.75L9.25 9.25M9.25 9.25H5.35M9.25 9.25V5.35"
                    stroke="currentColor"
                    strokeWidth="1.65"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              ) : (
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 12 12"
                  fill="none"
                  aria-hidden
                >
                  <path
                    d="M3.5 8.5L8.5 3.5M8.5 3.5H3.5M8.5 3.5V8.5"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              )}
              {item.chipValue}
            </span>
          ) : null}
          <div className="movementRightText">{item.rightText}</div>
        </div>
        <div className="movementSubtitle">{item.subtitle}</div>
      </div>
    </article>
  )
}
