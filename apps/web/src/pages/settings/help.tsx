import { useNavigate } from "react-router-dom"
import { Button } from "@workspace/ui/components/button"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@workspace/ui/components/accordion"
import {
  ArrowLeft,
  HelpCircle,
  MessageCircle,
  FileText,
  ExternalLink,
} from "lucide-react"
import { toast } from "sonner"

const faqs = [
  {
    q: "How do I create a group chat?",
    a: "Tap the New Chat button, select New Group, choose participants, and set a group name and photo.",
  },
  {
    q: "How do I enable disappearing messages?",
    a: "Open a chat → tap the contact/group name → enable Disappearing messages and choose a duration.",
  },
  {
    q: "Can I use the app on multiple devices?",
    a: "Yes. Go to Settings → Linked Devices to link additional phones, tablets, or computers.",
  },
  {
    q: "How do I backup my chats?",
    a: "Go to Settings → Storage and Data → Chat Backup and follow the instructions for your platform.",
  },
]

export default function HelpPage() {
  const navigate = useNavigate()

  const handleContactSupport = () => {
    toast.info(
      "Chat support is not available yet. Please email support@openchat.com."
    )
  }

  const handleDocumentation = () => {
    window.open("https://openchat.com/docs", "_blank")
  }

  const handleExternalLink = () => {
    window.open("https://openchat.com/help", "_blank")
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
          <HelpCircle className="h-5 w-5 text-primary" />
          <h1 className="text-xl font-bold text-foreground">Help & Support</h1>
        </div>
      </header>

      <div className="flex-1 space-y-6 overflow-y-auto p-4">
        {/* Quick Actions */}
        <div className="mb-8">
          <h3 className="mb-2 px-1 text-xs font-semibold tracking-wider text-muted-foreground uppercase">
            Quick Actions
          </h3>
          <div className="overflow-hidden rounded-xl border bg-card shadow-sm">
            <div className="divide-y divide-border">
              <button
                onClick={handleContactSupport}
                className="flex w-full items-center justify-between px-4 py-4 text-left transition-colors hover:bg-accent"
              >
                <div className="flex items-center gap-3">
                  <MessageCircle className="h-5 w-5 text-muted-foreground" />
                  <span className="text-sm font-medium text-foreground">
                    Contact Support
                  </span>
                </div>
              </button>
              <button
                onClick={handleDocumentation}
                className="flex w-full items-center justify-between px-4 py-4 text-left transition-colors hover:bg-accent"
              >
                <div className="flex items-center gap-3">
                  <FileText className="h-5 w-5 text-muted-foreground" />
                  <span className="text-sm font-medium text-foreground">
                    Documentation
                  </span>
                </div>
              </button>
              <button
                onClick={handleExternalLink}
                className="flex w-full items-center justify-between px-4 py-4 text-left transition-colors hover:bg-accent"
              >
                <div className="flex items-center gap-3">
                  <ExternalLink className="h-5 w-5 text-muted-foreground" />
                  <span className="text-sm font-medium text-foreground">
                    Visit Help Center
                  </span>
                </div>
              </button>
            </div>
          </div>
        </div>

        {/* FAQs */}
        <div className="mb-8">
          <h3 className="mb-2 px-1 text-xs font-semibold tracking-wider text-muted-foreground uppercase">
            Frequently Asked Questions
          </h3>
          <div className="overflow-hidden rounded-xl border bg-card shadow-sm">
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((faq, i) => (
                <AccordionItem
                  key={i}
                  value={`item-${i}`}
                  className="border-b last:border-b-0"
                >
                  <AccordionTrigger className="px-4 py-4 text-left text-sm font-medium text-foreground hover:no-underline">
                    {faq.q}
                  </AccordionTrigger>
                  <AccordionContent className="px-4 pb-4 text-sm text-muted-foreground">
                    {faq.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
    </div>
  )
}
