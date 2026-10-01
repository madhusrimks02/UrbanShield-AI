'use client'

import { Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, Pie, PieChart, XAxis, YAxis } from 'recharts'
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from '@/components/ui/chart'
import { activityData, hazardCategories, riskDistribution } from '@/lib/mock-data'
import { riskLabel } from '@/components/shared/risk'
import type { RiskLevel } from '@/lib/types'

const activityConfig = {
  scenes: { label: 'Scenes', color: 'var(--chart-1)' },
  hazards: { label: 'Hazards', color: 'var(--chart-4)' },
} satisfies ChartConfig

export function ActivityChart() {
  return (
    <ChartContainer config={activityConfig} className="aspect-auto h-64 w-full">
      <AreaChart data={activityData} margin={{ left: -16, right: 8, top: 8 }}>
        <defs>
          <linearGradient id="fillScenes" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--color-scenes)" stopOpacity={0.35} />
            <stop offset="100%" stopColor="var(--color-scenes)" stopOpacity={0} />
          </linearGradient>
          <linearGradient id="fillHazards" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--color-hazards)" stopOpacity={0.35} />
            <stop offset="100%" stopColor="var(--color-hazards)" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid vertical={false} strokeDasharray="3 3" />
        <XAxis dataKey="day" tickLine={false} axisLine={false} tickMargin={8} />
        <YAxis tickLine={false} axisLine={false} tickMargin={4} />
        <ChartTooltip content={<ChartTooltipContent indicator="line" />} />
        <Area dataKey="scenes" type="monotone" stroke="var(--color-scenes)" strokeWidth={2} fill="url(#fillScenes)" />
        <Area dataKey="hazards" type="monotone" stroke="var(--color-hazards)" strokeWidth={2} fill="url(#fillHazards)" />
      </AreaChart>
    </ChartContainer>
  )
}

const riskConfig = {
  count: { label: 'Findings' },
  critical: { label: 'Critical', color: 'var(--critical)' },
  high: { label: 'High', color: 'var(--high)' },
  medium: { label: 'Medium', color: 'var(--medium)' },
  low: { label: 'Low', color: 'var(--low)' },
} satisfies ChartConfig

export function RiskDistributionChart() {
  const total = riskDistribution.reduce((s, r) => s + r.count, 0)
  return (
    <div className="flex flex-col items-center gap-5 sm:flex-row lg:flex-col xl:flex-row">
      <ChartContainer config={riskConfig} className="aspect-square h-44 shrink-0">
        <PieChart>
          <ChartTooltip content={<ChartTooltipContent nameKey="level" hideLabel />} />
          <Pie data={riskDistribution} dataKey="count" nameKey="level" innerRadius={52} outerRadius={78} strokeWidth={3} stroke="var(--card)">
            {riskDistribution.map((r) => (
              <Cell key={r.level} fill={`var(--color-${r.level})`} />
            ))}
          </Pie>
        </PieChart>
      </ChartContainer>
      <ul className="flex w-full flex-col gap-2.5">
        {riskDistribution.map((r) => (
          <li key={r.level} className="flex items-center justify-between gap-3 text-sm">
            <span className="flex items-center gap-2">
              <span className="size-2 rounded-full" style={{ background: `var(--${r.level})` }} aria-hidden />
              {riskLabel[r.level as RiskLevel]}
            </span>
            <span className="font-mono text-xs text-muted-foreground">
              {r.count.toLocaleString()} · {Math.round((r.count / total) * 100)}%
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}

const categoryConfig = { count: { label: 'Detections', color: 'var(--chart-2)' } } satisfies ChartConfig

export function HazardCategoryChart() {
  return (
    <ChartContainer config={categoryConfig} className="aspect-auto h-64 w-full">
      <BarChart data={hazardCategories} layout="vertical" margin={{ left: 8, right: 16 }}>
        <CartesianGrid horizontal={false} strokeDasharray="3 3" />
        <XAxis type="number" hide />
        <YAxis dataKey="category" type="category" tickLine={false} axisLine={false} width={110} />
        <ChartTooltip content={<ChartTooltipContent hideLabel />} />
        <Bar dataKey="count" fill="var(--color-count)" radius={[0, 6, 6, 0]} barSize={16} />
      </BarChart>
    </ChartContainer>
  )
}
