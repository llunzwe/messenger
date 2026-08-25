import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@workspace/ui/lib/utils"
import { ConversationItem, type ConversationParticipant, type LastMessage } from "./conversation-item"

const conversationListVariants = cva("flex flex-col", {
  variants: {
    variant: {
      default: "",
      bordered: "border-r border-border",
    },
  },
  defaultVariants: {
    variant: "default",
  },
})

export interface ConversationListProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect">,
    VariantProps<typeof conversationListVariants> {
  conversations: Array<{
    id: string
    participants: ConversationParticipant[]
    lastMessage?: LastMessage
    unreadCount?: number
    isPinned?: boolean
    isMuted?: boolean
    isGroup?: boolean
    groupName?: string
    typingUsers?: string[]
  }>
  activeConversationId?: string
  onSelect?: (conversationId: string) => void
  showEmptyState?: boolean
  emptyStateText?: string
}

const ConversationList = React.forwardRef<HTMLDivElement, ConversationListProps>(
  (
    {
      className,
      variant,
      conversations,
      activeConversationId,
      onSelect,
      showEmptyState = true,
      emptyStateText = "No conversations yet",
      ...props
    },
    ref
  ) => {
    // Separate pinned and unpinned conversations
    const { pinned, unpinned } = React.useMemo(() => {
      return conversations.reduce(
        (acc, conv) => {
          if (conv.isPinned) {
            acc.pinned.push(conv)
          } else {
            acc.unpinned.push(conv)
          }
          return acc
        },
        { pinned: [] as typeof conversations, unpinned: [] as typeof conversations }
      )
    }, [conversations])

    const allConversations = [...pinned, ...unpinned]

    const handleSelect = React.useCallback(
      (conversationId: string) => {
        onSelect?.(conversationId)
      },
      [onSelect]
    )

    if (conversations.length === 0 && showEmptyState) {
      return (
        <div
          ref={ref}
          data-slot="conversation-list"
          className={cn(
            "flex flex-1 items-center justify-center p-4 text-center",
            className
          )}
          {...props}
        >
          <div className="flex flex-col items-center gap-2">
            <svg
              className="size-12 text-muted-foreground/50"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            </svg>
            <p className="text-sm text-muted-foreground">{emptyStateText}</p>
          </div>
        </div>
      )
    }

    return (
      <div
        ref={ref}
        data-slot="conversation-list"
        className={cn(conversationListVariants({ variant, className }))}
        role="listbox"
        aria-label="Conversations"
        {...props}
      >
        {pinned.length > 0 && (
          <>
            <div className="px-3 py-2">
              <h2 className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Pinned
              </h2>
            </div>
            {pinned.map((conversation) => (
              <ConversationItem
                key={conversation.id}
                id={conversation.id}
                participants={conversation.participants}
                lastMessage={conversation.lastMessage}
                unreadCount={conversation.unreadCount}
                isPinned={conversation.isPinned}
                isMuted={conversation.isMuted}
                isGroup={conversation.isGroup}
                groupName={conversation.groupName}
                typingUsers={conversation.typingUsers}
                isActive={conversation.id === activeConversationId}
                onClick={() => handleSelect(conversation.id)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault()
                    handleSelect(conversation.id)
                  }
                }}
                tabIndex={0}
                role="option"
                aria-selected={conversation.id === activeConversationId}
              />
            ))}
            <div className="mx-3 my-2 h-px bg-border" />
          </>
        )}

        {unpinned.length > 0 && (
          <>
            {pinned.length > 0 && (
              <div className="px-3 py-2">
                <h2 className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Recent
                </h2>
              </div>
            )}
            {unpinned.map((conversation) => (
              <ConversationItem
                key={conversation.id}
                id={conversation.id}
                participants={conversation.participants}
                lastMessage={conversation.lastMessage}
                unreadCount={conversation.unreadCount}
                isPinned={conversation.isPinned}
                isMuted={conversation.isMuted}
                isGroup={conversation.isGroup}
                groupName={conversation.groupName}
                typingUsers={conversation.typingUsers}
                isActive={conversation.id === activeConversationId}
                onClick={() => handleSelect(conversation.id)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault()
                    handleSelect(conversation.id)
                  }
                }}
                tabIndex={0}
                role="option"
                aria-selected={conversation.id === activeConversationId}
              />
            ))}
          </>
        )}
      </div>
    )
  }
)
ConversationList.displayName = "ConversationList"

/**
 * Skeleton loader for conversation list
 */
const ConversationListSkeleton = React.forwardRef<
  HTMLDivElement,
  { count?: number; className?: string }
>(({ count = 5, className }, ref) => {
  return (
    <div
      ref={ref}
      data-slot="conversation-list-skeleton"
      className={cn("flex flex-col gap-1 p-3", className)}
    >
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className="flex items-center gap-3 rounded-xl p-3"
        >
          <div className="size-10 shrink-0 rounded-full bg-muted animate-pulse" />
          <div className="flex min-w-0 flex-1 flex-col gap-2">
            <div className="flex items-center justify-between">
              <div className="h-4 w-32 rounded bg-muted animate-pulse" />
              <div className="h-3 w-12 rounded bg-muted animate-pulse" />
            </div>
            <div className="h-3 w-48 rounded bg-muted animate-pulse" />
          </div>
        </div>
      ))}
    </div>
  )
})
ConversationListSkeleton.displayName = "ConversationListSkeleton"

export { ConversationList, ConversationListSkeleton, conversationListVariants }
