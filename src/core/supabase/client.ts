import { createClient } from '@supabase/supabase-js'
import type { Database } from './database.types'
import { env } from '@/core/config/env'

// Instancia única del cliente de Supabase (ver arquitectura v1.1, sección core/supabase).
// Ningún módulo debe crear su propio cliente — todos importan este.
export const supabase = createClient<Database>(env.supabaseUrl, env.supabaseAnonKey, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
  },
})
