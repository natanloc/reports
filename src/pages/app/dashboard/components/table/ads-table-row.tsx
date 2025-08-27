import { Search } from "lucide-react"
import { useContext } from "react"
import { Button } from "@/components/ui/button"
import { TableCell, TableRow } from "@/components/ui/table"
import { MetricsContext } from "@/contexts/metrics-context"

export function AdsTableRow() {
	const { clientMetrics } = useContext(MetricsContext)

	return (
		<TableRow>
			<TableCell className="w-[64px]">
				<Button variant="outline">
					<Search className="w-3 h-3" />
				</Button>
			</TableCell>
			<TableCell className="w-[450px]">
				{clientMetrics ? clientMetrics.campaignName : "-"}
			</TableCell>
			<TableCell className="w-[140px]">
				{clientMetrics
					? clientMetrics.spend.toLocaleString("pt-BR", {
							style: "currency",
							currency: "BRL",
						})
					: "-"}
			</TableCell>

			<TableCell className="w-[120px]">
				{clientMetrics
					? clientMetrics.ctr.toLocaleString("pt-BR", {
							style: "currency",
							currency: "BRL",
						})
					: "-"}
			</TableCell>

			<TableCell className="w-[120px]">
				{clientMetrics
					? clientMetrics.cpm.toLocaleString("pt-BR", {
							style: "currency",
							currency: "BRL",
						})
					: "-"}
			</TableCell>

			<TableCell className="w-[120px]">
				{clientMetrics
					? clientMetrics.cpc.toLocaleString("pt-BR", {
							style: "currency",
							currency: "BRL",
						})
					: "-"}
			</TableCell>

			<TableCell className="w-[120px]">
				{clientMetrics
					? clientMetrics.cpa.toLocaleString("pt-BR", {
							style: "currency",
							currency: "BRL",
						})
					: "-"}
			</TableCell>
		</TableRow>
	)
}
