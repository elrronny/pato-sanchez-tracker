import { supabase } from '@/core/supabase/client'
import { toReadableError } from '@/core/errors'
import type { Tables } from '@/core/supabase/database.types'

export type Account = Tables<'accounts'>

/**
 * Trae las cuentas del workspace activo. No hace falta filtrar por workspace_id a mano:
 * Row Level Security ya garantiza que solo regresan las filas a las que la sesión tiene acceso.
 */
export async function fetchAccounts(): Promise<Account[]> {
  const { data, error } = await supabase.from('accounts').select('*').order('created_at')
  if (error) throw new Error(toReadableError(error))
  return data ?? []
}
