import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Slot } from "radix-ui"

import { cn } from "@workspace/ui/lib/utils"

const avatarVariants = cva(
  "relative flex shrink-0 items-center justify-center rounded-full bg-muted font-medium text-foreground overflow-hidden",
  {
    variants: {
      size: {
        sm: "size-8 text-xs",
        md: "size-10 text-sm",
        lg: "size-12 text-base",
        xl: "size-16 text-lg",
        "2xl": "size-20 text-xl",
      },
    },
    defaultVariants: {
      size: "md",
    },
  }
)

const presenceIndicatorVariants = cva(
  "absolute rounded-full border-2 border-background",
  {
    variants: {
      status: {
        online: "bg-online",
        away: "bg-away",
        busy: "bg-dnd",
        offline: "bg-offline",
      },
      size: {
        sm: "size-2 bottom-0 right-0",
        md: "size-2.5 bottom-0 right-0",
        lg: "size-3 bottom-0 right-0",
        xl: "size-4 bottom-0 right-0",
        "2xl": "size-5 bottom-0 right-0",
      },
    },
    defaultVariants: {
      status: "offline",
      size: "md",
    },
  }
)

interface AvatarProps
  extends React.ComponentPropsWithoutRef<"span">,
    VariantProps<typeof avatarVariants> {
  src?: string
  alt?: string
  fallback?: string
  asChild?: boolean
}

const Avatar = React.forwardRef<HTMLSpanElement, AvatarProps>(
  ({ className, size, src, alt, fallback, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot.Root : "span"
    const [imageError, setImageError] = React.useState(false)

    return (
      <Comp
        ref={ref}
        data-slot="avatar"
        data-size={size}
        className={cn(avatarVariants({ size, className }))}
        {...props}
      >
        {src && !imageError ? (
          <img
            src={src}
            alt={alt}
            className="size-full object-cover"
            onError={() => setImageError(true)}
          />
        ) : fallback ? (
          <span className="flex size-full items-center justify-center uppercase">
            {fallback}
          </span>
        ) : null}
      </Comp>
    )
  }
)
Avatar.displayName = "Avatar"

interface PresenceIndicatorProps {
  status: "online" | "away" | "busy" | "offline"
  size?: "sm" | "md" | "lg" | "xl" | "2xl"
  className?: string
  showTooltip?: boolean
  tooltipText?: string
}

const PresenceIndicator = React.forwardRef<
  HTMLSpanElement,
  PresenceIndicatorProps
>(
  (
    { status, size = "md", className, showTooltip = true, tooltipText, ...props },
    ref
  ) => {
    return (
      <>
        <span
          ref={ref}
          data-slot="presence-indicator"
          data-status={status}
          data-size={size}
          className={cn(presenceIndicatorVariants({ status, size, className }))}
          {...props}
        />
        {showTooltip && tooltipText && (
          <span
            role="tooltip"
            className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 rounded-md bg-popover px-2 py-1 text-xs text-popover-foreground opacity-0 transition-opacity group-hover:opacity-100"
          >
            {tooltipText}
          </span>
        )}
      </>
    )
  }
)
PresenceIndicator.displayName = "PresenceIndicator"

interface AvatarWithPresenceProps
  extends Omit<AvatarProps, "asChild"> {
  presenceStatus?: "online" | "away" | "busy" | "offline"
  showPresence?: boolean
}

const AvatarWithPresence = React.forwardRef<
  HTMLDivElement,
  AvatarWithPresenceProps
>(
  (
    {
      presenceStatus = "offline",
      showPresence = true,
      size = "md",
      className,
      ...props
    },
    ref
  ) => {
    return (
      <div ref={ref} className={cn("relative inline-block", className)}>
        <Avatar size={size ?? "md"} {...props} />
        {showPresence && (
          <PresenceIndicator status={presenceStatus ?? "offline"} size={size ?? "md"} />
        )}
      </div>
    )
  }
)
AvatarWithPresence.displayName = "AvatarWithPresence"

export { Avatar, PresenceIndicator, AvatarWithPresence, avatarVariants, presenceIndicatorVariants }
