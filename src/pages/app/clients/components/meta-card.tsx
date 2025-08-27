import { SiMeta } from "react-icons/si"
import { Card } from "@/components/ui/card"

export function MetaCard() {
	return (
		<Card className="flex-row items-center justify-center gap-2 border-1 border-blue-700/60 w-[180px] h-[70px] rounded-md hover:bg-accent">
			<SiMeta className="w-5 h-5" />
			<h2 className="text-xl font-bold">Meta</h2>
		</Card>
	)
}
