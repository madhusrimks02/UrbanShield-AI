import type { Metadata } from 'next'
import { PageHeader } from '@/components/dashboard/page-header'
import { SceneWorkspace } from '@/components/analysis/scene-workspace'

export const metadata: Metadata = { title: 'Scene Analysis' }

export default function ScenePage() {
  return (
    <>
      <PageHeader
        title="Scene Analysis"
        description="Upload a street-level image to detect hazards, accessibility barriers, and get explainable risk scores."
      />
      <SceneWorkspace />
    </>
  )
}
