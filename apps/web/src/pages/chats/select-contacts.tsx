import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { Button } from "@workspace/ui/components/button"
import { Input } from "@workspace/ui/components/input"
import { Avatar, AvatarFallback } from "@workspace/ui/components/avatar"
import { Search, ArrowLeft, Check, ArrowRight } from "lucide-react"
import { cn } from "@workspace/ui/lib/utils"

const contacts = [
  { id: "1", name: "Alice Johnson", status: "Hey there! I am using OpenChat." },
  { id: "2", name: "John Doe", status: "Busy" },
  { id: "3", name: "Mark Wilson", status: "At the gym" },
  { id: "4", name: "Sarah Lee", status: "Available" },
  { id: "5", name: "Tom Brown", status: "Hey there! I am using OpenChat." },
]

export default function SelectContactsPage() {
  const navigate = useNavigate()
  const [selected, setSelected] = useState<string[]>([])

  const toggleSelect = (id: string) =>
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]
    )

  const handleNext = () => {
    if (selected.length > 0)
      navigate("/chats/new-group", { state: { selected } })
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
          <h1 className="text-xl font-bold text-foreground">
            {selected.length} Selected
          </h1>
        </div>
        <Button
          variant="ghost"
          size="icon"
          className="h-10 w-10"
          onClick={() => navigate("/chats")}
          aria-label="Done"
        >
          <Check className="h-5 w-5 text-primary" />
        </Button>
      </header>

      <div className="px-4 py-3">
        <div className="relative">
          <Search className="absolute top-3 left-3 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search contacts"
            className="h-10 rounded-full border-none bg-muted pl-9 text-foreground placeholder:text-muted-foreground focus-visible:ring-1 focus-visible:ring-primary"
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4">
        {contacts.map((contact) => {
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
                <p className="truncate text-sm text-muted-foreground">
                  {contact.status}
                </p>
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

      <div className="border-t p-4">
        <Button
          className="float-right h-14 w-14 rounded-full bg-primary hover:bg-primary/90"
          disabled={selected.length === 0}
          onClick={handleNext}
          aria-label="Next"
        >
          <ArrowRight className="h-6 w-6 text-primary-foreground" />
        </Button>
      </div>
    </div>
  )
}
