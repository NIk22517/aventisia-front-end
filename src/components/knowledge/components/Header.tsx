import { Bell, Search } from "lucide-react"
import { Input } from "@/components/ui/input"
import { CreateNewBtn } from "@/components/knowledge/components/CreateNewBtn"

export const Header = ({
  search,
  setSearch,
}: {
  search: string
  setSearch: (value: string) => void
}) => {
  return (
    <header className="sticky top-0 z-10 flex h-14 shrink-0 items-center justify-between border-b border-slate-200 bg-white px-6">
      <div className="relative w-72">
        <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <Input
          value={search}
          placeholder="Search articles, topics..."
          className="h-9 border-slate-200 bg-slate-50 pl-9 text-sm"
          onChange={(event) => setSearch(event.target.value)}
        />
      </div>
      <div className="flex items-center gap-3">
        <button className="relative flex h-8 w-8 items-center justify-center rounded-full text-slate-500 transition-colors hover:bg-slate-100">
          <Bell className="h-4 w-4" />
          <span className="absolute top-1.5 right-1.5 h-1.5 w-1.5 rounded-full bg-[#4F46E5]"></span>
        </button>
        <div className="h-5 w-px bg-slate-200" />
        <CreateNewBtn />
      </div>
    </header>
  )
}
