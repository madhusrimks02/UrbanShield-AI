import { Check, X } from 'lucide-react'

const problems = [
  'Manual street audits cover a fraction of the network and go stale within weeks.',
  'Accessibility barriers like blocked ramps are rarely logged until someone complains.',
  'Risk decisions rely on incident data — reacting after people are already hurt.',
]

const solutions = [
  'Continuous analysis of any image or video feed, from dashcams to CCTV and field photos.',
  'Dedicated accessibility models flag obstructions, missing ramps, and unsafe paths.',
  'Explainable, proactive risk scoring that tells teams what to fix first and why.',
]

export function ProblemSolution() {
  return (
    <section id="platform" className="mx-auto max-w-7xl scroll-mt-20 px-4 py-24 md:px-6">
      <div className="max-w-2xl">
        <p className="font-mono text-xs uppercase tracking-widest text-primary">The challenge</p>
        <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight md:text-4xl">
          Cities can&apos;t fix the hazards they can&apos;t see.
        </h2>
        <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
          Urban environments change daily. UrbanShield turns the imagery cities already capture into a living map of safety and
          accessibility risk.
        </p>
      </div>

      <div className="mt-12 grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-border bg-card/40 p-6 md:p-8">
          <h3 className="text-sm font-medium text-muted-foreground">Today</h3>
          <ul className="mt-5 flex flex-col gap-4">
            {problems.map((p) => (
              <li key={p} className="flex gap-3 text-sm leading-relaxed">
                <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-critical/15 text-critical">
                  <X className="size-3" aria-hidden />
                </span>
                {p}
              </li>
            ))}
          </ul>
        </div>
        <div className="relative overflow-hidden rounded-2xl border border-primary/25 bg-gradient-to-br from-primary/10 via-card/60 to-card/40 p-6 md:p-8">
          <h3 className="text-sm font-medium text-primary">With UrbanShield AI</h3>
          <ul className="mt-5 flex flex-col gap-4">
            {solutions.map((s) => (
              <li key={s} className="flex gap-3 text-sm leading-relaxed">
                <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary">
                  <Check className="size-3" aria-hidden />
                </span>
                {s}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
