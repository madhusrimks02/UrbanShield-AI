import Image from 'next/image'
import { Accessibility, Car, Construction, Eye, Footprints, MoonStar } from 'lucide-react'

const caps = [
  { icon: Footprints, title: 'Pedestrian risk', body: 'Crowd density, crossing behavior, and conflict zones with turning vehicles.' },
  { icon: Accessibility, title: 'Accessibility barriers', body: 'Missing curb ramps, blocked paths, and clear-width violations.' },
  { icon: Construction, title: 'Obstacles & works', body: 'Barriers, cones, scaffolding, and closures without safe detours.' },
  { icon: Car, title: 'Vehicle conflicts', body: 'Illegal parking, blocked bike lanes, and sightline obstructions.' },
  { icon: Eye, title: 'Surface hazards', body: 'Potholes, cracked paving, debris, and pooled water.' },
  { icon: MoonStar, title: 'Low-light analysis', body: 'Robust detection at night with lighting adequacy estimates.' },
]

export function Capabilities() {
  return (
    <section id="capabilities" className="mx-auto max-w-7xl scroll-mt-20 px-4 py-24 md:px-6">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:items-center">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-primary">Capabilities</p>
          <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight md:text-4xl">
            Purpose-built models for the street level.
          </h2>
          <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
            Trained on diverse urban scenes across lighting, weather, and infrastructure styles — with accessibility treated as a
            first-class objective, not an afterthought.
          </p>
          <div className="relative mt-8 overflow-hidden rounded-2xl border border-border">
            <Image
              src="/images/sidewalk-scene.png"
              alt="Wheelchair user blocked by scooters and bins on a cracked sidewalk"
              width={1376}
              height={768}
              className="h-auto w-full"
            />
            <div className="absolute inset-x-3 bottom-3 glass rounded-lg px-3 py-2 text-xs">
              <span className="font-medium text-critical">Critical</span>
              <span className="text-muted-foreground"> · No curb ramp + obstructed clear path detected</span>
            </div>
          </div>
        </div>

        <ul className="grid gap-4 sm:grid-cols-2">
          {caps.map((c) => (
            <li key={c.title} className="group rounded-2xl border border-border bg-card/40 p-5 transition-colors hover:border-primary/30 hover:bg-card/70">
              <c.icon className="size-5 text-primary" aria-hidden />
              <h3 className="mt-4 font-medium">{c.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{c.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
