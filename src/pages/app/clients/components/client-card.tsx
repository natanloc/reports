import { User2 } from "lucide-react"
import { SiGoogle, SiMeta, SiTiktok } from "react-icons/si"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

export function ClientCard() {
	return (
		<ToggleGroup type="single" className="!flex flex-wrap w-full gap-2 h-fit">
			<ToggleGroupItem
				value="client1"
				className="flex flex-col items-center justify-center p-4 gap-3 hover:bg-accent basis-[40%] h-[150px] !rounded-md"
			>
				<User2 className="!w-7 !h-7" />
				<h3 className="text-xl font-medium">Client</h3>
				<div className="flex gap-6">
					<SiGoogle className="w-4 h-4 text-emerald-600" />
					<SiMeta className="w-4 h-4 text-blue-600" />
					<SiTiktok className="w-4 h-4 text-rose-600" />
				</div>
			</ToggleGroupItem>

			<ToggleGroupItem
				value="client2"
				className="flex flex-col items-center justify-center p-4 gap-3 hover:bg-accent basis-[40%] h-[150px] !rounded-md"
			>
				<User2 className="!w-7 !h-7" />
				<h3 className="text-xl font-medium">Client</h3>
				<div className="flex gap-6">
					<SiGoogle className="w-4 h-4 text-emerald-600" />
					<SiMeta className="w-4 h-4 text-blue-600" />
					<SiTiktok className="w-4 h-4 text-rose-600" />
				</div>
			</ToggleGroupItem>

			<ToggleGroupItem
				value="client3"
				className="flex flex-col items-center justify-center p-4 gap-3 hover:bg-accent basis-[40%] h-[150px] !rounded-md"
			>
				<User2 className="!w-7 !h-7" />
				<h3 className="text-xl font-medium">Client</h3>
				<div className="flex gap-6">
					<SiGoogle className="w-4 h-4 text-emerald-600" />
					<SiMeta className="w-4 h-4 text-blue-600" />
					<SiTiktok className="w-4 h-4 text-rose-600" />
				</div>
			</ToggleGroupItem>

			<ToggleGroupItem
				value="client4"
				className="flex flex-col items-center justify-center p-4 gap-3 hover:bg-accent basis-[40%] h-[150px] !rounded-md"
			>
				<User2 className="!w-7 !h-7" />
				<h3 className="text-xl font-medium">Client</h3>
				<div className="flex gap-6">
					<SiGoogle className="w-4 h-4 text-emerald-600" />
					<SiMeta className="w-4 h-4 text-blue-600" />
					<SiTiktok className="w-4 h-4 text-rose-600" />
				</div>
			</ToggleGroupItem>

			<ToggleGroupItem
				value="client5"
				className="flex flex-col items-center justify-center p-4 gap-3 hover:bg-accent basis-[40%] h-[150px] !rounded-md"
			>
				<User2 className="!w-7 !h-7" />
				<h3 className="text-xl font-medium">Client</h3>
				<div className="flex gap-6">
					<SiGoogle className="w-4 h-4 text-emerald-600" />
					<SiMeta className="w-4 h-4 text-blue-600" />
					<SiTiktok className="w-4 h-4 text-rose-600" />
				</div>
			</ToggleGroupItem>

			<ToggleGroupItem
				value="client6"
				className="flex flex-col items-center justify-center p-4 gap-3 hover:bg-accent basis-[40%] h-[150px] !rounded-md"
			>
				<User2 className="!w-7 !h-7" />
				<h3 className="text-xl font-medium">Client</h3>
				<div className="flex gap-6">
					<SiGoogle className="w-4 h-4 text-emerald-600" />
					<SiMeta className="w-4 h-4 text-blue-600" />
					<SiTiktok className="w-4 h-4 text-rose-600" />
				</div>
			</ToggleGroupItem>

			<ToggleGroupItem
				value="client7"
				className="flex flex-col items-center justify-center p-4 gap-3 hover:bg-accent basis-[40%] h-[150px] !rounded-md"
			>
				<User2 className="!w-7 !h-7" />
				<h3 className="text-xl font-medium">Client</h3>
				<div className="flex gap-6">
					<SiGoogle className="w-4 h-4 text-emerald-600" />
					<SiMeta className="w-4 h-4 text-blue-600" />
					<SiTiktok className="w-4 h-4 text-rose-600" />
				</div>
			</ToggleGroupItem>

			<ToggleGroupItem
				value="client8"
				className="flex flex-col items-center justify-center p-4 gap-3 hover:bg-accent basis-[40%] h-[150px] !rounded-md"
			>
				<User2 className="!w-7 !h-7" />
				<h3 className="text-xl font-medium">Client</h3>
				<div className="flex gap-6">
					<SiGoogle className="w-4 h-4 text-emerald-600" />
					<SiMeta className="w-4 h-4 text-blue-600" />
					<SiTiktok className="w-4 h-4 text-rose-600" />
				</div>
			</ToggleGroupItem>
		</ToggleGroup>
	)
}
