import { useState } from "react"
import { useNavigate } from "react-router-dom"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@workspace/ui/components/dialog"
import { Input } from "@workspace/ui/components/input"
import { Button } from "@workspace/ui/components/button"
import { Avatar, AvatarFallback } from "@workspace/ui/components/avatar"
import { ScrollArea } from "@workspace/ui/components/scroll-area"
import { Search, Users, UserPlus, Check } from "lucide-react"
import { toast } from "sonner"

const suggestedContacts = [
  { id: "1", name: "Sarah Chen", status: "online" },
  { id: "2", name: "Alex Rivera", status: "away" },
  { id: "3", name: "Priya Patel", status: "offline" },
  { id: "4", name: "Marcus Johnson", status: "online" },
  { id: "5", name: "Elena Vargas", status: "online" },
]

export function NewChatDialog({ children }: { children: React.ReactNode }) {
  const navigate = useNavigate()
  const [selected, setSelected] = useState<string[]>([])

  const toggleSelect = (id: string) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]
    )
  }

  const handleCreateGroup = () => {
    if (selected.length > 0) {
      navigate("/chats/new-group", { state: { selected } })
    } else {
      toast.error("Select contacts first")
    }
  }

  return (
    <Dialog>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="gap-0 p-0 sm:max-w-md">
        <DialogHeader className="border-b px-4 pt-4 pb-3">
          <DialogTitle>New Chat</DialogTitle>
        </DialogHeader>

        <div className="border-b px-4 py-3">
          <div className="relative">
            <Search className="absolute top-2.5 left-3 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Search name or number..." className="pl-9" />
          </div>
        </div>

        <div className="px-2 py-2">
          <Button
            variant="ghost"
            className="h-12 w-full justify-start gap-3"
            onClick={handleCreateGroup}
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
              <Users className="h-5 w-5 text-primary" />
            </div>
            <span className="font-medium">New Group</span>
          </Button>
          <Button
            variant="ghost"
            className="h-12 w-full justify-start gap-3"
            onClick={() => toast.success("Adding new contact")}
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
              <UserPlus className="h-5 w-5 text-primary" />
            </div>
            <span className="font-medium">New Contact</span>
          </Button>
        </div>

        <ScrollArea className="h-[320px]">
          <div className="px-2 pb-2">
            <p className="px-3 py-2 text-xs font-medium tracking-wider text-muted-foreground uppercase">
              Suggested
            </p>
            {suggestedContacts.map((contact) => {
              const isSelected = selected.includes(contact.id)
              return (
                <button
                  key={contact.id}
                  onClick={() => toggleSelect(contact.id)}
                  className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left transition-colors hover:bg-muted/60"
                >
                  <div className="relative">
                    <Avatar className="h-10 w-10">
                      <AvatarFallback>
                        {contact.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    {contact.status === "online" && (
                      <span className="absolute right-0 bottom-0 h-2.5 w-2.5 rounded-full border-2 border-background bg-emerald-500" />
                    )}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">{contact.name}</p>
                    <p className="text-xs text-muted-foreground capitalize">
                      {contact.status}
                    </p>
                  </div>
                  <div
                    className={`flex h-5 w-5 items-center justify-center rounded-full border ${isSelected ? "border-primary bg-primary" : "border-gray-300"}`}
                  >
                    {isSelected && <Check className="h-3 w-3 text-white" />}
                  </div>
                </button>
              )
            })}
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  )
}
