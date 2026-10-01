'use client'

import { useEffect, useState } from 'react'
import { Check, Loader2 } from 'lucide-react'
import { cn } from '@/lib/utils'

export function ProcessingSteps({ steps, intervalMs = 500 }: { steps: string[]; intervalMs?: number }) {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const id = setInterval(() => setCurrent((c) => Math.min(c + 1, steps.length - 1)), intervalMs)
    return () => clearInterval(id)
  }, [steps.length, intervalMs])

  return (
    <ol className="flex flex-col gap-3" aria-live="polite">
      {steps.map((s, i) => {
        const done = i < current
        const active = i === current
        return (
          <li key={s} className={cn('flex items-center gap-3 text-sm', !done && !active && 'text-muted-foreground/60')}>
            <span
              className={cn(
                'flex size-5 items-center justify-center rounded-full border',
                done && 'border-low bg-low/15 text-low',
                active && 'border-primary text-primary',
              )}
            >
              {done ? <Check className="size-3" aria-hidden /> : active ? <Loader2 className="size-3 animate-spin" aria-hidden /> : null}
            </span>
            {s}
          </li>
        )
      })}
    </ol>
  )
}
