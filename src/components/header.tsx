import {
	Popover,
	PopoverContent,
	PopoverTrigger,
} from "@radix-ui/react-popover"
import { Building, Key, Settings, User } from "lucide-react"
import { Button } from "./ui/button"

export function Header() {
	return (
		<div className="flex item-center justify-between py-4 px-12 bg-slate-800">
			<h1 className="font-bold">Repor.ts</h1>

			<Popover>
				<PopoverTrigger>
					<Building className="w-6 h-6" />
				</PopoverTrigger>

				<PopoverContent className="flex flex-col bg-slate-900 p-4 pb-2 items-center justify-center rounded-xl mt-2 relative right-7">
					<div className="flex gap-2 px-3 pt-0 pb-2 border-b items-center min-w-[150px]">
						<User className="w-4 h-4" />
						<p className="text-sm">John Doe</p>
						<Settings className="w-4 h-4 ml-auto hover:text-muted-foreground transition-colors" />
					</div>
					<Button variant="ghost" className="min-w-[150px]">
						<Key className="w-4 h-4" />
						Atualizar token
					</Button>
				</PopoverContent>
			</Popover>
		</div>
	)
}
