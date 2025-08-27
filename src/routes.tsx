import { createBrowserRouter } from "react-router-dom"
import { AppLayout } from "./pages/_layouts/app"
import { ClientsPage } from "./pages/app/clients/clients"
import { Dashboard } from "./pages/app/dashboard/dashboard"
import { ReportPage } from "./pages/app/report/report"

export const router = createBrowserRouter([
	{
		path: "/",
		element: <AppLayout />,
		children: [
			{ path: "/", element: <Dashboard /> },
			{ path: "/clients", element: <ClientsPage /> },
			{ path: "/report", element: <ReportPage /> },
		],
	},
])
