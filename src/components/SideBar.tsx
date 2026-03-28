import {
  BarChart2,
  BookOpen,
  BrainCircuit,
  Building2,
  CreditCard,
  Database,
  Flame,
  Key,
  Layers,
  Monitor,
  Network,
  Settings,
  Shield,
  Siren,
  Workflow,
  Zap,
} from "lucide-react"
import { cn } from "@/lib/utils"

const data = [
  {
    label: "My Projects",
    nav_links: [
      { icon: Siren, label: "Agents" },
      { icon: BrainCircuit, label: "AI Models" },
      { icon: Layers, label: "Library" },
    ],
  },
  {
    label: "Orchestrator",
    nav_links: [
      { icon: Flame, label: "Published" },
      { icon: Monitor, label: "Machines" },
      { icon: Workflow, label: "Queues" },
      { icon: Zap, label: "Triggers" },
      { icon: BarChart2, label: "Jobs" },
      { icon: Network, label: "Executions" },
      { icon: Shield, label: "Vault" },
      { icon: BookOpen, label: "Knowledge Base", active: true },
      { icon: Key, label: "Key Store" },
    ],
  },
  {
    label: "Admin",
    nav_links: [
      { icon: Building2, label: "Tenant" },
      { icon: Settings, label: "Integrations" },
      { icon: CreditCard, label: "Credit Usage" },
      { icon: Database, label: "Audit Logs" },
    ],
  },
]

const NavItem = ({
  icon: Icon,
  label,
  active,
}: {
  icon: React.ElementType
  label: string
  active?: boolean
}) => {
  return (
    <li>
      <button
        className={cn(
          "flex w-full items-center gap-3 rounded-md px-3 py-2 text-left text-sm transition-colors",
          active
            ? "rounded-l-none border-l-[3px] border-[#4F46E5] bg-indigo-50 pl-2.25 font-medium text-[#4F46E5]"
            : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
        )}
      >
        <Icon
          className={cn(
            "h-4 w-4 shrink-0",
            active ? "text-[#4F46E5]" : "text-gray-500"
          )}
        />
        {label}
      </button>
    </li>
  )
}

export const Sidebar = () => {
  return (
    <aside className="flex h-[calc(100vh-52px)] w-57 shrink-0 flex-col overflow-y-auto border-r border-gray-200 bg-white">
      <nav className="space-y-4 p-3">
        {data.map((el) => {
          return (
            <div key={el.label}>
              <p className="mb-1 px-3 text-[10px] font-semibold tracking-widest text-gray-400 uppercase">
                {el.label}
              </p>
              <ul className="space-y-0.5">
                {el.nav_links.map((item) => (
                  <NavItem key={item.label} {...item} />
                ))}
              </ul>
            </div>
          )
        })}
      </nav>
    </aside>
  )
}
