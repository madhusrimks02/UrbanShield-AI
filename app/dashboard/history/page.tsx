import type { Metadata } from 'next'
import { PageHeader } from '@/components/dashboard/page-header'
import { HistoryTable } from '@/components/insights/history-table'

export const metadata: Metadata = { title: 'History' }

export default function HistoryPage() {
  return (
    <>
      <PageHeader title="Analysis History" description="Every image and video analysis run in this workspace." />
      <HistoryTable />
    </>
  )
}
