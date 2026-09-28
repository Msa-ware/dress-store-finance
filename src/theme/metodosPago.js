// ---------------------------------------------------------------------------
// Colores por método de pago (para mostrarlo como chip en las tarjetas).
// ---------------------------------------------------------------------------
const COLORES = {
  Efectivo: 'bg-emerald-50 text-emerald-700',
  BCP: 'bg-orange-50 text-orange-700',
  Yape: 'bg-purple-50 text-purple-700',
  Plin: 'bg-sky-50 text-sky-700',
  Otros: 'bg-slate-100 text-slate-600',
};

/** Devuelve las clases Tailwind del chip de un método de pago (con respaldo). */
export function claseMetodoPago(metodo) {
  return COLORES[metodo] ?? COLORES.Otros;
}
