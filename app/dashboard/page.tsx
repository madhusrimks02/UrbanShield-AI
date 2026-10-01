import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { PageHeader, Panel } from '@/components/dashboard/page-header'
import { StatCards } from '@/components/dashboard/stat-cards'
import { ActivityChart, HazardCategoryChart, RiskDistributionChart } from '@/components/dashboard/overview-charts'
import { RecentAlerts } from '@/components/dashboard/recent-alerts'
import { DetectionViewer } from '@/components/shared/detection-viewer'
import { RiskBadge } from '@/components/shared/risk'
import { buttonVariants } from '@/components/ui/button'
import { intersectionAnalysis } from '@/lib/mock-data'
import { cn } from '@/lib/utils'

export default function OverviewPage() {
  const latest = intersectionAnalysis
  return (
    <>
      <PageHeader
        title="Overview"
        description="City-wide safety and accessibility signals from the last 7 days of analyzed imagery."
        actions={
          <Link href="/dashboard/reports" className={buttonVariants({ variant: 'outline', size: 'sm' })}>
            Export report
          </Link>
        }
      />
      <StatCards />

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <Panel title="Analysis activity" description="Scenes processed and hazards found per day" className="lg:col-span-2">
          <ActivityChart />
        </Panel>
        <Panel title="Risk distribution" description="All findings by severity">
          <RiskDistributionChart />
        </Panel>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <Panel
          title="Latest analysis"
          description={latest.sceneName}
          className="lg:col-span-2"
          action={
            <Link href="/dashboard/scene" className={cn(buttonVariants({ variant: 'ghost', size: 'sm' }), 'gap-1')}>
              Open <ArrowUpRight className="size-3.5" aria-hidden />
            </Link>
          }
        >
          <DetectionViewer imageUrl={latest.imageUrl} alt="Latest analyzed intersection with detections" detections={latest.detections} />
          <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
            <span className="flex items-center gap-2">
              Overall <RiskBadge level={latest.overallRisk} />
            </span>
            <span className="text-muted-foreground">
              Safety <span className="font-medium text-foreground tabular-nums">{latest.safetyScore}</span>
            </span>
            <span className="text-muted-foreground">
              Accessibility <span className="font-medium text-foreground tabular-nums">{latest.accessibilityScore}</span>
            </span>
            <span className="font-mono text-xs text-muted-foreground">{latest.detections.length} objects</span>
          </div>
        </Panel>
        <Panel title="Recent alerts" description="High-priority findings needing action">
          <RecentAlerts />
        </Panel>
      </div>

      <Panel title="Hazard categories" description="Detections by type, last 30 days" className="mt-6">
        <HazardCategoryChart />
      </Panel>
    </>
  )
}
