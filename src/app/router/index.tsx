import { createBrowserRouter } from 'react-router-dom'
import { AppLayout } from '@/app/layouts/AppLayout'
import { AuthLayout } from '@/app/layouts/AuthLayout'
import { ProtectedRoute } from './ProtectedRoute'
import { LoginPage } from '@/modules/auth/pages/LoginPage'
import { SignupPage } from '@/modules/auth/pages/SignupPage'
import { DashboardPage } from '@/modules/dashboard/pages/DashboardPage'
import { TransactionsPage } from '@/modules/transactions/pages/TransactionsPage'
import { AccountsPage } from '@/modules/accounts/pages/AccountsPage'
import { CardsPage } from '@/modules/cards/pages/CardsPage'
import { BudgetsPage } from '@/modules/budgets/pages/BudgetsPage'
import { ResponsibilityCentersPage } from '@/modules/financial-responsibility-centers/pages/ResponsibilityCentersPage'
import { ReportsPage } from '@/modules/reports/pages/ReportsPage'
import { SettingsPage } from '@/modules/settings/pages/SettingsPage'

// app/router — el único lugar donde se definen las rutas de la aplicación.
// Cada módulo nuevo agrega su(s) ruta(s) aquí, apuntando a su página pública.
export const router = createBrowserRouter([
  {
    element: <AuthLayout />,
    children: [
      { path: '/login', element: <LoginPage /> },
      { path: '/signup', element: <SignupPage /> },
    ],
  },
  {
    element: (
      <ProtectedRoute>
        <AppLayout />
      </ProtectedRoute>
    ),
    children: [
      { path: '/', element: <DashboardPage /> },
      { path: '/transacciones', element: <TransactionsPage /> },
      { path: '/cuentas', element: <AccountsPage /> },
      { path: '/tarjetas', element: <CardsPage /> },
      { path: '/presupuestos', element: <BudgetsPage /> },
      { path: '/responsables', element: <ResponsibilityCentersPage /> },
      { path: '/reportes', element: <ReportsPage /> },
      { path: '/configuracion', element: <SettingsPage /> },
    ],
  },
])
