import { Sparkles } from "lucide-react"

interface EmptyChatStateProps {
  name?: string
}

function getGreeting() {
  const hour = new Date().getHours()
  if (hour < 12) return "Good morning"
  if (hour < 18) return "Good afternoon"
  return "Good evening"
}

export function EmptyChatState({ name = "there" }: EmptyChatStateProps) {
  const greeting = getGreeting()

  return (
    <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
      <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-muted">
        <Sparkles className="h-8 w-8 text-muted-foreground" />
      </div>
      <h2 className="text-2xl font-semibold text-foreground">
        {greeting}, {name}!
      </h2>
      <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted-foreground">
        What are we working on today? Press send to start a new conversation.
      </p>
    </div>
  )
}
