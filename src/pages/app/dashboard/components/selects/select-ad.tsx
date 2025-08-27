import { useContext } from "react"
import {
	Select,
	SelectContent,
	SelectGroup,
	SelectItem,
	SelectLabel,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select"
import { MetricsContext } from "@/contexts/metrics-context"

export function SelectAd() {
	const { metrics, setClient } = useContext(MetricsContext)

	return (
		<Select onValueChange={(value) => setClient(value)}>
			<SelectTrigger className="w-[333px]">
				<SelectValue placeholder="Selecione um anúncio" />
			</SelectTrigger>

			<SelectContent>
				<SelectGroup>
					<SelectLabel>Anúncios</SelectLabel>
					{metrics?.map((metric) => {
						return (
							<SelectItem value={metric.id} key={metric.id}>
								{metric.data.name}
							</SelectItem>
						)
					})}
				</SelectGroup>
			</SelectContent>
		</Select>
	)
}
