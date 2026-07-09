import { supabase } from '@/core/supabase/client'
import { toReadableError } from '@/core/errors'
import type { WorkspaceMembership } from '../types'

// engines/authentication-engine/domain — resuelve el contexto activo (a qué workspace
// pertenece la persona y con qué rol). Es el único lugar donde vive esta regla.

/** Obtiene el/los workspace(s) a los que pertenece la sesión actual, con su rol en cada uno. */
export async function getMyWorkspaceMemberships(): Promise<WorkspaceMembership[]> {
  const { data, error } = await supabase
    .from('workspace_members')
    .select('role, workspace_id, workspaces ( id, name )')

  if (error) throw new Error(toReadableError(error))

  return (data ?? []).map((row) => ({
    workspaceId: row.workspace_id,
    workspaceName: row.workspaces?.name ?? 'Espacio financiero',
    role: row.role,
  }))
}

/** La mayoría de las personas pertenecen a un solo workspace: este es el atajo común. */
export async function getActiveWorkspace(): Promise<WorkspaceMembership | null> {
  const memberships = await getMyWorkspaceMemberships()
  return memberships[0] ?? null
}
