import { StatCards } from "@/components/dashboard/stat-cards"
import { VolumeChart } from "@/components/dashboard/volume-chart"
import { AgentChart } from "@/components/dashboard/agent-chart"

export default function Home() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-2">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">Dashboard Overview</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">Monitor your AI agents, API usage, and workflows.</p>
        </div>
      </div>
      
      <StatCards />
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <VolumeChart />
        </div>
        <div>
          <AgentChart />
        </div>
      </div>
    </div>
  )
}
