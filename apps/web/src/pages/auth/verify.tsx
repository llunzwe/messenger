import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import { Button } from "@workspace/ui/components/button"
import { ArrowLeft } from "lucide-react"

export default function VerifyPage() {
  const navigate = useNavigate()
  const [code, setCode] = useState(["", "", "", "", "", ""])
  const [timer, setTimer] = useState(45)

  useEffect(() => {
    const interval = setInterval(() => {
      setTimer((prev) => (prev > 0 ? prev - 1 : 0))
    }, 1000)
    return () => clearInterval(interval)
  }, [])

  const handleChange = (index: number, value: string) => {
    if (value.length > 1) return
    const newCode = [...code]
    newCode[index] = value
    setCode(newCode)
    if (value && index < 5) {
      document.getElementById(`otp-${index + 1}`)?.focus()
    }
  }

  const handleComplete = () => {
    if (code.every((digit) => digit !== "")) {
      navigate("/setup-profile")
    }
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

      <h1 className="text-3xl font-bold text-foreground">Verify your number</h1>
      <p className="mt-3 text-sm text-muted-foreground">
        Enter the 6-digit code we sent to{" "}
        <span className="font-medium text-foreground">+27 71 123 4567</span>
      </p>

      <div className="mt-10 flex justify-between gap-2">
        {code.map((digit, index) => (
          <input
            key={index}
            id={`otp-${index}`}
            type="text"
            inputMode="numeric"
            maxLength={1}
            value={digit}
            onChange={(e) => handleChange(index, e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Backspace" && !digit && index > 0) {
                document.getElementById(`otp-${index - 1}`)?.focus()
              }
            }}
            className="h-14 w-full rounded-xl border-2 border-border bg-card text-center text-2xl font-bold text-foreground transition-colors outline-none focus:border-primary"
          />
        ))}
      </div>

      <button className="mt-8 w-full text-center text-sm text-muted-foreground hover:text-foreground">
        {timer > 0 ? (
          <>
            Resend code in{" "}
            <span className="font-semibold text-primary">
              00:{String(timer).padStart(2, "0")}
            </span>
          </>
        ) : (
          <span className="font-semibold text-primary">Resend code</span>
        )}
      </button>

      <Button
        className="mt-8 h-13 w-full rounded-xl bg-primary text-base hover:bg-primary/90"
        onClick={handleComplete}
        disabled={!code.every((d) => d !== "")}
      >
        Verify
      </Button>
    </div>
  )
}
