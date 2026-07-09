// core/config — variables de entorno tipadas.
// Nunca importar import.meta.env directamente fuera de este archivo (ver arquitectura v1.1, sección 10).

function readEnv(key: string): string {
  const value = import.meta.env[key]
  if (!value) {
    throw new Error(
      `Falta la variable de entorno ${key}. Revisa tu archivo .env (usa .env.example como referencia).`,
    )
  }
  return value
}

export const env = {
  supabaseUrl: readEnv('VITE_SUPABASE_URL'),
  supabaseAnonKey: readEnv('VITE_SUPABASE_ANON_KEY'),
} as const
