// ---------------------------------------------------------------------------
// Cálculos financieros sobre listas de transacciones
// ---------------------------------------------------------------------------
// Funciones puras: reciben un arreglo de transacciones y devuelven totales o
// series listas para graficar. No dependen de React.
// ---------------------------------------------------------------------------

/** Suma el monto de las transacciones de un tipo dado. */
export function totalPorTipo(transacciones, tipo) {
  return transacciones
    .filter((t) => t.tipo === tipo)
    .reduce((acc, t) => acc + t.monto, 0);
}

/** Total de ingresos. */
export const totalIngresos = (transacciones) => totalPorTipo(transacciones, 'Ingreso');

/** Total de egresos. */
export const totalEgresos = (transacciones) => totalPorTipo(transacciones, 'Egreso');

/** Ganancia neta = ingresos - egresos. */
export function gananciaNeta(transacciones) {
  return totalIngresos(transacciones) - totalEgresos(transacciones);
}

/**
 * Agrupa por categoría y devuelve una serie ordenada de mayor a menor:
 * [{ categoria, total, porcentaje }]
 * @param {Array} transacciones
 * @param {'Ingreso'|'Egreso'} [tipo]  Si se indica, filtra por ese tipo.
 */
export function porCategoria(transacciones, tipo) {
  const base = tipo ? transacciones.filter((t) => t.tipo === tipo) : transacciones;
  const totalGeneral = base.reduce((acc, t) => acc + t.monto, 0);

  const mapa = new Map();
  for (const t of base) {
    mapa.set(t.categoria, (mapa.get(t.categoria) ?? 0) + t.monto);
  }

  return [...mapa.entries()]
    .map(([categoria, total]) => ({
      categoria,
      total,
      porcentaje: totalGeneral > 0 ? (total / totalGeneral) * 100 : 0,
    }))
    .sort((a, b) => b.total - a.total);
}

/**
 * Resumen por tienda: [{ tienda, ingresos, egresos, ganancia }]
 * @param {Array} transacciones
 * @param {string[]} tiendas  Lista de tiendas a incluir (mantiene el orden).
 */
export function porTienda(transacciones, tiendas) {
  return tiendas.map((tienda) => {
    const deLaTienda = transacciones.filter((t) => t.tienda === tienda);
    const ingresos = totalIngresos(deLaTienda);
    const egresos = totalEgresos(deLaTienda);
    return { tienda, ingresos, egresos, ganancia: ingresos - egresos };
  });
}

/** Cuenta cuántas transacciones hay de un tipo. */
export function contarPorTipo(transacciones, tipo) {
  return transacciones.filter((t) => t.tipo === tipo).length;
}
