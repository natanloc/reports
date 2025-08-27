import { Search } from "lucide-react"
import { useContext, useState } from "react"
import { Button } from "@/components/ui/button"
import { DatePicker } from "@/components/ui/date-picker"
import { Label } from "@/components/ui/label"
import { MetricsContext } from "@/contexts/metrics-context"
import { ConversationsCard } from "./components/cards/conversations-card"
import { CpaCard } from "./components/cards/cpa-card"
import { CpcCard } from "./components/cards/cpc-card"
import { CpmCard } from "./components/cards/cpm-card"
import { CtrCard } from "./components/cards/ctr-card"
import { FrequencyCard } from "./components/cards/frequency-card"
import { ImpressionsCard } from "./components/cards/impressions-card"
import { ReachCard } from "./components/cards/reach-card"
import { SpendCard } from "./components/cards/spend-card"
import { SelectAd } from "./components/selects/select-ad"
import { SelectAdSet } from "./components/selects/select-adset"
import { SelectCampaign } from "./components/selects/select-campaigns"
import { AdsTable } from "./components/table/ads-table"
import { MetricsToggle } from "./components/toggle/metrics-toggle"

export function Dashboard() {
	const [startDate, setStartDate] = useState<Date>(
		new Date(new Date().getFullYear(), new Date().getMonth()),
	)
	const [finalDate, setFinalDate] = useState<Date>(new Date())

	const { handleSearchClient } = useContext(MetricsContext)

	return (
		<div className="flex flex-col p-8 gap-8">
			<div className="flex gap-6 items-end">
				<div className="flex flex-col gap-2">
					<Label className="text-muted-foreground">Data de início</Label>
					<DatePicker value={startDate} onChange={setStartDate} />
				</div>

				<div className="flex flex-col gap-2">
					<Label className="text-muted-foreground">Data final</Label>
					<DatePicker value={finalDate} onChange={setFinalDate} />
				</div>

				<Button onClick={handleSearchClient}>
					<Search />
					Buscar
				</Button>
			</div>

			<div className="flex gap-4 items-center">
				<SelectCampaign />
				<SelectAdSet />
				<SelectAd />
				<MetricsToggle />
			</div>

			<div className="grid grid-cols-2 grid-rows-3 items-start justify-center col-center gap-4 ">
				<div className="grid grid-cols-3 gap-4">
					<SpendCard />
					<ReachCard />
					<FrequencyCard />
					<ImpressionsCard />
					<ConversationsCard />
					<CpcCard />
					<CtrCard />
					<CpmCard />
					<CpaCard />
				</div>

				<AdsTable />
			</div>
		</div>
	)
}
