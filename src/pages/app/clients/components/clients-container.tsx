import { Search } from "lucide-react"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { ClientCard } from "./client-card"

export function ClientsCard() {
	return (
		<Card className="bg-slate-900 w-[500px] py-0 gap-4 h-[100%]">
			<CardHeader className="bg-slate-800 px-6 py-6 rounded-xl gap-4">
				<h2 className="text-xl font-medium">Selecione um cliente</h2>
				<div className="flex border-0 rounded-xl items-center gap-2">
					<Search className="w-5 h-5" />
					<Input
						placeholder="Pesquise o cliente pelo nome"
						className="bg-none border-0"
					/>
				</div>
			</CardHeader>
			<CardContent className="flex overflow-scroll h-[500px]">
				<ClientCard />
			</CardContent>
		</Card>
	)
}
