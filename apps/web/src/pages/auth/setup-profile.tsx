import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { Button } from "@workspace/ui/components/button"
import { Input } from "@workspace/ui/components/input"
import { ArrowLeft, Camera } from "lucide-react"

export default function SetupProfilePage() {
  const navigate = useNavigate()
  const [name, setName] = useState("Lackson Lunzwe")
  const [age, setAge] = useState("20")

  const handleContinue = () => {
    navigate("/chats")
  }

  return (
    <div className="flex h-full flex-col bg-background p-6">
      <button
        onClick={() => navigate(-1)}
        className="mb-6 flex h-10 w-10 items-center justify-center rounded-full hover:bg-accent"
        aria-label="Back"
      >
        <ArrowLeft className="h-5 w-5 text-foreground" />
      </button>

      <h1 className="text-3xl font-bold text-foreground">Profile info</h1>
      <p className="mt-3 text-sm text-muted-foreground">
        Please enter your name and add a profile photo (optional).
      </p>

      <div className="mt-10 flex justify-center">
        <button
          className="flex h-32 w-32 flex-col items-center justify-center rounded-full bg-muted transition-colors hover:bg-accent"
          aria-label="Upload photo"
        >
          <Camera className="h-10 w-10 text-primary" />
        </button>
      </div>

      <div className="mt-8 space-y-4">
        <div className="relative">
          <Input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            className="h-14 rounded-none border-b-2 border-border bg-transparent px-0 text-lg font-medium text-foreground focus-visible:border-b-primary focus-visible:ring-0"
          />
        </div>
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">Age</span>
          <Input
            value={age}
            onChange={(e) => setAge(e.target.value.replace(/\D/g, ""))}
            className="h-14 w-24 rounded-none border-b-2 border-border bg-transparent px-0 text-right text-lg font-medium text-foreground focus-visible:border-b-primary focus-visible:ring-0"
          />
        </div>
      </div>

      <Button
        className="mt-8 h-13 w-full rounded-xl bg-primary text-base hover:bg-primary/90"
        onClick={handleContinue}
        disabled={!name.trim()}
      >
        Continue
      </Button>

      <button
        onClick={() => navigate("/chats")}
        className="mt-4 w-full text-center text-sm font-medium text-primary hover:underline"
      >
        Skip
      </button>
    </div>
  )
}
