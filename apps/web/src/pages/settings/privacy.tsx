import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { Switch } from "@workspace/ui/components/switch"
import { Button } from "@workspace/ui/components/button"
import { ArrowLeft, Lock, Shield } from "lucide-react"
import { toast } from "sonner"

export default function PrivacySettingsPage() {
  const navigate = useNavigate()
  const [readReceipts, setReadReceipts] = useState(true)
  const [lastSeen, setLastSeen] = useState(true)
  const [profilePhoto, setProfilePhoto] = useState(true)
  const [twoStep, setTwoStep] = useState(false)

  const handleSave = () => {
    toast.success("Privacy settings saved")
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
          <Lock className="h-5 w-5 text-primary" />
          <h1 className="text-xl font-bold text-foreground">
            Privacy & Security
          </h1>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto p-4">
        {/* Privacy Section */}
        <div className="mb-8">
          <h3 className="mb-2 px-1 text-xs font-semibold tracking-wider text-muted-foreground uppercase">
            Privacy
          </h3>
          <div className="overflow-hidden rounded-xl border bg-card shadow-sm">
            <div className="divide-y divide-border">
              <div className="flex items-center justify-between px-4 py-4">
                <span className="text-sm font-medium text-foreground">
                  Read receipts
                </span>
                <Switch
                  checked={readReceipts}
                  onCheckedChange={setReadReceipts}
                />
              </div>
              <div className="flex items-center justify-between px-4 py-4">
                <span className="text-sm font-medium text-foreground">
                  Last seen
                </span>
                <Switch checked={lastSeen} onCheckedChange={setLastSeen} />
              </div>
              <div className="flex items-center justify-between px-4 py-4">
                <span className="text-sm font-medium text-foreground">
                  Profile photo visibility
                </span>
                <Switch
                  checked={profilePhoto}
                  onCheckedChange={setProfilePhoto}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Security Section */}
        <div className="mb-8">
          <h3 className="mb-2 px-1 text-xs font-semibold tracking-wider text-muted-foreground uppercase">
            Security
          </h3>
          <div className="overflow-hidden rounded-xl border bg-card shadow-sm">
            <div className="divide-y divide-border">
              <div className="flex items-center justify-between px-4 py-4">
                <span className="text-sm font-medium text-foreground">
                  Two‑step verification
                </span>
                <Switch checked={twoStep} onCheckedChange={setTwoStep} />
              </div>
              <button
                onClick={() => navigate("/settings/blocked")}
                className="flex w-full items-center justify-between px-4 py-4 text-left transition-colors hover:bg-accent"
              >
                <div className="flex items-center gap-3">
                  <Shield className="h-5 w-5 text-muted-foreground" />
                  <span className="text-sm font-medium text-foreground">
                    Manage blocked contacts
                  </span>
                </div>
              </button>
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
