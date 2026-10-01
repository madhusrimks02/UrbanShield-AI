'use client'

import { useState } from 'react'
import { ChevronDown, Lightbulb } from 'lucide-react'
import type { Finding } from '@/lib/types'
import { RiskBadge, riskBorder } from '@/components/shared/risk'
import { cn } from '@/lib/utils'

export function FindingCard({ finding, defaultOpen = false }: { finding: Finding; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen)
  const panelId = `finding-${finding.id}`

  return (
    <article className={cn('rounded-xl border border-border border-l-2 bg-background/40', riskBorder[finding.risk])}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls={panelId}
        className="flex w-full items-start gap-3 p-4 text-left"
      >
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <RiskBadge level={finding.risk} />
            <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">{finding.category}</span>
          </div>
          <h3 className="mt-2 font-medium leading-snug">{finding.title}</h3>
          <p className="mt-1 text-sm text-muted-foreground">{finding.detected}</p>
        </div>
        <div className="flex shrink-0 flex-col items-end gap-2">
          <span className="font-mono text-xs tabular-nums text-muted-foreground">{Math.round(finding.confidence * 100)}%</span>
          <ChevronDown className={cn('size-4 text-muted-foreground transition-transform', open && 'rotate-180')} aria-hidden />
        </div>
      </button>

      {open && (
        <div id={panelId} className="grid gap-4 border-t border-border px-4 py-4 text-sm md:grid-cols-2">
          <div>
            <h4 className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">Potential risk</h4>
            <p className="mt-1.5 leading-relaxed">{finding.potentialRisk}</p>
          </div>
          <div>
            <h4 className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">Supporting evidence</h4>
            <ul className="mt-1.5 flex flex-col gap-1">
              {finding.evidence.map((e) => (
                <li key={e} className="flex gap-2 text-muted-foreground">
                  <span className="mt-2 size-1 shrink-0 rounded-full bg-primary" aria-hidden />
                  {e}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex gap-3 rounded-lg bg-primary/8 p-3 ring-1 ring-primary/15 md:col-span-2">
            <Lightbulb className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
            <p>
              <span className="font-medium">Recommended mitigation: </span>
              <span className="text-muted-foreground">{finding.mitigation}</span>
            </p>
          </div>
        </div>
      )}
    </article>
  )
}
