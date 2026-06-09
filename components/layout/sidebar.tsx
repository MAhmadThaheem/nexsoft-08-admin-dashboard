import * as React from "react"
import { cn } from "@/lib/utils"
import { LayoutDashboard, Users, Activity, Settings, Zap, X, Database } from "lucide-react"
import { Button } from "@/components/ui/button"

interface SidebarProps {
  isOpen: boolean
  setIsOpen: (isOpen: boolean) => void
}

const navItems = [
  { icon: LayoutDashboard, label: "Dashboard", active: true },
  { icon: Users, label: "AI Agents", active: false },
  { icon: Activity, label: "Workflows", active: false },
  { icon: Database, label: "API Usage", active: false },
  { icon: Settings, label: "Settings", active: false },
]

export function Sidebar({ isOpen, setIsOpen }: SidebarProps) {
  return (
    <aside
      className={cn(
        "fixed inset-y-0 left-0 z-30 w-64 transform bg-white border-r border-slate-200 transition-transform duration-300 ease-in-out dark:bg-slate-900 dark:border-slate-800 md:relative md:translate-x-0 md:w-20 lg:w-64",
        isOpen ? "translate-x-0" : "-translate-x-full"
      )}
    >
      <div className="flex h-16 items-center justify-between px-4 lg:px-6 border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-white shadow-sm shadow-blue-600/20 dark:bg-sky-500 dark:shadow-sky-500/20">
            <Zap className="h-5 w-5" />
          </div>
          <span className="text-xl font-bold tracking-tight text-slate-900 dark:text-white md:hidden lg:block">NexSoft AI</span>
        </div>
        <Button
          variant="ghost"
          size="icon"
          className="md:hidden"
          onClick={() => setIsOpen(false)}
        >
          <X className="h-5 w-5" />
        </Button>
      </div>

      <nav className="flex flex-col gap-2 p-4 mt-2">
        {navItems.map((item, index) => (
          <a
            key={index}
            href="#"
            className={cn(
              "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-200",
              item.active
                ? "bg-blue-50 text-blue-700 dark:bg-slate-800 dark:text-sky-400"
                : "text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800/50 dark:hover:text-slate-50"
            )}
          >
            <item.icon className="h-5 w-5 flex-shrink-0" />
            <span className="md:hidden lg:block">{item.label}</span>
          </a>
        ))}
      </nav>
    </aside>
  )
}
