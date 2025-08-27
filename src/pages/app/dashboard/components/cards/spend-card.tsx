import { DollarSign } from "lucide-react"
import { useContext } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { MetricsContext } from "@/contexts/metrics-context"

export function SpendCard() {
	const { clientMetrics } = useContext(MetricsContext)

	return (
		<div className="flex items-center justify-center">
			<Card className="w-full gap-2 px-2">
				<CardHeader className="flex items-center justify-between">
					<CardTitle className="text-base text-muted-foreground font-light">
						Montante gasto
					</CardTitle>
					<DollarSign className="text-muted-foreground w-4 h-4" />
				</CardHeader>

				<CardContent>
					<h3 className="text-2xl text-start">
						{clientMetrics
							? clientMetrics.frequency.toLocaleString("pt-BR", {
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
