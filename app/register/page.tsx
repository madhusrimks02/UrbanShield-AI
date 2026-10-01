import type { Metadata } from 'next'
import { AuthShell } from '@/components/auth/auth-shell'
import { AuthForm } from '@/components/auth/auth-form'

export const metadata: Metadata = { title: 'Create account' }

export default function RegisterPage() {
  return (
    <AuthShell title="Create your workspace" subtitle="Start analyzing street safety and accessibility in minutes.">
      <AuthForm mode="register" />
    </AuthShell>
  )
}
