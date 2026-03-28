import { TopHeader } from "@/components/TopHeader"
import { Sidebar } from "@/components/SideBar"
import { Knowledge } from "@/components/knowledge"

export function App() {
  return (
    <div className="flex h-screen w-screen flex-col overflow-hidden bg-slate-50 font-sans">
      <TopHeader />

      <div className="flex min-h-0 flex-1 overflow-hidden">
        <Sidebar />
        <Knowledge />
      </div>
    </div>
  )
}

export default App
