import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "@/components/ui/table"

export function ClientPreview() {
	return (
		<Table className="p-4">
			<TableHeader className="bg-accent">
				<TableHead className="py-2 px-6 font-medium">Informação</TableHead>
				<TableHead className="py-2 px-6 font-medium">Quantidade</TableHead>
			</TableHeader>
			<TableBody>
				<TableRow className="bg-accent/30 hover:bg-accent/60">
					<TableCell className="py-4 px-6">Montante gasto (esse mês)</TableCell>
					<TableCell className="py-4 px-6">R$2.723,94</TableCell>
				</TableRow>

				<TableRow className="bg-accent/30 hover:bg-accent/60">
					<TableCell className="py-4 px-6">Campanhas ativas</TableCell>
					<TableCell className="py-4 px-6">19</TableCell>
				</TableRow>

				<TableRow className="bg-accent/30 hover:bg-accent/60">
					<TableCell className="py-4 px-6">Anúncios ativos</TableCell>
					<TableCell className="py-4 px-6">82</TableCell>
				</TableRow>
			</TableBody>
		</Table>
	)
}
