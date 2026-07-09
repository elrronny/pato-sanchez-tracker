import { dinero, toDecimal, add, subtract, MXN, type Dinero } from 'dinero.js'

// shared/lib/money.ts — todo cálculo monetario pasa por aquí (ver arquitectura v1.1).
// Postgres guarda los montos como numeric en pesos (ej. 1234.56). Dinero.js trabaja
// internamente en centavos para evitar errores de punto flotante.

type MoneyInput = number | string

/** Convierte un monto en pesos (como viene de Supabase) a un objeto Dinero. */
export function toMoney(pesos: MoneyInput): Dinero<number> {
  const amount = Math.round(Number(pesos) * 100)
  return dinero({ amount, currency: MXN })
}

/** Convierte un objeto Dinero de vuelta a un número de pesos, listo para guardar en Supabase. */
export function toPesos(money: Dinero<number>): number {
  return Number(toDecimal(money))
}

/** Formatea un monto en pesos como string legible: "$1,234.56" */
export function formatCurrency(pesos: MoneyInput): string {
  const decimal = toDecimal(toMoney(pesos))
  const [whole, cents] = decimal.split('.')
  const wholeFormatted = whole.replace(/\B(?=(\d{3})+(?!\d))/g, ',')
  return `$${wholeFormatted}.${cents}`
}

export { add, subtract }
