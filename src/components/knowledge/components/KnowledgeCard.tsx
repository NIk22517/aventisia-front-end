import { MoreVertical } from "lucide-react"
import type { Knowledge } from "../helper/mockData"

export const KnowledgeCard = ({ article }: { article: Knowledge }) => {
  return (
    <div className="flex flex-col rounded-lg border border-gray-200 bg-white transition-shadow hover:shadow-sm">
      <div className="p-4">
        <div className="mb-3 flex items-start justify-between">
          <h3 className="text-sm font-semibold text-gray-900">
            {article.title}
          </h3>
          <button className="ml-2 shrink-0 rounded p-0.5 text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-600">
            <MoreVertical className="h-4 w-4" />
          </button>
        </div>
        <p className="flex-1 text-sm leading-relaxed text-gray-500">
          {article.excerpt}
        </p>
      </div>
      <div className="mt-auto border-t border-gray-100 p-4">
        <p className="text-xs text-gray-500">
          Created On:{" "}
          <span className="font-semibold text-gray-700">
            {article.createdOn}
          </span>
        </p>
      </div>
    </div>
  )
}
