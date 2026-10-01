import Link from 'next/link'
import { ArrowRight, PlayCircle } from 'lucide-react'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { HeroVisual } from './hero-visual'

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="grid-bg pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]" aria-hidden />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[560px] w-[900px] -translate-x-1/2 rounded-full bg-primary/15 blur-[120px]" aria-hidden />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-4 pb-20 pt-16 md:px-6 md:pt-24 lg:grid-cols-[1fr_1.1fr] lg:gap-10 lg:pb-28">
        <div className="flex flex-col items-start">
          <span className="glass inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs text-muted-foreground">
            <span className="size-1.5 animate-pulse rounded-full bg-primary" aria-hidden />
            Computer vision for safer, more accessible streets
          </span>
          <h1 className="mt-6 text-balance text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
            See every hazard{' '}
            <span className="bg-gradient-to-r from-primary to-chart-2 bg-clip-text text-transparent">before it becomes an incident.</span>
          </h1>
          <p className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground md:text-lg">
            UrbanShield AI analyzes street imagery and video to detect safety hazards, accessibility barriers, and risky pedestrian
            conditions — then explains every finding so planners can act with confidence.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link href="/dashboard/scene" className={cn(buttonVariants({ size: 'lg' }), 'h-11 gap-2 px-5')}>
              Analyze a scene <ArrowRight className="size-4" aria-hidden />
            </Link>
            <Link href="/dashboard" className={cn(buttonVariants({ variant: 'outline', size: 'lg' }), 'h-11 gap-2 px-5')}>
              <PlayCircle className="size-4" aria-hidden /> View live dashboard
            </Link>
          </div>
          <dl className="mt-12 grid w-full max-w-lg grid-cols-3 gap-6 border-t border-border pt-6">
            {[
              { k: '94.2%', v: 'mAP@0.5 on urban set' },
              { k: '1.8s', v: 'Median scene latency' },
              { k: '40+', v: 'Hazard classes' },
            ].map((s) => (
              <div key={s.v}>
                <dt className="sr-only">{s.v}</dt>
                <dd className="text-2xl font-semibold tabular-nums">{s.k}</dd>
                <p className="mt-1 text-xs text-muted-foreground">{s.v}</p>
              </div>
            ))}
          </dl>
        </div>

        <HeroVisual />
      </div>
    </section>
  )
}
