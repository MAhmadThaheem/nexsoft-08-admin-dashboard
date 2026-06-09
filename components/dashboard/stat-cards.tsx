import * as React from "react"
import { StatBox } from "@/components/ui/stat-box"
import { Bot, Network, CheckCircle, Database } from "lucide-react"

export function StatCards() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <StatBox
        title="Active AI Agents"
        value="1,248"
        icon={<Bot className="h-5 w-5" />}
        trend={{ value: "12%", isPositive: true }}
      />
      <StatBox
        title="Total API Calls"
        value="4.2M"
        icon={<Network className="h-5 w-5" />}
        trend={{ value: "8.4%", isPositive: true }}
      />
      <StatBox
        title="Automation Success Rate"
        value="99.8%"
        icon={<CheckCircle className="h-5 w-5 text-green-500" />}
        trend={{ value: "0.2%", isPositive: true }}
      />
      <StatBox
        title="Tokens Used"
        value="842.5M"
        icon={<Database className="h-5 w-5" />}
        trend={{ value: "2.1%", isPositive: false }}
      />
    </div>
  )
}
