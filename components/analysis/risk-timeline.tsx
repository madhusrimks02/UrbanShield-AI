'use client'

import { Area, AreaChart, CartesianGrid, ReferenceArea, ReferenceLine, XAxis, YAxis } from 'recharts'
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from '@/components/ui/chart'
import type { VideoAnalysisResult } from '@/lib/types'

const config = { risk: { label: 'Risk score', color: 'var(--high)' } } satisfies ChartConfig

export function RiskTimeline({ result, currentTime }: { result: VideoAnalysisResult; currentTime: number }) {
  return (
    <ChartContainer config={config} className="aspect-auto h-48 w-full">
      <AreaChart data={result.timeline} margin={{ left: -20, right: 8, top: 8 }}>
        <defs>
          <linearGradient id="fillRisk" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--critical)" stopOpacity={0.5} />
            <stop offset="60%" stopColor="var(--high)" stopOpacity={0.15} />
            <stop offset="100%" stopColor="var(--high)" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid vertical={false} strokeDasharray="3 3" />
        <ReferenceArea y1={70} y2={100} fill="var(--critical)" fillOpacity={0.06} />
        <XAxis dataKey="t" type="number" domain={[0, result.durationSec]} tickLine={false} axisLine={false} tickFormatter={(v) => `${v}s`} />
        <YAxis domain={[0, 100]} tickLine={false} axisLine={false} />
        <ChartTooltip content={<ChartTooltipContent labelFormatter={(_, p) => `t = ${p?.[0]?.payload?.t}s`} />} />
        <Area dataKey="risk" type="monotone" stroke="var(--color-risk)" strokeWidth={2} fill="url(#fillRisk)" />
        <ReferenceLine x={currentTime} stroke="var(--primary)" strokeWidth={2} />
      </AreaChart>
    </ChartContainer>
  )
}
