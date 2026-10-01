'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  Accessibility,
  FileBarChart,
  History,
  LayoutDashboard,
  ScanSearch,
  Settings,
  ShieldAlert,
  Video,
} from 'lucide-react'
import { Logo } from '@/components/shared/logo'
import { cn } from '@/lib/utils'

export const navGroups = [
  {
    label: 'Analyze',
    items: [
      { href: '/dashboard', label: 'Overview', icon: LayoutDashboard },
      { href: '/dashboard/scene', label: 'Scene Analysis', icon: ScanSearch },
      { href: '/dashboard/video', label: 'Video Analysis', icon: Video },
    ],
  },
  {
    label: 'Insights',
    items: [
      { href: '/dashboard/safety', label: 'Safety Insights', icon: ShieldAlert },
      { href: '/dashboard/accessibility', label: 'Accessibility', icon: Accessibility },
      { href: '/dashboard/reports', label: 'Reports', icon: FileBarChart },
      { href: '/dashboard/history', label: 'History', icon: History },
    ],
  },
]

export function SidebarNav({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname()
  const isActive = (href: string) => (href === '/dashboard' ? pathname === href : pathname.startsWith(href))

  return (
    <div className="flex h-full flex-col">
      <div className="flex h-16 items-center px-5">
        <Logo href="/" />
      </div>
      <nav aria-label="Dashboard" className="flex-1 overflow-y-auto px-3 py-2">
        {navGroups.map((g) => (
          <div key={g.label} className="mb-6">
            <p className="px-3 pb-2 font-mono text-[10px] uppercase tracking-widest text-muted-foreground/70">{g.label}</p>
            <ul className="flex flex-col gap-0.5">
              {g.items.map((item) => {
                const active = isActive(item.href)
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={onNavigate}
                      aria-current={active ? 'page' : undefined}
                      className={cn(
                        'relative flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors',
                        active
                          ? 'bg-sidebar-accent text-sidebar-accent-foreground'
                          : 'text-muted-foreground hover:bg-sidebar-accent/50 hover:text-foreground',
                      )}
                    >
                      {active && <span className="absolute inset-y-2 left-0 w-0.5 rounded-full bg-primary" aria-hidden />}
                      <item.icon className={cn('size-4', active && 'text-primary')} aria-hidden />
                      {item.label}
                    </Link>
                  </li>
                )
              })}
            </ul>
          </div>
        ))}
      </nav>
      <div className="border-t border-sidebar-border p-3">
        <Link
          href="/dashboard/settings"
          onClick={onNavigate}
          aria-current={pathname.startsWith('/dashboard/settings') ? 'page' : undefined}
          className={cn(
            'flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors',
            pathname.startsWith('/dashboard/settings')
              ? 'bg-sidebar-accent text-sidebar-accent-foreground'
              : 'text-muted-foreground hover:bg-sidebar-accent/50 hover:text-foreground',
          )}
        >
          <Settings className="size-4" aria-hidden />
          Settings
        </Link>
        <div className="mt-3 rounded-lg border border-sidebar-border bg-background/40 p-3">
          <div className="flex items-center gap-2 text-xs">
            <span className="size-2 rounded-full bg-low shadow-[0_0_8px_var(--color-low)]" aria-hidden />
            <span className="font-medium">Inference online</span>
          </div>
          <p className="mt-1 font-mono text-[10px] text-muted-foreground">us-vision-2.4 · GPU A10G</p>
        </div>
      </div>
    </div>
  )
}

export function Sidebar() {
  return (
    <aside className="sticky top-0 hidden h-dvh w-64 shrink-0 border-r border-sidebar-border bg-sidebar lg:block">
      <SidebarNav />
    </aside>
  )
}
