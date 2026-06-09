import * as React from "react"
import { Card } from "./card"
import { cn } from "@/lib/utils"

interface StatBoxProps extends React.HTMLAttributes<HTMLDivElement> {
  title: string
  value: string | number
  icon?: React.ReactNode
  trend?: {
    value: string
    isPositive: boolean
  }
}

export function StatBox({ title, value, icon, trend, className, ...props }: StatBoxProps) {
  return (
    <Card className={cn("p-6 flex flex-col gap-4", className)} {...props}>
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-medium text-slate-500 dark:text-slate-400">{title}</h3>
        {icon && <div className="text-slate-400 dark:text-slate-500">{icon}</div>}
      </div>
      <div className="flex items-baseline justify-between">
        <p className="text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          {value}
        </p>
        {trend && (
          <span
            className={cn(
              "text-sm font-medium",
              trend.isPositive ? "text-green-600 dark:text-green-400" : "text-red-600 dark:text-red-400"
            )}
          >
            {trend.isPositive ? "+" : ""}{trend.value}
          </span>
        )}
      </div>
    </Card>
  )
}
