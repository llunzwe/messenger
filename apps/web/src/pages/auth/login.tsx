import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { Button } from "@workspace/ui/components/button"
import { ChevronDown } from "lucide-react"

export default function PhoneNumberPage() {
  const navigate = useNavigate()
  const [phoneNumber, setPhoneNumber] = useState("")
  
  const handleContinue = () => {
    navigate("/verify")
  }
  
  return (
    <div className="flex h-full flex-col bg-background p-6">
      <div className="flex-1">
        <h1 className="text-3xl font-bold text-foreground">
          Enter your phone number
        </h1>
        <p className="mt-3 text-sm text-muted-foreground">
          OpenChat will send you an SMS verification code.
        </p>
        
        <div className="mt-8 space-y-4">
          <button className="flex w-full items-center justify-between rounded-xl border border-border bg-card px-4 py-3.5">
            <div className="flex items-center gap-3">
              <div className="h-5 w-8 overflow-hidden rounded-sm">
                <svg viewBox="0 0 30 20" className="h-full w-full">
                  <rect width="30" height="20" fill="#007749" />
                  <path d="M0 0 L15 10 L0 20 Z" fill="#FFB81C" />
                  <path d="M0 7 L10 10 L0 13 Z" fill="#000" />
                  <path d="M0 8 L6 10 L0 12 Z" fill="#fff" />
                  <rect x="15" y="0" width="15" height="5" fill="#E03C31" />
                  <rect x="15" y="15" width="15" height="5" fill="#001489" />
                </svg>
              </div>
              <span className="font-medium text-foreground">South Africa</span>
            </div>
            <ChevronDown className="h-4 w-4 text-muted-foreground" />
          </button>
          
          <div className="flex items-center gap-2 rounded-xl border border-border bg-card px-4 py-3.5 focus-within:border-primary">
            <span className="font-medium text-foreground">+27</span>
            <span className="text-muted-foreground">|</span>
            <input
              type="tel"
              value={phoneNumber}
              onChange={(e) =>
                setPhoneNumber(e.target.value.replace(/\D/g, ""))
              }
              placeholder="71 123 4567"
              className="flex-1 bg-transparent text-foreground outline-none placeholder:text-muted-foreground"
              autoFocus
            />
          </div>
          
          <Button
            className="mt-4 h-13 w-full rounded-xl bg-primary text-base hover:bg-primary/90"
            onClick={handleContinue}
            disabled={phoneNumber.length < 9}
          >
            Continue
          </Button>
        </div>
      </div>
    </div>
  )
}