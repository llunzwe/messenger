import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { Button } from "@workspace/ui/components/button"
import { Switch } from "@workspace/ui/components/switch"
import { ArrowLeft, Palette, Sun, Moon, Monitor } from "lucide-react"
import { useTheme } from "@/components/theme-provider"

export default function AppearanceSettingsPage() {
  const navigate = useNavigate()
  const { theme, setTheme } = useTheme()
  const [compactMode, setCompactMode] = useState(false)

  return (
    <div className="flex h-full flex-col bg-background">
      <header className="flex items-center gap-4 border-b px-4 py-3">
        <button
          onClick={() => navigate(-1)}
          className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-accent"
          aria-label="Back"
        >
          <ArrowLeft className="h-5 w-5 text-foreground" />
        </button>
        <div className="flex items-center gap-2">
          <Palette className="h-5 w-5 text-primary" />
          <h1 className="text-xl font-bold text-foreground">Appearance</h1>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto p-4">
        {/* Theme Section */}
        <div className="mb-8">
          <h3 className="mb-2 px-1 text-xs font-semibold tracking-wider text-muted-foreground uppercase">
            Theme
          </h3>
          <div className="overflow-hidden rounded-xl border bg-card shadow-sm">
            <div className="p-4">
              <div className="grid grid-cols-3 gap-2">
                <Button
                  variant={theme === "light" ? "default" : "outline"}
                  onClick={() => setTheme("light")}
                  className="flex flex-col items-center gap-2"
                >
                  <Sun className="h-5 w-5" />
                  Light
                </Button>
                <Button
                  variant={theme === "dark" ? "default" : "outline"}
                  onClick={() => setTheme("dark")}
                  className="flex flex-col items-center gap-2"
                >
                  <Moon className="h-5 w-5" />
                  Dark
                </Button>
                <Button
                  variant={theme === "system" ? "default" : "outline"}
                  onClick={() => setTheme("system")}
                  className="flex flex-col items-center gap-2"
                >
                  <Monitor className="h-5 w-5" />
                  System
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Chat Settings Section */}
        <div className="mb-8">
          <h3 className="mb-2 px-1 text-xs font-semibold tracking-wider text-muted-foreground uppercase">
            Chat Settings
          </h3>
          <div className="overflow-hidden rounded-xl border bg-card shadow-sm">
            <div className="divide-y divide-border">
              <div className="flex items-center justify-between px-4 py-4">
                <span className="text-sm font-medium text-foreground">
                  Compact mode
                </span>
                <Switch
                  checked={compactMode}
                  onCheckedChange={setCompactMode}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
