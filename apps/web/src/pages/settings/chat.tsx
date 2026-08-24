import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { Switch } from "@workspace/ui/components/switch"
import { Button } from "@workspace/ui/components/button"
import { ArrowLeft, MessageSquare } from "lucide-react"
import { toast } from "sonner"

export default function ChatSettingsPage() {
  const navigate = useNavigate()
  const [enterToSend, setEnterToSend] = useState(true)
  const [autoDownload, setAutoDownload] = useState(false)
  const [backup, setBackup] = useState(false)

  const handleSave = () => {
    toast.success("Chat settings saved")
    navigate(-1)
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
        <div className="flex items-center gap-2">
          <MessageSquare className="h-5 w-5 text-primary" />
          <h1 className="text-xl font-bold text-foreground">Chat Settings</h1>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto p-4">
        <div className="mb-8">
          <h3 className="mb-2 px-1 text-xs font-semibold tracking-wider text-muted-foreground uppercase">
            General
          </h3>
          <div className="overflow-hidden rounded-xl border bg-card shadow-sm">
            <div className="divide-y divide-border">
              <div className="flex items-center justify-between px-4 py-4">
                <span className="text-sm font-medium text-foreground">
                  Enter to send
                </span>
                <Switch
                  checked={enterToSend}
                  onCheckedChange={setEnterToSend}
                />
              </div>
              <div className="flex items-center justify-between px-4 py-4">
                <span className="text-sm font-medium text-foreground">
                  Auto‑download media
                </span>
                <Switch
                  checked={autoDownload}
                  onCheckedChange={setAutoDownload}
                />
              </div>
              <div className="flex items-center justify-between px-4 py-4">
                <span className="text-sm font-medium text-foreground">
                  Chat backup
                </span>
                <Switch checked={backup} onCheckedChange={setBackup} />
              </div>
            </div>
          </div>
        </div>

        <Button className="w-full" onClick={handleSave}>
          Save
        </Button>
      </div>
    </div>
  )
}
