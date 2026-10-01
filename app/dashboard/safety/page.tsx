import type { Metadata } from 'next'
import { PageHeader, Panel } from '@/components/dashboard/page-header'
import { HazardFrequencyChart, RiskBucketChart } from '@/components/insights/safety-charts'
import { RiskBadge, scoreTone } from '@/components/shared/risk'
import { highRiskLocations, objectStats } from '@/lib/mock-data'
import { cn } from '@/lib/utils'

export const metadata: Metadata = { title: 'Safety Insights' }

export default function SafetyPage() {
  const maxCount = Math.max(...objectStats.map((o) => o.count))
  return (
    <>
      <PageHeader title="Safety Insights" description="Trends in detected hazards, risk distribution across scenes, and locations needing attention." />

      <div className="grid gap-6 lg:grid-cols-5">
        <Panel title="Hazard frequency" description="Monthly detections by hazard type" className="lg:col-span-3">
          <HazardFrequencyChart />
        </Panel>
        <Panel title="Scene risk distribution" description="Number of scenes by risk score band" className="lg:col-span-2">
          <RiskBucketChart />
        </Panel>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-5">
        <Panel title="High-risk locations" description="Ranked by composite risk score" className="lg:col-span-3" bodyClassName="p-0 pt-3">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border text-left text-xs text-muted-foreground">
                  <th scope="col" className="px-5 py-2.5 font-medium">#</th>
                  <th scope="col" className="px-5 py-2.5 font-medium">Location</th>
                  <th scope="col" className="px-5 py-2.5 font-medium">Findings</th>
                  <th scope="col" className="px-5 py-2.5 font-medium">Risk score</th>
                  <th scope="col" className="px-5 py-2.5 font-medium">Level</th>
                </tr>
              </thead>
              <tbody>
                {highRiskLocations.map((l, i) => (
                  <tr key={l.location} className="border-b border-border/60 last:border-0 hover:bg-accent/30">
                    <td className="px-5 py-3 font-mono text-xs text-muted-foreground">{String(i + 1).padStart(2, '0')}</td>
                    <td className="px-5 py-3">
                      <p className="font-medium">{l.location}</p>
                      <p className="text-xs text-muted-foreground">{l.district}</p>
                    </td>
                    <td className="px-5 py-3 tabular-nums">{l.findings}</td>
                    <td className={cn('px-5 py-3 font-semibold tabular-nums', scoreTone(100 - l.score))}>{l.score}</td>
                    <td className="px-5 py-3">
                      <RiskBadge level={l.risk} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Panel>

        <Panel title="Object detection statistics" description="Last 30 days, all cameras" className="lg:col-span-2">
          <ul className="flex flex-col gap-4">
            {objectStats.map((o) => (
              <li key={o.object}>
                <div className="flex items-baseline justify-between text-sm">
                  <span className="font-medium">{o.object}</span>
                  <span className="font-mono text-xs text-muted-foreground">
                    {o.count.toLocaleString()} · {Math.round(o.avgConfidence * 100)}%
                  </span>
                </div>
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-muted">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-primary to-chart-2"
                    style={{ width: `${(o.count / maxCount) * 100}%` }}
                  />
                </div>
              </li>
            ))}
          </ul>
        </Panel>
      </div>
    </>
  )
}
