import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { Button } from "@workspace/ui/components/button"
import { Input } from "@workspace/ui/components/input"
import {
  ArrowLeft,
  Copy,
  Share2,
  Mail,
  MessageSquare,
  Check,
} from "lucide-react"
import { toast } from "sonner"

export default function InvitePage() {
  const navigate = useNavigate()
  const [copied, setCopied] = useState(false)

  const inviteLink = "https://openchat.app/invite/abc123xyz"

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(inviteLink)
      setCopied(true)
      toast.success("Link copied to clipboard")
      setTimeout(() => setCopied(false), 2000)
    } catch {
      toast.error("Failed to copy link")
    }
  }

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: "Join me on OpenChat",
          text: "Use this link to join me on OpenChat!",
          url: inviteLink,
        })
      } catch {
        // canceled
      }
    } else {
      await handleCopy()
      toast.info("Share link copied. Paste it anywhere!")
    }
  }

  const handleEmail = () => {
    window.location.href = `mailto:?subject=Join me on OpenChat&body=Use this link: ${inviteLink}`
  }

  const handleSMS = () => {
    window.location.href = `sms:?body=Join me on OpenChat: ${inviteLink}`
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
          <h1 className="text-xl font-bold text-foreground">Invite Friends</h1>
          <p className="text-sm text-muted-foreground">
            Share OpenChat with people you know
          </p>
        </div>
      </header>

      <div className="flex-1 space-y-6 overflow-y-auto p-4">
        {/* Invite Link Section */}
        <div className="mb-8">
          <h3 className="mb-2 px-1 text-xs font-semibold tracking-wider text-muted-foreground uppercase">
            Invite Link
          </h3>
          <div className="overflow-hidden rounded-xl border bg-card shadow-sm">
            <div className="p-4">
              <p className="mb-3 text-sm text-muted-foreground">
                Anyone with this link can join
              </p>
              <div className="flex gap-2">
                <Input
                  readOnly
                  value={inviteLink}
                  className="border-border font-mono text-sm"
                />
                <Button
                  variant="outline"
                  size="icon"
                  onClick={handleCopy}
                  className="hover:bg-accent"
                  aria-label="Copy link"
                >
                  {copied ? (
                    <Check className="h-4 w-4" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </Button>
              </div>
              <Button className="mt-3 w-full" onClick={handleShare}>
                <Share2 className="mr-2 h-4 w-4" />
                Share Link
              </Button>
            </div>
          </div>
        </div>

        {/* Share Methods Section */}
        <div className="mb-8">
          <h3 className="mb-2 px-1 text-xs font-semibold tracking-wider text-muted-foreground uppercase">
            Share Via
          </h3>
          <div className="overflow-hidden rounded-xl border bg-card shadow-sm">
            <div className="divide-y divide-border">
              <button
                onClick={handleEmail}
                className="flex w-full items-center justify-between px-4 py-4 text-left transition-colors hover:bg-accent"
              >
                <div className="flex items-center gap-3">
                  <Mail className="h-5 w-5 text-muted-foreground" />
                  <span className="text-sm font-medium text-foreground">
                    Email
                  </span>
                </div>
              </button>
              <button
                onClick={handleSMS}
                className="flex w-full items-center justify-between px-4 py-4 text-left transition-colors hover:bg-accent"
              >
                <div className="flex items-center gap-3">
                  <MessageSquare className="h-5 w-5 text-muted-foreground" />
                  <span className="text-sm font-medium text-foreground">
                    SMS
                  </span>
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
