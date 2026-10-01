'use client'

import Image from 'next/image'
import { useState } from 'react'
import { RotateCcw, ScanSearch } from 'lucide-react'
import { analyzeScene } from '@/lib/api'
import { sampleScenes } from '@/lib/mock-data'
import type { SceneAnalysisResult } from '@/lib/types'
import { Button } from '@/components/ui/button'
import { Panel } from '@/components/dashboard/page-header'
import { Dropzone } from './dropzone'
import { ProcessingSteps } from './processing-steps'
import { SceneResults } from './scene-results'

type Pending = { previewUrl: string; name: string; input: Parameters<typeof analyzeScene>[0] }

const steps = [
  'Preprocessing image',
  'Running object detection',
  'Segmenting walkable surfaces',
  'Scoring hazards & accessibility',
  'Generating explanations',
]

export function SceneWorkspace() {
  const [pending, setPending] = useState<Pending | null>(null)
  const [status, setStatus] = useState<'idle' | 'analyzing' | 'done' | 'error'>('idle')
  const [result, setResult] = useState<SceneAnalysisResult | null>(null)
  const [error, setError] = useState<string | null>(null)

  function selectFile(file: File) {
    if (!file.type.startsWith('image/')) {
      setError('Please upload a JPG, PNG, or WebP image.')
      return
    }
    setError(null)
    const previewUrl = URL.createObjectURL(file)
    setPending({ previewUrl, name: file.name, input: { file, previewUrl } })
  }

  async function run(target: Pending) {
    setPending(target)
    setStatus('analyzing')
    setError(null)
    try {
      setResult(await analyzeScene(target.input))
      setStatus('done')
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Analysis failed')
      setStatus('error')
    }
  }

  function reset() {
    setPending(null)
    setResult(null)
    setStatus('idle')
  }

  if (status === 'done' && result) {
    return (
      <div className="flex flex-col gap-4">
        <div className="flex justify-end">
          <Button variant="outline" size="sm" onClick={reset}>
            <RotateCcw className="size-4" aria-hidden /> New analysis
          </Button>
        </div>
        <SceneResults result={result} />
      </div>
    )
  }

  return (
    <div className="grid gap-6 lg:grid-cols-5">
      <div className="flex flex-col gap-6 lg:col-span-3">
        {pending ? (
          <Panel title={pending.name} description={status === 'analyzing' ? 'Analyzing…' : 'Ready to analyze'}>
            <div className="relative overflow-hidden rounded-xl bg-muted">
              {/* eslint-disable-next-line @next/next/no-img-element -- blob: preview */}
              <img src={pending.previewUrl} alt="Selected scene preview" className="block h-auto w-full" />
              {status === 'analyzing' && (
                <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
                  <div className="grid-bg absolute inset-0 opacity-60" />
                  <div className="animate-scan h-full w-full bg-gradient-to-b from-transparent via-primary/30 to-transparent" />
                </div>
              )}
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              <Button onClick={() => run(pending)} disabled={status === 'analyzing'}>
                <ScanSearch className="size-4" aria-hidden />
                {status === 'analyzing' ? 'Analyzing…' : 'Run analysis'}
              </Button>
              <Button variant="ghost" onClick={reset} disabled={status === 'analyzing'}>
                Change image
              </Button>
            </div>
          </Panel>
        ) : (
          <Dropzone accept="image/*" hint="JPG, PNG or WebP · up to 20 MB · street-level imagery works best" onFile={selectFile} />
        )}
        {error && (
          <p role="alert" className="rounded-lg border border-critical/30 bg-critical/10 px-4 py-3 text-sm text-critical">
            {error}
          </p>
        )}
      </div>

      <div className="flex flex-col gap-6 lg:col-span-2">
        {status === 'analyzing' ? (
          <Panel title="Inference pipeline" description="us-vision-2.4 on GPU">
            <ProcessingSteps steps={steps} intervalMs={450} />
          </Panel>
        ) : (
          <Panel title="Try a sample scene" description="Run the model on curated street imagery">
            <ul className="flex flex-col gap-3">
              {sampleScenes.map((s) => (
                <li key={s.id}>
                  <button
                    type="button"
                    onClick={() => run({ previewUrl: s.imageUrl, name: s.name, input: { sampleId: s.id } })}
                    className="group flex w-full items-center gap-3 rounded-xl border border-border p-2 text-left transition-colors hover:border-primary/50 hover:bg-accent/40"
                  >
                    <span className="relative h-14 w-24 shrink-0 overflow-hidden rounded-lg">
                      <Image src={s.imageUrl} alt="" fill sizes="96px" className="object-cover transition-transform group-hover:scale-105" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-medium">{s.name}</span>
                      <span className="text-xs text-muted-foreground">Click to analyze</span>
                    </span>
                    <ScanSearch className="mr-2 size-4 text-muted-foreground group-hover:text-primary" aria-hidden />
                  </button>
                </li>
              ))}
            </ul>
          </Panel>
        )}
        <Panel title="What the model detects">
          <ul className="grid grid-cols-2 gap-2 text-sm text-muted-foreground">
            {['Pedestrians & cyclists', 'Vehicles & conflicts', 'Obstacles & barriers', 'Road surface defects', 'Curb ramps & crossings', 'Lighting & visibility'].map(
              (i) => (
                <li key={i} className="flex items-center gap-2">
                  <span className="size-1.5 rounded-full bg-primary" aria-hidden />
                  {i}
                </li>
              ),
            )}
          </ul>
        </Panel>
      </div>
    </div>
  )
}
