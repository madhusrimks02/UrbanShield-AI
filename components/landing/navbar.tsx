import Link from 'next/link'
import { buttonVariants } from '@/components/ui/button'
import { Logo } from '@/components/shared/logo'
import { cn } from '@/lib/utils'

const links = [
  { href: '#platform', label: 'Platform' },
  { href: '#pipeline', label: 'How it works' },
  { href: '#capabilities', label: 'Capabilities' },
  { href: '#technology', label: 'Technology' },
]

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/70 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 md:px-6">
        <Logo />
        <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-sm text-muted-foreground transition-colors hover:text-foreground">
              {l.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Link href="/login" className={cn(buttonVariants({ variant: 'ghost', size: 'sm' }), 'hidden sm:inline-flex')}>
            Sign in
          </Link>
          <Link href="/dashboard" className={buttonVariants({ size: 'sm' })}>
            Launch demo
          </Link>
        </div>
      </div>
    </header>
  )
}
