import { AppShell } from '@/components/forgemind/app-shell'
import { DataTable, type Column } from '@/components/forgemind/data-table'
import { Icon } from '@/components/forgemind/icon'
import { StatusBadge, type StatusVariant } from '@/components/forgemind/status-badge'

interface Project {
  id: string
  name: string
  icon: string
  iconWrapper: string
  iconColor: string
  health: number
  healthColor: string
  healthBar: string
  agents: string
  agentBreakdown: string
  tokens: string
  sparkline: string
  sparklineStroke: string
  sparklineDim?: boolean
  lastDeploy: string
  deployHash: string
  status: StatusVariant
  statusLabel: string
}

const projects: Project[] = [
  {
    id: 'p1',
    name: 'Neural Engine Core v4',
    icon: 'auto_awesome',
    iconWrapper: 'bg-indigo-900/40 border-primary/20',
    iconColor: 'text-primary',
    health: 88,
    healthColor: 'text-cyber-lime',
    healthBar: 'bg-cyber-lime',
    agents: '32 Agents',
    agentBreakdown: '8 Active | 24 Dormant',
    tokens: '1.2M tokens',
    sparkline: 'M0,25 L10,20 L20,28 L30,15 L40,18 L50,5 L60,12 L70,8 L80,22 L90,10 L100,15',
    sparklineStroke: 'stroke-primary',
    lastDeploy: '14m ago',
    deployHash: 'Deploy hash: 8f2d91a',
    status: 'running',
    statusLabel: 'Running',
  },
  {
    id: 'p2',
    name: 'Vector Sharding Protocol',
    icon: 'database',
    iconWrapper: 'bg-cyan-900/40 border-cyan-tech/20',
    iconColor: 'text-cyan-tech',
    health: 95,
    healthColor: 'text-cyan-tech',
    healthBar: 'bg-cyan-tech',
    agents: '12 Agents',
    agentBreakdown: '12 Active | 0 Dormant',
    tokens: '450k tokens',
    sparkline: 'M0,15 L10,14 L20,16 L30,12 L40,10 L50,8 L60,10 L70,12 L80,10 L90,8 L100,5',
    sparklineStroke: 'stroke-cyan-tech',
    lastDeploy: '2h 12m ago',
    deployHash: 'Deploy hash: a3c2f90',
    status: 'stabilizing',
    statusLabel: 'Stabilizing',
  },
  {
    id: 'p3',
    name: 'Autogen Refactoring',
    icon: 'terminal',
    iconWrapper: 'bg-error/10 border-error/20',
    iconColor: 'text-crimson-error',
    health: 42,
    healthColor: 'text-crimson-error',
    healthBar: 'bg-crimson-error',
    agents: '64 Agents',
    agentBreakdown: '2 Active | 62 Failed',
    tokens: '2.8M tokens',
    sparkline: 'M0,5 L10,25 L20,10 L30,28 L40,5 L50,25 L60,8 L70,22 L80,10 L90,28 L100,30',
    sparklineStroke: 'stroke-crimson-error',
    lastDeploy: '3d ago',
    deployHash: 'Deploy hash: e4b8c21',
    status: 'failed',
    statusLabel: 'Failed',
  },
  {
    id: 'p4',
    name: 'Research Sandbox Delta',
    icon: 'science',
    iconWrapper: 'bg-orange-900/40 border-tertiary/20',
    iconColor: 'text-tertiary',
    health: 70,
    healthColor: 'text-secondary-fixed-dim',
    healthBar: 'bg-secondary-fixed-dim',
    agents: '8 Agents',
    agentBreakdown: '0 Active | 8 Paused',
    tokens: '0 tokens',
    sparkline: '',
    sparklineStroke: 'stroke-on-surface-variant',
    sparklineDim: true,
    lastDeploy: '5d ago',
    deployHash: 'Deploy hash: d9f1e40',
    status: 'hibernated',
    statusLabel: 'Hibernated',
  },
]

const columns: Column<Project>[] = [
  {
    header: 'Project Name & Health',
    headerClassName: 'w-[350px]',
    cell: (p) => (
      <div className="flex items-start gap-md">
        <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border ${p.iconWrapper}`}>
          <Icon name={p.icon} className={p.iconColor} />
        </div>
        <div className="space-y-1">
          <div className="font-body-base font-bold text-on-surface">{p.name}</div>
          <div className="flex items-center gap-2">
            <div className="h-1 w-24 overflow-hidden rounded-full bg-surface-variant">
              <div className={`h-full ${p.healthBar}`} style={{ width: `${p.health}%` }} />
            </div>
            <span className={`text-[10px] ${p.healthColor}`}>Health {p.health}%</span>
          </div>
        </div>
      </div>
    ),
  },
  {
    header: 'Active Fleet',
    cell: (p) => (
      <div className="flex flex-col">
        <span className="font-medium text-on-surface">{p.agents}</span>
        <span className="text-[11px] text-on-surface-variant">{p.agentBreakdown}</span>
      </div>
    ),
  },
  {
    header: 'Token Spend (24h)',
    cell: (p) => (
      <div className="flex flex-col gap-1">
        <span className="text-on-surface">{p.tokens}</span>
        <div className={`sparkline-container h-6 w-24 ${p.sparklineDim ? 'opacity-30' : ''}`}>
          <svg className={`h-full w-full fill-none ${p.sparklineStroke} stroke-2`} viewBox="0 0 100 30">
            {p.sparkline ? <path d={p.sparkline} /> : <line x1="0" y1="15" x2="100" y2="15" />}
          </svg>
        </div>
      </div>
    ),
  },
  {
    header: 'Last Deployment',
    cell: (p) => (
      <div className="flex flex-col">
        <span className="text-on-surface">{p.lastDeploy}</span>
        <span className="text-[11px] text-on-surface-variant">{p.deployHash}</span>
      </div>
    ),
  },
  {
    header: 'Status',
    align: 'center',
    cell: (p) => <StatusBadge variant={p.status} label={p.statusLabel} />,
  },
  {
    header: '',
    headerClassName: 'w-[80px]',
    align: 'right',
    cell: () => (
      <button className="p-2 text-on-surface-variant transition-colors hover:text-on-surface" aria-label="More actions">
        <Icon name="more_vert" />
      </button>
    ),
  },
]

export default function ProjectsPage() {
  return (
    <AppShell
      breadcrumbs={[{ label: 'Projects' }, { label: 'Active Workstreams', active: true }]}
      searchPlaceholder="Search workstreams..."
    >
      <div className="relative min-h-screen p-md lg:p-lg">
        {/* Background atmosphere */}
        <div className="pointer-events-none fixed inset-0 z-[-1] overflow-hidden opacity-20">
          <div className="absolute right-0 top-0 h-[800px] w-[800px] -translate-y-1/2 translate-x-1/2 rounded-full bg-primary/10 blur-[150px]" />
          <div className="absolute bottom-0 left-0 h-[600px] w-[600px] -translate-x-1/4 translate-y-1/3 rounded-full bg-cyan-tech/5 blur-[120px]" />
        </div>

        {/* Header */}
        <div className="mb-xl flex flex-col items-start justify-between gap-md md:flex-row md:items-end">
          <div>
            <h1 className="mb-2 font-display-lg text-display-lg font-bold tracking-tight text-on-surface">
              Active Projects
            </h1>
            <p className="max-w-2xl font-body-base text-on-surface-variant">
              Monitor and manage the autonomous engineering fleet. Track token utilization and system health across 12
              concurrent workstreams.
            </p>
          </div>
          <div className="flex items-center gap-sm">
            <div className="flex rounded border border-slate-border bg-surface-container p-1">
              <button className="rounded bg-surface-bright px-md py-1 font-label-caps text-label-caps text-primary">
                Grid
              </button>
              <button className="px-md py-1 font-label-caps text-label-caps text-on-surface-variant transition-colors hover:text-on-surface">
                List
              </button>
            </div>
            <button className="flex items-center gap-2 rounded bg-primary px-lg py-2 font-bold text-on-primary transition-all active:scale-[0.98]">
              <Icon name="add" className="text-[20px]" />
              New Project
            </button>
          </div>
        </div>

        {/* Filters & Stats Bar */}
        <div className="mb-lg flex flex-wrap items-center justify-between gap-md rounded-lg border border-slate-border bg-surface-container/50 p-md">
          <div className="flex flex-wrap gap-md">
            <div className="flex flex-col">
              <span className="font-label-caps text-label-caps uppercase text-outline">Active Fleet</span>
              <span className="font-headline-md text-headline-md font-bold text-cyan-tech">
                128 <span className="font-normal text-body-sm text-on-surface-variant">Units</span>
              </span>
            </div>
            <div className="h-10 w-px bg-slate-border" />
            <div className="flex flex-col">
              <span className="font-label-caps text-label-caps uppercase text-outline">Efficiency Rate</span>
              <span className="font-headline-md text-headline-md font-bold text-cyber-lime">94.2%</span>
            </div>
            <div className="h-10 w-px bg-slate-border" />
            <div className="flex flex-col">
              <span className="font-label-caps text-label-caps uppercase text-outline">Daily Token Burn</span>
              <span className="font-headline-md text-headline-md font-bold text-tertiary">
                4.2M <span className="font-normal text-body-sm text-on-surface-variant">tokens</span>
              </span>
            </div>
          </div>
          <div className="flex items-center gap-sm">
            <button className="flex items-center gap-2 rounded border border-slate-border bg-surface px-md py-2 transition-colors hover:bg-surface-variant">
              <Icon name="filter_list" className="text-[18px]" />
              <span className="font-body-sm text-body-sm">Status: All</span>
            </button>
            <button className="flex items-center gap-2 rounded border border-slate-border bg-surface px-md py-2 transition-colors hover:bg-surface-variant">
              <Icon name="sort" className="text-[18px]" />
              <span className="font-body-sm text-body-sm">Sort: Latest</span>
            </button>
          </div>
        </div>

        {/* Data Table */}
        <DataTable columns={columns} data={projects} getRowKey={(p) => p.id} />

        {/* Footer / Pagination */}
        <div className="mt-lg flex flex-col items-start justify-between gap-md border-t border-slate-border pt-md font-code-sm text-code-xs uppercase tracking-widest text-on-surface-variant sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-md">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-cyber-lime" />
              <span>System Nominal</span>
            </div>
            <span>Latency: 42ms</span>
            <span>Active Channels: 89/100</span>
          </div>
          <div className="flex items-center gap-sm">
            <button
              className="rounded border border-slate-border bg-surface-container-high px-2 py-1 transition-colors hover:text-primary disabled:opacity-30"
              disabled
            >
              PREV
            </button>
            <span className="text-on-surface">01 / 04</span>
            <button className="rounded border border-slate-border bg-surface-container-high px-2 py-1 transition-colors hover:text-primary">
              NEXT
            </button>
          </div>
        </div>
      </div>
    </AppShell>
  )
}
