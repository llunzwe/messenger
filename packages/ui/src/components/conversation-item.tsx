import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@workspace/ui/lib/utils"
import { AvatarWithPresence } from "./avatar"
import { Timestamp } from "./timestamp"
import { UnreadDot } from "./unread-badge"
import { TypingIndicator } from "./typing-indicator"

const conversationItemVariants = cva(
  "group relative flex w-full items-center gap-3 rounded-xl p-3 transition-colors hover:bg-muted/50 focus-visible:bg-muted/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
  {
    variants: {
      variant: {
        default: "",
        active: "bg-muted",
        unread: "bg-muted/70",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

export interface ConversationParticipant {
  id: string
  name: string
  avatar?: string
  presenceStatus?: "online" | "away" | "busy" | "offline"
}

export interface LastMessage {
  id: string
  content: string
  senderId: string
  senderName?: string
  timestamp: Date | string
  type: "text" | "image" | "file" | "link"
  isFromMe?: boolean
}

export interface ConversationItemProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof conversationItemVariants> {
  id: string
  participants: ConversationParticipant[]
  lastMessage?: LastMessage
  unreadCount?: number
  isPinned?: boolean
  isMuted?: boolean
  isGroup?: boolean
  groupName?: string
  typingUsers?: string[]
  isActive?: boolean
  showAvatar?: boolean
  avatarSize?: "sm" | "md" | "lg"
}

const ConversationItem = React.forwardRef<HTMLButtonElement, ConversationItemProps>(
  (
    {
      className,
      variant,
      id,
      participants,
      lastMessage,
      unreadCount = 0,
      isPinned = false,
      isMuted = false,
      isGroup = false,
      groupName,
      typingUsers = [],
      isActive = false,
      showAvatar = true,
      avatarSize = "md",
      ...props
    },
    ref
  ) => {
    const isTyping = typingUsers.length > 0
    
    // Get display name
    const displayName = React.useMemo(() => {
      if (isGroup && groupName) return groupName
      if (participants.length === 0) return "Unknown"
      if (participants.length === 1) return participants[0].name
      if (participants.length === 2) {
        // For 1:1 chats, show the other person's name
        return participants.map((p) => p.name).join(", ")
      }
      return `${participants[0].name} +${participants.length - 1}`
    }, [isGroup, groupName, participants])

    // Get avatar(s)
    const primaryParticipant = participants[0]
    const onlineCount = participants.filter((p) => p.presenceStatus === "online").length

    // Format last message preview
    const lastMessagePreview = React.useMemo(() => {
      if (!lastMessage) return null
      
      const prefix = lastMessage.type === "image" ? "📷 Photo" :
                     lastMessage.type === "file" ? "📎 File" :
                     lastMessage.type === "link" ? "🔗 Link" : ""
      
      const senderPrefix = lastMessage.isFromMe ? "You: " : 
                          (isGroup && lastMessage.senderName ? `${lastMessage.senderName}: ` : "")
      
      return `${prefix}${senderPrefix}${lastMessage.content.slice(0, 50)}${lastMessage.content.length > 50 ? "..." : ""}`
    }, [lastMessage, isGroup])

    return (
      <button
        ref={ref}
        data-slot="conversation-item"
        data-active={isActive}
        data-unread={unreadCount > 0}
        className={cn(
          conversationItemVariants({ variant: isActive ? "active" : variant, className })
        )}
        aria-label={`Conversation with ${displayName}`}
        aria-current={isActive ? "true" : undefined}
        {...props}
      >
        {/* Avatar */}
        {showAvatar && (
          <div className="relative shrink-0">
            <AvatarWithPresence
              src={primaryParticipant?.avatar}
              fallback={displayName.charAt(0)}
              alt={displayName}
              size={avatarSize}
              presenceStatus={isGroup ? undefined : primaryParticipant?.presenceStatus}
              showPresence={!isGroup}
            />
            {isPinned && (
              <span
                className="absolute -top-1 -right-1 rounded-full bg-primary p-0.5 text-background"
                aria-label="Pinned conversation"
              >
                <svg className="size-3" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M16 12V4H8V12L5 15V17H19V15L16 12Z" />
                </svg>
              </span>
            )}
          </div>
        )}

        {/* Content */}
        <div className="flex min-w-0 flex-1 flex-col items-start gap-1">
          {/* Header row */}
          <div className="flex w-full items-center justify-between gap-2">
            <div className="flex items-center gap-2 truncate">
              <span className="truncate font-medium text-foreground">
                {displayName}
              </span>
              {isMuted && (
                <span className="text-muted-foreground" aria-label="Muted">
                  <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="1" y1="1" x2="23" y2="23" />
                    <path d="M9 9v3a3 3 0 0 0 5.12 2.12M15 9.34V4a3 3 0 0 0-5.94-.6" />
                    <path d="M17 16.95A7 7 0 0 1 5 12v-2m14 0v2a7 7 0 0 1-.11 1.23" />
                  </svg>
                </span>
              )}
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <Timestamp date={lastMessage?.timestamp || Date.now()} size="xs" />
              {unreadCount > 0 && (
                <UnreadDot
                  size="sm"
                  color={unreadCount > 9 ? "mention" : "default"}
                />
              )}
            </div>
          </div>

          {/* Last message or typing indicator */}
          <div className="flex w-full items-center justify-between gap-2">
            <div className="min-w-0 flex-1">
              {isTyping ? (
                <TypingIndicator
                  userCount={typingUsers.length}
                  userNames={typingUsers}
                  showText={false}
                  variant="subtle"
                  size="sm"
                />
              ) : (
                <p className="truncate text-sm text-muted-foreground">
                  {lastMessagePreview || "No messages yet"}
                </p>
              )}
            </div>
            
            {/* Online count for groups */}
            {isGroup && onlineCount > 0 && (
              <span className="shrink-0 text-xs text-muted-foreground">
                {onlineCount}/{participants.length}
              </span>
            )}
          </div>
        </div>
      </button>
    )
  }
)
ConversationItem.displayName = "ConversationItem"

export { ConversationItem, conversationItemVariants }
