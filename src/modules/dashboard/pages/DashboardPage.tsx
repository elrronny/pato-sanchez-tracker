import { useAuthStore } from '@/store/authStore'
import { useAccounts } from '../hooks/useAccounts'
import { formatCurrency } from '@/shared/lib/money'

export function DashboardPage() {
  const activeWorkspace = useAuthStore((s) => s.activeWorkspace)
  const { data: accounts, isLoading, error } = useAccounts()

  return (
    <div>
      <h2 className="font-display italic text-2xl text-paper mb-1">Dashboard</h2>
      <p className="text-xs text-muted mb-6">
        {activeWorkspace
          ? `Espacio financiero: ${activeWorkspace.workspaceName}`
          : 'Cargando tu espacio financiero…'}
      </p>

      <div className="card p-6">
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted mb-4">
          Cuentas conectadas a Supabase
        </p>

        {isLoading && <p className="text-sm text-muted">Consultando tus cuentas…</p>}
        {error instanceof Error && <p className="text-sm text-coral">{error.message}</p>}

        {!isLoading && !error && accounts && accounts.length === 0 && (
          <p className="text-sm text-muted">
            Todavía no tienes cuentas registradas. Esto confirma que la conexión con Supabase
            funciona — la tabla existe y responde, solo está vacía porque apenas empezamos.
          </p>
        )}

        {accounts && accounts.length > 0 && (
          <ul className="space-y-3">
            {accounts.map((account) => (
              <li key={account.id} className="flex items-center justify-between text-sm">
                <span className="text-paper">{account.name}</span>
                <span className="font-mono tabular text-paper">
                  {formatCurrency(account.initial_balance)}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}
