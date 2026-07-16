import { AppShell } from '@/components/forgemind/app-shell'
import { ChartCard } from '@/components/forgemind/chart-card'
import { Icon } from '@/components/forgemind/icon'
import { MetricCard } from '@/components/forgemind/metric-card'

const traceItems = [
  {
    dot: 'bg-primary',
    titleColor: 'text-primary',
    title: 'Thought: Intent Analysis',
    time: '14:20:01.23',
    body: 'Parsed user query for "Infrastructure scaling patterns". Identifying cluster metrics...',
    bodyColor: 'text-on-surface',
    dashed: false,
  },
  {
    dot: 'bg-cyan-tech',
    titleColor: 'text-cyan-tech',
    title: 'Action: API Call (Metabase)',
    time: '14:20:01.45',
    body: 'GET /v1/metrics?type=latency&range=1h',
    bodyColor: 'text-on-surface-variant',
    dashed: false,
  },
  {
    dot: 'bg-cyber-lime',
    titleColor: 'text-cyber-lime',
    title: 'Response: Success (200 OK)',
    time: '14:20:01.89',
    body: 'Data received. Initializing reasoning block for optimization strategies.',
    bodyColor: 'text-on-surface',
    dashed: false,
  },
]

const slackFeed = [
  {
    channel: '#approvals-prod',
    time: '2m ago',
    body: (
      <>
        Agent <span className="text-primary">Aura-4</span> requesting DB migration approval for Project Helios.
      </>
    ),
    actions: true,
    opacity: '',
  },
  {
    channel: '#approvals-prod',
    time: '14m ago',
    body: (
      <>
        Agent <span className="text-primary">Hermes-2</span> generated PR #204: &quot;Optimization of Vector Indices&quot;.
      </>
    ),
    actions: false,
    opacity: 'opacity-70',
  },
  {
    channel: '#alerts-high',
    time: '1h ago',
    body: <>Infrastructure scale-up successful. Node count: 8.</>,
    actions: false,
    opacity: 'opacity-70',
  },
]

export default function DashboardPage() {
  return (
    <AppShell
      breadcrumbs={[{ label: 'Projects' }, { label: 'Dashboard', active: true }]}
      searchPlaceholder="⌘K to search traces..."
    >
      <div className="relative p-md lg:p-lg">
        {/* Background atmosphere */}
        <div className="pointer-events-none fixed inset-0 z-[-1] overflow-hidden opacity-20">
          <div className="absolute right-0 top-0 h-[800px] w-[800px] -translate-y-1/2 translate-x-1/2 rounded-full bg-primary/10 blur-[150px]" />
          <div className="absolute bottom-0 left-0 h-[600px] w-[600px] -translate-x-1/4 translate-y-1/3 rounded-full bg-cyan-tech/5 blur-[120px]" />
        </div>

        {/* STATUS ROW */}
        <section className="mb-lg grid grid-cols-1 gap-md md:grid-cols-2 xl:grid-cols-4">
          <MetricCard
            label="Project Selector"
            value={
              <span className="flex cursor-pointer items-center gap-sm hover:text-primary">
                Project Helios
                <Icon name="unfold_more" className="text-body-sm" />
              </span>
            }
            icon="rocket_launch"
          />
          <MetricCard
            label="System Status"
            value="Operational"
            valueClassName="text-cyber-lime"
            leading={<span className="status-dot bg-cyber-lime" />}
            trailing={<p className="font-code-xs text-code-xs text-on-surface-variant">Uptime 99.99%</p>}
          />
          <MetricCard
            label="Active Agents"
            value={
              <>
                12 <span className="font-normal text-body-sm text-on-surface-variant">/ 15 fleet</span>
              </>
            }
            icon="smart_toy"
            iconClassName="text-cyan-tech"
          />
          <MetricCard
            label="Queue Length"
            value={
              <>
                4 <span className="font-normal text-body-sm text-on-surface-variant">tasks</span>
              </>
            }
            trailing={
              <div className="flex flex-col items-end">
                <p className="font-code-xs text-code-xs text-primary">Avg 24ms</p>
                <Icon name="reorder" className="text-primary-container" />
              </div>
            }
          />
        </section>

        {/* CENTER STAGE */}
        <section className="mb-lg grid grid-cols-12 gap-md">
          {/* Execution Timeline */}
          <ChartCard
            title="Hermes Trace — Real-time Execution"
            titleIcon="timeline"
            headerBar
            flush
            className="col-span-12 h-[500px] lg:col-span-8"
            bodyClassName="flex flex-col overflow-hidden"
            actions={
              <div className="flex items-center gap-md">
                <span className="flex items-center gap-1 font-code-xs text-code-xs text-cyber-lime">
                  <span className="status-dot h-1.5 w-1.5 animate-pulse bg-cyber-lime" /> Live
                </span>
                <Icon name="open_in_full" className="cursor-pointer text-on-surface-variant hover:text-primary" />
              </div>
            }
          >
            <div className="custom-scrollbar flex-1 overflow-y-auto bg-obsidian-deep p-md">
              <div className="relative ml-2 space-y-md border-l border-slate-border pl-6">
                {traceItems.map((item) => (
                  <div key={item.title} className="relative">
                    <span
                      className={`absolute -left-[30px] top-1 h-3 w-3 rounded-full ring-4 ring-background ${item.dot}`}
                    />
                    <div className="rounded border border-slate-border bg-surface-container p-sm">
                      <div className="mb-1 flex items-center justify-between">
                        <span className={`font-code-xs text-code-xs font-bold ${item.titleColor}`}>{item.title}</span>
                        <span className="font-code-xs text-code-xs text-on-surface-variant">{item.time}</span>
                      </div>
                      <p className={`font-code-sm text-code-sm ${item.bodyColor}`}>{item.body}</p>
                    </div>
                  </div>
                ))}

                {/* Thinking (in progress) */}
                <div className="relative">
                  <span className="absolute -left-[30px] top-1 h-3 w-3 rounded-full bg-primary ring-4 ring-background" />
                  <div className="rounded border border-dashed border-slate-border bg-surface-container p-sm">
                    <div className="mb-1 flex items-center justify-between">
                      <span className="font-code-xs text-code-xs font-bold text-primary">Thinking...</span>
                      <span className="font-code-xs text-code-xs italic text-on-surface-variant">In progress</span>
                    </div>
                    <div className="flex gap-1">
                      <div className="h-1 w-2 animate-pulse rounded bg-primary" />
                      <div className="h-1 w-2 animate-pulse rounded bg-primary [animation-delay:75ms]" />
                      <div className="h-1 w-2 animate-pulse rounded bg-primary [animation-delay:150ms]" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </ChartCard>

          {/* Secondary column */}
          <div className="col-span-12 flex flex-col gap-md lg:col-span-4">
            <ChartCard
              title="Execution Graph"
              className="flex-1"
              actions={<Icon name="hub" className="text-body-sm text-on-surface-variant" />}
            >
              <div className="relative flex flex-1 items-center justify-center rounded border border-slate-border bg-obsidian-deep">
                <div className="z-10 flex flex-col items-center gap-xs py-xl">
                  <div className="flex gap-4">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary shadow-[0_0_10px_rgba(192,193,255,0.5)]">
                      <Icon name="smart_toy" className="text-[16px] text-on-primary" />
                    </div>
                    <div className="flex h-8 w-8 items-center justify-center rounded-full border border-primary/30 bg-surface-variant">
                      <Icon name="database" className="text-[16px]" />
                    </div>
                  </div>
                  <span className="font-code-xs text-code-xs text-on-surface-variant">Analyzing topology...</span>
                </div>
              </div>
            </ChartCard>

            {/* Recent Errors (empty state) */}
            <ChartCard
              title="Recent Errors"
              actions={<Icon name="error_outline" className="text-body-sm text-crimson-error" />}
            >
              <div className="flex flex-1 flex-col items-center justify-center py-xl text-center opacity-40">
                <Icon name="task_alt" className="mb-sm text-[48px]" />
                <p className="font-body-sm text-body-sm">No errors detected in the last 24h</p>
              </div>
            </ChartCard>
          </div>
        </section>

        {/* OPERATIONS & METRICS */}
        <section className="grid grid-cols-12 gap-md">
          {/* Left metrics */}
          <div className="col-span-12 space-y-md lg:col-span-4">
            <div className="widget-card p-md">
              <div className="mb-md flex items-start justify-between">
                <h3 className="font-label-caps text-label-caps text-on-surface-variant">Token Usage (Today)</h3>
                <span className="font-bold text-primary">$142.10</span>
              </div>
              <div className="flex h-16 items-end gap-1">
                {['40%', '60%', '85%', '30%', '95%', '45%', '100%'].map((h, i) => (
                  <div
                    key={i}
                    className={`flex-1 rounded-t-sm ${
                      h === '100%' ? 'bg-primary' : h === '95%' ? 'bg-primary/60' : h === '85%' ? 'bg-primary/40' : 'bg-primary/20'
                    }`}
                    style={{ height: h }}
                  />
                ))}
              </div>
              <div className="mt-xs flex justify-between">
                <span className="font-code-xs text-code-xs text-on-surface-variant">00:00</span>
                <span className="font-code-xs text-code-xs text-on-surface-variant">Now</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-md">
              <div className="widget-card p-md">
                <p className="mb-1 font-label-caps text-label-caps text-on-surface-variant">Latency</p>
                <p className="font-headline-md text-headline-md text-cyan-tech">320ms</p>
                <p className="mt-1 font-code-xs text-code-xs text-cyber-lime">-12% vs avg</p>
              </div>
              <div className="widget-card p-md">
                <p className="mb-1 font-label-caps text-label-caps text-on-surface-variant">Error Rate</p>
                <p className="font-headline-md text-headline-md">0.02%</p>
                <p className="mt-1 font-code-xs text-code-xs text-on-surface-variant">Stable</p>
              </div>
            </div>
          </div>

          {/* Ecosystem & Activity */}
          <div className="widget-card col-span-12 flex flex-col p-md lg:col-span-5">
            <div className="mb-md flex gap-md border-b border-slate-border pb-1">
              <button className="border-b-2 border-primary px-1 pb-2 font-label-caps text-label-caps">Slack Feed</button>
              <button className="px-1 pb-2 font-label-caps text-label-caps text-on-surface-variant hover:text-on-surface">
                GitHub Activity
              </button>
              <button className="px-1 pb-2 font-label-caps text-label-caps text-on-surface-variant hover:text-on-surface">
                Deployments
              </button>
            </div>
            <div className="flex-1 space-y-md">
              {slackFeed.map((item, i) => (
                <div key={i} className={`flex items-start gap-md ${item.opacity}`}>
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded bg-[#4A154B]">
                    <Icon name="forum" className="text-[18px] text-[color:#ffffff]" />
                  </div>
                  <div className="flex-1">
                    <div className="mb-0.5 flex items-center justify-between">
                      <span className="font-code-sm text-code-sm font-bold">{item.channel}</span>
                      <span className="font-code-xs text-code-xs text-on-surface-variant">{item.time}</span>
                    </div>
                    <p className={`font-body-sm text-body-sm text-on-surface-variant ${item.actions ? 'mb-md' : ''}`}>
                      {item.body}
                    </p>
                    {item.actions && (
                      <div className="flex gap-xs">
                        <button className="rounded bg-primary px-md py-1 font-label-caps text-[10px] text-on-primary">
                          Approve
                        </button>
                        <button className="rounded border border-slate-border px-md py-1 font-label-caps text-[10px] text-on-surface hover:bg-surface-variant">
                          Details
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Library & Infra */}
          <div className="col-span-12 flex flex-col gap-md lg:col-span-3">
            <div className="widget-card flex-1 p-md">
              <div className="mb-md flex items-center justify-between">
                <h3 className="font-label-caps text-label-caps">Infrastructure</h3>
                <Icon name="dns" className="text-body-sm text-on-surface-variant" />
              </div>
              <div className="space-y-lg">
                <div className="flex flex-col gap-1">
                  <div className="flex justify-between font-code-xs text-code-xs text-on-surface-variant">
                    <span>Memory Usage</span>
                    <span>6.4GB / 12GB</span>
                  </div>
                  <div className="h-1 w-full overflow-hidden rounded-full bg-surface-container-high">
                    <div className="h-full w-[53%] bg-primary shadow-[0_0_8px_rgba(192,193,255,0.6)]" />
                  </div>
                </div>
                <div className="flex flex-col gap-1">
                  <div className="flex justify-between font-code-xs text-code-xs text-on-surface-variant">
                    <span>CPU Load</span>
                    <span>42%</span>
                  </div>
                  <div className="h-1 w-full overflow-hidden rounded-full bg-surface-container-high">
                    <div className="h-full w-[42%] bg-cyan-tech" />
                  </div>
                </div>
              </div>
            </div>

            <div className="widget-card p-md">
              <h3 className="mb-md font-label-caps text-label-caps">Prompt Library</h3>
              <div className="space-y-xs">
                <div className="flex items-center justify-between rounded border border-slate-border bg-surface-container/50 p-xs">
                  <span className="font-code-xs text-code-xs">v2.4.1 (Active)</span>
                  <span className="status-dot bg-cyber-lime" />
                </div>
                <div className="group flex cursor-pointer items-center justify-between rounded border border-slate-border/50 bg-surface-container/20 p-xs transition-colors hover:border-primary/50">
                  <span className="font-code-xs text-code-xs">v2.5.0-beta.2 (Staged)</span>
                  <Icon name="publish" className="text-body-sm text-on-surface-variant group-hover:text-primary" />
                </div>
              </div>
            </div>

            <div className="widget-card relative overflow-hidden p-md">
              <h3 className="mb-md font-label-caps text-label-caps">Historical Trends</h3>
              <div className="space-y-sm">
                <div className="shimmer h-3 w-full rounded bg-surface-container-high" />
                <div className="shimmer h-3 w-3/4 rounded bg-surface-container-high" />
                <div className="shimmer h-3 w-5/6 rounded bg-surface-container-high" />
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Floating command palette trigger */}
      <div className="fixed bottom-lg right-lg z-50">
        <button className="group flex items-center gap-sm rounded-full border border-slate-border bg-obsidian-deep p-sm text-on-surface shadow-xl transition-all hover:border-primary/50">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-on-primary">
            <Icon name="add" />
          </span>
          <span className="hidden pr-md font-label-caps text-label-caps group-hover:inline">New Agent</span>
        </button>
      </div>
    </AppShell>
  )
}
