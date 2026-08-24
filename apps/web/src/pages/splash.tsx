import { useEffect } from "react"
import { useNavigate } from "react-router-dom"

export default function SplashScreen() {
  const navigate = useNavigate()

  useEffect(() => {
    const timer = setTimeout(() => navigate("/welcome"), 2000)
    return () => clearTimeout(timer)
  }, [navigate])

  return (
    <div className="flex h-full flex-col items-center justify-center bg-primary text-primary-foreground">
      <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-full border-4 border-primary-foreground">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-12 w-12"
        >
          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
        </svg>
      </div>
      <h1 className="text-3xl font-bold tracking-tight">OpenChat</h1>
      <p className="mt-3 text-sm text-primary-foreground/70">
        Simple. Secure. Connected.
      </p>
      <div className="mt-12 h-1 w-40 overflow-hidden rounded-full bg-primary-foreground/20">
        <div className="h-full w-1/2 animate-pulse rounded-full bg-primary-foreground" />
      </div>
    </div>
  )
}
