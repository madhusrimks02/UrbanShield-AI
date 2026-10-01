'use client'

import { useState } from 'react'
import { Check, Download, FileText, Loader2 } from 'lucide-react'
import { Panel } from '@/components/dashboard/page-header'
import { RiskBadge } from '@/components/shared/risk'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { Checkbox } from '@/components/ui/checkbox'
import { intersectionAnalysis } from '@/lib/mock-data'
import { cn } from '@/lib/utils'

const templates = [
  { id: 'executive', name: 'Executive summary', desc: 'One-page overview for council and leadership' },
  { id: 'technical', name: 'Technical audit', desc: 'Full detections, evidence and confidence data' },
  { id: 'accessibility', name: 'Accessibility compliance', desc: 'Barriers mapped to accessibility guidelines' },
]

const sections = ['Risk scores', 'Annotated imagery', 'Findings & evidence', 'Mitigation plan', 'Location map', 'Raw detections (CSV)']

const recent = [
  { name: 'Midtown Q3 Safety Audit', date: 'Sep 30, 2026', pages: 24, format: 'PDF' },
  { name: 'Centro Accessibility Review', date: 'Sep 22, 2026', pages: 16, format: 'PDF' },
  { name: 'Waterfront Night Lighting', date: 'Sep 14, 2026', pages: 9, format: 'PDF' },
]

export function ReportBuilder() {
  const [template, setTemplate] = useState('executive')
  const [selected, setSelected] = useState<string[]>(sections.slice(0, 4))
  const [state, setState] = useState<'idle' | 'working' | 'ready'>('idle')

  function generate() {
    setState('working')
    setTimeout(() => setState('ready'), 1400)
  }

  const r = intersectionAnalysis

  return (
    <div className="grid gap-6 lg:grid-cols-5">
      <div className="flex flex-col gap-6 lg:col-span-2">
        <Panel title="Template">
          <fieldset className="flex flex-col gap-2">
            <legend className="sr-only">Report template</legend>
            {templates.map((t) => (
              <label
                key={t.id}
                className={cn(
                  'flex cursor-pointer items-start gap-3 rounded-xl border p-3 transition-colors',
                  template === t.id ? 'border-primary/60 bg-primary/8' : 'border-border hover:bg-accent/40',
                )}
              >
                <input
                  type="radio"
                  name="template"
                  value={t.id}
                  checked={template === t.id}
                  onChange={() => setTemplate(t.id)}
                  className="mt-1 accent-[var(--primary)]"
                />
                <span>
                  <span className="block text-sm font-medium">{t.name}</span>
                  <span className="text-xs text-muted-foreground">{t.desc}</span>
                </span>
              </label>
            ))}
          </fieldset>
        </Panel>
        <Panel title="Include sections">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
            {sections.map((s) => {
              const id = `sec-${s.replace(/\W+/g, '-')}`
              return (
                <div key={s} className="flex items-center gap-2">
                  <Checkbox
                    id={id}
                    checked={selected.includes(s)}
                    onCheckedChange={(c) => setSelected((cur) => (c ? [...cur, s] : cur.filter((x) => x !== s)))}
                  />
                  <Label htmlFor={id} className="font-normal">
                    {s}
                  </Label>
                </div>
              )
            })}
          </div>
          <Button className="mt-5 w-full" onClick={generate} disabled={state === 'working' || selected.length === 0}>
            {state === 'working' ? <Loader2 className="size-4 animate-spin" aria-hidden /> : state === 'ready' ? <Check className="size-4" aria-hidden /> : <FileText className="size-4" aria-hidden />}
            {state === 'working' ? 'Generating…' : state === 'ready' ? 'Regenerate report' : 'Generate report'}
          </Button>
          {state === 'ready' && (
            <Button variant="outline" className="mt-2 w-full">
              <Download className="size-4" aria-hidden /> Download PDF
            </Button>
          )}
        </Panel>
      </div>

      <div className="flex flex-col gap-6 lg:col-span-3">
        <Panel title="Preview" description={templates.find((t) => t.id === template)?.name}>
          <div className="rounded-xl bg-foreground/[0.03] p-6 ring-1 ring-border">
            <div className="flex items-start justify-between gap-4 border-b border-border pb-4">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-widest text-primary">UrbanShield AI Report</p>
                <h3 className="mt-1 text-lg font-semibold">{r.sceneName}</h3>
                <p className="text-xs text-muted-foreground">Generated Oct 1, 2026 · {r.id}</p>
              </div>
              <RiskBadge level={r.overallRisk} />
            </div>
            <dl className="grid grid-cols-3 gap-4 border-b border-border py-4 text-center">
              {[
                ['Risk', r.riskScore],
                ['Safety', r.safetyScore],
                ['Accessibility', r.accessibilityScore],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt className="text-xs text-muted-foreground">{k}</dt>
                  <dd className="mt-1 text-xl font-semibold tabular-nums">{v}</dd>
                </div>
              ))}
            </dl>
            <div className="pt-4">
              <p className="text-xs font-medium text-muted-foreground">Top findings</p>
              <ol className="mt-2 flex flex-col gap-2">
                {r.findings.slice(0, 3).map((f, i) => (
                  <li key={f.id} className="flex gap-3 text-sm">
                    <span className="font-mono text-xs text-muted-foreground">{i + 1}.</span>
                    <span>
                      <span className="font-medium">{f.title}</span>
                      <span className="block text-xs text-muted-foreground">{f.mitigation}</span>
                    </span>
                  </li>
                ))}
              </ol>
            </div>
            <p className="mt-4 text-[10px] text-muted-foreground">Sections: {selected.join(' · ') || 'none'}</p>
          </div>
        </Panel>

        <Panel title="Recent reports">
          <ul className="flex flex-col divide-y divide-border">
            {recent.map((rep) => (
              <li key={rep.name} className="flex items-center gap-3 py-3 first:pt-0 last:pb-0">
                <span className="flex size-9 items-center justify-center rounded-lg bg-muted text-muted-foreground">
                  <FileText className="size-4" aria-hidden />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">{rep.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {rep.date} · {rep.pages} pages
                  </p>
                </div>
                <Button variant="ghost" size="icon" aria-label={`Download ${rep.name}`}>
                  <Download className="size-4" />
                </Button>
              </li>
            ))}
          </ul>
        </Panel>
      </div>
    </div>
  )
}
