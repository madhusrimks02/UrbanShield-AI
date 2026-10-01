import { MapPin } from 'lucide-react'
import { recentAlerts } from '@/lib/mock-data'
import { RiskBadge, riskBorder } from '@/components/shared/risk'
import { cn } from '@/lib/utils'

export function RecentAlerts() {
  return (
    <ul className="flex flex-col gap-2">
      {recentAlerts.map((a) => (
        <li key={a.id} className={cn('rounded-lg border-l-2 bg-background/50 px-3 py-2.5', riskBorder[a.risk])}>
          <div className="flex items-start justify-between gap-3">
            <p className="text-sm font-medium leading-snug">{a.title}</p>
            <RiskBadge level={a.risk} className="shrink-0" />
          </div>
          <p className="mt-1.5 flex items-center gap-1.5 text-xs text-muted-foreground">
            <MapPin className="size-3" aria-hidden />
            {a.location}
            <span aria-hidden>·</span>
            {a.time}
          </p>
        </li>
      ))}
    </ul>
  )
}
