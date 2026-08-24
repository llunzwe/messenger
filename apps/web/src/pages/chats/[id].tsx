import { useState } from "react"
import { Avatar, AvatarFallback } from "@workspace/ui/components/avatar"
import { Button } from "@workspace/ui/components/button"
import { ScrollArea } from "@workspace/ui/components/scroll-area"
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
  UserX,
  BellOff,
  Trash2,
  Info,
  FileText,
} from "lucide-react"
import { cn } from "@workspace/ui/lib/utils"
import { useNavigate } from "react-router-dom"
import { ChatComposer } from "@/components/chat/ChatComposer"
import { EmptyChatState } from "@/components/chat/EmptyChatState"
import { toast } from "sonner"

const initialMessages = [
  {
    id: "1",
    content: "Hey! How are you?",
    sender: "Alice",
    time: "10:30",
    isMe: false,
  },
  {
    id: "2",
    content: "I'm good, thanks! How about you?",
    sender: "Me",
    time: "10:31",
    isMe: true,
  },
  {
    id: "3",
    content: "Doing great! Check out this photo.",
    sender: "Alice",
    time: "10:32",
    isMe: false,
    image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=400",
  },
  {
    id: "4",
    content: "Wow! Beautiful 😍",
    sender: "Me",
    time: "10:33",
    isMe: true,
  },
]

export default function ChatPage() {
  const navigate = useNavigate()
  const [messages, setMessages] = useState(initialMessages)
  const [showMenu, setShowMenu] = useState(false)

  const handleSend = (message: string) => {
    const newMessage = {
      id: String(Date.now()),
      content: message,
      sender: "Me",
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
      isMe: true,
    }
    setMessages((prev) => [...prev, newMessage])
  }

  const handleMenuAction = (action: string) => {
    setShowMenu(false)
    switch (action) {
      case "info":
        navigate("/chats/info/1")
        break
      case "mute":
        toast.success("Notifications muted")
        break
      case "block":
        toast.success("User blocked")
        break
      case "delete":
        toast.success("Chat deleted")
        navigate("/chats")
        break
      case "clear":
        setMessages([])
        toast.success("Messages cleared")
        break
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
            <AvatarFallback className="bg-primary/10 text-sm text-primary">
              AJ
            </AvatarFallback>
          </Avatar>
          <div>
            <h2 className="font-semibold text-foreground">Alice Johnson</h2>
            <p className="text-xs text-emerald-500">online</p>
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
                <Info className="mr-2 h-4 w-4" /> Contact Info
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
                onClick={() => handleMenuAction("block")}
              >
                <UserX className="mr-2 h-4 w-4" /> Block User
              </DropdownMenuItem>
              <DropdownMenuItem
                className="text-destructive focus:text-destructive"
                onClick={() => handleMenuAction("delete")}
              >
                <Trash2 className="mr-2 h-4 w-4" /> Delete Chat
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </header>
      <PageHeader
        title="Alice Johnson"
        subtitle="online"
        showBack
        actions={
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
                <Info className="mr-2 h-4 w-4" /> Contact Info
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
                onClick={() => handleMenuAction("block")}
              >
                <UserX className="mr-2 h-4 w-4" /> Block User
              </DropdownMenuItem>
              <DropdownMenuItem
                className="text-destructive focus:text-destructive"
                onClick={() => handleMenuAction("delete")}
              >
                <Trash2 className="mr-2 h-4 w-4" /> Delete Chat
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        }
      />

      {/* Messages Area */}
      <ScrollArea className="flex-1 px-4 py-6">
        {messages.length === 0 ? (
          <EmptyChatState name="shadcn" />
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
                  {msg.image && (
                    <img
                      src={msg.image}
                      alt="attachment"
                      className="mb-2 h-48 w-full rounded-lg object-cover"
                    />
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
                    {msg.isMe && (
                      <span className="ml-1 text-primary-foreground">✓✓</span>
                    )}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </ScrollArea>

      {/* Composer */}
      <ChatComposer onSend={handleSend} placeholder={`Message Alice Johnson`} />
    </div>
  )
}
