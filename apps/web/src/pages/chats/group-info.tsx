import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { Avatar, AvatarFallback } from "@workspace/ui/components/avatar"
import { Button } from "@workspace/ui/components/button"
import { Switch } from "@workspace/ui/components/switch"
import { Input } from "@workspace/ui/components/input"
import {
  ArrowLeft,
  Pencil,
  Image,
  Star,
  BellOff,
  ChevronRight,
  LogOut,
} from "lucide-react"
import { toast } from "sonner"

export default function GroupInfoPage() {
  const navigate = useNavigate()
  const [isEditingDescription, setIsEditingDescription] = useState(false)
  const [description, setDescription] = useState("")
  const [muted, setMuted] = useState(false)

  const handleSaveDescription = () => {
    setIsEditingDescription(false)
    toast.success("Group description updated")
  }

  const handleLeaveGroup = () => {
    toast.success("You have left the group")
    navigate("/chats")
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
        <h1 className="text-xl font-bold text-foreground">Group Info</h1>
      </header>

      <div className="flex-1 overflow-y-auto">
        <div className="flex flex-col items-center px-6 py-8">
          <div className="relative">
            <Avatar className="h-24 w-24">
              <AvatarFallback className="bg-primary/10 text-2xl text-primary">
                FG
              </AvatarFallback>
            </Avatar>
            <button
              className="absolute right-0 bottom-0 flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground hover:bg-primary/90"
              aria-label="Edit photo"
            >
              <Pencil className="h-3.5 w-3.5" />
            </button>
          </div>
          <h2 className="mt-4 text-2xl font-bold text-foreground">
            Family Group
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Group • 5 members
          </p>
        </div>

        <div className="border-t px-6 py-4">
          {isEditingDescription ? (
            <div className="flex gap-2">
              <Input
                autoFocus
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Add group description"
                className="h-10 flex-1 border-border bg-card"
              />
              <Button
                onClick={handleSaveDescription}
                className="bg-primary hover:bg-primary/90"
              >
                Save
              </Button>
            </div>
          ) : (
            <button
              className="flex w-full items-center gap-3 text-left"
              onClick={() => setIsEditingDescription(true)}
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                <Pencil className="h-4 w-4 text-primary" />
              </div>
              <span className="text-sm font-medium text-primary">
                Add group description
              </span>
            </button>
          )}
        </div>

        <div className="border-t">
          <button
            className="flex w-full items-center justify-between px-6 py-4 hover:bg-accent"
            onClick={() => toast.info("Opening media library...")}
          >
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-100">
                <Image className="h-5 w-5 text-amber-600" />
              </div>
              <div>
                <p className="font-medium text-foreground">
                  Media, links, and docs
                </p>
                <p className="text-xs text-muted-foreground">234</p>
              </div>
            </div>
            <ChevronRight className="h-5 w-5 text-muted-foreground" />
          </button>
          <button
            className="flex w-full items-center justify-between px-6 py-4 hover:bg-accent"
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

        <div className="flex items-center justify-between border-t px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted">
              <BellOff className="h-5 w-5 text-foreground" />
            </div>
            <span className="font-medium text-foreground">
              Mute notifications
            </span>
          </div>
          <Switch
            checked={muted}
            onCheckedChange={setMuted}
            className="data-[state=checked]:bg-primary"
          />
        </div>

        <div className="border-t p-4">
          <Button
            variant="outline"
            className="w-full border-red-200 text-red-600 hover:bg-red-50"
            onClick={handleLeaveGroup}
          >
            <LogOut className="mr-2 h-4 w-4" />
            Leave Group
          </Button>
        </div>
      </div>
    </div>
  )
}
