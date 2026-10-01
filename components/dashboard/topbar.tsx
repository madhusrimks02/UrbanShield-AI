'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Bell, Menu, Plus, Search } from 'lucide-react'
import { Button, buttonVariants } from '@/components/ui/button'
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { cn } from '@/lib/utils'
import { SidebarNav } from './sidebar'

export function Topbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 flex h-16 items-center gap-3 border-b border-border bg-background/75 px-4 backdrop-blur-xl md:px-6">
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger render={<Button variant="ghost" size="icon" className="lg:hidden" aria-label="Open navigation" />}>
          <Menu className="size-5" />
        </SheetTrigger>
        <SheetContent side="left" className="w-72 bg-sidebar p-0" showCloseButton={false}>
          <SheetTitle className="sr-only">Navigation</SheetTitle>
          <SidebarNav onNavigate={() => setOpen(false)} />
        </SheetContent>
      </Sheet>

      <div className="relative hidden max-w-md flex-1 md:block">
        <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
        <label htmlFor="global-search" className="sr-only">
          Search analyses
        </label>
        <input
          id="global-search"
          type="search"
          placeholder="Search scenes, locations, findings…"
          className="h-9 w-full rounded-lg border border-input bg-card/50 pl-9 pr-12 text-sm outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/30"
        />
        <kbd className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 rounded border border-border px-1.5 font-mono text-[10px] text-muted-foreground">
          /
        </kbd>
      </div>

      <div className="ml-auto flex items-center gap-2">
        <Link href="/dashboard/scene" className={cn(buttonVariants({ size: 'sm' }), 'gap-1.5')}>
          <Plus className="size-4" aria-hidden /> <span className="hidden sm:inline">New analysis</span>
        </Link>
        <Button variant="ghost" size="icon" aria-label="Notifications, 3 unread" className="relative">
          <Bell className="size-4" />
          <span className="absolute right-2 top-2 size-1.5 rounded-full bg-critical" aria-hidden />
        </Button>
        <Avatar className="size-8">
          <AvatarFallback className="bg-primary/15 text-xs text-primary">AR</AvatarFallback>
        </Avatar>
      </div>
    </header>
  )
}
