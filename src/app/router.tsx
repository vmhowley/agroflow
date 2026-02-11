import { createBrowserRouter } from "react-router-dom"
import AppLayout from "../components/layout/AppLayout"
import Dashboard from "../features/dashboard/pages/Dashboard"
import ProtectedRoute from "../components/ProtectedRoute"
import Login from "../features/auth/pages/Login"
import { IncubationPage } from "../features/incubation/IncubationPage"
import HarvestsPage from "../features/harvest/pages/HarvestsPage"
import ClientsPage from "../features/commercial/pages/ClientsPage"
import SalesPage from "../features/commercial/pages/SalesPage"
import FinancePage from "../features/commercial/pages/FinancePage"
import SettingsPage from "../features/settings/pages/SettingsPage"

export const router = createBrowserRouter([
    {
        path: "/",
        element: <AppLayout />,
        children: [
            {
                index: true, element:
                    <ProtectedRoute>
                        <Dashboard />
                    </ProtectedRoute>
            },
            {
                path: "incubation",
                element: (
                    <ProtectedRoute>
                        <IncubationPage />
                    </ProtectedRoute>
                )
            },
            {
                path: "cosechas",
                element: <HarvestsPage /> // TODO: Wrap in ProtectedRoute
            },
            {
                path: "clientes",
                element: <ClientsPage />
            },
            {
                path: "pedidos", // Changed from 'ventas' to match sidebar
                element: <SalesPage />
            },
            {
                path: "finanzas",
                element: <FinancePage />
            },
            {
                path: "settings",
                element: <SettingsPage />
            },
            {
                path: "login",
                element: <Login />
            },
        ],
    },
])
