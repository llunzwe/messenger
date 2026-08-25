import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@workspace/ui/lib/utils"

const messageStatusVariants = cva("flex items-center gap-0.5", {
  variants: {
    status: {
      sending: "text-status-sending",
      sent: "text-status-sent",
      delivered: "text-status-delivered",
      read: "text-status-read",
      failed: "text-status-failed",
    },
    size: {
      sm: "size-3",
      md: "size-3.5",
      lg: "size-4",
    },
  },
  defaultVariants: {
    status: "sending",
    size: "sm",
  },
})

export interface MessageStatusProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof messageStatusVariants> {
  status: "sending" | "sent" | "delivered" | "read" | "failed"
  showLabel?: boolean
}

const MessageStatus = React.forwardRef<HTMLSpanElement, MessageStatusProps>(
  ({ className, status, size, showLabel = false, ...props }, ref) => {
    const statusConfig = {
      sending: {
        icon: (
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="12" cy="12" r="10" />
            <path d="M12 6v6l4 2" />
          </svg>
        ),
        label: "Sending",
        ariaLabel: "Message sending",
      },
      sent: {
        icon: (
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="20 6 9 17 4 12" />
          </svg>
        ),
        label: "Sent",
        ariaLabel: "Message sent",
      },
      delivered: {
        icon: (
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="20 6 9 17 4 12" />
            <polyline points="20 12 9 23 4 18" />
          </svg>
        ),
        label: "Delivered",
        ariaLabel: "Message delivered",
      },
      read: {
        icon: (
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="20 6 9 17 4 12" />
            <polyline points="20 12 9 23 4 18" />
            <circle cx="18" cy="6" r="2" fill="currentColor" className="opacity-50" />
          </svg>
        ),
        label: "Read",
        ariaLabel: "Message read",
      },
      failed: {
        icon: (
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="12" cy="12" r="10" />
            <line x1="15" y1="9" x2="9" y2="15" />
            <line x1="9" y1="9" x2="15" y2="15" />
          </svg>
        ),
        label: "Failed",
        ariaLabel: "Message failed to send",
      },
    }

    const config = statusConfig[status]

    return (
      <span
        ref={ref}
        data-slot="message-status"
        data-status={status}
        className={cn(messageStatusVariants({ status, size, className }))}
        title={showLabel ? undefined : config.label}
        aria-label={config.ariaLabel}
        {...props}
      >
        <span className={cn(size === "sm" ? "size-3" : size === "lg" ? "size-4" : "size-3.5")}>
          {config.icon}
        </span>
        {showLabel && <span className="text-xs">{config.label}</span>}
      </span>
    )
  }
)
MessageStatus.displayName = "MessageStatus"

/**
 * Read receipts showing multiple users who have read a message
 */
interface ReadReceiptsProps {
  readers: Array<{
    id: string
    name: string
    avatar?: string
    readAt: Date
  }>
  maxDisplay?: number
  showTooltip?: boolean
}

const ReadReceipts = React.forwardRef<HTMLDivElement, ReadReceiptsProps>(
  ({ readers, maxDisplay = 5, showTooltip = true }, ref) => {
    const displayReaders = readers.slice(0, maxDisplay)
    const remainingCount = readers.length - maxDisplay

    if (readers.length === 0) {
      return null
    }

    return (
      <div
        ref={ref}
        data-slot="read-receipts"
        className="flex items-center gap-1"
        role="group"
        aria-label={`${readers.length} people have read this message`}
      >
        <div className="flex -space-x-2">
          {displayReaders.map((reader) => (
            <div
              key={reader.id}
              className="relative size-5 rounded-full bg-muted ring-2 ring-background"
              title={showTooltip ? `${reader.name} - ${new Date(reader.readAt).toLocaleString()}` : undefined}
            >
              {reader.avatar ? (
                <img
                  src={reader.avatar}
                  alt={reader.name}
                  className="size-full rounded-full object-cover"
                />
              ) : (
                <span className="flex size-full items-center justify-center text-[10px] font-medium uppercase">
                  {reader.name.charAt(0)}
                </span>
              )}
            </div>
          ))}
          {remainingCount > 0 && (
            <div className="flex size-5 items-center justify-center rounded-full bg-muted text-[10px] font-medium ring-2 ring-background">
              +{remainingCount}
            </div>
          )}
        </div>
        {readers.length > 0 && (
          <span className="text-xs text-muted-foreground">
            {readers.length} {readers.length === 1 ? "read" : "reads"}
          </span>
        )}
      </div>
    )
  }
)
ReadReceipts.displayName = "ReadReceipts"

export { MessageStatus, ReadReceipts, messageStatusVariants }
