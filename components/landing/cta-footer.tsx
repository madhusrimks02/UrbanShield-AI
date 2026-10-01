import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { buttonVariants } from '@/components/ui/button'
import { Logo } from '@/components/shared/logo'
import { cn } from '@/lib/utils'

export function CallToAction() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-24 md:px-6">
      <div className="relative overflow-hidden rounded-3xl border border-primary/25 bg-gradient-to-br from-primary/15 via-card to-chart-2/15 px-6 py-16 text-center md:px-12">
        <div className="grid-bg pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse,black,transparent_70%)]" aria-hidden />
        <div className="relative mx-auto max-w-2xl">
          <h2 className="text-balance text-3xl font-semibold tracking-tight md:text-4xl">Start mapping risk in your city today.</h2>
          <p className="mt-4 text-pretty text-muted-foreground">
            Upload a street photo and get an explainable safety and accessibility report in seconds.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/register" className={cn(buttonVariants({ size: 'lg' }), 'h-11 gap-2 px-5')}>
              Create free account <ArrowRight className="size-4" aria-hidden />
            </Link>
            <Link href="/dashboard/scene" className={cn(buttonVariants({ variant: 'outline', size: 'lg' }), 'h-11 px-5')}>
              Try the analyzer
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 py-10 md:flex-row md:items-center md:px-6">
        <Logo />
        <p className="text-sm text-muted-foreground">
          Built for urban planners, transport authorities, and accessibility advocates.
        </p>
        <p className="font-mono text-xs text-muted-foreground">© 2026 UrbanShield AI</p>
      </div>
    </footer>
  )
}
