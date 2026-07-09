import { Outlet } from 'react-router-dom'

export function AuthLayout() {
  return (
    <div className="min-h-screen flex items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <h1 className="font-display italic text-3xl text-paper leading-none">Pato Sánchez</h1>
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted mt-2">
            Sistema operativo financiero personal
          </p>
        </div>
        <Outlet />
      </div>
    </div>
  )
}
