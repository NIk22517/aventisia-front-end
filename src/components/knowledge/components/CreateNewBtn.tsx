import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"
import { useState } from "react"
import { Drawer, DrawerContent, DrawerTrigger } from "@/components/ui/drawer"
import { CreateKnowledgeBase } from "./CreateKnowledgeBase"

export const CreateNewBtn = () => {
  const [open, setOpen] = useState(false)

  return (
    <Drawer open={open} onOpenChange={setOpen} direction="right">
      <DrawerTrigger asChild>
        <Button
          size="sm"
          className="h-8 gap-1.5 px-3 text-xs font-semibold shadow-md shadow-[#4F46E5]/20"
        >
          <Plus className="h-3.5 w-3.5" />
          Create New
        </Button>
      </DrawerTrigger>

      <DrawerContent>
        <CreateKnowledgeBase
          onClose={() => setOpen(false)}
          onSubmit={(data) => {
            console.log("add data: ", data)
            setOpen(false)
          }}
        />
      </DrawerContent>
    </Drawer>
  )
}
