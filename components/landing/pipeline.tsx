import { Upload, ScanSearch, Network, Gauge, FileText } from 'lucide-react'

const steps = [
  { icon: Upload, title: 'Ingest', body: 'Upload images or video from CCTV, dashcams, drones, or field surveys.' },
  { icon: ScanSearch, title: 'Detect', body: 'Object detection locates pedestrians, vehicles, obstacles, and surface defects.' },
  { icon: Network, title: 'Understand', body: 'Scene context models relate objects to paths, crossings, and traffic flow.' },
  { icon: Gauge, title: 'Score', body: 'Safety and accessibility risk scored per finding and per scene, with confidence.' },
  { icon: FileText, title: 'Explain', body: 'Plain-language explanations and mitigations, exportable as reports.' },
]

export function Pipeline() {
  return (
    <section id="pipeline" className="scroll-mt-20 border-y border-border bg-card/30">
      <div className="mx-auto max-w-7xl px-4 py-24 md:px-6">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-widest text-primary">How it works</p>
          <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight md:text-4xl">From raw pixels to prioritized action.</h2>
        </div>
        <ol className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {steps.map((s, i) => (
            <li key={s.title} className="relative rounded-2xl border border-border bg-background/60 p-5">
              <div className="flex items-center justify-between">
                <span className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary ring-1 ring-primary/20">
                  <s.icon className="size-5" aria-hidden />
                </span>
                <span className="font-mono text-xs text-muted-foreground">0{i + 1}</span>
              </div>
              <h3 className="mt-5 font-medium">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
