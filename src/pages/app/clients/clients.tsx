import { Send } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ClientPreview } from "./components/client-preview"
import { ClientsCard } from "./components/clients-container"
import { Integrations } from "./components/integrations"
import { MetricsCards } from "./components/metrics-card"
import { OverviewCards } from "./components/overview-card"
import { ReportsCards } from "./components/reports-card"

export function ClientsPage() {
	return (
		<div className="h-[100vh-56px] flex item-center justify-center p-8 gap-12">
			<ClientsCard />

			<div className="flex flex-col justify-center gap-16">
				<div className="flex gap-4">
					<Integrations />
				</div>

				<ClientPreview />

				<div className="flex items-center justify-center gap-4">
					<ReportsCards />
					<MetricsCards />
					<OverviewCards />
				</div>

				<Button className="width-full h-12 text-base">
					Enviar relatório ao cliente
					<Send className="w-5 h-5 mt-1" />
				</Button>
			</div>
		</div>
	)
}
