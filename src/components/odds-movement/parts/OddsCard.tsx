import type { OddsSeriesKey } from '../../../data/oddsMovementMock'
import { seriesBadgeBg, seriesColorVar } from './seriesColors'
import type React from 'react'

type Props = {
  series: OddsSeriesKey
  badgeText: string
  heading: string
  value: string
  changeText: string
  changeDirection: 'up' | 'down'
  lowValue: string
  highValue: string
  isSelected: boolean
  isEmphasized: boolean
  isDimmed: boolean
  onHover: (isHovering: boolean) => void
  onClick: () => void
}

export function OddsCard({
  series,
  badgeText,
  heading,
  value,
  changeText,
  changeDirection,
  lowValue,
  highValue,
  isSelected,
  isEmphasized,
  isDimmed,
  onHover,
  onClick,
}: Props) {
  const accent = seriesColorVar(series)
  const badgeBg = seriesBadgeBg(series)

  const changeColor =
    changeDirection === 'up' ? 'var(--text-success)' : 'var(--text-error)'
  const changeBorder =
    changeDirection === 'up' ? 'rgba(34,197,94,0.5)' : 'rgba(239,68,68,0.5)'

  return (
    <button
      type="button"
      className={[
        'card',
        'oddsCard',
        'oddsCardButton',
        isSelected ? 'oddsCardButton--selected' : '',
        isEmphasized ? 'oddsCardButton--emphasized' : '',
        isDimmed ? 'oddsCardButton--dimmed' : '',
      ].join(' ')}
      style={
        {
          ['--accent' as string]: accent,
        } as React.CSSProperties
      }
      onMouseEnter={() => onHover(true)}
      onMouseLeave={() => onHover(false)}
      onFocus={() => onHover(true)}
      onBlur={() => onHover(false)}
      onClick={onClick}
      aria-pressed={isSelected}
    >
      <div className="oddsCard__top">
        <div className="oddsCard__labelWrap">
          <div
            className="oddsCard__badge"
            style={{
              background: badgeBg,
              color: series === 'home' ? '#60a5fa' : accent,
            }}
            aria-hidden="true"
          >
            {badgeText}
          </div>
          <div className="oddsCard__heading">{heading}</div>
        </div>

        <div
          className="oddsCard__changePill"
          style={{ border: `1px solid ${changeBorder}`, color: changeColor }}
          aria-label={`Change ${changeText}`}
        >
          <span aria-hidden="true">{changeDirection === 'up' ? '↗' : '↘'}</span>
          <span>{changeText}</span>
        </div>
      </div>

      <div className="oddsCard__valueBlock">
        <div className="oddsCard__value">{value}</div>
        <div className="oddsCard__subLabel">Current Odds</div>
        <div className="oddsCard__hlPills">
          <span className="oddsCard__hlPill oddsCard__hlPill--low">L {lowValue}</span>
          <span className="oddsCard__hlPill oddsCard__hlPill--high">H {highValue}</span>
        </div>
      </div>
    </button>
  )
}
