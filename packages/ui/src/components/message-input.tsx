import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@workspace/ui/lib/utils"
import { Button } from "./button"

const messageInputVariants = cva("flex w-full flex-col gap-2", {
  variants: {
    variant: {
      default: "",
      compact: "",
    },
  },
  defaultVariants: {
    variant: "default",
  },
})

export interface MessageInputProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof messageInputVariants> {
  value?: string
  placeholder?: string
  disabled?: boolean
  showFormattingToolbar?: boolean
  showEmojiPicker?: boolean
  showAttachmentButton?: boolean
  showGifButton?: boolean
  enableMentions?: boolean
  enableScheduledMessages?: boolean
  maxMessageLength?: number
  sendOnEnter?: boolean
  onSend?: (message: string) => void
  onAttach?: (files: FileList) => void
  onEmojiSelect?: (emoji: string) => void
  onGifSelect?: (gifUrl: string) => void
  onSchedule?: (date: Date, message: string) => void
  isComposing?: boolean
  characterCount?: number
}

const MessageInput = React.forwardRef<HTMLDivElement, MessageInputProps>(
  (
    {
      className,
      variant,
      value = "",
      placeholder = "Type a message...",
      disabled = false,
      showFormattingToolbar = true,
      showEmojiPicker = true,
      showAttachmentButton = true,
      showGifButton = false,
      enableMentions = true,
      enableScheduledMessages = false,
      maxMessageLength = 10000,
      sendOnEnter = true,
      onSend,
      onAttach,
      onEmojiSelect,
      onGifSelect,
      onSchedule,
      isComposing = false,
      characterCount,
      ...props
    },
    ref
  ) => {
    const [message, setMessage] = React.useState(value)
    const [isFocused, setIsFocused] = React.useState(false)
    const [showFormatOptions, setShowFormatOptions] = React.useState(false)
    const textareaRef = React.useRef<HTMLTextAreaElement>(null)

    const canSend = message.trim().length > 0 && message.length <= maxMessageLength
    const remainingChars = maxMessageLength - message.length
    const isNearLimit = remainingChars <= 100

    // Auto-resize textarea
    React.useEffect(() => {
      if (textareaRef.current) {
        textareaRef.current.style.height = "auto"
        textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 200)}px`
      }
    }, [message])

    // Sync with external value
    React.useEffect(() => {
      setMessage(value)
    }, [value])

    const handleSend = React.useCallback(() => {
      if (canSend && !disabled) {
        onSend?.(message.trim())
        setMessage("")
        if (textareaRef.current) {
          textareaRef.current.style.height = "auto"
        }
      }
    }, [canSend, disabled, message, onSend])

    const handleKeyDown = React.useCallback(
      (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
        if (sendOnEnter && e.key === "Enter" && !e.shiftKey) {
          e.preventDefault()
          handleSend()
        }
      },
      [sendOnEnter, handleSend]
    )

    const handleFileSelect = React.useCallback(
      (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files.length > 0) {
          onAttach?.(e.target.files)
          e.target.value = ""
        }
      },
      [onAttach]
    )

    const insertText = React.useCallback((text: string, before = "", after = "") => {
      const textarea = textareaRef.current
      if (!textarea) return

      const start = textarea.selectionStart || 0
      const end = textarea.selectionEnd || 0
      const newMessage =
        message.slice(0, start) + before + text + after + message.slice(end)

      setMessage(newMessage)

      // Restore cursor position
      setTimeout(() => {
        textarea.focus()
        const newPos = start + before.length + text.length + after.length
        textarea.setSelectionRange(newPos, newPos)
      }, 0)
    }, [message])

    const formatActions = [
      {
        label: "Bold",
        icon: (
          <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M6 4h8a4 4 0 0 1 4 4 4 4 0 0 1-4 4H6z" />
            <path d="M6 12h9a4 4 0 0 1 4 4 4 4 0 0 1-4 4H6z" />
          </svg>
        ),
        action: () => insertText("**", "**"),
      },
      {
        label: "Italic",
        icon: (
          <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="19" y1="4" x2="10" y2="4" />
            <line x1="14" y1="20" x2="5" y2="20" />
            <line x1="15" y1="4" x2="9" y2="20" />
          </svg>
        ),
        action: () => insertText("_", "_"),
      },
      {
        label: "Strikethrough",
        icon: (
          <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M16 4H9a3 3 0 0 0-2.83 4M14 20H7a3 3 0 0 1-2.83-4" />
            <line x1="4" y1="12" x2="20" y2="12" />
          </svg>
        ),
        action: () => insertText("~~", "~~"),
      },
      {
        label: "Code",
        icon: (
          <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="16 18 22 12 16 6" />
            <polyline points="8 6 2 12 8 18" />
          </svg>
        ),
        action: () => insertText("`", "`"),
      },
    ]

    return (
      <div
        ref={ref}
        data-slot="message-input"
        data-focused={isFocused}
        className={cn(messageInputVariants({ variant, className }))}
        {...props}
      >
        {/* Formatting toolbar */}
        {showFormattingToolbar && showFormatOptions && (
          <div
            className="flex items-center gap-1 rounded-lg border border-border bg-popover p-1 shadow-sm"
            role="toolbar"
            aria-label="Text formatting"
          >
            {formatActions.map((action) => (
              <button
                key={action.label}
                className="rounded p-1.5 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                onClick={action.action}
                aria-label={action.label}
                title={action.label}
                type="button"
              >
                {action.icon}
              </button>
            ))}
          </div>
        )}

        {/* Main input area */}
        <div
          className={cn(
            "flex items-end gap-2 rounded-2xl border border-input bg-background px-3 py-2 transition-colors focus-within:border-ring focus-within:ring-2 focus-within:ring-ring/20",
            isComposing && "border-primary/50"
          )}
        >
          {/* Attachment button */}
          {showAttachmentButton && (
            <label
              className="flex shrink-0 cursor-pointer items-center justify-center rounded-full p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              aria-label="Attach file"
              title="Attach file"
            >
              <input
                type="file"
                className="hidden"
                multiple
                onChange={handleFileSelect}
                disabled={disabled}
              />
              <svg className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48" />
              </svg>
            </label>
          )}

          {/* Textarea */}
          <textarea
            ref={textareaRef}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={handleKeyDown}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder={placeholder}
            disabled={disabled}
            rows={1}
            className="flex-1 resize-none bg-transparent py-2 text-sm leading-relaxed placeholder:text-muted-foreground/50 focus:outline-none disabled:opacity-50"
            style={{ maxHeight: "200px" }}
            aria-label="Message input"
          />

          {/* Emoji picker toggle */}
          {showEmojiPicker && (
            <button
              className="flex shrink-0 items-center justify-center rounded-full p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              onClick={() => onEmojiSelect?.("😀")}
              aria-label="Insert emoji"
              title="Insert emoji"
              type="button"
              disabled={disabled}
            >
              <svg className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10" />
                <path d="M8 14s1.5 2 4 2 4-2 4-2" />
                <line x1="9" y1="9" x2="9.01" y2="9" />
                <line x1="15" y1="9" x2="15.01" y2="9" />
              </svg>
            </button>
          )}

          {/* GIF button */}
          {showGifButton && (
            <button
              className="flex shrink-0 items-center justify-center rounded-full p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              onClick={() => onGifSelect?.("https://example.com/gif.gif")}
              aria-label="Insert GIF"
              title="Insert GIF"
              type="button"
              disabled={disabled}
            >
              <span className="text-xs font-bold">GIF</span>
            </button>
          )}

          {/* Format toggle */}
          {showFormattingToolbar && (
            <button
              className="flex shrink-0 items-center justify-center rounded-full p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              onClick={() => setShowFormatOptions(!showFormatOptions)}
              aria-label="Formatting options"
              title="Formatting options"
              type="button"
              disabled={disabled}
            >
              <svg className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 7V4h16v3M9 20h6M12 4v16" />
              </svg>
            </button>
          )}

          {/* Send button */}
          <Button
            size="icon"
            disabled={!canSend || disabled}
            onClick={handleSend}
            aria-label="Send message"
            title="Send message"
          >
            <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="22" y1="2" x2="11" y2="13" />
              <polygon points="22 2 15 22 11 13 2 9 22 2" />
            </svg>
          </Button>
        </div>

        {/* Character count and status */}
        {(characterCount !== undefined || isNearLimit) && (
          <div className="flex items-center justify-between px-1">
            {isNearLimit && (
              <span
                className={cn(
                  "text-xs",
                  remainingChars <= 0
                    ? "text-destructive"
                    : remainingChars <= 50
                    ? "text-orange-500"
                    : "text-muted-foreground"
                )}
              >
                {remainingChars} characters remaining
              </span>
            )}
            {enableScheduledMessages && (
              <button
                className="text-xs text-muted-foreground transition-colors hover:text-foreground"
                onClick={() => onSchedule?.(new Date(), message)}
                type="button"
              >
                Schedule message
              </button>
            )}
          </div>
        )}
      </div>
    )
  }
)
MessageInput.displayName = "MessageInput"

export { MessageInput, messageInputVariants }
