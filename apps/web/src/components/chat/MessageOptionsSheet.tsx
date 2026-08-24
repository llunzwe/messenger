import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@workspace/ui/components/sheet"
import { Image, Camera, MapPin, User, FileText, Headphones } from "lucide-react"

const options = [
  {
    id: "gallery",
    label: "Gallery",
    icon: Image,
    color: "text-purple-600 bg-purple-100",
  },
  {
    id: "camera",
    label: "Camera",
    icon: Camera,
    color: "text-blue-600 bg-blue-100",
  },
  {
    id: "location",
    label: "Location",
    icon: MapPin,
    color: "text-green-600 bg-green-100",
  },
  {
    id: "contact",
    label: "Contact",
    icon: User,
    color: "text-teal-600 bg-teal-100",
  },
  {
    id: "document",
    label: "Document",
    icon: FileText,
    color: "text-indigo-600 bg-indigo-100",
  },
  {
    id: "audio",
    label: "Audio",
    icon: Headphones,
    color: "text-orange-600 bg-orange-100",
  },
]

interface MessageOptionsSheetProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function MessageOptionsSheet({
  open,
  onOpenChange,
}: MessageOptionsSheetProps) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="bottom" className="h-auto rounded-t-3xl">
        <SheetHeader>
          <SheetTitle className="text-left text-lg font-bold">
            Message Options
          </SheetTitle>
        </SheetHeader>
        <div className="grid grid-cols-3 gap-4 px-2 py-6">
          {options.map((option) => (
            <button
              key={option.id}
              className="flex flex-col items-center gap-2 rounded-xl p-4 transition-colors hover:bg-gray-50"
            >
              <div
                className={`flex h-16 w-16 items-center justify-center rounded-2xl ${option.color}`}
              >
                <option.icon className="h-7 w-7" />
              </div>
              <span className="text-sm font-medium text-gray-900">
                {option.label}
              </span>
            </button>
          ))}
        </div>
      </SheetContent>
    </Sheet>
  )
}
