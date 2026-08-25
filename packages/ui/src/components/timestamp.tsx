import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@workspace/ui/lib/utils"

const timestampVariants = cva("text-muted-foreground", {
  variants: {
    size: {
      xs: "text-xs",
      sm: "text-sm",
      md: "text-base",
    },
    format: {
      relative: "",
      absolute: "",
      tooltip: "cursor-help",
    },
  },
  defaultVariants: {
    size: "xs",
    format: "relative",
  },
})

export interface TimestampProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof timestampVariants> {
  date: Date | string | number
  format?: "relative" | "absolute" | "tooltip"
  showTooltip?: boolean
}

const Timestamp = React.forwardRef<HTMLSpanElement, TimestampProps>(
  (
    {
      className,
      date,
      size,
      format = "relative",
      showTooltip = true,
      ...props
    },
    ref
  ) => {
    const [formattedTime, setFormattedTime] = React.useState("")
    const [tooltipText, setTooltipText] = React.useState("")
    const dateObj = React.useMemo(() => new Date(date), [date])

    React.useEffect(() => {
      const updateTimestamp = () => {
        const now = new Date()
        const diffMs = now.getTime() - dateObj.getTime()
        const diffSecs = Math.floor(diffMs / 1000)
        const diffMins = Math.floor(diffSecs / 60)
        const diffHours = Math.floor(diffMins / 60)
        const diffDays = Math.floor(diffHours / 24)

        // Format relative time
        if (diffSecs < 60) {
          setFormattedTime("just now")
        } else if (diffMins < 60) {
          setFormattedTime(`${diffMins}m ago`)
        } else if (diffHours < 24) {
          setFormattedTime(`${diffHours}h ago`)
        } else if (diffDays < 7) {
          setFormattedTime(`${diffDays}d ago`)
        } else {
          setFormattedTime(dateObj.toLocaleDateString())
        }

        // Set absolute time for tooltip
        setTooltipText(
          dateObj.toLocaleString(undefined, {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric",
            hour: "2-digit",
            minute: "2-digit",
          })
        )
      }

      updateTimestamp()

      // Update every minute for fresh relative times
      const interval = setInterval(updateTimestamp, 60000)
      return () => clearInterval(interval)
    }, [dateObj])

    if (format === "tooltip" && showTooltip) {
      return (
        <span
          ref={ref}
          data-slot="timestamp"
          data-size={size}
          className={cn(timestampVariants({ size, format, className }))}
          role="tooltip"
          aria-label={tooltipText}
          {...props}
        >
          {formattedTime}
        </span>
      )
    }

    if (format === "absolute") {
      return (
        <span
          ref={ref}
          data-slot="timestamp"
          data-size={size}
          className={cn(timestampVariants({ size, format, className }))}
          {...props}
        >
          {tooltipText}
        </span>
      )
    }

    return (
      <span
        ref={ref}
        data-slot="timestamp"
        data-size={size}
        className={cn(timestampVariants({ size, format, className }))}
        {...props}
      >
        {formattedTime}
      </span>
    )
  }
)
Timestamp.displayName = "Timestamp"

/**
 * Formats a date into a human-readable string
 */
function formatRelativeTime(date: Date | string | number): string {
  const dateObj = new Date(date)
  const now = new Date()
  const diffMs = now.getTime() - dateObj.getTime()
  const diffSecs = Math.floor(diffMs / 1000)
  const diffMins = Math.floor(diffSecs / 60)
  const diffHours = Math.floor(diffMins / 60)
  const diffDays = Math.floor(diffHours / 24)

  if (diffSecs < 60) return "Just now"
  if (diffMins < 60) return `${diffMins}m ago`
  if (diffHours < 24) return `${diffHours}h ago`
  if (diffDays < 7) return `${diffDays}d ago`
  return dateObj.toLocaleDateString()
}

/**
 * Formats a date into an absolute time string
 */
function formatAbsoluteTime(
  date: Date | string | number,
  options?: Intl.DateTimeFormatOptions
): string {
  const dateObj = new Date(date)
  return dateObj.toLocaleString(undefined, options)
}

export { Timestamp, formatRelativeTime, formatAbsoluteTime, timestampVariants }
