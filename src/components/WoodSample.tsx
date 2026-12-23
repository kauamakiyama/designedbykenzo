import { useId } from 'react'
import type { WoodGrain } from '../data/shop'

// Nested arches of a "catedral" cut, and the lines of a straight ("quartier") cut, on a 36 × 36 chip
const ARCHES = [0, 1, 2, 3, 4].map((step) => (
  `M${15 - step * 3.2} 36 C${15.5 - step * 2.6} ${24 - step * 3} ${17 - step} ${15 - step * 4} 18 ${13 - step * 4.6} `
  + `C${19 + step} ${15 - step * 4} ${20.5 + step * 2.6} ${24 - step * 3} ${21 + step * 3.2} 36`
))
const LINES = [2, 5, 7.5, 11, 13.5, 17, 20.5, 22.5, 26, 29, 31.5, 34]
// Wide uneven bands, for strongly figured woods such as tigerwood
const BANDS: [number, number][] = [[3, 3.4], [10, 1.6], [14.5, 4.2], [22, 1.4], [26, 3.6], [33, 1.8]]

const straightLine = (x: number, index: number) => (
  `M${x} 0 C${x + (index % 2 ? 0.8 : -0.7)} 12 ${x + (index % 3 ? -0.6 : 0.9)} 24 ${x + (index % 2 ? 0.3 : -0.2)} 36`
)

const isDark = (hex: string) => {
  const [r, g, b] = [1, 3, 5].map((start) => parseInt(hex.slice(start, start + 2), 16))
  return r * 0.299 + g * 0.587 + b * 0.114 < 130
}

const Chip = ({ tint, grain, arched, clipId }: { tint: string, grain: WoodGrain, arched: boolean, clipId: string }) => (
  <>
    <clipPath id={clipId}><rect width="36" height="36" rx="2" /></clipPath>
    <g clipPath={`url(#${clipId})`} fill="none" stroke={grain.colour}>
      <rect width="36" height="36" fill={tint} stroke="none" />
      {grain.banded && BANDS.map(([x, width], index) => (
        <path key={x} d={straightLine(x, index)} strokeWidth={width} opacity="0.55" />
      ))}
      {LINES.map((x, index) => (
        <path key={x} d={straightLine(x, index)} strokeWidth={index % 3 ? 0.35 : 0.7} opacity={arched ? 0.22 : 0.5} />
      ))}
      {arched && ARCHES.map((d) => <path key={d} d={d} strokeWidth="0.7" opacity="0.6" />)}
    </g>
    <rect width="36" height="36" rx="2" fill="none" stroke="rgba(0,0,0,0.28)" strokeWidth="0.6" />
    <circle cx="7" cy="7" r="2" fill="var(--kz-light)" stroke="rgba(0,0,0,0.25)" strokeWidth="0.5" />
  </>
)

// Two wood veneer sample chips: straight grain behind, arched grain in front
const WoodSample = ({ tint, grain, code }: { tint: string, grain: WoodGrain, code?: string }) => {
  const id = useId()

  return (
    <svg viewBox="0 0 64 56" className="shop-sample" aria-hidden="true">
      <g transform="rotate(-8 22 30) translate(4 10)">
        <Chip tint={tint} grain={grain} arched={false} clipId={`${id}-back`} />
      </g>
      <g transform="rotate(7 42 26) translate(22 6)">
        <Chip tint={tint} grain={grain} arched={!grain.banded} clipId={`${id}-front`} />
        {code && (
          <text x="33" y="33" textAnchor="end" className="shop-sample-code" style={{ fill: isDark(tint) ? '#ffffff' : '#000000' }}>{code}</text>
        )}
      </g>
    </svg>
  )
}

export default WoodSample
