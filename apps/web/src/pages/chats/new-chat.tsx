import { useNavigate } from "react-router-dom"
import { Button } from "@workspace/ui/components/button"
import { Input } from "@workspace/ui/components/input"
import { Avatar, AvatarFallback } from "@workspace/ui/components/avatar"
import { Search, ArrowLeft, Users, Megaphone } from "lucide-react"
import { toast } from "sonner"

const contacts = [
  {
    id: "1",
    name: "Alice Johnson",
    status: "Hey there! I am using OpenChat.",
    online: true,
  },
  { id: "2", name: "John Doe", status: "Busy", online: false },
  { id: "3", name: "Mark Wilson", status: "At the gym", online: false },
  { id: "4", name: "Sarah Lee", status: "Available", online: true },
  {
    id: "5",
    name: "Tom Brown",
    status: "Hey there! I am using OpenChat.",
    online: false,
  },
]

export default function NewChatPage() {
  const navigate = useNavigate()

  const handleBroadcast = () => toast.success("Broadcast feature coming soon!")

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
        <h1 className="text-xl font-bold text-foreground">New Chat</h1>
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

      <div className="space-y-2 px-4 py-2">
        <button
          className="flex w-full items-center gap-4 rounded-xl p-3 hover:bg-accent"
          onClick={() => navigate("/chats/new-group")}
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
            <Users className="h-5 w-5 text-primary" />
          </div>
          <span className="font-medium text-foreground">New Group</span>
        </button>
        <button
          className="flex w-full items-center gap-4 rounded-xl p-3 hover:bg-accent"
          onClick={handleBroadcast}
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
            <Megaphone className="h-5 w-5 text-primary" />
          </div>
          <span className="font-medium text-foreground">New Broadcast</span>
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-2">
        <p className="px-2 py-2 text-sm font-semibold text-muted-foreground">
          Contacts on OpenChat
        </p>
        {contacts.map((contact) => (
          <button
            key={contact.id}
            onClick={() => navigate(`/chats/${contact.id}`)}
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
            <div className="min-w-0">
              <p className="font-medium text-foreground">{contact.name}</p>
              <p className="truncate text-sm text-muted-foreground">
                {contact.status}
              </p>
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}
