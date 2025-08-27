import { SiGoogle, SiMeta, SiTiktok } from "react-icons/si"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

export function Integrations() {
	return (
		<ToggleGroup type="single" className="flex gap-4">
			<ToggleGroupItem
				value="tiktok"
				className="flex-row items-center justify-center gap-2 border-1 border-rose-600/60 w-[180px] h-[70px] rounded-md hover:bg-accent"
			>
				<SiTiktok className="w-5 h-5" />
				<h2 className="text-xl font-bold">TikTok</h2>
			</ToggleGroupItem>

			<ToggleGroupItem
				value="meta"
				className="flex-row items-center justify-center gap-2 border-1 border-blue-600/60 w-[180px] h-[70px] rounded-md hover:bg-accent"
			>
				<SiMeta className="w-5 h-5" />
				<h2 className="text-xl font-bold">Meta</h2>
			</ToggleGroupItem>

			<ToggleGroupItem
				value="google"
				className="flex-row items-center justify-center gap-2 border-1 border-emerald-600/60 w-[180px] h-[70px] rounded-md hover:bg-accent"
			>
				<SiGoogle className="w-5 h-5" />
				<h2 className="text-xl font-bold">Google</h2>
			</ToggleGroupItem>
		</ToggleGroup>
	)
}
