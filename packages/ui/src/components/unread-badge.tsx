import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@workspace/ui/lib/utils"

const unreadBadgeVariants = cva(
  "flex min-w-[1.25rem] shrink-0 items-center justify-center rounded-full px-1.5 font-medium text-xs transition-all",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground",
        secondary: "bg-secondary text-secondary-foreground",
        destructive: "bg-destructive text-destructive-foreground",
        mention: "bg-orange-500 text-white",
      },
      size: {
        sm: "h-4 min-w-[1rem] text-[10px]",
        md: "h-5 min-w-[1.25rem] text-xs",
        lg: "h-6 min-w-[1.5rem] text-sm",
      },
      animate: {
        none: "",
        pulse: "animate-pulse",
        bounce: "animate-bounce",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "md",
      animate: "none",
    },
  }
)

export interface UnreadBadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof unreadBadgeVariants> {
  count?: number
  maxCount?: number
  showZero?: boolean
}

const UnreadBadge = React.forwardRef<HTMLSpanElement, UnreadBadgeProps>(
  (
    {
      className,
      count = 0,
      maxCount = 99,
      showZero = false,
      variant,
      size,
      animate,
      ...props
    },
    ref
  ) => {
    if (count <= 0 && !showZero) {
      return null
    }

    const displayCount = count > maxCount ? `${maxCount}+` : count.toString()

    return (
      <span
        ref={ref}
        data-slot="unread-badge"
        data-count={count}
        className={cn(unreadBadgeVariants({ variant, size, animate, className }))}
        aria-label={count === 0 ? "No unread messages" : `${count} unread messages`}
        {...props}
      >
        {displayCount}
      </span>
    )
  }
)
UnreadBadge.displayName = "UnreadBadge"

/**
 * Dot indicator for unread status without count
 */
const UnreadDot = React.forwardRef<
  HTMLSpanElement,
  {
    className?: string
    size?: "sm" | "md" | "lg"
    color?: "default" | "destructive" | "mention"
  }
>(({ className, size = "md", color = "default", ...props }, ref) => {
  const sizeClasses = {
    sm: "size-2",
    md: "size-2.5",
    lg: "size-3",
  }

  const colorClasses = {
    default: "bg-primary",
    destructive: "bg-destructive",
    mention: "bg-orange-500",
  }

  return (
    <span
      ref={ref}
      data-slot="unread-dot"
      className={cn(
        "rounded-full",
        sizeClasses[size],
        colorClasses[color],
        className
      )}
      aria-label="Unread"
      {...props}
    />
  )
})
UnreadDot.displayName = "UnreadDot"

export { UnreadBadge, UnreadDot, unreadBadgeVariants }
