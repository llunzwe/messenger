import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupContent,
} from "@workspace/ui/components/sidebar"
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@workspace/ui/components/avatar"
import { Badge } from "@workspace/ui/components/badge"
import { Input } from "@workspace/ui/components/input"
import { Button } from "@workspace/ui/components/button"
import { ScrollArea } from "@workspace/ui/components/scroll-area"
import { Search, Plus, MoreVertical } from "lucide-react"
import { cn } from "@workspace/ui/lib/utils"

interface Conversation {
  id: string
  name: string
  lastMessage: string
  time: string
  unread: number
  avatar?: string
  isOnline?: boolean
  isGroup?: boolean
}

const mockConversations: Conversation[] = [
  {
    id: "1",
    name: "Sarah Chen",
    lastMessage: "The designs look great! When can we review?",
    time: "2m",
    unread: 3,
    isOnline: true,
  },
  {
    id: "2",
    name: "Product Team",
    lastMessage: "Alex: Let's ship this Friday",
    time: "15m",
    unread: 12,
    isGroup: true,
  },
  {
    id: "3",
    name: "Marcus Johnson",
    lastMessage: "Thanks for the update",
    time: "1h",
    unread: 0,
  },
  {
    id: "4",
    name: "Engineering",
    lastMessage: "Deployment completed successfully",
    time: "3h",
    unread: 0,
    isGroup: true,
  },
]

export function ConversationList() {
  return (
    <Sidebar collapsible="none" className="w-[340px] border-r">
      <SidebarHeader className="border-b px-4 py-3">
        <div className="mb-3 flex items-center justify-between">
          <h1 className="text-xl font-semibold tracking-tight">Messages</h1>
          <div className="flex gap-1">
            <Button variant="ghost" size="icon" className="h-8 w-8">
              <Plus className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="icon" className="h-8 w-8">
              <MoreVertical className="h-4 w-4" />
            </Button>
          </div>
        </div>
        <div className="relative">
          <Search className="absolute top-2.5 left-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search conversations..."
            className="h-9 bg-muted/50 pl-9"
          />
        </div>
      </SidebarHeader>

      <SidebarContent>
        <ScrollArea className="h-[calc(100vh-8rem)]">
          <SidebarGroup>
            <SidebarGroupLabel>Recent</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {mockConversations.map((conv) => (
                  <SidebarMenuItem key={conv.id}>
                    <SidebarMenuButton
                      className={cn(
                        "h-auto gap-3 px-3 py-3",
                        conv.unread > 0 && "bg-muted/40"
                      )}
                    >
                      <div className="relative">
                        <Avatar className="h-11 w-11">
                          <AvatarImage src={conv.avatar} />
                          <AvatarFallback className="text-sm font-medium">
                            {conv.name.slice(0, 2).toUpperCase()}
                          </AvatarFallback>
                        </Avatar>
                        {conv.isOnline && (
                          <span className="absolute right-0 bottom-0 h-3 w-3 rounded-full border-2 border-background bg-emerald-500" />
                        )}
                      </div>

                      <div className="min-w-0 flex-1 text-left">
                        <div className="flex items-center justify-between gap-2">
                          <span className="truncate font-medium">
                            {conv.name}
                          </span>
                          <span className="shrink-0 text-xs text-muted-foreground">
                            {conv.time}
                          </span>
                        </div>
                        <div className="mt-0.5 flex items-center justify-between gap-2">
                          <p className="truncate text-sm text-muted-foreground">
                            {conv.lastMessage}
                          </p>
                          {conv.unread > 0 && (
                            <Badge
                              variant="default"
                              className="h-5 min-w-5 rounded-full px-1.5 text-[11px]"
                            >
                              {conv.unread}
                            </Badge>
                          )}
                        </div>
                      </div>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </ScrollArea>
      </SidebarContent>
    </Sidebar>
  )
}
