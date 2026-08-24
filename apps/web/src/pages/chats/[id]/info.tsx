import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { Avatar, AvatarFallback } from "@workspace/ui/components/avatar"
import { Button } from "@workspace/ui/components/button"
import { ScrollArea } from "@workspace/ui/components/scroll-area"
import { Separator } from "@workspace/ui/components/separator"
import { Switch } from "@workspace/ui/components/switch"
import {
  ArrowLeft,
  BellOff,
  Search,
  Image,
  Star,
  Trash2,
  Ban,
  ChevronRight,
} from "lucide-react"
import { toast } from "sonner"

export default function ChatInfoPage() {
  const navigate = useNavigate()
  const [muted, setMuted] = useState(false)
  const [disappearing, setDisappearing] = useState(false)

  const handleBlock = () => {
    toast.success("Sarah Chen blocked")
    navigate(-1)
  }
  const handleDelete = () => {
    toast.success("Chat deleted")
    navigate(-1)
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
        <h1 className="text-xl font-bold text-foreground">Contact Info</h1>
      </header>

      <ScrollArea className="flex-1">
        <div className="flex flex-col items-center border-b px-6 py-8">
          <Avatar className="mb-4 h-24 w-24">
            <AvatarFallback className="text-2xl">SC</AvatarFallback>
          </Avatar>
          <h2 className="text-xl font-bold text-foreground">Sarah Chen</h2>
          <p className="text-sm text-muted-foreground">+1 234 567 8901</p>
          <p className="mt-1 text-sm text-emerald-500">Online</p>
          <div className="mt-6 flex gap-6">
            <button
              className="flex flex-col items-center gap-1"
              onClick={() => toast.info("Searching messages...")}
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-muted">
                <Search className="h-5 w-5 text-foreground" />
              </div>
              <span className="text-xs text-foreground">Search</span>
            </button>
            <button
              className="flex flex-col items-center gap-1"
              onClick={() => {
                setMuted(!muted)
                toast.success(muted ? "Unmuted" : "Muted")
              }}
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-muted">
                <BellOff className="h-5 w-5 text-foreground" />
              </div>
              <span className="text-xs text-foreground">
                {muted ? "Unmute" : "Mute"}
              </span>
            </button>
          </div>
        </div>

        <div className="space-y-2 p-4">
          <button
            className="flex w-full items-center justify-between rounded-xl p-4 hover:bg-accent"
            onClick={() => navigate("/chats/media/1")}
          >
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-100">
                <Image className="h-5 w-5 text-amber-600" />
              </div>
              <div>
                <p className="font-medium text-foreground">
                  Media, links and docs
                </p>
                <p className="text-xs text-muted-foreground">234</p>
              </div>
            </div>
            <ChevronRight className="h-5 w-5 text-muted-foreground" />
          </button>
          <button
            className="flex w-full items-center justify-between rounded-xl p-4 hover:bg-accent"
            onClick={() => navigate("/starred")}
          >
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-yellow-100">
                <Star className="h-5 w-5 text-yellow-600" />
              </div>
              <div>
                <p className="font-medium text-foreground">Starred messages</p>
                <p className="text-xs text-muted-foreground">12</p>
              </div>
            </div>
            <ChevronRight className="h-5 w-5 text-muted-foreground" />
          </button>
        </div>

        <Separator />

        <div className="space-y-4 p-4">
          <div className="flex items-center justify-between rounded-xl p-2">
            <span className="font-medium text-foreground">
              Disappearing messages
            </span>
            <Switch
              checked={disappearing}
              onCheckedChange={setDisappearing}
              className="data-[state=checked]:bg-primary"
            />
          </div>
          <div className="flex items-center justify-between rounded-xl p-2">
            <span className="font-medium text-foreground">
              Mute notifications
            </span>
            <Switch
              checked={muted}
              onCheckedChange={setMuted}
              className="data-[state=checked]:bg-primary"
            />
          </div>
        </div>

        <Separator />

        <div className="space-y-1 p-4">
          <Button
            variant="ghost"
            className="text-danger w-full justify-start gap-3"
            onClick={handleBlock}
          >
            <Ban className="h-4 w-4" /> Block Sarah Chen
          </Button>
          <Button
            variant="ghost"
            className="text-danger w-full justify-start gap-3"
            onClick={handleDelete}
          >
            <Trash2 className="h-4 w-4" /> Delete Chat
          </Button>
        </div>
      </ScrollArea>
    </div>
  )
}
