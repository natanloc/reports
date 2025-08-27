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

export function SelectClient() {
	const { metrics, setClient } = useContext(MetricsContext)

	return (
		<Select onValueChange={(value) => setClient(value)}>
			<SelectTrigger className="w-[333px]">
				<SelectValue placeholder="Select a client" />
			</SelectTrigger>

			<SelectContent>
				<SelectGroup>
					<SelectLabel>Clients</SelectLabel>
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
