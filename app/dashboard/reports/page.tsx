import type { Metadata } from 'next'
import { PageHeader } from '@/components/dashboard/page-header'
import { ReportBuilder } from '@/components/insights/report-builder'

export const metadata: Metadata = { title: 'Reports' }

export default function ReportsPage() {
  return (
    <>
      <PageHeader title="Reports" description="Generate shareable safety and accessibility reports for planners, councils, and contractors." />
      <ReportBuilder />
    </>
  )
}
