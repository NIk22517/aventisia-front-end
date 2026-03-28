import {
  ChevronFirst,
  ChevronLast,
  ChevronLeft,
  ChevronRight,
} from "lucide-react"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

interface PaginationProps {
  total: number
  page: number
  rowsPerPage: number
  onPageChange: (page: number) => void
  onRowsPerPageChange: (rows: number) => void
}

export const Pagination = ({
  total,
  page,
  rowsPerPage,
  onPageChange,
  onRowsPerPageChange,
}: PaginationProps) => {
  const totalPages = Math.max(1, Math.ceil(total / rowsPerPage))

  const safePage = Math.min(Math.max(page, 1), totalPages)

  const start = total === 0 ? 0 : (safePage - 1) * rowsPerPage + 1
  const end = Math.min(safePage * rowsPerPage, total)

  const goToPage = (nextPage: number) => {
    const clamped = Math.min(Math.max(nextPage, 1), totalPages)
    if (clamped !== safePage) onPageChange(clamped)
  }

  return (
    <div className="flex items-center justify-between border-t border-gray-200 bg-white px-4 py-3 text-sm text-gray-600">
      <span>
        {start}-{end} of {total}
      </span>

      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2">
          <span className="text-gray-500">Rows per page</span>
          <Select
            value={String(rowsPerPage)}
            onValueChange={(v) => {
              onRowsPerPageChange(Number(v))
              onPageChange(1)
            }}
          >
            <SelectTrigger className="h-8 w-16 text-xs">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {[5, 10, 20, 50].map((n) => (
                <SelectItem key={n} value={String(n)}>
                  {n}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <span className="text-gray-500">
          {safePage} / {totalPages}
        </span>

        <div className="flex items-center gap-1">
          <PageBtn onClick={() => goToPage(1)} disabled={safePage === 1}>
            <ChevronFirst className="h-3.5 w-3.5" />
          </PageBtn>

          <PageBtn
            onClick={() => goToPage(safePage - 1)}
            disabled={safePage === 1}
          >
            <ChevronLeft className="h-3.5 w-3.5" />
          </PageBtn>

          <PageBtn
            onClick={() => goToPage(safePage + 1)}
            disabled={safePage === totalPages}
          >
            <ChevronRight className="h-3.5 w-3.5" />
          </PageBtn>

          <PageBtn
            onClick={() => goToPage(totalPages)}
            disabled={safePage === totalPages}
          >
            <ChevronLast className="h-3.5 w-3.5" />
          </PageBtn>
        </div>
      </div>
    </div>
  )
}

const PageBtn = ({
  children,
  onClick,
  disabled,
}: {
  children: React.ReactNode
  onClick: () => void
  disabled: boolean
}) => {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className="flex h-7 w-7 items-center justify-center rounded border border-gray-300 text-gray-500 transition-colors hover:bg-gray-50 hover:text-gray-700 disabled:cursor-not-allowed disabled:opacity-40"
    >
      {children}
    </button>
  )
}
