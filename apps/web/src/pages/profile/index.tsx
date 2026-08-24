import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { Avatar, AvatarFallback } from "@workspace/ui/components/avatar"
import { Button } from "@workspace/ui/components/button"
import { Input } from "@workspace/ui/components/input"
import { Label } from "@workspace/ui/components/label"
import { Textarea } from "@workspace/ui/components/textarea"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/card"
import { ArrowLeft, Camera, Check } from "lucide-react"
import { toast } from "sonner"

export default function ProfilePage() {
  const navigate = useNavigate()
  const [name, setName] = useState("Your Name")
  const [username, setUsername] = useState("username")
  const [about, setAbout] = useState("Available")

  const handleSave = () => {
    toast.success("Profile saved successfully")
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
        <h1 className="text-xl font-bold text-foreground">Profile</h1>
      </header>

      <div className="flex-1 space-y-6 overflow-y-auto p-4">
        <div className="flex flex-col items-center gap-4 py-6">
          <div className="relative">
            <Avatar className="h-28 w-28">
              <AvatarFallback className="bg-primary/10 text-3xl text-primary">
                YO
              </AvatarFallback>
            </Avatar>
            <Button
              size="icon"
              className="absolute right-0 bottom-0 h-9 w-9 rounded-full bg-primary hover:bg-primary/90"
              aria-label="Edit photo"
            >
              <Camera className="h-4 w-4" />
            </Button>
          </div>
          <div className="text-center">
            <h2 className="text-xl font-semibold text-foreground">{name}</h2>
            <p className="text-muted-foreground">@{username}</p>
          </div>
        </div>

        <Card className="border bg-card">
          <CardHeader>
            <CardTitle className="text-lg">Personal Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Display Name</Label>
              <Input
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="border-border"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="username">Username</Label>
              <Input
                id="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="border-border"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="about">About</Label>
              <Textarea
                id="about"
                value={about}
                onChange={(e) => setAbout(e.target.value)}
                rows={3}
                className="border-border"
              />
            </div>
            <Button
              className="w-full bg-primary hover:bg-primary/90"
              onClick={handleSave}
            >
              <Check className="mr-2 h-4 w-4" /> Save Changes
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
