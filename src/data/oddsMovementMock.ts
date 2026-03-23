export type OddsSeriesKey = 'home' | 'draw' | 'away'

export type OddsPoint = {
  t: string
  hour?: number
  home: number
  draw: number
  away: number
}

export type MovementLogItem = {
  id: string
  series: OddsSeriesKey
  title: string
  subtitle: string
  chipValue?: string
  /** Default: green ↗ (increase). Use `decrease` for red ↓ badge. */
  chipVariant?: 'increase' | 'decrease'
  rightText: string
}

/** Control points — extra knots for believable odds ticks (moderate volatility, sharper bends). */
const oddsAnchors: OddsPoint[] = [
  { t: '12:00', hour: 12, home: 1.65, draw: 3.55, away: 3.25 },
  { t: '13:00', hour: 13, home: 1.62, draw: 3.58, away: 3.22 },
  { t: '14:00', hour: 14, home: 1.71, draw: 3.50, away: 3.27 },
  { t: '15:30', hour: 15.5, home: 1.67, draw: 3.54, away: 3.19 },
  { t: '17:00', hour: 17, home: 1.76, draw: 3.45, away: 3.21 },
  { t: '18:30', hour: 18.5, home: 1.72, draw: 3.51, away: 3.14 },
  { t: '20:00', hour: 20, home: 1.81, draw: 3.40, away: 3.18 },
  { t: '21:30', hour: 21.5, home: 1.77, draw: 3.47, away: 3.12 },
  { t: '23:00', hour: 23, home: 1.84, draw: 3.35, away: 3.22 },
  { t: '01:00', hour: 25, home: 1.78, draw: 3.43, away: 3.16 },
  { t: '03:00', hour: 27, home: 1.83, draw: 3.37, away: 3.20 },
  { t: '05:00', hour: 29, home: 1.75, draw: 3.49, away: 3.11 },
  { t: '07:00', hour: 31, home: 1.79, draw: 3.42, away: 3.15 },
  { t: '09:00', hour: 33, home: 1.73, draw: 3.48, away: 3.08 },
  { t: 'Now', hour: 36, home: 1.8, draw: 3.45, away: 3.15 },
]

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t
}

function interpolateAtHour(hour: number): OddsPoint {
  const formatTime = (hr: number) => {
    if (hr >= 36) return 'Now'
    const h = hr % 24
    const hh = Math.floor(h)
    const mm = Math.round((h % 1) * 60)
    return `${hh.toString().padStart(2, '0')}:${mm.toString().padStart(2, '0')}`
  }
  for (let i = 0; i < oddsAnchors.length - 1; i++) {
    const lo = oddsAnchors[i]
    const hi = oddsAnchors[i + 1]
    const loH = lo.hour ?? 0
    const hiH = hi.hour ?? 24
    if (hour >= loH && hour <= hiH) {
      const t = (hour - loH) / (hiH - loH)
      return {
        t: formatTime(hour),
        hour,
        home: lerp(lo.home, hi.home, t),
        draw: lerp(lo.draw, hi.draw, t),
        away: lerp(lo.away, hi.away, t),
      }
    }
  }
  const last = oddsAnchors[oddsAnchors.length - 1]
  return { ...last, t: formatTime(hour), hour }
}

export const oddsSeries: OddsPoint[] = (() => {
  const out: OddsPoint[] = []
  for (let i = 0; i <= 48; i++) {
    const hour = 12 + (i / 48) * 24
    out.push(interpolateAtHour(hour))
  }
  out[out.length - 1] = { ...oddsAnchors[oddsAnchors.length - 1], t: 'Now' }
  return out
})()

export const movementLog: MovementLogItem[] = [
  {
    id: 'ml-1',
    series: 'home',
    title: 'Paredes Injured',
    subtitle: 'Key midfielder confirmed in starting XI',
    chipValue: '1.80',
    rightText: '09:00',
  },
  {
    id: 'ml-2',
    series: 'draw',
    title: 'Storm Update',
    subtitle: 'Weather forecast: rain expected at kickoff',
    chipValue: '3.72',
    rightText: '09:14',
  },
  {
    id: 'ml-3',
    series: 'away',
    title: 'Enzo Perez In Shape',
    subtitle: 'Away team captain injury update — minor knock',
    chipValue: '3.58',
    chipVariant: 'decrease',
    rightText: '09:24',
  },
  {
    id: 'ml-4',
    series: 'away',
    title: 'Lineup Released',
    subtitle: 'River Plate starting lineup confirmed, no surprises',
    chipValue: '3.65',
    chipVariant: 'decrease',
    rightText: '10:05',
  },
  {
    id: 'ml-5',
    series: 'home',
    title: 'Coach Press Conf',
    subtitle: 'Coach confirms aggressive pressing style for tonight',
    chipValue: '1.90',
    rightText: '11:30',
  },
]
