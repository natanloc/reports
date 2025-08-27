import { RouterProvider } from "react-router-dom"
import { MetricsProvider } from "./contexts/metrics-context"
import { router } from "./routes"

export function App() {
	return (
		<MetricsProvider>
			<RouterProvider router={router} />
		</MetricsProvider>
	)
}
