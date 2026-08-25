import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@workspace/ui/lib/utils"
import { AvatarWithPresence } from "./avatar"
import { Timestamp } from "./timestamp"
import { MessageStatus } from "./message-status"

const messageBubbleVariants = cva(
  "group/message relative flex max-w-[85%] gap-2",
  {
    variants: {
      alignment: {
        start: "self-start",
        end: "self-end flex-row-reverse",
      },
      variant: {
        sent: "",
        received: "",
      },
    },
    defaultVariants: {
      alignment: "start",
      variant: "received",
    },
  }
)

const bubbleContentVariants = cva(
  "relative rounded-2xl px-4 py-2 shadow-sm transition-shadow hover:shadow-md",
  {
    variants: {
      variant: {
        sent: "bg-message-sent text-message-sent-fg rounded-br-sm",
        received: "bg-message-received text-message-received-fg rounded-bl-sm",
      },
    },
    defaultVariants: {
      variant: "received",
    },
  }
)

export interface MessageReaction {
  emoji: string
  count: number
  users?: Array<{ id: string; name: string }>
  isOwn?: boolean
}

export interface MessageReference {
  messageId: string
  content: string
  senderName: string
}

export interface MessageBubbleProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof messageBubbleVariants>,
    VariantProps<typeof bubbleContentVariants> {
  id: string
  content: string
  sender: {
    id: string
    name: string
    avatar?: string
    presenceStatus?: "online" | "away" | "busy" | "offline"
  }
  timestamp: Date | string
  status?: "sending" | "sent" | "delivered" | "read" | "failed"
  type?: "text" | "image" | "file" | "link"
  reactions?: MessageReaction[]
  replyTo?: MessageReference
  edited?: boolean
  isOwn?: boolean
  showAvatar?: boolean
  showTimestamp?: boolean
  showStatus?: boolean
  avatarSize?: "sm" | "md" | "lg"
  onReact?: (emoji: string) => void
  onReply?: () => void
  onDelete?: () => void
  onForward?: () => void
  onEdit?: () => void
  onCopy?: () => void
}

const MessageBubble = React.forwardRef<HTMLDivElement, MessageBubbleProps>(
  (
    {
      className,
      alignment,
      variant,
      id,
      content,
      sender,
      timestamp,
      status = "sent",
      type = "text",
      reactions = [],
      replyTo,
      edited = false,
      isOwn = false,
      showAvatar = true,
      showTimestamp = true,
      showStatus = true,
      avatarSize = "md",
      onReact,
      onReply,
      onDelete,
      onForward,
      onEdit,
      onCopy,
      ...props
    },
    ref
  ) => {
    const [showActions, setShowActions] = React.useState(false)
    const [showReactionPicker, setShowReactionPicker] = React.useState(false)

    const handleMouseEnter = React.useCallback(() => {
      setShowActions(true)
    }, [])

    const handleMouseLeave = React.useCallback(() => {
      setShowActions(false)
      setShowReactionPicker(false)
    }, [])

    // Quick reactions for the action bar
    const quickReactions = ["👍", "❤️", "😂", "😮", "😢", "😡"]

    return (
      <div
        ref={ref}
        data-slot="message-bubble"
        data-alignment={alignment}
        data-variant={variant}
        data-own={isOwn}
        className={cn(
          messageBubbleVariants({ alignment, variant: isOwn ? "sent" : "received", className })
        )}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        role="article"
        aria-label={`Message from ${sender.name}`}
        {...props}
      >
        {/* Avatar - only show for received messages or when sender changes */}
        {showAvatar && !isOwn && (
          <AvatarWithPresence
            src={sender.avatar}
            fallback={sender.name.charAt(0)}
            alt={sender.name}
            size={avatarSize}
            presenceStatus={sender.presenceStatus}
            className="mt-auto"
          />
        )}

        {/* Message content container */}
        <div className="flex min-w-0 flex-col gap-1">
          {/* Sender name for group chats */}
          {!isOwn && showAvatar && (
            <span className="ml-1 text-xs font-medium text-muted-foreground">
              {sender.name}
            </span>
          )}

          {/* Reply preview */}
          {replyTo && (
            <div
              className={cn(
                "mb-1 cursor-pointer rounded-lg border-l-4 px-3 py-2 text-sm",
                isOwn
                  ? "border-message-sent-fg/30 bg-message-sent-fg/10"
                  : "border-muted-foreground/30 bg-muted/50"
              )}
              onClick={onReply}
              role="button"
              tabIndex={0}
              aria-label={`Replying to ${replyTo.senderName}: ${replyTo.content}`}
            >
              <span className="font-medium">{replyTo.senderName}</span>
              <p className="truncate text-muted-foreground">{replyTo.content}</p>
            </div>
          )}

          {/* Main bubble */}
          <div
            className={cn(bubbleContentVariants({ variant: isOwn ? "sent" : "received" }))}
            role="group"
          >
            {/* Message text */}
            <p className="whitespace-pre-wrap break-words text-sm leading-relaxed">
              {content}
            </p>

            {/* Edited indicator */}
            {edited && (
              <span className="ml-1 text-xs text-muted-foreground/70">(edited)</span>
            )}

            {/* Timestamp and status */}
            {(showTimestamp || showStatus) && (
              <div
                className={cn(
                  "mt-1 flex items-center justify-end gap-1.5",
                  isOwn ? "text-message-sent-fg/70" : "text-muted-foreground/70"
                )}
              >
                {showTimestamp && <Timestamp date={timestamp} size="xs" />}
                {showStatus && isOwn && (
                  <MessageStatus status={status} size="sm" />
                )}
              </div>
            )}
          </div>

          {/* Reactions */}
          {reactions.length > 0 && (
            <div
              className={cn(
                "flex flex-wrap gap-1",
                isOwn ? "justify-end" : "justify-start"
              )}
              role="group"
              aria-label="Reactions"
            >
              {reactions.map((reaction, index) => (
                <button
                  key={`${reaction.emoji}-${index}`}
                  className={cn(
                    "flex items-center gap-1 rounded-full px-2 py-0.5 text-xs transition-colors",
                    reaction.isOwn
                      ? "bg-primary/20 ring-1 ring-primary"
                      : "bg-reaction-bg hover:bg-reaction-hover"
                  )}
                  onClick={() => onReact?.(reaction.emoji)}
                  aria-label={`${reaction.count} people reacted with ${reaction.emoji}`}
                  aria-pressed={reaction.isOwn}
                >
                  <span>{reaction.emoji}</span>
                  <span className="font-medium">{reaction.count}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Action bar - shows on hover */}
        {showActions && (
          <div
            className={cn(
              "absolute -top-8 flex items-center gap-1 rounded-lg bg-popover p-1 shadow-lg ring-1 ring-border transition-opacity",
              isOwn ? "right-0" : "left-0"
            )}
            role="toolbar"
            aria-label="Message actions"
          >
            {/* Quick reactions */}
            <div className="flex items-center gap-0.5 border-r border-border pr-1">
              {quickReactions.map((emoji) => (
                <button
                  key={emoji}
                  className="rounded px-1.5 py-1 text-sm transition-colors hover:bg-muted"
                  onClick={() => onReact?.(emoji)}
                  aria-label={`React with ${emoji}`}
                >
                  {emoji}
                </button>
              ))}
            </div>

            {/* More actions */}
            <button
              className="rounded p-1.5 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              onClick={onReply}
              aria-label="Reply"
              title="Reply"
            >
              <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="9 14 4 9 9 4" />
                <path d="M20 20v-7a4 4 0 0 0-4-4H4" />
              </svg>
            </button>

            <button
              className="rounded p-1.5 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              onClick={onForward}
              aria-label="Forward"
              title="Forward"
            >
              <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="15 10 20 15 15 20" />
                <path d="M4 4v7a4 4 0 0 0 4 4h12" />
              </svg>
            </button>

            {isOwn && (
              <>
                <button
                  className="rounded p-1.5 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                  onClick={onEdit}
                  aria-label="Edit"
                  title="Edit"
                >
                  <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                  </svg>
                </button>

                <button
                  className="rounded p-1.5 text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"
                  onClick={onDelete}
                  aria-label="Delete"
                  title="Delete"
                >
                  <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="3 6 5 6 21 6" />
                    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                  </svg>
                </button>
              </>
            )}

            <button
              className="rounded p-1.5 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              onClick={onCopy}
              aria-label="Copy"
              title="Copy"
            >
              <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
              </svg>
            </button>
          </div>
        )}
      </div>
    )
  }
)
MessageBubble.displayName = "MessageBubble"

export { MessageBubble, messageBubbleVariants, bubbleContentVariants }
