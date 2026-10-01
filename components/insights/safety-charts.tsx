'use client'

import { Bar, BarChart, CartesianGrid, Cell, Line, LineChart, XAxis, YAxis } from 'recharts'
import { ChartContainer, ChartLegend, ChartLegendContent, ChartTooltip, ChartTooltipContent, type ChartConfig } from '@/components/ui/chart'
import { hazardFrequency, sceneRiskBuckets } from '@/lib/mock-data'

const freqConfig = {
  roadSurface: { label: 'Road surface', color: 'var(--chart-1)' },
  obstruction: { label: 'Obstruction', color: 'var(--chart-4)' },
  visibility: { label: 'Visibility', color: 'var(--chart-2)' },
} satisfies ChartConfig

export function HazardFrequencyChart() {
  return (
    <ChartContainer config={freqConfig} className="aspect-auto h-72 w-full">
      <LineChart data={hazardFrequency} margin={{ left: -16, right: 8, top: 8 }}>
        <CartesianGrid vertical={false} strokeDasharray="3 3" />
        <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} />
        <YAxis tickLine={false} axisLine={false} />
        <ChartTooltip content={<ChartTooltipContent />} />
        <ChartLegend content={<ChartLegendContent />} />
        {Object.keys(freqConfig).map((k) => (
          <Line key={k} dataKey={k} type="monotone" stroke={`var(--color-${k})`} strokeWidth={2} dot={false} />
        ))}
      </LineChart>
    </ChartContainer>
  )
}

const bucketConfig = { scenes: { label: 'Scenes' } } satisfies ChartConfig
const bucketColors = ['var(--low)', 'var(--low)', 'var(--medium)', 'var(--high)', 'var(--critical)']

export function RiskBucketChart() {
  return (
    <ChartContainer config={bucketConfig} className="aspect-auto h-72 w-full">
      <BarChart data={sceneRiskBuckets} margin={{ left: -12, right: 8, top: 8 }}>
        <CartesianGrid vertical={false} strokeDasharray="3 3" />
        <XAxis dataKey="bucket" tickLine={false} axisLine={false} tickMargin={8} />
        <YAxis tickLine={false} axisLine={false} />
        <ChartTooltip content={<ChartTooltipContent hideLabel />} />
        <Bar dataKey="scenes" radius={[6, 6, 0, 0]}>
          {sceneRiskBuckets.map((b, i) => (
            <Cell key={b.bucket} fill={bucketColors[i]} />
          ))}
        </Bar>
      </BarChart>
    </ChartContainer>
  )
}
