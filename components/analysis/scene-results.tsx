'use client'

import { useState } from 'react'
import { Download, Eye, EyeOff, Sparkles } from 'lucide-react'
import type { SceneAnalysisResult } from '@/lib/types'
import { DetectionViewer } from '@/components/shared/detection-viewer'
import { RiskBadge, ScoreRing, riskText } from '@/components/shared/risk'
import { Panel } from '@/components/dashboard/page-header'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { cn } from '@/lib/utils'
import { FindingCard } from './finding-card'

const categoryLabel: Record<string, string> = {
  pedestrian: 'Road user',
  vehicle: 'Vehicle',
  obstacle: 'Obstacle',
  road_hazard: 'Road hazard',
  accessibility_barrier: 'Access barrier',
  infrastructure: 'Infrastructure',
}

export function SceneResults({ result }: { result: SceneAnalysisResult }) {
  const [activeId, setActiveId] = useState<string | null>(null)
  const [showLabels, setShowLabels] = useState(true)
  const safety = result.findings.filter((f) => f.category === 'safety')
  const access = result.findings.filter((f) => f.category === 'accessibility')

  return (
    <div className="grid gap-6 xl:grid-cols-5">
      <div className="flex flex-col gap-6 xl:col-span-3">
        <Panel
          title={result.sceneName}
          description={`${result.id} · ${result.modelVersion} · ${(result.processingMs / 1000).toFixed(2)}s`}
          action={
            <Button variant="ghost" size="sm" onClick={() => setShowLabels((s) => !s)} aria-pressed={showLabels}>
              {showLabels ? <EyeOff className="size-4" aria-hidden /> : <Eye className="size-4" aria-hidden />}
              Labels
            </Button>
          }
        >
          <DetectionViewer
            imageUrl={result.imageUrl}
            alt={`Analyzed scene: ${result.sceneName}`}
            detections={result.detections}
            activeId={activeId}
            onSelect={(id) => setActiveId((cur) => (cur === id ? null : id))}
            showLabels={showLabels}
          />
          <ul className="mt-4 grid gap-2 sm:grid-cols-2" aria-label="Detected objects">
            {result.detections.map((d) => (
              <li key={d.id}>
                <button
                  type="button"
                  onClick={() => setActiveId((cur) => (cur === d.id ? null : d.id))}
                  aria-pressed={activeId === d.id}
                  className={cn(
                    'flex w-full items-center justify-between gap-3 rounded-lg border px-3 py-2 text-left text-sm transition-colors',
                    activeId === d.id ? 'border-primary/50 bg-primary/8' : 'border-border hover:bg-accent/50',
                  )}
                >
                  <span className="min-w-0">
                    <span className="block truncate font-medium">{d.label}</span>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">{categoryLabel[d.category]}</span>
                  </span>
                  <span className="flex shrink-0 items-center gap-2">
                    <span className="font-mono text-xs tabular-nums text-muted-foreground">{Math.round(d.confidence * 100)}%</span>
                    <span className={cn('size-2 rounded-full bg-current', riskText[d.risk])} aria-hidden />
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </Panel>
      </div>

      <div className="flex flex-col gap-6 xl:col-span-2">
        <Panel
          title="Risk assessment"
          action={
            <Button variant="outline" size="sm">
              <Download className="size-4" aria-hidden /> PDF
            </Button>
          }
        >
          <div className="flex items-center justify-between rounded-xl bg-background/50 p-4">
            <div>
              <p className="text-xs text-muted-foreground">Overall risk</p>
              <p className={cn('mt-1 text-2xl font-semibold capitalize', riskText[result.overallRisk])}>{result.overallRisk}</p>
            </div>
            <RiskBadge level={result.overallRisk} />
          </div>
          <div className="mt-5 grid grid-cols-3 gap-2">
            <ScoreRing value={result.riskScore} label="Risk" size={84} invert />
            <ScoreRing value={result.safetyScore} label="Safety" size={84} />
            <ScoreRing value={result.accessibilityScore} label="Access" size={84} />
          </div>
        </Panel>

        <Panel title="Why this scene is risky">
          <div className="flex items-center gap-2 text-xs text-primary">
            <Sparkles className="size-3.5" aria-hidden /> Explainable AI summary
          </div>
          <ol className="mt-3 flex flex-col gap-3">
            {result.explanation.map((e, i) => (
              <li key={e} className="flex gap-3 text-sm leading-relaxed">
                <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-primary/10 font-mono text-[10px] text-primary">
                  {i + 1}
                </span>
                <span className="text-muted-foreground">{e}</span>
              </li>
            ))}
          </ol>
        </Panel>
      </div>

      <Panel title="Findings" description="Each finding includes evidence and a recommended mitigation" className="xl:col-span-5">
        <Tabs defaultValue="all">
          <TabsList>
            <TabsTrigger value="all">All ({result.findings.length})</TabsTrigger>
            <TabsTrigger value="safety">Safety ({safety.length})</TabsTrigger>
            <TabsTrigger value="accessibility">Accessibility ({access.length})</TabsTrigger>
          </TabsList>
          {(
            [
              ['all', result.findings],
              ['safety', safety],
              ['accessibility', access],
            ] as const
          ).map(([key, list]) => (
            <TabsContent key={key} value={key} className="mt-4 flex flex-col gap-3">
              {list.map((f, i) => (
                <FindingCard key={f.id} finding={f} defaultOpen={i === 0} />
              ))}
            </TabsContent>
          ))}
        </Tabs>
      </Panel>
    </div>
  )
}
