import { format, parseISO } from 'date-fns'
import { es } from 'date-fns/locale'

// shared/lib/dates.ts — todo formateo de fechas pasa por aquí (ver arquitectura v1.1).

/** "2026-07-08" -> "08 jul" (mismo formato que usa el prototipo). */
export function formatShortDate(isoDate: string): string {
  return format(parseISO(isoDate), 'dd MMM', { locale: es })
}

/** "2026-07-08" -> "8 de julio de 2026" */
export function formatLongDate(isoDate: string): string {
  return format(parseISO(isoDate), "d 'de' MMMM 'de' yyyy", { locale: es })
}

/** "2026-07-08" -> "2026-07" — la clave de mes que usa el selector de mes activo. */
export function toMonthKey(isoDate: string): string {
  return isoDate.slice(0, 7)
}

/** "2026-07" -> "julio 2026" */
export function formatMonthLabel(monthKey: string): string {
  return format(parseISO(`${monthKey}-01`), 'MMMM yyyy', { locale: es })
}
