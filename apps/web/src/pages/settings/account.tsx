import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { Button } from "@workspace/ui/components/button"
import { Input } from "@workspace/ui/components/input"
import { Label } from "@workspace/ui/components/label"
import { Avatar, AvatarFallback } from "@workspace/ui/components/avatar"
import { ArrowLeft, Camera } from "lucide-react"
import { toast } from "sonner"

export default function AccountSettingsPage() {
  const navigate = useNavigate()
  const [name, setName] = useState("Your Name")
  const [about, setAbout] = useState("Available")
  
  const handleSave = () => {
    toast.success("Account settings saved")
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
        <h1 className="text-xl font-bold text-foreground">Account</h1>
      </header>
      
      <div className="flex-1 overflow-y-auto p-4">
        {/* Profile Photo */}
        <div className="mb-8 flex flex-col items-center">
          <div className="relative">
            <Avatar className="h-24 w-24">
              <AvatarFallback className="text-2xl">YO</AvatarFallback>
            </Avatar>
            <Button
              size="icon"
              className="absolute right-0 bottom-0 h-8 w-8 rounded-full"
              aria-label="Change photo"
            >
              <Camera className="h-4 w-4" />
            </Button>
          </div>
        </div>
        
        {/* Personal Info Section */}
        <div className="mb-8">
          <h3 className="mb-2 px-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Personal Information
          </h3>
          <div className="overflow-hidden rounded-xl border bg-card shadow-sm">
            <div className="divide-y divide-border">
              <div className="space-y-2 px-4 py-4">
                <Label htmlFor="name">Display Name</Label>
                <Input
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="border-border"
                />
              </div>
              <div className="space-y-2 px-4 py-4">
                <Label htmlFor="about">About</Label>
                <Input
                  id="about"
                  value={about}
                  onChange={(e) => setAbout(e.target.value)}
                  className="border-border"
                />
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