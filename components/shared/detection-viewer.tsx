'use client'

import { cn } from '@/lib/utils'
import type { Detection } from '@/lib/types'
import { riskBorder } from './risk'

const riskBg = {
  critical: 'bg-critical text-white',
  high: 'bg-high text-black',
  medium: 'bg-medium text-black',
  low: 'bg-low text-black',
} as const

export function DetectionViewer({
  imageUrl,
  alt,
  detections,
  activeId,
  onSelect,
  showLabels = true,
  scanning = false,
  className,
}: {
  imageUrl: string
  alt: string
  detections: Detection[]
  activeId?: string | null
  onSelect?: (id: string) => void
  showLabels?: boolean
  scanning?: boolean
  className?: string
}) {
  return (
    <div className={cn('relative overflow-hidden rounded-xl bg-muted', className)}>
      {/* eslint-disable-next-line @next/next/no-img-element -- supports blob: previews from uploads */}
      <img src={imageUrl} alt={alt} className="block h-auto w-full select-none" draggable={false} />

      {scanning && (
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
          <div className="animate-scan h-full w-full bg-gradient-to-b from-transparent via-primary/25 to-transparent" />
        </div>
      )}

      {detections.map((d) => {
        const active = activeId === d.id
        const dim = activeId && !active
        return (
          <button
            key={d.id}
            type="button"
            onClick={() => onSelect?.(d.id)}
            aria-label={`${d.label}, ${Math.round(d.confidence * 100)}% confidence`}
            className={cn(
              'group absolute rounded-[3px] border-2 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-primary',
              riskBorder[d.risk],
              active ? 'bg-white/10 shadow-[0_0_0_9999px_rgba(3,7,18,0.45)]' : 'bg-transparent hover:bg-white/5',
              dim && 'opacity-40',
            )}
            style={{ left: `${d.box.x}%`, top: `${d.box.y}%`, width: `${d.box.width}%`, height: `${d.box.height}%` }}
          >
            {showLabels && (
              <span
                className={cn(
                  'absolute -top-px left-[-2px] -translate-y-full whitespace-nowrap rounded-t-[3px] px-1.5 py-0.5 font-mono text-[10px] font-medium leading-tight',
                  riskBg[d.risk],
                )}
              >
                {d.label} {Math.round(d.confidence * 100)}%
              </span>
            )}
          </button>
        )
      })}
    </div>
  )
}
