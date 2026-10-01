import { AlertTriangle, Accessibility, Cpu } from 'lucide-react'
import { DetectionViewer } from '@/components/shared/detection-viewer'
import { RiskBadge } from '@/components/shared/risk'
import { intersectionAnalysis } from '@/lib/mock-data'

export function HeroVisual() {
  const a = intersectionAnalysis
  return (
    <div className="relative">
      <div className="glass rounded-2xl p-2 shadow-2xl shadow-black/40">
        <div className="flex items-center justify-between px-2 pb-2 pt-1">
          <div className="flex items-center gap-1.5" aria-hidden>
            <span className="size-2.5 rounded-full bg-muted" />
            <span className="size-2.5 rounded-full bg-muted" />
            <span className="size-2.5 rounded-full bg-muted" />
          </div>
          <span className="font-mono text-[11px] text-muted-foreground">{a.id} · live inference</span>
        </div>
        <DetectionViewer imageUrl={a.imageUrl} alt="Busy city intersection with AI detection boxes over hazards" detections={a.detections} scanning />
      </div>

      <div className="glass absolute -bottom-6 -left-4 hidden w-60 rounded-xl p-4 shadow-xl shadow-black/40 sm:block md:-left-8">
        <div className="flex items-center justify-between">
          <span className="text-xs text-muted-foreground">Scene risk</span>
          <RiskBadge level={a.overallRisk} />
        </div>
        <div className="mt-2 flex items-end gap-1">
          <span className="text-3xl font-semibold tabular-nums">{a.riskScore}</span>
          <span className="pb-1 text-xs text-muted-foreground">/ 100</span>
        </div>
        <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-muted">
          <div className="h-full rounded-full bg-gradient-to-r from-medium via-high to-critical" style={{ width: `${a.riskScore}%` }} />
        </div>
      </div>

      <div className="glass absolute -right-3 -top-5 hidden w-64 rounded-xl p-3 shadow-xl shadow-black/40 sm:block md:-right-6">
        <ul className="flex flex-col gap-2.5 text-xs">
          <li className="flex items-start gap-2">
            <AlertTriangle className="mt-0.5 size-3.5 shrink-0 text-critical" aria-hidden />
            <span>Sidewalk closure without accessible detour</span>
          </li>
          <li className="flex items-start gap-2">
            <Accessibility className="mt-0.5 size-3.5 shrink-0 text-high" aria-hidden />
            <span>Scooters narrowing clear path to 0.8 m</span>
          </li>
          <li className="flex items-start gap-2">
            <Cpu className="mt-0.5 size-3.5 shrink-0 text-primary" aria-hidden />
            <span className="text-muted-foreground">7 objects · {a.processingMs} ms</span>
          </li>
        </ul>
      </div>
    </div>
  )
}
