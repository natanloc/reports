import { MousePointer2 } from "lucide-react"
import { useContext } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { MetricsContext } from "@/contexts/metrics-context"

export function CpcCard() {
	const { clientMetrics } = useContext(MetricsContext)
	return (
		<div className="flex items-center justify-center">
			<Card className="w-full gap-2 px-2 h-full">
				<CardHeader className="flex items-center justify-between">
					<CardTitle className="text-base text-muted-foreground font-light">
						CPC
					</CardTitle>
					<MousePointer2 className="text-muted-foreground w-4 h-4" />
				</CardHeader>

				<CardContent>
					<h3 className="text-2xl text-start">
						{clientMetrics
							? clientMetrics.cpc.toLocaleString("pt-BR", {
									style: "currency",
									currency: "BRL",
								})
							: "-"}
					</h3>
				</CardContent>
			</Card>
		</div>
	)
}
