import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { Avatar, AvatarFallback } from "@workspace/ui/components/avatar"
import { Button } from "@workspace/ui/components/button"
import { ScrollArea } from "@workspace/ui/components/scroll-area"
import { ArrowLeft, Archive, ArchiveRestore } from "lucide-react"
import { toast } from "sonner"

const initialArchived = [
  {
    id: "1",
    name: "Old Project Team",
    lastMessage: "Thanks everyone, project closed.",
    time: "Mar 12",
  },
  {
    id: "2",
    name: "Vendor Support",
    lastMessage: "Your ticket has been resolved.",
    time: "Feb 28",
  },
  {
    id: "3",
    name: "Marketing Q1",
    lastMessage: "Final report attached.",
    time: "Jan 15",
  },
]

export default function ArchivedChatsPage() {
  const navigate = useNavigate()
  const [archivedChats, setArchivedChats] = useState(initialArchived)

  const handleUnarchive = (id: string) => {
    const chat = archivedChats.find((c) => c.id === id)
    setArchivedChats((prev) => prev.filter((c) => c.id !== id))
    toast.success(`${chat?.name} unarchived successfully`)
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
        <div className="flex items-center gap-2">
          <Archive className="h-5 w-5 text-foreground" />
          <h1 className="text-xl font-bold text-foreground">Archived Chats</h1>
        </div>
      </header>

      <ScrollArea className="flex-1">
        {archivedChats.length === 0 ? (
          <div className="flex h-64 flex-col items-center justify-center px-6 text-center">
            <Archive className="mb-4 h-12 w-12 text-muted-foreground" />
            <h3 className="font-medium text-foreground">No archived chats</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Chats you archive will appear here
            </p>
          </div>
        ) : (
          <div className="divide-y">
            {archivedChats.map((chat) => (
              <div
                key={chat.id}
                className="flex items-center justify-between px-4 py-4 transition-colors hover:bg-accent"
              >
                <div className="flex items-center gap-3">
                  <Avatar className="h-11 w-11">
                    <AvatarFallback className="bg-muted text-muted-foreground">
                      {chat.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")
                        .slice(0, 2)}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-medium text-foreground">{chat.name}</p>
                    <p className="max-w-[200px] truncate text-sm text-muted-foreground">
                      {chat.lastMessage}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-muted-foreground">
                    {chat.time}
                  </span>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleUnarchive(chat.id)}
                    className="text-primary"
                  >
                    <ArchiveRestore className="mr-1 h-4 w-4" />
                    Unarchive
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </ScrollArea>
    </div>
  )
}
