import { useCallback, useMemo, useRef, useState } from 'react'
import type { OddsPoint } from '../../../data/oddsMovementMock'

type Props = {
  points: OddsPoint[]
  activeSeries: 'home' | 'draw' | 'away' | null
  /** Card click selection only — min/max markers; omit hover */
  selectedSeries: 'home' | 'draw' | 'away' | null
}

type SeriesKey = 'home' | 'draw' | 'away'

const SERIES: Array<{ key: SeriesKey; color: string }> = [
  { key: 'home', color: 'var(--series-home)' },
  { key: 'draw', color: 'var(--series-draw)' },
  { key: 'away', color: 'var(--series-away)' },
]

const TOOLTIP_ORDER: SeriesKey[] = ['away', 'draw', 'home']

/** Match odds card H/L pill tones — subtle, readable on dark */
const MARKER_MIN = '#f87171'
const MARKER_MAX = '#4ade80'

function findMinMaxIndices(values: number[]) {
  if (values.length === 0) return { minI: 0, maxI: 0 }
  let minI = 0
  let maxI = 0
  for (let i = 1; i < values.length; i++) {
    if (values[i] < values[minI]) minI = i
    if (values[i] > values[maxI]) maxI = i
  }
  return { minI, maxI }
}

function range(values: number[]) {
  const min = Math.min(...values)
  const max = Math.max(...values)
  return { min, max: max === min ? min + 1 : max }
}

function makePath(points: Array<{ x: number; y: number }>) {
  return points
    .map((p, i) => (i === 0 ? `M ${p.x} ${p.y}` : `L ${p.x} ${p.y}`))
    .join(' ')
}

/** Closed path: line along points, then down to chart bottom and back (area under curve). */
function makeAreaPath(points: Array<{ x: number; y: number }>, bottomY: number) {
  if (points.length === 0) return ''
  const first = points[0]
  const last = points[points.length - 1]
  return `${makePath(points)} L ${last.x} ${bottomY} L ${first.x} ${bottomY} Z`
}

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t
}

const W = 800
const H = 172
const PAD_X = 48
const PAD_Y = 14
const PAD_BOTTOM = 20

export function SimpleLineChart({ points, activeSeries, selectedSeries }: Props) {
  const [hoveredX, setHoveredX] = useState<number | null>(null)
  const wrapperRef = useRef<HTMLDivElement>(null)

  const allValues = points.flatMap((p) => [p.home, p.draw, p.away])
  const { min, max } = range(allValues)

  const chartHeight = H - PAD_Y - PAD_BOTTOM

  const xFor = useCallback(
    (i: number) => {
      const usable = W - PAD_X * 2
      const t = points.length <= 1 ? 0 : i / (points.length - 1)
      return PAD_X + t * usable
    },
    [points.length],
  )

  const yFor = useCallback(
    (v: number) => {
      const usable = chartHeight
      const t = (v - min) / (max - min)
      return PAD_Y + (1 - t) * usable
    },
    [min, max, chartHeight],
  )

  const xToIndex = useCallback(
    (xSvg: number) => {
      const usable = W - PAD_X * 2
      const t = (xSvg - PAD_X) / usable
      return Math.max(0, Math.min(points.length - 1, t * (points.length - 1)))
    },
    [points.length],
  )

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      const el = wrapperRef.current
      if (!el || points.length === 0) return
      const rect = el.getBoundingClientRect()
      const xPx = e.clientX - rect.left
      const xSvg = (xPx / rect.width) * W
      const clamped = Math.max(PAD_X, Math.min(W - PAD_X, xSvg))
      setHoveredX(clamped)
    },
    [points.length],
  )

  const handleMouseLeave = useCallback(() => {
    setHoveredX(null)
  }, [])

  const formatInterpolatedTime = useCallback(
    (idx: number) => {
      if (idx >= points.length - 1 - 0.01) return 'Now'
      const hour = 12 + (idx / (points.length - 1)) * 24
      const h = hour % 24
      const hh = Math.floor(h)
      const mm = Math.round((h % 1) * 60)
      return `${hh.toString().padStart(2, '0')}:${mm.toString().padStart(2, '0')}`
    },
    [points.length],
  )

  const interpolatedPoint =
    hoveredX !== null
      ? (() => {
          const idx = xToIndex(hoveredX)
          const i0 = Math.floor(idx)
          const i1 = Math.min(i0 + 1, points.length - 1)
          const t = idx - i0
          const p0 = points[i0]
          const p1 = points[i1]
          if (i0 === i1) return { ...p0, t: formatInterpolatedTime(idx) }
          return {
            t: formatInterpolatedTime(idx),
            home: lerp(p0.home, p1.home, t),
            draw: lerp(p0.draw, p1.draw, t),
            away: lerp(p0.away, p1.away, t),
          }
        })()
      : null

  const gridLines = 6
  const grid = Array.from({ length: gridLines }).map((_, i) => {
    const y = PAD_Y + (i * chartHeight) / (gridLines - 1)
    return y
  })

  const crosshairX = hoveredX

  const chartBottomY = PAD_Y + chartHeight

  const xAxisStep = Math.max(1, Math.floor(points.length / 6))
  const xAxisIndices = Array.from({ length: points.length }, (_, i) => i).filter(
    (i) => i % xAxisStep === 0 || i === points.length - 1,
  )

  const minMaxMarkers = useMemo(() => {
    if (!selectedSeries || points.length === 0) return null
    const vals = points.map((p) => p[selectedSeries])
    const { minI, maxI } = findMinMaxIndices(vals)
    return {
      min: { i: minI, v: vals[minI], x: xFor(minI), y: yFor(vals[minI]) },
      max: { i: maxI, v: vals[maxI], x: xFor(maxI), y: yFor(vals[maxI]) },
    }
  }, [points, selectedSeries, xFor, yFor])

  const markerOpacity =
    selectedSeries && (activeSeries === null || activeSeries === selectedSeries) ? 1 : 0.3

  return (
    <div
      ref={wrapperRef}
      className="chartWrapper"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <svg
        viewBox={`0 0 ${W} ${H}`}
        width="100%"
        height="100%"
        preserveAspectRatio="none"
        role="img"
        aria-label="Odds movement chart"
        style={{ display: 'block' }}
      >
        <rect x="0" y="0" width={W} height={H} fill="transparent" />

        <defs>
          {SERIES.map((s) => (
            <linearGradient
              key={`area-grad-${s.key}`}
              id={`chartAreaFill-${s.key}`}
              gradientUnits="userSpaceOnUse"
              x1={0}
              y1={PAD_Y}
              x2={0}
              y2={chartBottomY}
            >
              <stop offset="0%" stopColor={s.color} stopOpacity={0.16} />
              <stop offset="42%" stopColor={s.color} stopOpacity={0.06} />
              <stop offset="78%" stopColor={s.color} stopOpacity={0.015} />
              <stop offset="100%" stopColor={s.color} stopOpacity={0} />
            </linearGradient>
          ))}
        </defs>

        {/* Area fills under lines — behind grid for readable gridlines; same dimming as lines */}
        {SERIES.map((s) => {
          const pts = points.map((p, i) => ({
            x: xFor(i),
            y: yFor(p[s.key]),
          }))
          const isActive = activeSeries === null || activeSeries === s.key
          const opacity = activeSeries === null ? 1 : isActive ? 1 : 0.3
          return (
            <path
              key={`area-${s.key}`}
              d={makeAreaPath(pts, chartBottomY)}
              fill={`url(#chartAreaFill-${s.key})`}
              stroke="none"
              opacity={opacity}
            />
          )
        })}

        {grid.map((y, i) => {
          const value = max - (i / (gridLines - 1)) * (max - min)
          return (
            <g key={y}>
              <line
                x1={PAD_X}
                x2={W - PAD_X}
                y1={y}
                y2={y}
                stroke="rgba(137,148,168,0.35)"
                strokeWidth="1"
              />
              <text
                x={PAD_X - 8}
                y={y}
                textAnchor="end"
                dominantBaseline="middle"
                fill="#8994a8"
                fontSize="12"
                fontFamily="Inter, system-ui, sans-serif"
              >
                {value.toFixed(1)}
              </text>
            </g>
          )
        })}

        {SERIES.map((s) => {
          const pts = points.map((p, i) => ({
            x: xFor(i),
            y: yFor(p[s.key]),
          }))
          const isActive = activeSeries === null || activeSeries === s.key
          const opacity = activeSeries === null ? 1 : isActive ? 1 : 0.3

          return (
            <path
              key={s.key}
              d={makePath(pts)}
              fill="none"
              stroke={s.color}
              strokeWidth="2"
              strokeLinejoin="round"
              strokeLinecap="round"
              opacity={opacity}
            />
          )
        })}

        {minMaxMarkers && selectedSeries && (() => {
          const samePoint = minMaxMarkers.min.i === minMaxMarkers.max.i
          const minCx = samePoint ? minMaxMarkers.min.x - 4 : minMaxMarkers.min.x
          const maxCx = samePoint ? minMaxMarkers.max.x + 4 : minMaxMarkers.max.x

          const LW = 52
          const LH = 16
          const LR = 4
          const FONT = 'Inter, system-ui, sans-serif'

          // "Lowest" label above min circle (low odds = bottom of chart = high y)
          const minLabelY = minMaxMarkers.min.y - LH - 8
          // "Highest" label above max circle; flip below if too close to top
          const maxLabelAbove = minMaxMarkers.max.y - LH - 8
          const maxLabelY = maxLabelAbove < PAD_Y ? minMaxMarkers.max.y + 8 : maxLabelAbove

          return (
            <g
              className="chartMinMaxMarkers"
              aria-label={`${selectedSeries} series low and high points`}
              opacity={markerOpacity}
            >
              <circle cx={minCx} cy={minMaxMarkers.min.y} r={3.5} fill={MARKER_MIN} stroke="rgba(0,0,0,0.5)" strokeWidth={1} />
              <rect x={minCx - LW / 2} y={minLabelY} width={LW} height={LH} rx={LR} fill="rgba(0,0,0,0.6)" />
              <text
                x={minCx}
                y={minLabelY + LH / 2}
                textAnchor="middle"
                dominantBaseline="middle"
                fill={MARKER_MIN}
                fontSize="10"
                fontFamily={FONT}
                fontWeight="500"
              >
                Lowest
              </text>

              <circle cx={maxCx} cy={minMaxMarkers.max.y} r={3.5} fill={MARKER_MAX} stroke="rgba(0,0,0,0.5)" strokeWidth={1} />
              <rect x={maxCx - LW / 2} y={maxLabelY} width={LW} height={LH} rx={LR} fill="rgba(0,0,0,0.6)" />
              <text
                x={maxCx}
                y={maxLabelY + LH / 2}
                textAnchor="middle"
                dominantBaseline="middle"
                fill={MARKER_MAX}
                fontSize="10"
                fontFamily={FONT}
                fontWeight="500"
              >
                Highest
              </text>
            </g>
          )
        })()}

        {crosshairX !== null && (
          <line
            x1={crosshairX}
            y1={PAD_Y}
            x2={crosshairX}
            y2={PAD_Y + chartHeight}
            stroke="rgba(255,255,255,0.6)"
            strokeWidth="1"
            strokeDasharray="4 2"
          />
        )}

        <g className="chartXAxis">
          {xAxisIndices.map((i) => (
            <text
              key={i}
              x={xFor(i)}
              y={H - 6}
              textAnchor="middle"
              fill="#8994a8"
              fontSize="12"
              fontFamily="Inter, system-ui, sans-serif"
            >
              {points[i].t}
            </text>
          ))}
        </g>
      </svg>

      {interpolatedPoint && crosshairX !== null && (
        <div
          className="chartTooltip"
          style={{
            left: `calc(${(crosshairX / W) * 100}% + 12px)`,
          }}
        >
          <div className="chartTooltip__time chartTooltip__time--prominent">
            {interpolatedPoint.t}
          </div>
          <div className="chartTooltip__rows">
            {TOOLTIP_ORDER.map((key) => {
              const s = SERIES.find((x) => x.key === key)!
              const label =
                key === 'home' ? 'Home (1)' : key === 'draw' ? 'Draw (X)' : 'Away (2)'
              const value = interpolatedPoint[key]
              return (
                <div key={key} className="chartTooltip__row">
                  <span className="chartTooltip__dot" style={{ background: s.color }} />
                  <span className="chartTooltip__label">{label}</span>
                  <span className="chartTooltip__value">{value.toFixed(2)}</span>
                </div>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}
