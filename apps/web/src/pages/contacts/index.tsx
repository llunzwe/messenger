import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { Avatar, AvatarFallback } from "@workspace/ui/components/avatar"
import { Input } from "@workspace/ui/components/input"
import { ScrollArea } from "@workspace/ui/components/scroll-area"
import { Button } from "@workspace/ui/components/button"
import { Search, MessageCircle, UserPlus } from "lucide-react"
import { Badge } from "@workspace/ui/components/badge"
import { toast } from "sonner"

const initialContacts = [
  {
    id: "1",
    name: "Alice Johnson",
    status: "Hey there! I am using OpenChat.",
    online: true,
  },
  { id: "2", name: "John Doe", status: "Busy", online: false },
  { id: "3", name: "Mark Wilson", status: "At the gym", online: false },
  { id: "4", name: "Sarah Lee", status: "Available", online: true },
  {
    id: "5",
    name: "Tom Brown",
    status: "Hey there! I am using OpenChat.",
    online: false,
  },
]

export default function ContactsPage() {
  const navigate = useNavigate()
  const [query, setQuery] = useState("")
  const [contacts, setContacts] = useState(initialContacts)

  const filteredContacts = contacts.filter((contact) =>
    contact.name.toLowerCase().includes(query.toLowerCase())
  )

  const handleAddContact = () =>
    toast.success("Add contact feature coming soon!")

  return (
    <div className="flex h-full flex-col bg-background">
      <header className="flex items-center justify-between px-4 py-3">
        <div className="flex items-center gap-2">
          <h1 className="text-2xl font-bold text-foreground">Contacts</h1>
          <Badge className="bg-primary text-primary-foreground">
            {contacts.length}
          </Badge>
        </div>
      </header>

      <div className="px-4 pb-3">
        <div className="relative">
          <Search className="absolute top-3 left-3 h-4 w-4 text-muted-foreground" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search contacts"
            className="h-10 rounded-full border-none bg-muted pl-9 text-foreground placeholder:text-muted-foreground focus-visible:ring-1 focus-visible:ring-primary"
          />
        </div>
      </div>

      <div className="px-4 pb-3">
        <Button
          className="w-full bg-primary hover:bg-primary/90"
          onClick={handleAddContact}
        >
          <UserPlus className="mr-2 h-4 w-4" />
          Add New Contact
        </Button>
      </div>

      <ScrollArea className="flex-1">
        <div className="px-4">
          {filteredContacts.length === 0 ? (
            <p className="py-10 text-center text-sm text-muted-foreground">
              No contacts found.
            </p>
          ) : (
            filteredContacts.map((contact) => (
              <div
                key={contact.id}
                className="flex w-full items-center gap-3 rounded-xl px-2 py-3 text-left transition-colors hover:bg-accent"
              >
                <div className="relative">
                  <Avatar className="h-12 w-12">
                    <AvatarFallback className="bg-primary/10 text-primary">
                      {contact.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")
                        .slice(0, 2)}
                    </AvatarFallback>
                  </Avatar>
                  {contact.online && (
                    <span className="absolute right-0 bottom-0 h-3 w-3 rounded-full border-2 border-background bg-emerald-500" />
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="truncate font-semibold text-foreground">
                    {contact.name}
                  </h3>
                  <p className="truncate text-sm text-muted-foreground">
                    {contact.status}
                  </p>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-10 w-10 text-primary"
                  onClick={() => navigate(`/chats/${contact.id}`)}
                >
                  <MessageCircle className="h-5 w-5" />
                </Button>
              </div>
            ))
          )}
        </div>
      </ScrollArea>
    </div>
  )
}
