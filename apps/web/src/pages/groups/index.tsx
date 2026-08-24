import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { Avatar, AvatarFallback } from "@workspace/ui/components/avatar"
import { Input } from "@workspace/ui/components/input"
import { ScrollArea } from "@workspace/ui/components/scroll-area"
import { Button } from "@workspace/ui/components/button"
import { Search, Plus, Users } from "lucide-react"
import { Badge } from "@workspace/ui/components/badge"

const initialGroups = [
  { id: "1", name: "Family Group", lastMessage: "Mom: Dinner at 7?", time: "09:15", unread: 3, members: 5 },
  { id: "2", name: "Design Team", lastMessage: "Sarah: New mockups", time: "Yesterday", unread: 0, members: 12 },
  { id: "3", name: "Product Team", lastMessage: "Alex: Let's ship this Friday", time: "15m", unread: 12, members: 8 },
  { id: "4", name: "Engineering", lastMessage: "Deployment completed successfully", time: "3h", unread: 0, members: 25 },
]

export default function GroupsPage() {
  const navigate = useNavigate()
  const [query, setQuery] = useState("")
  const [groups, setGroups] = useState(initialGroups)
  
  const filteredGroups = groups.filter((group) =>
    group.name.toLowerCase().includes(query.toLowerCase())
  )
  
  return (
    <div className="flex h-full flex-col bg-background">
      <header className="flex items-center justify-between px-4 py-3">
        <div className="flex items-center gap-2">
          <h1 className="text-2xl font-bold text-foreground">Groups</h1>
          <Badge className="bg-primary text-primary-foreground">{groups.length}</Badge>
        </div>
        <div className="flex gap-2">
          <Button variant="ghost" size="icon" className="h-10 w-10 text-muted-foreground" onClick={() => navigate("/search")}>
            <Search className="h-5 w-5" />
          </Button>
        </div>
      </header>
      
      <div className="px-4 pb-3">
        <div className="relative">
          <Search className="absolute top-3 left-3 h-4 w-4 text-muted-foreground" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search groups"
            className="h-10 rounded-full border-none bg-muted pl-9 text-foreground placeholder:text-muted-foreground focus-visible:ring-1 focus-visible:ring-primary"
          />
        </div>
      </div>
      
      <ScrollArea className="flex-1">
        <div className="px-4">
          {filteredGroups.length === 0 ? (
            <p className="py-10 text-center text-sm text-muted-foreground">No groups found.</p>
          ) : (
            filteredGroups.map((group) => (
              <button
                key={group.id}
                className="flex w-full items-center gap-3 rounded-xl px-2 py-3 text-left transition-colors hover:bg-accent"
                onClick={() => navigate(`/chats/group/${group.id}`)}
              >
                <div className="relative">
                  <Avatar className="h-12 w-12">
                    <AvatarFallback className="bg-primary/10 text-primary">
                      {group.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                    </AvatarFallback>
                  </Avatar>
                  <span className="absolute -right-1 -bottom-1 flex h-5 w-5 items-center justify-center rounded-full border border-background bg-primary">
                    <Users className="h-2.5 w-2.5 text-primary-foreground" />
                  </span>
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between">
                    <h3 className="truncate font-semibold text-foreground">{group.name}</h3>
                    <span className="text-xs text-muted-foreground">{group.time}</span>
                  </div>
                  <div className="mt-0.5 flex items-center justify-between">
                    <p className="truncate text-sm text-muted-foreground">{group.lastMessage}</p>
                    {group.unread > 0 && (
                      <Badge className="ml-2 h-5 min-w-5 rounded-full bg-primary px-1.5 text-[11px] text-primary-foreground">{group.unread}</Badge>
                    )}
                  </div>
                </div>
              </button>
            ))
          )}
        </div>
      </ScrollArea>
      
      <Button
        className="absolute right-4 bottom-20 h-14 w-14 rounded-full bg-primary shadow-lg hover:bg-primary/90"
        onClick={() => navigate("/chats/new-group")}
        aria-label="New group"
      >
        <Plus className="h-6 w-6 text-primary-foreground" />
      </Button>
    </div>
  )
}