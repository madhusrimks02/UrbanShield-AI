import Image from 'next/image'
import { Logo } from '@/components/shared/logo'

export function AuthShell({
  title,
  subtitle,
  children,
}: {
  title: string
  subtitle: string
  children: React.ReactNode
}) {
  return (
    <div className="grid min-h-dvh lg:grid-cols-2">
      <main className="flex flex-col px-6 py-8 md:px-12">
        <Logo />
        <div className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center py-12">
          <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
          <p className="mt-2 text-sm text-muted-foreground">{subtitle}</p>
          <div className="mt-8">{children}</div>
        </div>
      </main>
      <aside className="relative hidden overflow-hidden border-l border-border lg:block">
        <Image src="/images/night-crossing.png" alt="" fill priority className="object-cover" sizes="50vw" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-background/10" />
        <div className="absolute inset-x-10 bottom-10">
          <blockquote className="glass max-w-md rounded-2xl p-6">
            <p className="text-pretty leading-relaxed">
              &ldquo;UrbanShield flagged 140 blocked curb ramps in our first month — issues our manual audits had missed for years.&rdquo;
            </p>
            <footer className="mt-4 text-sm text-muted-foreground">Head of Mobility Planning, Metro Transit Authority</footer>
          </blockquote>
        </div>
      </aside>
    </div>
  )
}
