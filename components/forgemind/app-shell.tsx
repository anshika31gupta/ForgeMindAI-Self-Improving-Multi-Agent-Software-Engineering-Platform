'use client'

import { useState } from 'react'
import type { ReactNode } from 'react'
import { Sidebar } from './sidebar'
import { Topbar } from './topbar'
import type { Crumb } from './topbar'

interface AppShellProps {
  breadcrumbs: Crumb[]
  searchPlaceholder?: string
  showSearch?: boolean
  children: ReactNode
}

export function AppShell({ breadcrumbs, searchPlaceholder, showSearch, children }: AppShellProps) {
  const [navOpen, setNavOpen] = useState(false)

  return (
    <div className="min-h-screen bg-background">
      <Sidebar open={navOpen} onNavigate={() => setNavOpen(false)} />

      {/* Mobile overlay */}
      {navOpen && (
        <button
          type="button"
          aria-label="Close navigation"
          onClick={() => setNavOpen(false)}
          className="fixed inset-0 z-40 bg-obsidian-deep/60 backdrop-blur-sm lg:hidden"
        />
      )}

      <Topbar
        breadcrumbs={breadcrumbs}
        searchPlaceholder={searchPlaceholder}
        showSearch={showSearch}
        onMenuClick={() => setNavOpen(true)}
      />

      <main className="pt-14 lg:ml-64">{children}</main>
    </div>
  )
}
