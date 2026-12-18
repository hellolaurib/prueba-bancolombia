// Shared figures for the USD 40.000 supplier payment (from the Figma screens).
export const USD = 40000
export const TASA_HOY = 3640
export const TASA_PRESUPUESTO = 3600
export const VIGENCIA = '19 de enero' // one day before the payment is due

export const pesos = (n) => `$ ${Math.round(n).toLocaleString('es-CO')}`
