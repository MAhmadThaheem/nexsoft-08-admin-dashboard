"use client"

import * as React from "react"
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"
import { Card } from "@/components/ui/card"
import { useTheme } from "next-themes"

const data = [
  { date: "May 01", volume: 2400 },
  { date: "May 05", volume: 3200 },
  { date: "May 10", volume: 2800 },
  { date: "May 15", volume: 4600 },
  { date: "May 20", volume: 3800 },
  { date: "May 25", volume: 5200 },
  { date: "May 30", volume: 6100 },
]

export function VolumeChart() {
  const { resolvedTheme } = useTheme()
  const isDark = resolvedTheme === "dark"

  return (
    <Card className="p-6">
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Task Automation Volume</h3>
        <p className="text-sm text-slate-500 dark:text-slate-400">Total automated tasks processed over the last 30 days</p>
      </div>
      <div className="h-[300px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="colorVolume" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={isDark ? "#38bdf8" : "#2563eb"} stopOpacity={0.3} />
                <stop offset="95%" stopColor={isDark ? "#38bdf8" : "#2563eb"} stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={isDark ? "#334155" : "#e2e8f0"} />
            <XAxis 
              dataKey="date" 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: isDark ? "#94a3b8" : "#64748b", fontSize: 12 }} 
              dy={10} 
            />
            <YAxis 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: isDark ? "#94a3b8" : "#64748b", fontSize: 12 }} 
            />
            <Tooltip
              contentStyle={{
                backgroundColor: isDark ? "#1e293b" : "#ffffff",
                border: `1px solid ${isDark ? "#334155" : "#e2e8f0"}`,
                borderRadius: "8px",
                color: isDark ? "#f8fafc" : "#0f172a",
              }}
              itemStyle={{ color: isDark ? "#38bdf8" : "#2563eb", fontWeight: "bold" }}
            />
            <Area
              type="monotone"
              dataKey="volume"
              stroke={isDark ? "#38bdf8" : "#2563eb"}
              strokeWidth={3}
              fillOpacity={1}
              fill="url(#colorVolume)"
              animationDuration={1500}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </Card>
  )
}
