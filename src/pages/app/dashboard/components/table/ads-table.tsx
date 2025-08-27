import { AlertOctagon } from "lucide-react"
import { useContext } from "react"
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
} from "@/components/ui/table"
import { MetricsContext } from "@/contexts/metrics-context"
import { AdsTableRow } from "./ads-table-row"

export function AdsTable() {
	const { clientMetrics } = useContext(MetricsContext)

	return (
		<Table className="border">
			<TableHeader className="bg-accent/40">
				<TableHead className="font-medium text-muted-foreground w-[32px]">
					Details
				</TableHead>
				<TableHead className="font-bold text-muted-foreground w-[240px]">
					Name
				</TableHead>
				<TableHead className="font-bold text-muted-foreground w-[120px]">
					Budget Spent
				</TableHead>
				<TableHead className="font-bold text-muted-foreground w-[64px]">
					CTR
				</TableHead>
				<TableHead className="font-bold text-muted-foreground w-[64px]">
					CPM
				</TableHead>
				<TableHead className="font-bold text-muted-foreground w-[64px]">
					CPC
				</TableHead>
				<TableHead className="font-bold text-muted-foreground w-[120px]">
					CPA
				</TableHead>
			</TableHeader>

			<TableBody>
				{clientMetrics ? (
					<AdsTableRow />
				) : (
					<TableCell className="flex items-center justify-center h-[350px]">
						<div className="flex flex-col items-center justify-center gap-2 relative left-63">
							<AlertOctagon className="w-6 h-6" />
							<h3>Não há dados para exibir</h3>
						</div>
					</TableCell>
				)}
			</TableBody>
		</Table>
	)
}
