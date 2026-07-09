import { NavLink, Outlet } from 'react-router-dom'
import { useAuthStore } from '@/store/authStore'
import { signOut } from '@/engines/authentication-engine'

const NAV_ITEMS = [
  { to: '/', label: 'Dashboard', end: true },
  { to: '/transacciones', label: 'Transacciones' },
  { to: '/cuentas', label: 'Cuentas' },
  { to: '/tarjetas', label: 'Tarjetas' },
  { to: '/presupuestos', label: 'Presupuestos' },
  { to: '/responsables', label: 'Responsables' },
  { to: '/reportes', label: 'Reportes' },
  { to: '/configuracion', label: 'Configuración' },
]

export function AppLayout() {
  const activeWorkspace = useAuthStore((s) => s.activeWorkspace)

  const initials = activeWorkspace?.workspaceName
    ? activeWorkspace.workspaceName
        .split(' ')
        .map((w) => w[0])
        .join('')
        .slice(0, 2)
        .toUpperCase()
    : 'PS'

  return (
    <div className="min-h-screen">
      <div className="w-full bg-surface2 border-b border-hairline text-muted text-[11px] font-mono tracking-wide">
        <div className="max-w-[1320px] mx-auto px-6 md:px-10 py-1.5 flex items-center gap-2 overflow-x-auto whitespace-nowrap">
          <span className="w-1.5 h-1.5 rounded-full bg-teal shrink-0" />
          <span>PATO SÁNCHEZ OS — V1.1</span>
          <span className="text-hairline">·</span>
          <span>{activeWorkspace?.role === 'owner' ? 'ADMINISTRADOR' : 'SOLO LECTURA'}</span>
        </div>
      </div>

      <div className="max-w-[1320px] mx-auto px-6 md:px-10">
        <header className="flex items-center justify-between flex-wrap gap-y-3 pt-7 pb-5">
          <div>
            <h1 className="font-display italic text-3xl md:text-[34px] text-paper leading-none">
              Pato Sánchez
            </h1>
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted mt-1.5">
              {activeWorkspace?.workspaceName ?? 'Sistema operativo financiero personal'}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => void signOut()}
              title="Cerrar sesión"
              className="w-10 h-10 rounded-full bg-gold/15 border border-gold/40 flex items-center justify-center font-mono text-sm text-goldsoft shrink-0"
            >
              {initials}
            </button>
          </div>
        </header>

        <nav className="flex items-center gap-6 overflow-x-auto whitespace-nowrap border-b border-hairline pb-0 text-sm">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `pb-3 border-b-2 transition ${
                  isActive
                    ? 'border-gold text-paper font-medium'
                    : 'border-transparent text-muted hover:text-paper'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <main className="py-6">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
