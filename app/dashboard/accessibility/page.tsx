import type { Metadata } from 'next'
import { ArrowRight, Lightbulb } from 'lucide-react'
import { PageHeader, Panel } from '@/components/dashboard/page-header'
import { RiskBadge, ScoreRing, scoreTone } from '@/components/shared/risk'
import { DetectionViewer } from '@/components/shared/detection-viewer'
import { accessibilityBarriers, accessibilityCategories, accessibilityRecommendations, sidewalkAnalysis } from '@/lib/mock-data'
import { cn } from '@/lib/utils'

export const metadata: Metadata = { title: 'Accessibility' }

export default function AccessibilityPage() {
  const overall = Math.round(accessibilityCategories.reduce((s, c) => s + c.score, 0) / accessibilityCategories.length)
  const barrierDetections = sidewalkAnalysis.detections.filter((d) => d.category !== 'pedestrian')

  return (
    <>
      <PageHeader
        title="Accessibility"
        description="How well streets serve wheelchair users, people with visual impairments, older adults, and caregivers with strollers."
      />

      <div className="grid gap-6 lg:grid-cols-3">
        <Panel title="City accessibility score" description="Weighted across all analyzed scenes">
          <div className="flex justify-center py-2">
            <ScoreRing value={overall} label="Overall accessibility" size={148} />
          </div>
          <p className="mt-4 text-center text-sm text-muted-foreground">
            {accessibilityCategories.reduce((s, c) => s + c.issues, 0).toLocaleString()} open accessibility issues
          </p>
        </Panel>

        <Panel title="Category scores" description="Higher is more accessible" className="lg:col-span-2">
          <ul className="flex flex-col gap-4">
            {accessibilityCategories.map((c) => (
              <li key={c.category} className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-2 sm:grid-cols-[200px_1fr_auto]">
                <span className="text-sm font-medium">{c.category}</span>
                <div className="col-span-2 h-2 overflow-hidden rounded-full bg-muted sm:col-span-1">
                  <div className={cn('h-full rounded-full bg-current', scoreTone(c.score))} style={{ width: `${c.score}%` }} />
                </div>
                <span className="row-start-1 text-right font-mono text-xs text-muted-foreground sm:row-start-auto">
                  <span className={cn('text-sm font-semibold', scoreTone(c.score))}>{c.score}</span> · {c.issues} issues
                </span>
              </li>
            ))}
          </ul>
        </Panel>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-5">
        <Panel title="Barrier spotlight" description={sidewalkAnalysis.sceneName} className="lg:col-span-3">
          <DetectionViewer imageUrl={sidewalkAnalysis.imageUrl} alt="Corner with obstructed sidewalk and missing curb ramp" detections={barrierDetections} />
        </Panel>
        <Panel title="Improvement recommendations" description="Prioritized by impact" className="lg:col-span-2">
          <ul className="flex flex-col gap-3">
            {accessibilityRecommendations.map((r) => (
              <li key={r.title} className="flex gap-3 rounded-xl border border-border bg-background/40 p-3">
                <Lightbulb className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-medium">{r.title}</p>
                    <span className="rounded bg-primary/10 px-1.5 py-0.5 text-[10px] font-medium text-primary">{r.impact}</span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{r.detail}</p>
                </div>
              </li>
            ))}
          </ul>
        </Panel>
      </div>

      <Panel title="Detected barriers" description="Open issues across all scenes" className="mt-6" bodyClassName="p-0 pt-3">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border text-left text-xs text-muted-foreground">
                <th scope="col" className="px-5 py-2.5 font-medium">Barrier</th>
                <th scope="col" className="px-5 py-2.5 font-medium">Location</th>
                <th scope="col" className="px-5 py-2.5 font-medium">Affected users</th>
                <th scope="col" className="px-5 py-2.5 font-medium">Confidence</th>
                <th scope="col" className="px-5 py-2.5 font-medium">Severity</th>
                <th scope="col" className="px-5 py-2.5"><span className="sr-only">Actions</span></th>
              </tr>
            </thead>
            <tbody>
              {accessibilityBarriers.map((b) => (
                <tr key={b.id} className="border-b border-border/60 last:border-0 hover:bg-accent/30">
                  <td className="px-5 py-3 font-medium">{b.barrier}</td>
                  <td className="px-5 py-3 text-muted-foreground">{b.location}</td>
                  <td className="px-5 py-3 text-muted-foreground">{b.impact}</td>
                  <td className="px-5 py-3 font-mono text-xs tabular-nums">{Math.round(b.confidence * 100)}%</td>
                  <td className="px-5 py-3"><RiskBadge level={b.severity} /></td>
                  <td className="px-5 py-3 text-right">
                    <button type="button" className="inline-flex items-center gap-1 text-xs text-primary hover:underline">
                      Assign <ArrowRight className="size-3" aria-hidden />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>
    </>
  )
}
