import { SiGoogle } from "react-icons/si"
import { Card } from "@/components/ui/card"

export function GoogleCard() {
	return (
		<Card className="flex-row items-center justify-center gap-2 border-1 border-emerald-700/60 w-[180px] h-[70px] rounded-md hover:bg-accent">
			<SiGoogle className="w-4 h-4" />
			<h2 className="text-xl font-bold">Google</h2>
		</Card>
	)
}
