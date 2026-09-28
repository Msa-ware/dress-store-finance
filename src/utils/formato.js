// ---------------------------------------------------------------------------
// Utilidades de formato de texto y moneda
// ---------------------------------------------------------------------------

/**
 * Formatea un número como moneda peruana: "S/ 1,250.00".
 * @param {number} monto
 */
export function formatearMoneda(monto) {
  const valor = Number(monto) || 0;
  return `S/ ${valor.toLocaleString('es-PE', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

/**
 * Formatea un monto con signo según el tipo: "+S/ 300.00" o "-S/ 80.00".
 * @param {number} monto
 * @param {'Ingreso'|'Egreso'} tipo
 */
export function formatearMontoConSigno(monto, tipo) {
  const signo = tipo === 'Ingreso' ? '+' : '-';
  return `${signo}${formatearMoneda(Math.abs(monto))}`;
}

/** Versión corta para ejes de gráficos: "S/ 1.2k". */
export function formatearMonedaCorta(monto) {
  const valor = Number(monto) || 0;
  if (Math.abs(valor) >= 1000) {
    return `S/ ${(valor / 1000).toLocaleString('es-PE', { maximumFractionDigits: 1 })}k`;
  }
  return `S/ ${valor.toLocaleString('es-PE', { maximumFractionDigits: 0 })}`;
}

/** Pone en mayúscula la primera letra. */
export function capitalizar(texto) {
  if (!texto) return '';
  return texto.charAt(0).toUpperCase() + texto.slice(1);
}

/** Normaliza texto para búsquedas (sin acentos, minúsculas). */
export function normalizar(texto) {
  return (texto ?? '')
    .toString()
    .toLowerCase()
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '');
}
