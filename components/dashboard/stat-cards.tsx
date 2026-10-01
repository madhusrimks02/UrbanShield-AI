import { AlertTriangle, Accessibility, ScanSearch, ShieldAlert, TrendingDown, TrendingUp } from 'lucide-react'
import { overviewStats } from '@/lib/mock-data'
import { cn } from '@/lib/utils'

const icons = [ScanSearch, AlertTriangle, Accessibility, ShieldAlert]
const accents = ['text-primary bg-primary/10', 'text-high bg-high/10', 'text-chart-2 bg-chart-2/10', 'text-critical bg-critical/10']

export function StatCards() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {overviewStats.map((s, i) => {
        const Icon = icons[i]
        const TrendIcon = s.trend === 'up' ? TrendingUp : TrendingDown
        const good = i === 0 ? s.trend === 'up' : s.trend === 'down'
        return (
          <div key={s.label} className="rounded-2xl border border-border bg-card/50 p-5">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">{s.label}</span>
              <span className={cn('flex size-8 items-center justify-center rounded-lg', accents[i])}>
                <Icon className="size-4" aria-hidden />
              </span>
            </div>
            <p className="mt-4 text-3xl font-semibold tabular-nums tracking-tight">{s.value}</p>
            <p className={cn('mt-2 flex items-center gap-1 text-xs', good ? 'text-low' : 'text-high')}>
              <TrendIcon className="size-3.5" aria-hidden />
              {s.delta}
              <span className="text-muted-foreground">vs last week</span>
            </p>
          </div>
        )
      })}
    </div>
  )
}
