import { ReactNode } from "react"
import { useNavigate } from "react-router-dom"
import { ArrowLeft } from "lucide-react"
import { cn } from "@workspace/ui/lib/utils"

interface PageHeaderProps {
  title: string
  subtitle?: string
  count?: number
  showBack?: boolean
  actions?: ReactNode
  className?: string
}

export function PageHeader({
  title,
  subtitle,
  count,
  showBack = false,
  actions,
  className,
}: PageHeaderProps) {
  const navigate = useNavigate()

  return (
    <header
      className={cn(
        "mb-2 flex items-center justify-between border-b px-4 py-3",
        className
      )}
    >
      <div className="flex min-w-0 items-center gap-3">
        {showBack && (
          <button
            onClick={() => navigate(-1)}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-colors hover:bg-accent"
            aria-label="Back"
          >
            <ArrowLeft className="h-5 w-5 text-foreground" />
          </button>
        )}

        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <h1 className="truncate text-2xl font-bold text-foreground">
              OpenChat ׀ {title}
            </h1>
            {typeof count === "number" && (
              <span className="flex h-6 min-w-6 items-center justify-center rounded-full bg-primary px-2 text-xs font-bold text-primary-foreground">
                {count}
              </span>
            )}
          </div>
          {subtitle && (
            <p className="mt-0.5 truncate text-sm text-muted-foreground">
              {subtitle}
            </p>
          )}
        </div>
      </div>

      {actions && (
        <div className="flex shrink-0 items-center gap-1">{actions}</div>
      )}
    </header>
  )
}
