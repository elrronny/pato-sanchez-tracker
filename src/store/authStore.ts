import { create } from 'zustand'
import type { Session } from '@supabase/supabase-js'
import type { WorkspaceMembership } from '@/engines/authentication-engine'

// store/authStore.ts — estado de cliente puro (sesión y workspace activos).
// Los datos de negocio (transacciones, cuentas, etc.) NO viven aquí — esos se
// manejan con TanStack Query (ver arquitectura v1.1, sección de librerías).

interface AuthState {
  session: Session | null
  activeWorkspace: WorkspaceMembership | null
  isLoading: boolean
  setSession: (session: Session | null) => void
  setActiveWorkspace: (workspace: WorkspaceMembership | null) => void
  setLoading: (loading: boolean) => void
}

export const useAuthStore = create<AuthState>((set) => ({
  session: null,
  activeWorkspace: null,
  isLoading: true,
  setSession: (session) => set({ session }),
  setActiveWorkspace: (activeWorkspace) => set({ activeWorkspace }),
  setLoading: (isLoading) => set({ isLoading }),
}))
