'use client'

import * as React from 'react'
import Link from 'next/link'
import { ChevronDown, Menu, X } from 'lucide-react'
import { Logo } from './logo'
import { Button } from '@/components/ui/button'
import { primaryNav, type NavItem } from '@/lib/nav'
import { cn } from '@/lib/utils'

export function SiteNav() {
  const [open, setOpen] = React.useState(false)
  const [scrolled, setScrolled] = React.useState(false)

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={cn(
        'sticky top-0 z-50 w-full transition-colors',
        scrolled
          ? 'border-b border-graphite-200 bg-white/90 backdrop-blur shadow-[0_1px_0_0_rgba(201,162,39,0.15)]'
          : 'bg-white',
      )}
    >
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Logo />

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {primaryNav.map((item) => (
            <DesktopNavItem key={item.href} item={item} />
          ))}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <Button asChild variant="ghost" size="sm">
            <Link href="/contact">Contact</Link>
          </Button>
          <Button asChild variant="primary" size="sm">
            <Link href="/contact#book">Book a 30-min call</Link>
          </Button>
        </div>

        <button
          type="button"
          aria-label="Open menu"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-md text-navy-700 ring-focus lg:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-graphite-200 bg-white lg:hidden">
          <div className="mx-auto max-h-[80vh] max-w-7xl overflow-y-auto px-4 py-4">
            {primaryNav.map((item) => (
              <MobileNavItem
                key={item.href}
                item={item}
                onNavigate={() => setOpen(false)}
              />
            ))}
            <div className="mt-4 flex flex-col gap-2">
              <Button asChild variant="outline" size="md">
                <Link href="/contact" onClick={() => setOpen(false)}>
                  Contact
                </Link>
              </Button>
              <Button asChild variant="primary" size="md">
                <Link href="/contact#book" onClick={() => setOpen(false)}>
                  Book a 30-min call
                </Link>
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}

function DesktopNavItem({ item }: { item: NavItem }) {
  const [open, setOpen] = React.useState(false)
  const hasChildren = Boolean(item.children?.length)

  if (!hasChildren) {
    return (
      <Link
        href={item.href}
        className="rounded-md px-3 py-2 text-sm font-medium text-graphite-700 hover:text-navy-900 ring-focus"
      >
        {item.label}
      </Link>
    )
  }

  return (
    <div
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        className="inline-flex items-center gap-1 rounded-md px-3 py-2 text-sm font-medium text-graphite-700 hover:text-navy-900 ring-focus"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
      >
        {item.label}
        <ChevronDown className="h-3.5 w-3.5" />
      </button>
      {open && (
        <div className="absolute left-0 top-full w-[360px] pt-2">
          <div className="rounded-xl border border-graphite-200 bg-white p-2 shadow-card-lg">
            {item.children!.map((child) => (
              <Link
                key={child.href}
                href={child.href}
                className="flex flex-col rounded-md px-3 py-2.5 text-sm hover:bg-navy-50"
              >
                <span className="font-medium text-navy-900">{child.label}</span>
                {child.description && (
                  <span className="text-xs text-graphite-500">
                    {child.description}
                  </span>
                )}
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

function MobileNavItem({
  item,
  onNavigate,
}: {
  item: NavItem
  onNavigate: () => void
}) {
  const [open, setOpen] = React.useState(false)
  const hasChildren = Boolean(item.children?.length)

  return (
    <div className="border-b border-graphite-100 last:border-0">
      <div className="flex items-center justify-between">
        <Link
          href={item.href}
          onClick={onNavigate}
          className="flex-1 py-3 text-base font-medium text-navy-900"
        >
          {item.label}
        </Link>
        {hasChildren && (
          <button
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-label={`Toggle ${item.label}`}
            className="p-2 text-graphite-500"
          >
            <ChevronDown
              className={cn('h-4 w-4 transition', open && 'rotate-180')}
            />
          </button>
        )}
      </div>
      {hasChildren && open && (
        <div className="pb-3 pl-2">
          {item.children!.map((c) => (
            <Link
              key={c.href}
              href={c.href}
              onClick={onNavigate}
              className="block py-2 pl-2 text-sm text-graphite-700 hover:text-navy-900"
            >
              {c.label}
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
