import { Header } from "@/components/knowledge/components/Header"
import { useState } from "react"
import { mockData } from "@/components/knowledge/helper/mockData"
import { KnowledgeCard } from "@/components/knowledge/components/KnowledgeCard"
import { Pagination } from "./components/Pagination"

export const Knowledge = () => {
  const [search, setSearch] = useState("")
  const [page, setPage] = useState(1)
  const [rowsPerPage, setRowsPerPage] = useState(10)

  const filtered = mockData.filter(
    (a) =>
      a.title.toLowerCase().includes(search.toLowerCase()) ||
      a.excerpt.toLowerCase().includes(search.toLowerCase())
  )
  const start = (page - 1) * rowsPerPage
  const end = start + rowsPerPage

  console.log({ rowsPerPage, page }, "page")
  const paginated = filtered.slice(start, end)

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <Header search={search} setSearch={setSearch} />

      <div className="min-h-0 flex-1 overflow-y-auto p-6">
        {paginated.length > 0 ? (
          <div className="grid grid-cols-3 gap-4">
            {paginated.map((article) => (
              <KnowledgeCard key={article.id} article={article} />
            ))}
          </div>
        ) : (
          <div className="flex h-full flex-col items-center justify-center text-gray-400">
            <div className="mb-4 text-5xl">📄</div>
            <p className="text-sm font-medium text-gray-600">
              No Knowledge Bases Found
            </p>
            <p className="mt-1 text-xs">Click "Create New" to add one</p>
          </div>
        )}
      </div>

      <Pagination
        total={filtered.length}
        page={page}
        rowsPerPage={rowsPerPage}
        onPageChange={setPage}
        onRowsPerPageChange={setRowsPerPage}
      />
    </div>
  )
}
