import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@workspace/ui/lib/utils"

const typingIndicatorVariants = cva(
  "flex items-center gap-1 px-3 py-2",
  {
    variants: {
      variant: {
        default: "bg-muted/50",
        subtle: "bg-transparent",
      },
      size: {
        sm: "gap-0.5",
        md: "gap-1",
        lg: "gap-1.5",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "md",
    },
  }
)

const dotVariants = cva(
  "w-2 h-2 rounded-full bg-muted-foreground/60 animate-bounce",
  {
    variants: {
      size: {
        sm: "w-1.5 h-1.5",
        md: "w-2 h-2",
        lg: "w-2.5 h-2.5",
      },
    },
    defaultVariants: {
      size: "md",
    },
  }
)

export interface TypingIndicatorProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof typingIndicatorVariants> {
  text?: string
  showText?: boolean
  userCount?: number
  userNames?: string[]
}

const TypingIndicator = React.forwardRef<HTMLDivElement, TypingIndicatorProps>(
  (
    {
      className,
      variant,
      size,
      text,
      showText = true,
      userCount = 1,
      userNames = [],
      ...props
    },
    ref
  ) => {
    const typingText = React.useMemo(() => {
      if (text) return text
      
      if (userCount === 0) return ""
      if (userCount === 1) {
        const name = userNames[0]
        return name ? `${name} is typing...` : "Someone is typing..."
      } else if (userCount === 2) {
        return "2 people are typing..."
      } else {
        return "Several people are typing..."
      }
    }, [text, userCount, userNames])

    return (
      <div
        ref={ref}
        data-slot="typing-indicator"
        className={cn(typingIndicatorVariants({ variant, size, className }))}
        role="status"
        aria-live="polite"
        aria-label={typingText || "Someone is typing"}
        {...props}
      >
        <div className="flex items-center gap-1">
          <span
            className={cn(dotVariants({ size }))}
            style={{ animationDelay: "0ms", animationDuration: "600ms" }}
          />
          <span
            className={cn(dotVariants({ size }))}
            style={{ animationDelay: "150ms", animationDuration: "600ms" }}
          />
          <span
            className={cn(dotVariants({ size }))}
            style={{ animationDelay: "300ms", animationDuration: "600ms" }}
          />
        </div>
        {showText && typingText && (
          <span className="ml-2 text-xs text-muted-foreground">
            {typingText}
          </span>
        )}
      </div>
    )
  }
)
TypingIndicator.displayName = "TypingIndicator"

/**
 * Simple three-dot animation component for custom implementations
 */
const TypingDots = React.forwardRef<
  HTMLDivElement,
  {
    className?: string
    size?: "sm" | "md" | "lg"
    color?: string
  }
>(({ className, size = "md", color, ...props }, ref) => {
  return (
    <div
      ref={ref}
      data-slot="typing-dots"
      className={cn("flex items-center gap-1", className)}
      {...props}
    >
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className={cn(
            "w-2 h-2 rounded-full animate-bounce",
            size === "sm" && "w-1.5 h-1.5",
            size === "lg" && "w-2.5 h-2.5",
            color || "bg-muted-foreground/60"
          )}
          style={{
            animationDelay: `${i * 150}ms`,
            animationDuration: "600ms",
          }}
        />
      ))}
    </div>
  )
})
TypingDots.displayName = "TypingDots"

export { TypingIndicator, TypingDots, typingIndicatorVariants, dotVariants }
