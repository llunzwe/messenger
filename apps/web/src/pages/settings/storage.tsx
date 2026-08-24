import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { Button } from "@workspace/ui/components/button"
import { Progress } from "@workspace/ui/components/progress"
import {
  ArrowLeft,
  HardDrive,
  Trash2,
  Image,
  FileText,
  Mic,
  Loader2,
} from "lucide-react"
import { toast } from "sonner"

export default function StorageSettingsPage() {
  const navigate = useNavigate()
  const [clearing, setClearing] = useState(false)

  const handleClearCache = () => {
    setClearing(true)
    setTimeout(() => {
      setClearing(false)
      toast.success("Cache cleared successfully")
    }, 1500)
  }

  const handleReviewLargeFiles = () => {
    toast.info("Large files will be shown here in the future.")
  }

  const handleDeleteMedia = () => {
    toast.info("Media deletion is not available in this version.")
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
          <HardDrive className="h-5 w-5 text-primary" />
          <h1 className="text-xl font-bold text-foreground">
            Storage and Data
          </h1>
        </div>
      </header>

      <div className="flex-1 space-y-6 overflow-y-auto p-4">
        {/* Usage Section */}
        <div>
          <h3 className="mb-2 px-1 text-xs font-semibold tracking-wider text-muted-foreground uppercase">
            Storage Used
          </h3>
          <div className="overflow-hidden rounded-xl border bg-card shadow-sm">
            <div className="p-4">
              <p className="mb-2 text-sm text-muted-foreground">
                2.4 GB of 64 GB used
              </p>
              <Progress value={18} className="h-3" />
              <div className="mt-4 grid grid-cols-3 gap-4 text-center">
                <div>
                  <div className="mb-1 flex justify-center">
                    <Image className="h-4 w-4 text-blue-500" />
                  </div>
                  <p className="text-sm font-medium">1.2 GB</p>
                  <p className="text-xs text-muted-foreground">
                    Photos & Videos
                  </p>
                </div>
                <div>
                  <div className="mb-1 flex justify-center">
                    <FileText className="h-4 w-4 text-amber-500" />
                  </div>
                  <p className="text-sm font-medium">680 MB</p>
                  <p className="text-xs text-muted-foreground">Documents</p>
                </div>
                <div>
                  <div className="mb-1 flex justify-center">
                    <Mic className="h-4 w-4 text-emerald-500" />
                  </div>
                  <p className="text-sm font-medium">420 MB</p>
                  <p className="text-xs text-muted-foreground">
                    Voice messages
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Management Section */}
        <div>
          <h3 className="mb-2 px-1 text-xs font-semibold tracking-wider text-muted-foreground uppercase">
            Manage Storage
          </h3>
          <div className="overflow-hidden rounded-xl border bg-card shadow-sm">
            <div className="divide-y divide-border">
              <button
                onClick={handleClearCache}
                disabled={clearing}
                className="flex w-full items-center justify-between px-4 py-4 text-left transition-colors hover:bg-accent"
              >
                <div className="flex items-center gap-3">
                  {clearing ? (
                    <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />
                  ) : (
                    <Trash2 className="h-5 w-5 text-muted-foreground" />
                  )}
                  <span className="text-sm font-medium text-foreground">
                    {clearing ? "Clearing..." : "Clear cache (124 MB)"}
                  </span>
                </div>
              </button>
              <button
                onClick={handleReviewLargeFiles}
                className="flex w-full items-center justify-between px-4 py-4 text-left transition-colors hover:bg-accent"
              >
                <div className="flex items-center gap-3">
                  <FileText className="h-5 w-5 text-muted-foreground" />
                  <span className="text-sm font-medium text-foreground">
                    Review large files
                  </span>
                </div>
              </button>
              <button
                onClick={handleDeleteMedia}
                className="flex w-full items-center justify-between px-4 py-4 text-left transition-colors hover:bg-red-50"
              >
                <div className="flex items-center gap-3">
                  <Trash2 className="h-5 w-5 text-destructive" />
                  <span className="text-sm font-medium text-destructive">
                    Delete all media from device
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
