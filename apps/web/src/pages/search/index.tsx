import { useNavigate } from "react-router-dom"
import { Avatar, AvatarFallback } from "@workspace/ui/components/avatar"
import { Input } from "@workspace/ui/components/input"
import { ScrollArea } from "@workspace/ui/components/scroll-area"
import { Search, FileText, ArrowLeft } from "lucide-react"

const recent = [
  {
    id: "1",
    name: "Design Team",
    msg: "Sarah: New mockups",
    time: "Yesterday",
  },
  {
    id: "2",
    name: "Designer Group",
    msg: "Alex: File attached",
    time: "2 days ago",
  },
]
const messages = [
  { id: "1", name: "Sarah Lee", msg: "Here is the design", time: "12/05/24" },
  { id: "2", name: "Mike Brown", msg: "Nice design", time: "11/05/24" },
]
const files = [
  {
    id: "1",
    name: "Design_Project.pdf",
    from: "Design Team",
    time: "10/05/24",
  },
]

export default function SearchPage() {
  const navigate = useNavigate()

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
        <h1 className="text-xl font-bold text-foreground">Search</h1>
      </header>

      <div className="border-b border-border px-4 py-3">
        <div className="relative">
          <Search className="absolute top-3 left-3 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder='Search "design"'
            className="h-10 rounded-full border-none bg-muted pl-9 text-foreground placeholder:text-muted-foreground focus-visible:ring-1 focus-visible:ring-primary"
            autoFocus
          />
        </div>
      </div>

      <ScrollArea className="flex-1">
        <div className="space-y-6 px-4 py-4">
          <div>
            <h3 className="mb-2 px-1 text-xs font-semibold tracking-wider text-muted-foreground uppercase">
              Recent
            </h3>
            {recent.map((item) => (
              <button
                key={item.id}
                className="flex w-full items-center gap-3 rounded-xl p-2 hover:bg-accent"
              >
                <Avatar className="h-10 w-10">
                  <AvatarFallback className="bg-primary/10 text-primary">
                    {item.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")
                      .slice(0, 2)}
                  </AvatarFallback>
                </Avatar>
                <div className="min-w-0 flex-1">
                  <div className="flex justify-between">
                    <p className="text-sm font-medium text-foreground">
                      {item.name}
                    </p>
                    <span className="text-xs text-muted-foreground">
                      {item.time}
                    </span>
                  </div>
                  <p className="truncate text-sm text-muted-foreground">
                    {item.msg}
                  </p>
                </div>
              </button>
            ))}
          </div>

          <div>
            <h3 className="mb-2 px-1 text-xs font-semibold tracking-wider text-muted-foreground uppercase">
              Messages
            </h3>
            {messages.map((item) => (
              <button
                key={item.id}
                className="flex w-full items-center gap-3 rounded-xl p-2 hover:bg-accent"
              >
                <Avatar className="h-10 w-10">
                  <AvatarFallback className="bg-primary/10 text-primary">
                    {item.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")
                      .slice(0, 2)}
                  </AvatarFallback>
                </Avatar>
                <div className="min-w-0 flex-1">
                  <div className="flex justify-between">
                    <p className="text-sm font-medium text-foreground">
                      {item.name}
                    </p>
                    <span className="text-xs text-muted-foreground">
                      {item.time}
                    </span>
                  </div>
                  <p className="truncate text-sm text-muted-foreground">
                    {item.msg}
                  </p>
                </div>
              </button>
            ))}
          </div>

          <div>
            <h3 className="mb-2 px-1 text-xs font-semibold tracking-wider text-muted-foreground uppercase">
              Files
            </h3>
            {files.map((item) => (
              <button
                key={item.id}
                className="flex w-full items-center gap-3 rounded-xl p-2 hover:bg-accent"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary">
                  <FileText className="h-5 w-5 text-primary-foreground" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-foreground">
                    {item.name}
                  </p>
                  <p className="truncate text-xs text-muted-foreground">
                    From {item.from}
                  </p>
                </div>
                <span className="text-xs text-muted-foreground">
                  {item.time}
                </span>
              </button>
            ))}
          </div>
        </div>
      </ScrollArea>
    </div>
  )
}
