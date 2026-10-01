const stack = [
  { layer: 'Detection', tech: 'YOLOv8-L', detail: 'Fine-tuned on 40+ urban hazard classes' },
  { layer: 'Segmentation', tech: 'SAM + DeepLabv3', detail: 'Walkable surface & clear-path estimation' },
  { layer: 'Scene reasoning', tech: 'Vision-language head', detail: 'Context-aware risk explanations' },
  { layer: 'Video', tech: 'ByteTrack', detail: 'Multi-object tracking & time-to-collision' },
  { layer: 'Serving', tech: 'FastAPI · ONNX Runtime', detail: 'GPU inference, REST API' },
  { layer: 'Interface', tech: 'Next.js · Recharts', detail: 'Real-time dashboards & reporting' },
]

export function Technology() {
  return (
    <section id="technology" className="scroll-mt-20 border-y border-border bg-card/30">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-24 md:px-6 lg:grid-cols-[1fr_1.4fr]">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-primary">Technology</p>
          <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight md:text-4xl">A transparent, modular vision stack.</h2>
          <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
            Every finding is traceable to its evidence: the bounding box, the model confidence, and the rule that produced the
            risk score. No black boxes for decisions that affect public space.
          </p>
        </div>
        <div className="overflow-hidden rounded-2xl border border-border bg-background/60">
          <table className="w-full text-left text-sm">
            <caption className="sr-only">UrbanShield AI technology stack</caption>
            <thead className="border-b border-border text-xs text-muted-foreground">
              <tr>
                <th scope="col" className="px-5 py-3 font-medium">Layer</th>
                <th scope="col" className="px-5 py-3 font-medium">Technology</th>
                <th scope="col" className="hidden px-5 py-3 font-medium sm:table-cell">Role</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {stack.map((s) => (
                <tr key={s.layer}>
                  <td className="px-5 py-3.5 text-muted-foreground">{s.layer}</td>
                  <td className="px-5 py-3.5 font-mono text-xs text-primary">{s.tech}</td>
                  <td className="hidden px-5 py-3.5 text-muted-foreground sm:table-cell">{s.detail}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}
