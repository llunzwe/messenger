import { useNavigate } from "react-router-dom"
import { Avatar, AvatarFallback } from "@workspace/ui/components/avatar"
import { Card, CardContent } from "@workspace/ui/components/card"
import {
  ChevronRight,
  User,
  Bell,
  Lock,
  Palette,
  HardDrive,
  MessageSquare,
  Link,
  HelpCircle,
} from "lucide-react"

const settingsGroups = [
  {
    title: "Account",
    items: [
      { icon: User, label: "Account", path: "/settings/account" },
      { icon: Link, label: "Linked Devices", path: "/settings/devices" },
    ],
  },
  {
    title: "Preferences",
    items: [
      { icon: Bell, label: "Notifications", path: "/settings/notifications" },
      { icon: Palette, label: "Appearance", path: "/settings/appearance" },
      { icon: MessageSquare, label: "Chat Settings", path: "/settings/chat" },
    ],
  },
  {
    title: "Privacy & Storage",
    items: [
      { icon: Lock, label: "Privacy & Security", path: "/settings/privacy" },
      { icon: HardDrive, label: "Storage & Data", path: "/settings/storage" },
    ],
  },
  {
    title: "Support",
    items: [
      { icon: HelpCircle, label: "Help & Support", path: "/settings/help" },
    ],
  },
]

export default function SettingsPage() {
  const navigate = useNavigate()

  return (
    <div className="flex h-full flex-col bg-background">
      <header className="border-b px-4 py-3">
        <h1 className="text-xl font-bold text-foreground">Settings</h1>
      </header>

      <div className="flex-1 overflow-y-auto p-4">
        {/* Profile Summary */}
        <Card className="mb-6 border bg-card shadow-sm">
          <CardContent className="flex items-center gap-4 p-4">
            <Avatar className="h-14 w-14">
              <AvatarFallback>YO</AvatarFallback>
            </Avatar>
            <div>
              <h2 className="font-semibold text-foreground">Your Name</h2>
              <p className="text-sm text-muted-foreground">+27 71 123 4567</p>
            </div>
          </CardContent>
        </Card>

        {/* Professional Grouped Settings Menu */}
        <div className="space-y-6">
          {settingsGroups.map((group) => (
            <div key={group.title}>
              <h3 className="mb-2 px-1 text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                {group.title}
              </h3>
              <div className="overflow-hidden rounded-xl border bg-card shadow-sm">
                <div className="divide-y divide-border">
                  {group.items.map((item) => (
                    <button
                      key={item.path}
                      onClick={() => navigate(item.path)}
                      className="flex w-full items-center justify-between px-4 py-3.5 text-left transition-colors hover:bg-accent"
                    >
                      <div className="flex items-center gap-3">
                        <item.icon className="h-5 w-5 text-muted-foreground" />
                        <span className="text-sm font-medium text-foreground">
                          {item.label}
                        </span>
                      </div>
                      <ChevronRight className="h-4 w-4 text-muted-foreground" />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
