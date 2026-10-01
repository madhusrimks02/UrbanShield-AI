import Link from 'next/link'
import { ShieldHalf } from 'lucide-react'
import { cn } from '@/lib/utils'

export function Logo({ href = '/', className }: { href?: string; className?: string }) {
  return (
    <Link href={href} className={cn('flex items-center gap-2.5 font-semibold tracking-tight', className)}>
      <span className="flex size-8 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-chart-2 text-primary-foreground shadow-[0_0_24px_-6px_var(--color-primary)]">
        <ShieldHalf className="size-4.5" aria-hidden />
      </span>
      <span className="text-[15px]">
        UrbanShield <span className="text-primary">AI</span>
      </span>
    </Link>
  )
}
