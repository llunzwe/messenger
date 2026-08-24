import { useNavigate } from "react-router-dom"
import { Button } from "@workspace/ui/components/button"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@workspace/ui/components/tabs"
import { ScrollArea } from "@workspace/ui/components/scroll-area"
import { ArrowLeft, Image, FileText, Link2, Film } from "lucide-react"

export default function SharedMediaPage() {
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
        <div>
          <h1 className="text-xl font-bold text-foreground">Shared Media</h1>
          <p className="text-sm text-muted-foreground">Sarah Chen</p>
        </div>
      </header>

      <Tabs defaultValue="media" className="flex flex-1 flex-col">
        <div className="border-b px-4 pt-3">
          <TabsList className="h-auto w-full justify-start gap-6 bg-transparent p-0">
            <TabsTrigger
              value="media"
              className="rounded-none border-b-2 border-transparent px-0 pb-3 text-muted-foreground data-[state=active]:border-primary data-[state=active]:text-primary"
            >
              Media
            </TabsTrigger>
            <TabsTrigger
              value="docs"
              className="rounded-none border-b-2 border-transparent px-0 pb-3 text-muted-foreground data-[state=active]:border-primary data-[state=active]:text-primary"
            >
              Docs
            </TabsTrigger>
            <TabsTrigger
              value="links"
              className="rounded-none border-b-2 border-transparent px-0 pb-3 text-muted-foreground data-[state=active]:border-primary data-[state=active]:text-primary"
            >
              Links
            </TabsTrigger>
          </TabsList>
        </div>

        <ScrollArea className="flex-1">
          <TabsContent value="media" className="m-0 p-4">
            <div className="grid grid-cols-3 gap-1">
              {Array.from({ length: 18 }).map((_, i) => (
                <div
                  key={i}
                  className="flex aspect-square cursor-pointer items-center justify-center rounded-md bg-muted transition-opacity hover:opacity-80"
                >
                  {i % 5 === 0 ? (
                    <Film className="h-6 w-6 text-muted-foreground" />
                  ) : (
                    <Image className="h-6 w-6 text-muted-foreground" />
                  )}
                </div>
              ))}
            </div>
          </TabsContent>
          <TabsContent value="docs" className="m-0 space-y-2 p-4">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="flex cursor-pointer items-center gap-3 rounded-lg p-3 hover:bg-accent"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100">
                  <FileText className="h-5 w-5 text-blue-600" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-foreground">
                    Project-Proposal-Q3.pdf
                  </p>
                  <p className="text-xs text-muted-foreground">
                    2.4 MB • Mar 12
                  </p>
                </div>
              </div>
            ))}
          </TabsContent>
          <TabsContent value="links" className="m-0 space-y-2 p-4">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="flex cursor-pointer items-center gap-3 rounded-lg p-3 hover:bg-accent"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-100">
                  <Link2 className="h-5 w-5 text-emerald-600" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-foreground">
                    https://figma.com/file/design-system
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Figma • Mar 10
                  </p>
                </div>
              </div>
            ))}
          </TabsContent>
        </ScrollArea>
      </Tabs>
    </div>
  )
}
