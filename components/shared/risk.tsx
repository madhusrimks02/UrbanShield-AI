import { cn } from '@/lib/utils'
import type { RiskLevel } from '@/lib/types'

export const riskLabel: Record<RiskLevel, string> = {
  critical: 'Critical',
  high: 'High',
  medium: 'Medium',
  low: 'Low',
}

export const riskText: Record<RiskLevel, string> = {
  critical: 'text-critical',
  high: 'text-high',
  medium: 'text-medium',
  low: 'text-low',
}

export const riskBorder: Record<RiskLevel, string> = {
  critical: 'border-critical',
  high: 'border-high',
  medium: 'border-medium',
  low: 'border-low',
}

const riskChip: Record<RiskLevel, string> = {
  critical: 'bg-critical/12 text-critical ring-critical/30',
  high: 'bg-high/12 text-high ring-high/30',
  medium: 'bg-medium/12 text-medium ring-medium/30',
  low: 'bg-low/12 text-low ring-low/30',
}

const riskDot: Record<RiskLevel, string> = {
  critical: 'bg-critical',
  high: 'bg-high',
  medium: 'bg-medium',
  low: 'bg-low',
}

export function RiskBadge({ level, className }: { level: RiskLevel; className?: string }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-xs font-medium ring-1 ring-inset',
        riskChip[level],
        className,
      )}
    >
      <span className={cn('size-1.5 rounded-full', riskDot[level])} aria-hidden />
      {riskLabel[level]}
    </span>
  )
}

export function scoreTone(score: number) {
  if (score >= 80) return 'text-low'
  if (score >= 60) return 'text-medium'
  if (score >= 40) return 'text-high'
  return 'text-critical'
}

export function ScoreRing({
  value,
  label,
  size = 96,
  invert = false,
}: {
  value: number
  label: string
  size?: number
  /** For risk scores, higher is worse. */
  invert?: boolean
}) {
  const stroke = 7
  const r = (size - stroke) / 2
  const c = 2 * Math.PI * r
  const offset = c - (value / 100) * c
  const tone = scoreTone(invert ? 100 - value : value)

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="-rotate-90" aria-hidden>
          <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="currentColor" strokeWidth={stroke} className="text-muted" />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={r}
            fill="none"
            stroke="currentColor"
            strokeWidth={stroke}
            strokeLinecap="round"
            strokeDasharray={c}
            strokeDashoffset={offset}
            className={cn(tone, 'transition-[stroke-dashoffset] duration-700')}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-2xl font-semibold tabular-nums">{value}</span>
          <span className="text-[10px] text-muted-foreground">/ 100</span>
        </div>
      </div>
      <span className="text-xs font-medium text-muted-foreground">{label}</span>
    </div>
  )
}
