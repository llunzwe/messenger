import { useNavigate } from "react-router-dom"
import { Avatar, AvatarFallback } from "@workspace/ui/components/avatar"
import { ScrollArea } from "@workspace/ui/components/scroll-area"
import { ArrowLeft, Star } from "lucide-react"

const starredMessages = [
  {
    id: "1",
    from: "Sarah Chen",
    content: "The final designs are approved. Great work everyone!",
    chat: "Sarah Chen",
    time: "Yesterday",
  },
  {
    id: "2",
    from: "You",
    content: "Meeting notes: Q3 roadmap priorities are locked.",
    chat: "Product Team",
    time: "Mar 10",
  },
  {
    id: "3",
    from: "Alex Rivera",
    content: "API keys have been rotated. Please update your local env.",
    chat: "Engineering",
    time: "Mar 8",
  },
]

export default function StarredMessagesPage() {
  const navigate = useNavigate()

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
        <div className="flex items-center gap-2">
          <Star className="h-5 w-5 text-amber-500" />
          <h1 className="text-xl font-bold text-foreground">
            Starred Messages
          </h1>
        </div>
      </header>

      <ScrollArea className="flex-1">
        <div className="divide-y divide-border">
          {starredMessages.map((msg) => (
            <div
              key={msg.id}
              className="px-4 py-4 transition-colors hover:bg-accent"
            >
              <div className="flex items-start gap-3">
                <Avatar className="mt-0.5 h-9 w-9">
                  <AvatarFallback className="bg-primary/10 text-xs text-primary">
                    {msg.from
                      .split(" ")
                      .map((n) => n[0])
                      .join("")
                      .slice(0, 2)}
                  </AvatarFallback>
                </Avatar>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-medium text-foreground">
                      {msg.from}
                    </p>
                    <span className="shrink-0 text-xs text-muted-foreground">
                      {msg.time}
                    </span>
                  </div>
                  <p className="mt-1 text-sm leading-relaxed text-foreground">
                    {msg.content}
                  </p>
                  <p className="mt-1.5 text-xs text-muted-foreground">
                    in {msg.chat}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </ScrollArea>
    </div>
  )
}
