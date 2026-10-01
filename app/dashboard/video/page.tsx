import type { Metadata } from 'next'
import { PageHeader } from '@/components/dashboard/page-header'
import { VideoWorkspace } from '@/components/analysis/video-workspace'

export const metadata: Metadata = { title: 'Video Analysis' }

export default function VideoPage() {
  return (
    <>
      <PageHeader
        title="Video Analysis"
        description="Analyze dashcam or CCTV footage frame by frame to surface near-misses, conflicts, and recurring hazards."
      />
      <VideoWorkspace />
    </>
  )
}
