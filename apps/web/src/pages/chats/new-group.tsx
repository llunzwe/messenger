import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { Button } from "@workspace/ui/components/button"
import { Input } from "@workspace/ui/components/input"
import { Avatar, AvatarFallback } from "@workspace/ui/components/avatar"
import { ArrowLeft, Check, ArrowRight, X } from "lucide-react"
import { cn } from "@workspace/ui/lib/utils"
import { toast } from "sonner"

const allContacts = [
  { id: "1", name: "Alice Johnson" },
  { id: "2", name: "John Doe" },
  { id: "3", name: "Mark Wilson" },
  { id: "4", name: "Sarah Lee" },
  { id: "5", name: "Tom Brown" },
  { id: "6", name: "Daniel Brown" },
  { id: "7", name: "Emily Davis" },
  { id: "8", name: "Michael Johnson" },
  { id: "9", name: "Jessica Lee" },
  { id: "10", name: "Tom Wilson" },
]

export default function NewGroupPage() {
  const navigate = useNavigate()
  const [selected, setSelected] = useState<string[]>([])
  const [groupName, setGroupName] = useState("")

  const toggleSelect = (id: string) =>
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]
    )
  const removeSelected = (id: string) =>
    setSelected((prev) => prev.filter((s) => s !== id))

  const handleCreate = () => {
    if (selected.length === 0)
      return toast.error("Please select at least one participant")
    if (!groupName.trim()) return toast.error("Please enter a group name")
    toast.success("Group created successfully")
    navigate("/chats/2")
  }

  return (
    <div className="flex h-full flex-col bg-background">
      <header className="flex items-center gap-4 border-b px-4 py-3">
        <button
          onClick={() => navigate(-1)}
          className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-accent"
          aria-label="Back"
        >
          <ArrowLeft className="h-5 w-5 text-foreground" />
        </button>
        <div className="flex-1">
          <h1 className="text-xl font-bold text-foreground">New Group</h1>
          <p className="text-sm text-muted-foreground">Add participants</p>
        </div>
      </header>

      <div className="border-b px-4 py-3">
        <div className="flex flex-wrap gap-2">
          {selected.map((id) => {
            const contact = allContacts.find((c) => c.id === id)
            if (!contact) return null
            return (
              <div
                key={id}
                className="flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1.5"
              >
                <Avatar className="h-5 w-5">
                  <AvatarFallback className="bg-card text-[10px] text-primary">
                    {contact.name[0]}
                  </AvatarFallback>
                </Avatar>
                <span className="text-sm font-medium text-primary">
                  {contact.name}
                </span>
                <button
                  onClick={() => removeSelected(id)}
                  className="ml-1 text-primary hover:text-primary/70"
                  aria-label="Remove"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            )
          })}
        </div>
        {selected.length === 0 && (
          <p className="text-sm text-muted-foreground">
            Select at least one participant
          </p>
        )}
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-3">
        {allContacts.map((contact) => {
          const isSelected = selected.includes(contact.id)
          return (
            <button
              key={contact.id}
              onClick={() => toggleSelect(contact.id)}
              className="flex w-full items-center gap-3 rounded-xl p-3 text-left transition-colors hover:bg-accent"
            >
              <Avatar className="h-11 w-11">
                <AvatarFallback className="bg-primary/10 text-primary">
                  {contact.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")
                    .slice(0, 2)}
                </AvatarFallback>
              </Avatar>
              <div className="min-w-0 flex-1">
                <p className="font-medium text-foreground">{contact.name}</p>
              </div>
              <div
                className={cn(
                  "flex h-6 w-6 items-center justify-center rounded-full border-2 transition-colors",
                  isSelected ? "border-primary bg-primary" : "border-muted"
                )}
              >
                {isSelected && (
                  <Check className="h-3.5 w-3.5 text-primary-foreground" />
                )}
              </div>
            </button>
          )
        })}
      </div>

      <div className="flex items-center gap-4 border-t p-4">
        <Input
          placeholder="Group name (optional)"
          value={groupName}
          onChange={(e) => setGroupName(e.target.value)}
          className="h-12 flex-1 border-border bg-card"
        />
        <Button
          className="h-12 w-12 rounded-full bg-primary hover:bg-primary/90"
          disabled={selected.length === 0}
          onClick={handleCreate}
          aria-label="Create group"
        >
          <ArrowRight className="h-5 w-5 text-primary-foreground" />
        </Button>
      </div>
    </div>
  )
}
