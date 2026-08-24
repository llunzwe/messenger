import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { Avatar, AvatarFallback } from "@workspace/ui/components/avatar"
import { Button } from "@workspace/ui/components/button"
import { ScrollArea } from "@workspace/ui/components/scroll-area"
import { ArrowLeft, Ban } from "lucide-react"
import { toast } from "sonner"

const initialBlocked = [
  { id: "1", name: "Unknown Number", phone: "+1 555 0199" },
  { id: "2", name: "Spam Account", phone: "+1 555 0123" },
]

export default function BlockedContactsPage() {
  const navigate = useNavigate()
  const [blockedContacts, setBlockedContacts] = useState(initialBlocked)

  const handleUnblock = (id: string) => {
    setBlockedContacts((prev) => prev.filter((contact) => contact.id !== id))
    toast.success("Contact unblocked")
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
          <h1 className="text-xl font-bold text-foreground">
            Blocked Contacts
          </h1>
          <p className="text-sm text-muted-foreground">
            {blockedContacts.length} blocked
          </p>
        </div>
      </header>

      <ScrollArea className="flex-1">
        {blockedContacts.length === 0 ? (
          <div className="flex h-64 flex-col items-center justify-center px-6 text-center">
            <Ban className="mb-4 h-12 w-12 text-muted-foreground" />
            <h3 className="font-medium text-foreground">No blocked contacts</h3>
            <p className="mt-1 max-w-xs text-sm text-muted-foreground">
              Contacts you block won't be able to message or call you
            </p>
          </div>
        ) : (
          <div className="m-4 overflow-hidden rounded-xl border bg-card shadow-sm">
            <div className="divide-y divide-border">
              {blockedContacts.map((contact) => (
                <div
                  key={contact.id}
                  className="flex items-center justify-between px-4 py-4"
                >
                  <div className="flex items-center gap-3">
                    <Avatar className="h-10 w-10">
                      <AvatarFallback className="bg-muted text-muted-foreground">
                        {contact.name.slice(0, 2).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium text-foreground">
                        {contact.name}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {contact.phone}
                      </p>
                    </div>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleUnblock(contact.id)}
                    className="hover:bg-accent"
                  >
                    Unblock
                  </Button>
                </div>
              ))}
            </div>
          </div>
        )}
      </ScrollArea>
    </div>
  )
}
