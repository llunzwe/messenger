import { ReactNode } from "react"
import { SidebarProvider, SidebarInset } from "@workspace/ui/components/sidebar"
import { TooltipProvider } from "@workspace/ui/components/tooltip"
import { Toaster } from "@workspace/ui/components/sonner"

interface AppShellProps {
	children: ReactNode
	sidebar: ReactNode
}

export function AppShell({ children, sidebar }: AppShellProps) {
	return (
		<TooltipProvider>
			<SidebarProvider>
				<div className="flex h-screen w-full overflow-hidden bg-background">
					{sidebar}
					<SidebarInset className="flex flex-1 flex-col overflow-hidden">
						{children}
					</SidebarInset>
				</div>
				<Toaster position="top-right" richColors />
			</SidebarProvider>
		</TooltipProvider>
	)
}