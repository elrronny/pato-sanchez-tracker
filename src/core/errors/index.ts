// core/errors — manejo centralizado de errores (ver arquitectura v1.1, buenas prácticas #8).
// Ningún módulo debe hacer try/catch "silencioso" — todos pasan por aquí.

export class AppError extends Error {
  cause?: unknown

  constructor(message: string, cause?: unknown) {
    super(message)
    this.name = 'AppError'
    this.cause = cause
  }
}

/** Traduce errores de Supabase/Postgres a mensajes legibles para la persona usuaria. */
export function toReadableError(error: unknown): string {
  if (error instanceof AppError) return error.message

  if (error && typeof error === 'object' && 'message' in error) {
    const message = String((error as { message: unknown }).message)

    if (message.includes('duplicate key')) return 'Ya existe un registro con esos datos.'
    if (message.includes('permission denied') || message.includes('row-level security')) {
      return 'No tienes permiso para hacer esto. Si crees que deberías, pídele acceso de escritura al administrador.'
    }
    return message
  }

  return 'Ocurrió un error inesperado. Intenta de nuevo en unos segundos.'
}
