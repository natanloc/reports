import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

export function MetricsToggle() {
	return (
		<ToggleGroup type="single" className="bg-accent/50" defaultValue="campaign">
			<ToggleGroupItem
				value="campaign"
				aria-label="Toggle campaign"
				className="px-4"
			>
				<span>Campanha</span>
			</ToggleGroupItem>
			<ToggleGroupItem value="adset" aria-label="Toggle adset" className="px-4">
				<span>Conjunto</span>
			</ToggleGroupItem>
			<ToggleGroupItem value="ad" aria-label="Toggle ad" className="px-4">
				<span>Anúncio</span>
			</ToggleGroupItem>
		</ToggleGroup>
	)
}
