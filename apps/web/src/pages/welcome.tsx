import { useNavigate } from "react-router-dom"
import { Button } from "@workspace/ui/components/button"
import { ChevronRight } from "lucide-react"

export default function WelcomeScreen() {
  const navigate = useNavigate()

  return (
    <div className="flex h-full flex-col items-center justify-between bg-background p-6">
      <div className="flex w-full items-center justify-between pt-4">
        <div className="flex items-center gap-2">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-6 w-6 text-primary"
          >
            <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
          </svg>
          <span className="text-xl font-bold text-primary">OpenChat</span>
        </div>
        <ChevronRight className="h-5 w-5 text-muted-foreground" />
      </div>

      <div className="relative flex flex-1 items-center justify-center">
        <div className="relative h-64 w-64">
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary/20 to-accent" />
          <div className="absolute top-20 left-8 h-16 w-16 rounded-full bg-primary" />
          <div className="absolute top-20 right-8 h-16 w-16 rounded-full bg-primary/80" />
          <div className="absolute top-8 left-4 rounded-xl bg-card px-3 py-2 text-xs text-primary shadow-md">
            Hello!
          </div>
          <div className="absolute top-14 right-2 rounded-xl bg-primary px-3 py-2 text-xs text-primary-foreground shadow-md">
            Hi there!
          </div>
        </div>
      </div>

      <div className="mb-8 text-center">
        <h2 className="text-2xl font-bold text-foreground">
          Welcome to OpenChat
        </h2>
        <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted-foreground">
          Message anyone, anywhere with end-to-end encryption.
        </p>
        <Button
          className="mt-8 h-12 w-full rounded-xl bg-primary text-base hover:bg-primary/90"
          onClick={() => navigate("/phone")}
        >
          Get Started
        </Button>
        <div className="mt-6 flex justify-center gap-2">
          <div className="h-2 w-2 rounded-full bg-primary" />
          <div className="h-2 w-2 rounded-full bg-muted" />
          <div className="h-2 w-2 rounded-full bg-muted" />
        </div>
      </div>
    </div>
  )
}
