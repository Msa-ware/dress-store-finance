// ---------------------------------------------------------------------------
// Utilidades de fechas: rangos por periodo y agrupación cronológica
// ---------------------------------------------------------------------------
import { capitalizar } from './formato';

const MS_DIA = 24 * 60 * 60 * 1000;

/** Copia una fecha llevándola al inicio del día (00:00:00.000). */
function inicioDelDia(fecha) {
  const d = new Date(fecha);
  d.setHours(0, 0, 0, 0);
  return d;
}

/** Copia una fecha llevándola al final del día (23:59:59.999). */
function finDelDia(fecha) {
  const d = new Date(fecha);
  d.setHours(23, 59, 59, 999);
  return d;
}

/**
 * Devuelve { inicio, fin } (objetos Date) del periodo pedido, tomando como
 * referencia la fecha `ref` (por defecto, hoy).
 *
 *  - 'Día'    -> el día de `ref`
 *  - 'Semana' -> semana calendario de lunes a domingo que contiene a `ref`
 *  - 'Mes'    -> mes calendario que contiene a `ref`
 *  - 'Año'    -> año calendario que contiene a `ref`
 *
 * @param {'Día'|'Semana'|'Mes'|'Año'} periodo
 * @param {Date} [ref]
 */
export function rangoPeriodo(periodo, ref = new Date()) {
  if (periodo === 'Día') {
    return { inicio: inicioDelDia(ref), fin: finDelDia(ref) };
  }

  if (periodo === 'Semana') {
    const inicio = inicioDelDia(ref);
    // getDay(): 0=domingo..6=sábado -> convertir a 0=lunes..6=domingo
    const diaSemana = (inicio.getDay() + 6) % 7;
    inicio.setDate(inicio.getDate() - diaSemana);
    const fin = finDelDia(inicio);
    fin.setDate(fin.getDate() + 6);
    return { inicio, fin };
  }

  if (periodo === 'Año') {
    const inicio = new Date(ref.getFullYear(), 0, 1);
    inicio.setHours(0, 0, 0, 0);
    const fin = new Date(ref.getFullYear(), 11, 31);
    fin.setHours(23, 59, 59, 999);
    return { inicio, fin };
  }

  // 'Mes'
  const inicio = inicioDelDia(ref);
  inicio.setDate(1);
  const fin = finDelDia(ref);
  fin.setMonth(fin.getMonth() + 1, 0); // día 0 del mes siguiente = último de este
  return { inicio, fin };
}

/**
 * Mueve una fecha de referencia un "salto" hacia adelante o atrás según el
 * periodo activo (ej. periodo='Mes', delta=-1 -> el mes anterior).
 * Se usa para las flechas de navegación de la cabecera.
 *
 * @param {'Día'|'Semana'|'Mes'|'Año'} periodo
 * @param {Date} ref
 * @param {number} delta  -1 = anterior, 1 = siguiente
 */
export function desplazarPeriodo(periodo, ref, delta) {
  const d = new Date(ref);
  if (periodo === 'Día') {
    d.setDate(d.getDate() + delta);
  } else if (periodo === 'Semana') {
    d.setDate(d.getDate() + delta * 7);
  } else if (periodo === 'Año') {
    d.setMonth(0, 1); // evita el 29 de feb al cambiar de año bisiesto
    d.setFullYear(d.getFullYear() + delta);
  } else {
    // 'Mes': fijar el día en 1 antes de sumar evita que meses cortos
    // (ej. 31 de enero + 1 mes) salten al mes siguiente por accidente.
    d.setDate(1);
    d.setMonth(d.getMonth() + delta);
  }
  return d;
}

/** ¿La fecha de referencia cae en el periodo actual (el de "hoy")? */
export function esPeriodoActual(periodo, ref) {
  const a = rangoPeriodo(periodo, ref);
  const b = rangoPeriodo(periodo, new Date());
  return a.inicio.getTime() === b.inicio.getTime();
}

/** Texto legible del rango del periodo (para mostrar en la cabecera). */
export function etiquetaRango(periodo, ref = new Date()) {
  const { inicio, fin } = rangoPeriodo(periodo, ref);
  const fmtCorto = (d) => d.toLocaleDateString('es-PE', { day: 'numeric', month: 'short' });

  if (periodo === 'Día') {
    return capitalizar(
      inicio.toLocaleDateString('es-PE', { weekday: 'long', day: 'numeric', month: 'long' }),
    );
  }
  if (periodo === 'Año') {
    return String(inicio.getFullYear());
  }
  if (periodo === 'Mes') {
    return capitalizar(inicio.toLocaleDateString('es-PE', { month: 'long', year: 'numeric' }));
  }
  // 'Semana'
  return `${fmtCorto(inicio)} – ${fmtCorto(fin)}`;
}

/** ¿La fecha ISO cae dentro del rango [inicio, fin]? */
export function dentroDelRango(fechaISO, { inicio, fin }) {
  const t = new Date(fechaISO).getTime();
  return t >= inicio.getTime() && t <= fin.getTime();
}

/**
 * Etiqueta amigable para agrupar una fecha:
 * "Hoy", "Ayer", el día de la semana (si es de los últimos 7 días) o "12 de marzo".
 */
export function etiquetaDia(fechaISO, ref = new Date()) {
  const d = inicioDelDia(fechaISO);
  const hoy = inicioDelDia(ref);
  const difDias = Math.round((hoy.getTime() - d.getTime()) / MS_DIA);

  if (difDias === 0) return 'Hoy';
  if (difDias === 1) return 'Ayer';
  if (difDias > 1 && difDias < 7) {
    return capitalizar(d.toLocaleDateString('es-PE', { weekday: 'long' }));
  }
  return d.toLocaleDateString('es-PE', { day: 'numeric', month: 'long' });
}

/** Hora local corta: "14:35". */
export function etiquetaHora(fechaISO) {
  return new Date(fechaISO).toLocaleTimeString('es-PE', {
    hour: '2-digit',
    minute: '2-digit',
  });
}

/** Clave estable por día (YYYY-MM-DD) para agrupar. */
export function claveDia(fechaISO) {
  const d = inicioDelDia(fechaISO);
  const mes = String(d.getMonth() + 1).padStart(2, '0');
  const dia = String(d.getDate()).padStart(2, '0');
  return `${d.getFullYear()}-${mes}-${dia}`;
}

/**
 * Agrupa una lista de transacciones por día, ordenada de más reciente a más
 * antigua. Devuelve: [{ clave, etiqueta, fecha, items, subtotal }]
 */
export function agruparPorDia(transacciones, ref = new Date()) {
  const grupos = new Map();

  for (const t of transacciones) {
    const clave = claveDia(t.fecha);
    if (!grupos.has(clave)) {
      grupos.set(clave, {
        clave,
        etiqueta: etiquetaDia(t.fecha, ref),
        fecha: inicioDelDia(t.fecha),
        items: [],
        subtotal: 0,
      });
    }
    const grupo = grupos.get(clave);
    grupo.items.push(t);
    // El subtotal suma ingresos y resta egresos (útil para listas mixtas).
    grupo.subtotal += t.tipo === 'Ingreso' ? t.monto : -t.monto;
  }

  const lista = [...grupos.values()];
  lista.sort((a, b) => b.fecha.getTime() - a.fecha.getTime());
  // Dentro de cada día, lo más reciente primero.
  for (const g of lista) {
    g.items.sort((a, b) => new Date(b.fecha) - new Date(a.fecha));
  }
  return lista;
}

/** Valor por defecto para inputs datetime-local: "YYYY-MM-DDTHH:mm" (hora local). */
export function ahoraParaInput(fecha = new Date()) {
  const pad = (n) => String(n).padStart(2, '0');
  return (
    `${fecha.getFullYear()}-${pad(fecha.getMonth() + 1)}-${pad(fecha.getDate())}` +
    `T${pad(fecha.getHours())}:${pad(fecha.getMinutes())}`
  );
}
