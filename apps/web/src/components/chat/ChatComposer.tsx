import { useState } from "react"
import { Input } from "@workspace/ui/components/input"
import { Button } from "@workspace/ui/components/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@workspace/ui/components/dropdown-menu"
import {
  Plus,
  ArrowUp,
  Image as ImageIcon,
  Sparkles,
  Search,
  Globe,
  FileText,
} from "lucide-react"
import { cn } from "@workspace/ui/lib/utils"

interface ChatComposerProps {
  onSend: (message: string) => void
  placeholder?: string
  isGroup?: boolean
}

export function ChatComposer({
  onSend,
  placeholder = "Type a message",
  isGroup = false,
}: ChatComposerProps) {
  const [inputValue, setInputValue] = useState("")
  const [isFocused, setIsFocused] = useState(false)

  const handleSend = () => {
    if (!inputValue.trim()) return
    onSend(inputValue)
    setInputValue("")
  }

  const menuItems = [
    {
      label: "Add Photos & Files",
      icon: ImageIcon,
      action: () => console.log("Add photos"),
    },
    {
      label: "Create Image",
      icon: Sparkles,
      action: () => console.log("Create image"),
    },
    {
      label: "Deep Research",
      icon: Search,
      action: () => console.log("Deep research"),
    },
    {
      label: "Web Search",
      icon: Globe,
      action: () => console.log("Web search"),
    },
  ]

  return (
    <div className="border-t bg-background px-3 py-3 pb-4">
      {/* Composer Container */}
      <div
        className={cn(
          "flex items-end gap-2 transition-all duration-200",
          isFocused && "gap-2"
        )}
      >
        {/* + Menu Button */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className={cn(
                "h-10 w-10 shrink-0 rounded-full transition-colors",
                isFocused
                  ? "bg-accent text-foreground"
                  : "text-muted-foreground hover:bg-accent hover:text-foreground"
              )}
              aria-label="Add attachments"
            >
              <Plus className="h-5 w-5" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start" className="w-56 rounded-xl">
            {menuItems.map((item) => (
              <DropdownMenuItem
                key={item.label}
                onClick={item.action}
                className="flex items-center gap-3 px-3 py-2.5 text-sm font-medium"
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-muted">
                  <item.icon className="h-4 w-4 text-muted-foreground" />
                </div>
                {item.label}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Input Field */}
        <div className="relative flex-1">
          <Input
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault()
                handleSend()
              }
            }}
            placeholder={isFocused ? placeholder : "Message"}
            className={cn(
              "min-h-[44px] rounded-2xl border px-4 py-2.5 text-foreground transition-all duration-200 placeholder:text-muted-foreground",
              isFocused
                ? "border-primary bg-background shadow-sm ring-1 ring-primary/20"
                : "border-transparent bg-muted hover:bg-accent"
            )}
          />
        </div>

        {/* Send Button */}
        <Button
          size="icon"
          className={cn(
            "h-10 w-10 shrink-0 rounded-full transition-all duration-200",
            inputValue.trim()
              ? "bg-primary text-primary-foreground shadow-md hover:bg-primary/90"
              : "bg-muted text-muted-foreground hover:bg-accent"
          )}
          onClick={handleSend}
          disabled={!inputValue.trim()}
          aria-label="Send message"
        >
          <ArrowUp className="h-5 w-5" />
        </Button>
      </div>
    </div>
  )
}
