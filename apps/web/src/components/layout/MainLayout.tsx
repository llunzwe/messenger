import { useNavigate } from "react-router-dom"
import { MessageCircle, Users, ContactRound, Settings } from "lucide-react"
import { cn } from "@workspace/ui/lib/utils"

const navItems = [
  { label: "Chats", icon: MessageCircle, path: "/chats" },
  { label: "Groups", icon: Users, path: "/groups" },
  { label: "Contacts", icon: ContactRound, path: "/contacts" },
  { label: "Settings", icon: Settings, path: "/settings" },
]

export function MainLayout({ children }: { children: React.ReactNode }) {
  const navigate = useNavigate()
  const location = window.location.pathname
  
  return (
    <div className="flex h-full flex-col">
      <div className="flex-1 overflow-auto">{children}</div>
      <nav className="border-t bg-background">
        <div className="grid grid-cols-4">
          {navItems.map((item) => {
            const isActive = location.startsWith(item.path)
            return (
              <button
                key={item.path}
                onClick={() => navigate(item.path)}
                className={cn(
                  "flex flex-col items-center gap-1 py-2 transition-colors",
                  isActive
                    ? "text-primary"
                    : "text-foreground/60 hover:text-foreground"
                )}
                aria-label={item.label}
              >
                <item.icon className="h-5 w-5" />
                <span className="text-xs font-medium">{item.label}</span>
              </button>
            )
          })}
        </div>
      </nav>
    </div>
  )
}