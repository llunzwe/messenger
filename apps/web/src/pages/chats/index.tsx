import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { Avatar, AvatarFallback } from "@workspace/ui/components/avatar"
import { Badge } from "@workspace/ui/components/badge"
import { ScrollArea } from "@workspace/ui/components/scroll-area"
import { Input } from "@workspace/ui/components/input"
import { Button } from "@workspace/ui/components/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@workspace/ui/components/dropdown-menu"
import {
  Search,
  PenSquare,
  MoreVertical,
  Archive,
  Trash2,
  Pin,
  Check,
  EyeOff,
} from "lucide-react"
import { cn } from "@workspace/ui/lib/utils"
import { toast } from "sonner"
import { PageHeader } from "@/components/chat/Pageheader.tsx"

const allChats = [
  {
    id: "1",
    name: "Alice Johnson",
    lastMessage: "Hey! How are you?",
    time: "10:30",
    unread: 0,
    online: true,
  },
  {
    id: "2",
    name: "Family Group",
    lastMessage: "Mom: Dinner at 7?",
    time: "09:15",
    unread: 3,
    isGroup: true,
  },
  {
    id: "3",
    name: "John Doe",
    lastMessage: "See you soon!",
    time: "Yesterday",
    unread: 0,
  },
  {
    id: "4",
    name: "Design Team",
    lastMessage: "Sarah: New mockups",
    time: "Yesterday",
    unread: 0,
    isGroup: true,
  },
  {
    id: "5",
    name: "Mark Wilson",
    lastMessage: "Photo",
    time: "Yesterday",
    unread: 0,
  },
]

export default function ChatsHomePage() {
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState("all")
  const [query, setQuery] = useState("")
  const [chats, setChats] = useState(allChats)

  const filteredChats = chats.filter((chat) => {
    const matchesSearch = chat.name.toLowerCase().includes(query.toLowerCase())
    if (activeTab === "unread") return matchesSearch && chat.unread > 0
    if (activeTab === "groups") return matchesSearch && chat.isGroup
    return matchesSearch
  })

  const handleAction = (action: string, chat: any) => {
    switch (action) {
      case "archive":
        toast.success(`${chat.name} archived`)
        break
      case "delete":
        setChats((prev) => prev.filter((c) => c.id !== chat.id))
        toast.success(`${chat.name} deleted`)
        break
      case "pin":
        toast.success(`${chat.name} pinned`)
        break
      case "markRead":
        setChats((prev) =>
          prev.map((c) => (c.id === chat.id ? { ...c, unread: 0 } : c))
        )
        toast.success("Marked as read")
        break
      case "mute":
        toast.success(`${chat.name} muted`)
        break
      default:
        break
    }
  }

  return (
    <div className="flex h-full w-full flex-col bg-background">
      <PageHeader
        title="Messages"
        actions={
          <Button
            variant="ghost"
            size="icon"
            className="h-9 w-9 text-foreground/70 hover:text-foreground"
            aria-label="Search"
            onClick={() => navigate("/search")}
          >
            <Search className="h-5 w-5" />
          </Button>
        }
      />

      <div className="px-4 pb-3">
        <div className="relative">
          <Search className="absolute top-3 left-3 h-4 w-4 text-foreground/50" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search"
            className="h-10 rounded-full border-none bg-muted pl-9 text-foreground placeholder:text-foreground/50 focus-visible:ring-1 focus-visible:ring-primary"
          />
        </div>
      </div>

      <div className="flex gap-4 px-4 pb-2">
        {["all", "unread", "groups"].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={cn(
              "border-b-2 pb-2 text-sm font-semibold capitalize transition-colors",
              activeTab === tab
                ? "border-primary text-primary"
                : "border-transparent text-foreground/60 hover:text-foreground"
            )}
          >
            {tab === "all" ? "All" : tab}
          </button>
        ))}
      </div>

      <ScrollArea className="flex-1">
        <div className="px-4">
          {filteredChats.length === 0 ? (
            <p className="py-10 text-center text-sm text-foreground/60">
              No chats found.
            </p>
          ) : (
            filteredChats.map((chat) => (
              <div
                key={chat.id}
                className="flex w-full items-center gap-3 rounded-xl px-2 py-3 text-left transition-colors hover:bg-accent"
                onClick={() =>
                  navigate(
                    chat.isGroup
                      ? `/chats/group/${chat.id}`
                      : `/chats/${chat.id}`
                  )
                }
                onContextMenu={(e) => {
                  e.preventDefault() /* Optionally handle right-click here */
                }}
              >
                <div className="relative">
                  <Avatar className="h-12 w-12">
                    <AvatarFallback className="bg-primary/10 text-primary">
                      {chat.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")
                        .slice(0, 2)}
                    </AvatarFallback>
                  </Avatar>
                  {chat.online && (
                    <span className="bg-success absolute right-0 bottom-0 h-3 w-3 rounded-full border-2 border-background" />
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between">
                    <h3 className="truncate font-semibold text-foreground">
                      {chat.name}
                    </h3>
                    <span className="text-xs text-foreground/60">
                      {chat.time}
                    </span>
                  </div>
                  <div className="mt-0.5 flex items-center justify-between">
                    <p className="truncate text-sm text-foreground/60">
                      {chat.lastMessage}
                    </p>
                    {chat.unread > 0 && (
                      <Badge className="ml-2 h-5 min-w-5 rounded-full bg-primary px-1.5 text-[11px] text-primary-foreground">
                        {chat.unread}
                      </Badge>
                    )}
                  </div>
                </div>

                {/* Context Menu */}
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 text-foreground/60 hover:text-foreground"
                      aria-label="Chat options"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <MoreVertical className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-48">
                    <DropdownMenuLabel>Actions</DropdownMenuLabel>
                    <DropdownMenuItem
                      onClick={(e) => {
                        e.stopPropagation()
                        handleAction("archive", chat)
                      }}
                    >
                      <Archive className="mr-2 h-4 w-4" /> Archive
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      onClick={(e) => {
                        e.stopPropagation()
                        handleAction("pin", chat)
                      }}
                    >
                      <Pin className="mr-2 h-4 w-4" /> Pin
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      onClick={(e) => {
                        e.stopPropagation()
                        handleAction("markRead", chat)
                      }}
                    >
                      <Check className="mr-2 h-4 w-4" /> Mark read
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      onClick={(e) => {
                        e.stopPropagation()
                        handleAction("mute", chat)
                      }}
                    >
                      <EyeOff className="mr-2 h-4 w-4" /> Mute
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem
                      className="text-destructive focus:text-destructive"
                      onClick={(e) => {
                        e.stopPropagation()
                        handleAction("delete", chat)
                      }}
                    >
                      <Trash2 className="mr-2 h-4 w-4" /> Delete
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            ))
          )}
        </div>
      </ScrollArea>

      <Button
        className="absolute right-4 bottom-20 h-14 w-14 rounded-full bg-primary shadow-lg hover:bg-primary/90"
        onClick={() => navigate("/chats/new")}
        aria-label="New chat"
      >
        <PenSquare className="h-6 w-6 text-primary-foreground" />
      </Button>
    </div>
  )
}
