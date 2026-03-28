import { Bell, ChevronDown, Search } from "lucide-react"

export const TopHeader = () => {
  return (
    <header className="flex h-13 shrink-0 items-center gap-4 bg-[#1E1B4B] px-4">
      <div className="flex w-57 shrink-0 items-center gap-2">
        <div className="flex h-7 w-7 items-center justify-center rounded-md bg-[#4F46E5]">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <circle cx="5" cy="5" r="3" stroke="white" strokeWidth="1.5" />
            <circle cx="11" cy="11" r="3" stroke="white" strokeWidth="1.5" />
            <path
              d="M8 2v12M2 8h12"
              stroke="white"
              strokeWidth="1.5"
              strokeLinecap="round"
              opacity="0.4"
            />
          </svg>
        </div>
        <span className="text-[15px] font-semibold text-white">Worcspace</span>
      </div>

      <button className="flex shrink-0 items-center gap-1.5 rounded-md bg-white/10 px-3 py-1.5 text-sm text-white transition-colors hover:bg-white/15">
        Worcspace 1
        <ChevronDown className="h-3.5 w-3.5 opacity-70" />
      </button>

      <div className="mx-auto max-w-md flex-1">
        <div className="relative">
          <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-white/40" />
          <input
            placeholder="Search..."
            className="w-full rounded-md border border-white/10 bg-white/10 py-1.5 pr-16 pl-9 text-sm text-white placeholder:text-white/40 focus:border-white/30 focus:outline-none"
          />
          <span className="absolute top-1/2 right-3 -translate-y-1/2 rounded bg-white/10 px-1.5 py-0.5 text-[11px] text-white/30">
            ⌘K
          </span>
        </div>
      </div>

      <div className="ml-auto flex items-center gap-3">
        <button className="text-white/70 transition-colors hover:text-white">
          <Bell className="h-4.5 w-4.5" />
        </button>
        <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#4F46E5] text-xs font-bold text-white">
          GK
        </div>
      </div>
    </header>
  )
}
