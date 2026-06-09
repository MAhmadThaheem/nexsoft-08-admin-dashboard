"use client"

import * as React from "react"
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip, Legend } from "recharts"
import { Card } from "@/components/ui/card"
import { useTheme } from "next-themes"

const data = [
  { name: "Support Bots", value: 45 },
  { name: "Scrapers", value: 25 },
  { name: "Generators", value: 20 },
  { name: "Analyzers", value: 10 },
]

export function AgentChart() {
  const { resolvedTheme } = useTheme()
  const isDark = resolvedTheme === "dark"

  const COLORS = isDark 
    ? ["#38bdf8", "#818cf8", "#f472b6", "#fb923c"]
    : ["#2563eb", "#4f46e5", "#ec4899", "#f97316"]

  return (
    <Card className="p-6">
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Agent Distribution</h3>
        <p className="text-sm text-slate-500 dark:text-slate-400">AI Agents by category</p>
      </div>
      <div className="h-[300px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={70}
              outerRadius={90}
              paddingAngle={5}
              dataKey="value"
              animationDuration={1500}
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} stroke={isDark ? "#1e293b" : "#ffffff"} strokeWidth={2} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                backgroundColor: isDark ? "#1e293b" : "#ffffff",
                border: `1px solid ${isDark ? "#334155" : "#e2e8f0"}`,
                borderRadius: "8px",
                color: isDark ? "#f8fafc" : "#0f172a",
              }}
              itemStyle={{ fontWeight: "bold" }}
            />
            <Legend 
              verticalAlign="bottom" 
              height={36}
              iconType="circle"
              wrapperStyle={{ fontSize: '12px', color: isDark ? '#94a3b8' : '#64748b' }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </Card>
  )
}
