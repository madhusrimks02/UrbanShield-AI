import { intersectionAnalysis, sceneLibrary, videoAnalysis } from './mock-data'
import type { SceneAnalysisResult, VideoAnalysisResult } from './types'

/**
 * Integration point for the Python inference service.
 * Set NEXT_PUBLIC_URBANSHIELD_API_URL to a FastAPI/Flask backend exposing:
 *   POST /v1/analyze/scene  (multipart: file)  -> SceneAnalysisResult
 *   POST /v1/analyze/video  (multipart: file)  -> VideoAnalysisResult
 * When unset, the UI runs against deterministic mock responses.
 */
const API_URL = process.env.NEXT_PUBLIC_URBANSHIELD_API_URL

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

async function postFile<T>(path: string, file: File): Promise<T> {
  const body = new FormData()
  body.append('file', file)
  const res = await fetch(`${API_URL}${path}`, { method: 'POST', body })
  if (!res.ok) throw new Error(`Analysis failed (${res.status})`)
  return res.json() as Promise<T>
}

export async function analyzeScene(
  input: { file: File; previewUrl: string } | { sampleId: string },
): Promise<SceneAnalysisResult> {
  if (API_URL && 'file' in input) return postFile('/v1/analyze/scene', input.file)

  await wait(2200)
  if ('sampleId' in input) return sceneLibrary[input.sampleId] ?? intersectionAnalysis
  return {
    ...intersectionAnalysis,
    id: `AN-${Math.floor(25000 + Math.random() * 999)}`,
    sceneName: input.file.name,
    imageUrl: input.previewUrl,
    analyzedAt: new Date().toISOString(),
  }
}

export async function analyzeVideo(file: File): Promise<VideoAnalysisResult> {
  if (API_URL) return postFile('/v1/analyze/video', file)
  await wait(300)
  return { ...videoAnalysis, fileName: file.name }
}
