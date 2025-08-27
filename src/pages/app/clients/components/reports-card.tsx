import { ArrowBigRightDash, ChartLine } from "lucide-react"
import { Card } from "@/components/ui/card"

export function ReportsCards() {
	return (
		<Card className="flex flex-col items-center w-[32%] gap-3 hover:bg-accent">
			<ChartLine className="w-10 h-10" />
			<div className="flex gap-2 items-center justify-center">
				<h3 className="text-xl font-bold">Relatórios</h3>
				<ArrowBigRightDash className="w-6 h-6 mt-1" />
			</div>
		</Card>
	)
}
