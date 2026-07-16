'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { Icon } from './icon'

interface NavItem {
  label: string
  icon: string
  href: string
}

const mainNav: NavItem[] = [
  { label: 'Dashboard', icon: 'dashboard', href: '/' },
  { label: 'Projects', icon: 'folder_open', href: '/projects' },
  { label: 'Tasks', icon: 'assignment', href: '/tasks' },
  { label: 'Agents', icon: 'smart_toy', href: '/agents' },
  { label: 'Workflow', icon: 'account_tree', href: '/workflow' },
  { label: 'Execution Timeline', icon: 'timeline', href: '/timeline' },
  { label: 'Logs', icon: 'terminal', href: '/logs' },
  { label: 'Memory', icon: 'memory', href: '/memory' },
]

const integrationsNav: NavItem[] = [
  { label: 'Slack', icon: 'forum', href: '/slack' },
  { label: 'GitHub', icon: 'terminal', href: '/github' },
]

interface SidebarProps {
  /** When true (mobile drawer open) the sidebar slides into view. */
  open?: boolean
  onNavigate?: () => void
}

export function Sidebar({ open = false, onNavigate }: SidebarProps) {
  const pathname = usePathname()

  return (
    <aside
      className={cn(
        'fixed left-0 top-0 z-50 flex h-screen w-64 flex-col border-r border-slate-border bg-surface transition-transform duration-300 lg:translate-x-0',
        open ? 'translate-x-0' : '-translate-x-full',
      )}
    >
      {/* Brand */}
      <div className="flex flex-col gap-xs px-lg pb-md pt-lg">
        <span className="font-display-lg text-display-lg font-bold leading-tight text-primary">ForgeMind AI</span>
        <span className="font-label-caps text-label-caps uppercase tracking-widest text-on-surface-variant">
          Engineering Protocol
        </span>
      </div>

      {/* Nav */}
      <nav className="custom-scrollbar flex-1 space-y-1 overflow-y-auto px-sm py-md">
        {mainNav.map((item) => {
          const active = pathname === item.href
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onNavigate}
              className={cn(
                'group flex items-center gap-3 rounded px-md py-sm font-body-base transition-colors duration-150',
                active
                  ? 'border-r-2 border-primary bg-surface-variant/40 font-bold text-primary'
                  : 'text-on-surface-variant hover:bg-surface-variant hover:text-on-surface',
              )}
              aria-current={active ? 'page' : undefined}
            >
              <Icon name={item.icon} className="text-[20px]" />
              <span className="font-body-base">{item.label}</span>
            </Link>
          )
        })}

        <div className="mt-xl mb-sm px-md text-[10px] font-bold uppercase tracking-widest text-outline">
          Integrations
        </div>

        {integrationsNav.map((item) => {
          const active = pathname === item.href
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onNavigate}
              className={cn(
                'group flex items-center gap-3 rounded px-md py-sm font-body-base transition-colors duration-150',
                active
                  ? 'border-r-2 border-primary bg-surface-variant/40 font-bold text-primary'
                  : 'text-on-surface-variant hover:bg-surface-variant hover:text-on-surface',
              )}
            >
              <Icon name={item.icon} className="text-[20px]" />
              <span className="font-body-base">{item.label}</span>
            </Link>
          )
        })}
      </nav>

      {/* Deploy CTA */}
      <div className="border-t border-slate-border p-md">
        <button
          type="button"
          className="flex w-full items-center justify-center gap-2 rounded bg-primary py-sm font-bold text-on-primary transition-transform active:scale-[0.98]"
        >
          <Icon name="rocket_launch" className="text-[18px]" />
          Deploy Agent
        </button>
      </div>
    </aside>
  )
}
