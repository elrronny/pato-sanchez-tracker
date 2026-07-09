import { supabase } from '@/core/supabase/client'
import { toReadableError } from '@/core/errors'

// engines/authentication-engine/services — el único lugar que llama a supabase.auth.
// Ningún módulo debe llamar a supabase.auth directamente (ver arquitectura v1.1, sección 3).

export async function signUp(email: string, password: string, fullName: string) {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: { data: { full_name: fullName } },
  })
  if (error) throw new Error(toReadableError(error))
  return data
}

export async function signIn(email: string, password: string) {
  const { data, error } = await supabase.auth.signInWithPassword({ email, password })
  if (error) throw new Error(toReadableError(error))
  return data
}

export async function signOut() {
  const { error } = await supabase.auth.signOut()
  if (error) throw new Error(toReadableError(error))
}

export async function getSession() {
  const { data, error } = await supabase.auth.getSession()
  if (error) throw new Error(toReadableError(error))
  return data.session
}
