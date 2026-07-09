import { useEffect, type ReactNode } from 'react'
import { supabase } from '@/core/supabase/client'
import { getActiveWorkspace } from '@/engines/authentication-engine'
import { useAuthStore } from '@/store/authStore'

/**
 * Al montar la app: revisa si hay sesión, y si la hay, resuelve el workspace activo.
 * Se mantiene suscrito a cambios de sesión (login, logout, refresh de token).
 */
export function AuthProvider({ children }: { children: ReactNode }) {
  const setSession = useAuthStore((s) => s.setSession)
  const setActiveWorkspace = useAuthStore((s) => s.setActiveWorkspace)
  const setLoading = useAuthStore((s) => s.setLoading)

  useEffect(() => {
    async function loadWorkspace(hasSession: boolean) {
      if (!hasSession) {
        setActiveWorkspace(null)
        return
      }
      try {
        const workspace = await getActiveWorkspace()
        setActiveWorkspace(workspace)
      } catch {
        setActiveWorkspace(null)
      }
    }

    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session)
      loadWorkspace(Boolean(data.session)).finally(() => setLoading(false))
    })

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session)
      void loadWorkspace(Boolean(session))
    })

    return () => listener.subscription.unsubscribe()
  }, [setSession, setActiveWorkspace, setLoading])

  return <>{children}</>
}
