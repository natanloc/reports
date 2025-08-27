import { createContext, type ReactNode, useEffect, useState } from "react"
import { api } from "@/lib/axios"

interface Metrics {
	id: string
	data: ClientMetric
}

interface ClientMetric {
	name: string
	campaignName: string
	spend: number
	clicks: number
	reach: number
	frequency: number
	impressions: number
	conversationsStarted: number
	userActions: number
	conversationsCost: number
	cpc: number
	ctr: number
	cpm: number
	cpa: number
}

interface MetricsContextType {
	metrics: Metrics[] | null
	clientMetrics: ClientMetric | null
	clientSelected: string
	setClient: (client: string) => void
	getClientMetrics: (client: string) => Promise<void>
	getAllMetrics: () => Promise<void>
	handleSearchClient: () => void
}

interface MetricsContextProps {
	children: ReactNode
}

export const MetricsContext = createContext({} as MetricsContextType)

export function MetricsProvider({ children }: MetricsContextProps) {
	const [clientMetrics, setClientMetrics] = useState<ClientMetric | null>(null)
	const [metrics, setMetrics] = useState<Metrics[] | null>(null)
	const [clientSelected, setClientSelected] = useState<string>("")

	async function getClientMetrics(clientId: string) {
		const response = await api.get(`/metrics/${clientId}`)

		setClientMetrics(response.data.data)
	}

	async function getAllMetrics() {
		const response = await api.get("metrics")

		setMetrics(response.data)
	}

	// biome-ignore lint/correctness/useExhaustiveDependencies: only in the first render
	useEffect(() => {
		getAllMetrics()
	}, [])

	function handleSearchClient() {
		if (!clientSelected) {
			alert("Please, pick a client before searching")
			return
		}

		getClientMetrics(clientSelected)
	}

	const setClient = (client: string) => {
		setClientSelected(client)
	}

	return (
		<MetricsContext.Provider
			value={{
				metrics,
				clientMetrics,
				clientSelected,
				setClient,
				getClientMetrics,
				getAllMetrics,
				handleSearchClient,
			}}
		>
			{children}
		</MetricsContext.Provider>
	)
}
