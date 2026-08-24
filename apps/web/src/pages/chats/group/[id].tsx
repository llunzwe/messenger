import { useState } from "react"
import { Avatar, AvatarFallback } from "@workspace/ui/components/avatar"
import { Button } from "@workspace/ui/components/button"
import { ScrollArea } from "@workspace/ui/components/scroll-area"
import { Badge } from "@workspace/ui/components/badge"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@workspace/ui/components/dropdown-menu"
import {
  MoreVertical,
  ArrowLeft,
  Info,
  BellOff,
  LogOut,
  FileText,
} from "lucide-react"
import { cn } from "@workspace/ui/lib/utils"
import { useNavigate } from "react-router-dom"
import { ChatComposer } from "@/components/chat/ChatComposer"
import { EmptyChatState } from "@/components/chat/EmptyChatState"
import { toast } from "sonner"

const initialGroupMessages = [
  {
    id: "1",
    sender: "Mom",
    content: "Dinner at 7? 🍝",
    time: "09:50",
    isMe: false,
  },
  {
    id: "2",
    sender: "Dad",
    content: "Sounds good!",
    time: "09:51",
    isMe: false,
  },
  {
    id: "3",
    sender: "Liam",
    content: "Can't wait! 😄",
    time: "09:52",
    isMe: false,
  },
  {
    id: "4",
    sender: "Me",
    content: "See you all then! 👋",
    time: "09:53",
    isMe: true,
  },
]

export default function GroupChatPage() {
  const navigate = useNavigate()
  const [messages, setMessages] = useState(initialGroupMessages)
  const [showMenu, setShowMenu] = useState(false)

  const handleSend = (message: string) => {
    setMessages((prev) => [
      ...prev,
      {
        id: String(Date.now()),
        sender: "Me",
        content: message,
        time: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
        isMe: true,
      },
    ])
  }

  const handleMenuAction = (action: string) => {
    setShowMenu(false)
    if (action === "info") navigate("/chats/group/2/info")
    if (action === "mute") toast.success("Group notifications muted")
    if (action === "leave") {
      toast.success("You have left the group")
      navigate("/chats")
    }
    if (action === "clear") {
      setMessages([])
      toast.success("Group messages cleared")
    }
  }

  return (
    <div className="flex h-full flex-col bg-background">
      {/* Header */}
      <header className="flex items-center justify-between border-b bg-background px-4 py-3">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate(-1)}
            className="flex h-9 w-9 items-center justify-center rounded-full hover:bg-accent"
            aria-label="Back"
          >
            <ArrowLeft className="h-5 w-5 text-foreground" />
          </button>
          <Avatar className="h-10 w-10">
            <AvatarFallback className="bg-primary/10 text-primary">
              FG
            </AvatarFallback>
          </Avatar>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="font-semibold text-foreground">Family Group</h2>
              <Badge
                variant="secondary"
                className="h-5 text-[10px] text-muted-foreground"
              >
                5 members
              </Badge>
            </div>
            <p className="text-xs text-muted-foreground">Mom, Dad, Liam + 2</p>
          </div>
        </div>
        <div className="relative">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="h-9 w-9"
                aria-label="More options"
              >
                <MoreVertical className="h-4 w-4 text-foreground" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48">
              <DropdownMenuItem onClick={() => handleMenuAction("info")}>
                <Info className="mr-2 h-4 w-4" /> Group Info
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => handleMenuAction("mute")}>
                <BellOff className="mr-2 h-4 w-4" /> Mute Notifications
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => handleMenuAction("clear")}>
                <FileText className="mr-2 h-4 w-4" /> Clear Messages
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                className="text-destructive focus:text-destructive"
                onClick={() => handleMenuAction("leave")}
              >
                <LogOut className="mr-2 h-4 w-4" /> Leave Group
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </header>

      {/* Messages Area */}
      <ScrollArea className="flex-1 px-4 py-6">
        {messages.length === 0 ? (
          <EmptyChatState name="Group" />
        ) : (
          <div className="space-y-4">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={cn(
                  "flex",
                  msg.isMe ? "justify-end" : "justify-start"
                )}
              >
                <div
                  className={cn(
                    "max-w-[80%] rounded-2xl px-4 py-2.5 shadow-sm",
                    msg.isMe
                      ? "rounded-br-sm bg-primary text-primary-foreground"
                      : "rounded-bl-sm border bg-card text-foreground"
                  )}
                >
                  {!msg.isMe && (
                    <p className="mb-1 text-xs font-semibold text-primary">
                      {msg.sender}
                    </p>
                  )}
                  <p className="text-sm leading-relaxed">{msg.content}</p>
                  <p
                    className={cn(
                      "mt-1 text-[10px]",
                      msg.isMe
                        ? "text-right text-primary-foreground/70"
                        : "text-left text-muted-foreground"
                    )}
                  >
                    {msg.time}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </ScrollArea>

      {/* Composer */}
      <ChatComposer
        onSend={handleSend}
        placeholder="Message Family Group"
        isGroup
      />
    </div>
  )
}
