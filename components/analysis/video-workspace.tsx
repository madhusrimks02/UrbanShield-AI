'use client'

import { useRef, useState } from 'react'
import { Clock, Film, PlayCircle, RotateCcw } from 'lucide-react'
import { analyzeVideo } from '@/lib/api'
import { videoAnalysis } from '@/lib/mock-data'
import type { VideoAnalysisResult } from '@/lib/types'
import { Panel } from '@/components/dashboard/page-header'
import { RiskBadge, ScoreRing, riskBorder } from '@/components/shared/risk'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { cn } from '@/lib/utils'
import { Dropzone } from './dropzone'
import { RiskTimeline } from './risk-timeline'

const fmt = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`

export function VideoWorkspace() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [videoUrl, setVideoUrl] = useState<string | null>(null)
  const [progress, setProgress] = useState<number | null>(null)
  const [result, setResult] = useState<VideoAnalysisResult | null>(null)
  const [time, setTime] = useState(0)
  const [error, setError] = useState<string | null>(null)

  async function start(file: File | null) {
    if (file && !file.type.startsWith('video/')) {
      setError('Please upload an MP4, MOV, or WebM video.')
      return
    }
    setError(null)
    setVideoUrl(file ? URL.createObjectURL(file) : null)
    setProgress(0)
    const tick = setInterval(() => setProgress((p) => (p === null ? p : Math.min(p + 7, 96))), 120)
    try {
      const res = file ? await analyzeVideo(file) : videoAnalysis
      await new Promise((r) => setTimeout(r, 1600))
      setResult(res)
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Analysis failed')
    } finally {
      clearInterval(tick)
      setProgress(null)
    }
  }

  function seek(t: number) {
    setTime(t)
    if (videoRef.current) {
      videoRef.current.currentTime = Math.min(t, videoRef.current.duration || t)
      videoRef.current.play().catch(() => {})
    }
  }

  function reset() {
    setResult(null)
    setVideoUrl(null)
    setTime(0)
  }

  if (!result) {
    return (
      <div className="grid gap-6 lg:grid-cols-5">
        <div className="flex flex-col gap-4 lg:col-span-3">
          {progress !== null ? (
            <Panel title="Processing video" description="Sampling frames and tracking objects across time">
              <Progress value={progress} aria-label="Video analysis progress" />
              <div className="mt-3 flex justify-between font-mono text-xs text-muted-foreground">
                <span>Frame {Math.round((progress / 100) * 2760)} / 2760</span>
                <span>{progress}%</span>
              </div>
            </Panel>
          ) : (
            <Dropzone accept="video/*" hint="MP4, MOV or WebM · up to 2 GB · dashcam or fixed CCTV" onFile={start} />
          )}
          {error && (
            <p role="alert" className="rounded-lg border border-critical/30 bg-critical/10 px-4 py-3 text-sm text-critical">
              {error}
            </p>
          )}
        </div>
        <Panel title="No footage handy?" description="Explore a completed corridor analysis" className="lg:col-span-2">
          <div className="flex items-center gap-3 rounded-xl border border-border bg-background/40 p-3">
            <span className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <Film className="size-5" aria-hidden />
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium">{videoAnalysis.fileName}</p>
              <p className="text-xs text-muted-foreground">
                {fmt(videoAnalysis.durationSec)} · {videoAnalysis.fps} fps
              </p>
            </div>
          </div>
          <Button className="mt-4 w-full" onClick={() => start(null)} disabled={progress !== null}>
            <PlayCircle className="size-4" aria-hidden /> Load sample analysis
          </Button>
        </Panel>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <RiskBadge level={result.overallRisk} />
          <span className="font-mono text-xs text-muted-foreground">
            {result.id} · {result.fileName} · {result.framesAnalyzed.toLocaleString()} frames
          </span>
        </div>
        <Button variant="outline" size="sm" onClick={reset}>
          <RotateCcw className="size-4" aria-hidden /> New video
        </Button>
      </div>

      <div className="grid gap-6 xl:grid-cols-5">
        <Panel className="xl:col-span-3" title="Footage">
          {videoUrl ? (
            <video
              ref={videoRef}
              src={videoUrl}
              controls
              onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
              className="aspect-video w-full rounded-xl bg-black"
            />
          ) : (
            <div className="relative aspect-video overflow-hidden rounded-xl bg-muted">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/street-scene.png" alt="Sample corridor footage frame" className="size-full object-cover" />
              <div className="absolute inset-x-0 bottom-0 flex items-center gap-3 bg-gradient-to-t from-black/80 to-transparent px-4 pb-3 pt-10 font-mono text-xs text-white/90">
                <Clock className="size-3.5" aria-hidden />
                {fmt(time)} / {fmt(result.durationSec)}
                <span className="ml-auto rounded bg-white/15 px-1.5 py-0.5">Frame {Math.round(time * result.fps)}</span>
              </div>
            </div>
          )}
          <div className="mt-5">
            <p className="mb-2 text-xs font-medium text-muted-foreground">Risk over time</p>
            <RiskTimeline result={result} currentTime={time} />
          </div>
        </Panel>

        <div className="flex flex-col gap-6 xl:col-span-2">
          <Panel title="Video scores">
            <div className="grid grid-cols-2 gap-2">
              <ScoreRing value={result.safetyScore} label="Safety" size={88} />
              <ScoreRing value={result.accessibilityScore} label="Accessibility" size={88} />
            </div>
            <ul className="mt-5 flex flex-col gap-2 border-t border-border pt-4">
              {result.summary.map((s) => (
                <li key={s} className="flex gap-2 text-sm text-muted-foreground">
                  <span className="mt-2 size-1 shrink-0 rounded-full bg-primary" aria-hidden />
                  {s}
                </li>
              ))}
            </ul>
          </Panel>
        </div>
      </div>

      <Panel title="Frame-level findings" description="Click a finding to jump to that moment">
        <ul className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {result.findings.map((f) => {
            const active = Math.abs(time - f.timestamp) < 0.5
            return (
              <li key={f.frame}>
                <button
                  type="button"
                  onClick={() => seek(f.timestamp)}
                  aria-pressed={active}
                  className={cn(
                    'flex h-full w-full flex-col gap-2 rounded-xl border border-l-2 bg-background/40 p-4 text-left transition-colors hover:bg-accent/40',
                    riskBorder[f.risk],
                    active && 'ring-1 ring-primary',
                  )}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs tabular-nums">{fmt(f.timestamp)}</span>
                    <RiskBadge level={f.risk} />
                  </div>
                  <p className="font-medium leading-snug">{f.label}</p>
                  <p className="text-sm text-muted-foreground">{f.note}</p>
                  <p className="mt-auto font-mono text-[10px] text-muted-foreground">
                    Frame {f.frame} · {Math.round(f.confidence * 100)}% conf.
                  </p>
                </button>
              </li>
            )
          })}
        </ul>
      </Panel>
    </div>
  )
}
