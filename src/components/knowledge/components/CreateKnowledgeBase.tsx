import { X } from "lucide-react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

interface CreateKnowledgeBaseProps {
  onClose: () => void
  onSubmit: (data: {
    name: string
    description: string
    vectorStore: string
    embeddingModel: string
  }) => void
}

export const CreateKnowledgeBase = ({
  onClose,
  onSubmit,
}: CreateKnowledgeBaseProps) => {
  const [name, setName] = useState("")
  const [description, setDescription] = useState("")
  const [vectorStore, setVectorStore] = useState("qdrant")
  const [embeddingModel, setEmbeddingModel] = useState("text-embedding-ada-002")

  const handleCreate = () => {
    onSubmit({ name, description, vectorStore, embeddingModel })
  }

  return (
    <div className="flex h-full w-full flex-col bg-white">
      <div className="flex items-start justify-between border-b px-6 py-5">
        <div>
          <h2 className="text-base font-semibold text-gray-900">
            Create New Knowledge Base
          </h2>
          <p className="mt-0.5 text-sm text-gray-500">
            Best for quick answers from documents, websites and text files.
          </p>
        </div>

        <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
          <X className="h-5 w-5" />
        </button>
      </div>

      <div className="flex-1 space-y-5 overflow-y-auto px-6 py-6">
        <div className="space-y-1.5">
          <Label>Name *</Label>
          <Input
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div className="space-y-1.5">
          <Label>Description</Label>
          <Textarea
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>

        <div className="space-y-1.5">
          <Label>Vector Store *</Label>
          <Select value={vectorStore} onValueChange={setVectorStore}>
            <SelectTrigger className="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="w-full bg-white">
              <SelectItem value="qdrant">Qdrant</SelectItem>
              <SelectItem value="pinecone">Pinecone</SelectItem>
              <SelectItem value="weaviate">Weaviate</SelectItem>
              <SelectItem value="chroma">Chroma</SelectItem>
              <SelectItem value="milvus">Milvus</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-1.5">
          <Label>Embedding Model *</Label>
          <Select value={embeddingModel} onValueChange={setEmbeddingModel}>
            <SelectTrigger className="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="w-full bg-white">
              <SelectItem value="text-embedding-ada-002">
                text-embedding-ada-002
              </SelectItem>
              <SelectItem value="text-embedding-3-small">
                text-embedding-3-small
              </SelectItem>
              <SelectItem value="text-embedding-3-large">
                text-embedding-3-large
              </SelectItem>
              <SelectItem value="all-MiniLM-L6-v2">all-MiniLM-L6-v2</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="flex justify-end border-t px-6 py-4">
        <Button
          onClick={handleCreate}
          disabled={!name.trim()}
          className="h-9 bg-[#4F46E5] px-6 text-sm text-white hover:bg-[#4338ca]"
        >
          Create
        </Button>
      </div>
    </div>
  )
}
