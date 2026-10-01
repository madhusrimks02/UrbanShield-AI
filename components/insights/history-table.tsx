'use client'

import { useMemo, useState } from 'react'
import { Film, Image as ImageIcon, Search } from 'lucide-react'
import { analysisHistory } from '@/lib/mock-data'
import type { AnalysisStatus, RiskLevel } from '@/lib/types'
import { RiskBadge, scoreTone } from '@/components/shared/risk'
import { cn } from '@/lib/utils'

const statusStyle: Record<AnalysisStatus, string> = {
  completed: 'text-low',
  processing: 'text-primary',
  review: 'text-medium',
  failed: 'text-critical',
}

const riskFilters: ('all' | RiskLevel)[] = ['all', 'critical', 'high', 'medium', 'low']

export function HistoryTable() {
  const [query, setQuery] = useState('')
  const [risk, setRisk] = useState<'all' | RiskLevel>('all')

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase()
    return analysisHistory.filter(
      (r) =>
        (risk === 'all' || r.risk === risk) &&
        (!q || r.scene.toLowerCase().includes(q) || r.location.toLowerCase().includes(q) || r.id.toLowerCase().includes(q)),
    )
  }, [query, risk])

  return (
    <section className="rounded-2xl border border-border bg-card/50">
      <div className="flex flex-col gap-3 border-b border-border p-4 md:flex-row md:items-center md:justify-between">
        <div className="relative md:w-80">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
          <label htmlFor="history-search" className="sr-only">
            Filter analyses
          </label>
          <input
            id="history-search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter by scene, location, or ID"
            className="h-9 w-full rounded-lg border border-input bg-background/50 pl-9 pr-3 text-sm outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/30"
          />
        </div>
        <div role="group" aria-label="Filter by risk" className="flex flex-wrap gap-1">
          {riskFilters.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setRisk(f)}
              aria-pressed={risk === f}
              className={cn(
                'rounded-md px-3 py-1.5 text-xs font-medium capitalize transition-colors',
                risk === f ? 'bg-primary/15 text-primary' : 'text-muted-foreground hover:bg-accent hover:text-foreground',
              )}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border text-left text-xs text-muted-foreground">
              <th scope="col" className="px-5 py-3 font-medium">Date</th>
              <th scope="col" className="px-5 py-3 font-medium">Scene</th>
              <th scope="col" className="px-5 py-3 font-medium">Risk</th>
              <th scope="col" className="px-5 py-3 font-medium">Safety</th>
              <th scope="col" className="px-5 py-3 font-medium">Accessibility</th>
              <th scope="col" className="px-5 py-3 font-medium">Status</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id} className="border-b border-border/60 last:border-0 hover:bg-accent/30">
                <td className="whitespace-nowrap px-5 py-3 font-mono text-xs text-muted-foreground">{r.date}</td>
                <td className="px-5 py-3">
                  <div className="flex items-center gap-3">
                    <span className="flex size-8 shrink-0 items-center justify-center rounded-md bg-muted text-muted-foreground">
                      {r.type === 'video' ? <Film className="size-4" aria-label="Video" /> : <ImageIcon className="size-4" aria-label="Image" />}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate font-medium">{r.scene}</p>
                      <p className="font-mono text-[10px] text-muted-foreground">
                        {r.id} · {r.location}
                      </p>
                    </div>
                  </div>
                </td>
                <td className="px-5 py-3"><RiskBadge level={r.risk} /></td>
                <td className={cn('px-5 py-3 font-semibold tabular-nums', scoreTone(r.safetyScore))}>{r.safetyScore}</td>
                <td className={cn('px-5 py-3 font-semibold tabular-nums', scoreTone(r.accessibilityScore))}>{r.accessibilityScore}</td>
                <td className="px-5 py-3">
                  <span className={cn('inline-flex items-center gap-1.5 text-xs font-medium capitalize', statusStyle[r.status])}>
                    <span className={cn('size-1.5 rounded-full bg-current', r.status === 'processing' && 'animate-pulse')} aria-hidden />
                    {r.status === 'review' ? 'Needs review' : r.status}
                  </span>
                </td>
              </tr>
            ))}
            {rows.length === 0 && (
              <tr>
                <td colSpan={6} className="px-5 py-12 text-center text-sm text-muted-foreground">
                  No analyses match your filters.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <p className="border-t border-border px-5 py-3 text-xs text-muted-foreground">
        Showing {rows.length} of {analysisHistory.length} analyses
      </p>
    </section>
  )
}
