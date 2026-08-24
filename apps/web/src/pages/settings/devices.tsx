import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { Button } from "@workspace/ui/components/button"
import { Badge } from "@workspace/ui/components/badge"
import { Smartphone, Laptop, LogOut, ArrowLeft, Plus } from "lucide-react"
import { toast } from "sonner"

const initialDevices = [
  {
    id: "1",
    name: "MacBook Pro",
    type: "desktop",
    lastActive: "Active now",
    location: "San Francisco, CA",
    current: true,
  },
  {
    id: "2",
    name: "iPhone 16 Pro",
    type: "mobile",
    lastActive: "2 hours ago",
    location: "San Francisco, CA",
    current: false,
  },
  {
    id: "3",
    name: "Windows PC",
    type: "desktop",
    lastActive: "Yesterday",
    location: "New York, NY",
    current: false,
  },
]

export default function LinkedDevicesPage() {
  const navigate = useNavigate()
  const [devices, setDevices] = useState(initialDevices)

  const handleLinkDevice = () => {
    const newDevice = {
      id: String(Date.now()),
      name: "New Device",
      type: "mobile",
      lastActive: "Just now",
      location: "Unknown",
      current: false,
    }
    setDevices((prev) => [...prev, newDevice])
    toast.success("Device linked successfully")
  }

  const handleLogout = (id: string) => {
    setDevices((prev) => prev.filter((device) => device.id !== id))
    toast.success("Device logged out")
  }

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
        <div>
          <h1 className="text-xl font-bold text-foreground">Linked Devices</h1>
          <p className="text-sm text-muted-foreground">
            Manage devices where you're logged in
          </p>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto p-4">
        <Button onClick={handleLinkDevice} className="mb-6 w-full">
          <Plus className="mr-2 h-4 w-4" />
          Link a Device
        </Button>

        <div className="mb-8">
          <h3 className="mb-2 px-1 text-xs font-semibold tracking-wider text-muted-foreground uppercase">
            Your Devices
          </h3>
          <div className="overflow-hidden rounded-xl border bg-card shadow-sm">
            <div className="divide-y divide-border">
              {devices.map((device) => (
                <div
                  key={device.id}
                  className="flex items-center justify-between px-4 py-4"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted">
                      {device.type === "mobile" ? (
                        <Smartphone className="h-5 w-5 text-muted-foreground" />
                      ) : (
                        <Laptop className="h-5 w-5 text-muted-foreground" />
                      )}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-medium text-foreground">
                          {device.name}
                        </p>
                        {device.current && (
                          <Badge variant="secondary" className="text-[10px]">
                            This device
                          </Badge>
                        )}
                      </div>
                      <p className="text-xs text-muted-foreground">
                        {device.lastActive} • {device.location}
                      </p>
                    </div>
                  </div>
                  {!device.current && (
                    <Button
                      variant="ghost"
                      size="icon"
                      className="text-destructive"
                      onClick={() => handleLogout(device.id)}
                      aria-label="Logout"
                    >
                      <LogOut className="h-4 w-4" />
                    </Button>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
