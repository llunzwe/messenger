import { useNavigate } from "react-router-dom"
import { Avatar, AvatarFallback } from "@workspace/ui/components/avatar"
import { Button } from "@workspace/ui/components/button"
import { ScrollArea } from "@workspace/ui/components/scroll-area"
import { Plus, Camera, ArrowLeft } from "lucide-react"

const myStatus = { hasUpdate: false }
const recentUpdates = [
  { id: "1", name: "Sarah Chen", time: "12 minutes ago", viewed: false },
  { id: "2", name: "Alex Rivera", time: "45 minutes ago", viewed: false },
  { id: "3", name: "Priya Patel", time: "2 hours ago", viewed: true },
]
const viewedUpdates = [
  { id: "4", name: "Elena Vargas", time: "Yesterday" },
  { id: "5", name: "David Kim", time: "Yesterday" },
]

export default function StatusPage() {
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
        <h1 className="text-xl font-bold text-foreground">Status</h1>
      </header>

      <ScrollArea className="flex-1">
        <div className="border-b px-4 py-4">
          <div className="flex items-center gap-4">
            <div className="relative">
              <Avatar className="h-14 w-14">
                <AvatarFallback className="bg-primary/10 text-lg text-primary">
                  YO
                </AvatarFallback>
              </Avatar>
              <Button
                size="icon"
                className="absolute -right-1 -bottom-1 h-7 w-7 rounded-full bg-primary hover:bg-primary/90"
                aria-label="Add status"
              >
                <Plus className="h-3.5 w-3.5" />
              </Button>
            </div>
            <div>
              <p className="font-medium text-foreground">My Status</p>
              <p className="text-sm text-muted-foreground">
                {myStatus.hasUpdate
                  ? "Tap to view your update"
                  : "Tap to add status update"}
              </p>
            </div>
          </div>
        </div>

        <div className="px-4 py-3">
          <p className="mb-3 text-xs font-semibold tracking-wider text-muted-foreground uppercase">
            Recent updates
          </p>
          <div className="space-y-1">
            {recentUpdates.map((update) => (
              <button
                key={update.id}
                className="flex w-full items-center gap-3 rounded-lg p-2 text-left transition-colors hover:bg-accent"
              >
                <div
                  className={`rounded-full p-0.5 ${update.viewed ? "bg-muted" : "bg-primary"}`}
                >
                  <Avatar className="h-11 w-11 border-2 border-background">
                    <AvatarFallback className="bg-primary/10 text-primary">
                      {update.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                </div>
                <div>
                  <p className="font-medium text-foreground">{update.name}</p>
                  <p className="text-sm text-muted-foreground">{update.time}</p>
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="px-4 py-3">
          <p className="mb-3 text-xs font-semibold tracking-wider text-muted-foreground uppercase">
            Viewed updates
          </p>
          <div className="space-y-1">
            {viewedUpdates.map((update) => (
              <button
                key={update.id}
                className="flex w-full items-center gap-3 rounded-lg p-2 text-left transition-colors hover:bg-accent"
              >
                <div className="rounded-full bg-muted p-0.5">
                  <Avatar className="h-11 w-11 border-2 border-background">
                    <AvatarFallback className="bg-primary/10 text-primary">
                      {update.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                </div>
                <div>
                  <p className="font-medium text-foreground">{update.name}</p>
                  <p className="text-sm text-muted-foreground">{update.time}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </ScrollArea>
    </div>
  )
}
