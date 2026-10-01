import type { Metadata } from 'next'
import { PageHeader } from '@/components/dashboard/page-header'
import { SettingsForm } from '@/components/insights/settings-form'

export const metadata: Metadata = { title: 'Settings' }

export default function SettingsPage() {
  return (
    <>
      <PageHeader title="Settings" description="Workspace profile, model thresholds, and notification preferences." />
      <SettingsForm />
    </>
  )
}
