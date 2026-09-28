// ---------------------------------------------------------------------------
// Hooks derivados: aplican los filtros globales (tienda + periodo) sobre la
// lista de transacciones y exponen resultados listos para pintar.
// ---------------------------------------------------------------------------
import { useMemo } from 'react';
import { useTransacciones } from '../context/TransaccionesContext';
import { useFiltros } from '../context/FiltrosContext';
import { dentroDelRango, rangoPeriodo } from '../utils/fechas';
import { normalizar } from '../utils/formato';

/**
 * Transacciones que caen dentro del periodo y la(s) tienda(s) seleccionada(s)
 * en la cabecera. Es la base para todas las pestañas.
 */
export function useTransaccionesEnContexto() {
  const { transacciones } = useTransacciones();
  const { periodo, fechaReferencia, tiendasActivas } = useFiltros();

  return useMemo(() => {
    const rango = rangoPeriodo(periodo, fechaReferencia);
    const tiendasSet = new Set(tiendasActivas);
    return transacciones.filter(
      (t) => tiendasSet.has(t.tienda) && dentroDelRango(t.fecha, rango),
    );
  }, [transacciones, periodo, fechaReferencia, tiendasActivas]);
}

/**
 * Transacciones de la(s) tienda(s) seleccionada(s), SIN filtrar por periodo.
 * Se usa como "universo" cuando hay una búsqueda de texto: un contrato puede
 * tener abonos en distintos meses, así que buscar por su número debe
 * encontrarlos a todos, no solo los del mes que se está mirando.
 */
export function useTransaccionesPorTienda() {
  const { transacciones } = useTransacciones();
  const { tiendasActivas } = useFiltros();

  return useMemo(() => {
    const tiendasSet = new Set(tiendasActivas);
    return transacciones.filter((t) => tiendasSet.has(t.tienda));
  }, [transacciones, tiendasActivas]);
}

/**
 * Movimientos de un tipo concreto ('Ingreso' | 'Egreso'), con filtros locales
 * opcionales de texto y categoría. Ordenados por fecha desc.
 *
 * Si `texto` tiene algo escrito, la búsqueda ignora el periodo (Día/Semana/
 * Mes/Año) y busca en todas las fechas de la tienda seleccionada — así se
 * puede encontrar, por ejemplo, un contrato pagado en abonos de meses
 * distintos. Sin texto, se respeta el periodo como siempre.
 *
 * @param {'Ingreso'|'Egreso'} tipo
 * @param {{ texto?: string, categoria?: string|null }} [opciones]
 */
export function useMovimientos(tipo, { texto = '', categoria = null } = {}) {
  const enContexto = useTransaccionesEnContexto();
  const porTienda = useTransaccionesPorTienda();

  return useMemo(() => {
    const q = normalizar(texto).trim();
    const base = q ? porTienda : enContexto;

    return base
      .filter((t) => t.tipo === tipo)
      .filter((t) => (categoria ? t.categoria === categoria : true))
      .filter((t) => {
        if (!q) return true;
        return (
          normalizar(t.descripcion).includes(q) ||
          normalizar(t.categoria).includes(q) ||
          normalizar(t.tienda).includes(q) ||
          normalizar(t.contrato).includes(q) ||
          normalizar(t.metodoPago).includes(q) ||
          normalizar(t.trabajador).includes(q) ||
          (t.abono && normalizar(`abono ${t.abono}`).includes(q))
        );
      })
      .sort((a, b) => new Date(b.fecha) - new Date(a.fecha));
  }, [enContexto, porTienda, tipo, texto, categoria]);
}

/** true si, dado un texto de búsqueda, los resultados ignoran el periodo actual. */
export function esBusquedaGlobal(texto) {
  return normalizar(texto).trim().length > 0;
}

/**
 * Conjunto (Set) con los números de contrato que ya están 100% pagados.
 * "Cancelado" se marca en el abono que completa el pago, pero debe verse
 * reflejado en TODOS los abonos de ese contrato (aunque estén en periodos o
 * tiendas distintas) — por eso se calcula sobre TODAS las transacciones, sin
 * aplicar ningún filtro.
 */
export function useContratosCancelados() {
  const { transacciones } = useTransacciones();

  return useMemo(() => {
    const set = new Set();
    for (const t of transacciones) {
      if (t.contrato && t.cancelado) set.add(t.contrato);
    }
    return set;
  }, [transacciones]);
}
