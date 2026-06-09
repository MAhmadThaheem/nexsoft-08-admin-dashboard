import * as React from "react"
import { cn } from "@/lib/utils"

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "success" | "warning" | "destructive" | "outline";
}

function Badge({ className, variant = "default", ...props }: BadgeProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2",
        {
          "border-transparent bg-slate-900 text-slate-50 hover:bg-slate-900/80 dark:bg-slate-50 dark:text-slate-900 dark:hover:bg-slate-50/80": variant === "default",
          "border-transparent bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300": variant === "success",
          "border-transparent bg-orange-100 text-orange-700 dark:bg-orange-900/50 dark:text-orange-400": variant === "warning",
          "border-transparent bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300": variant === "destructive",
          "text-slate-950 dark:text-slate-50": variant === "outline",
        },
        className
      )}
      {...props}
    />
  )
}

export { Badge }
