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
 * Movimientos de un tipo concreto ('Ingreso' | 'Egreso') dentro del contexto,
 * con filtros locales opcionales de texto y categoría. Ordenados por fecha desc.
 *
 * @param {'Ingreso'|'Egreso'} tipo
 * @param {{ texto?: string, categoria?: string|null }} [opciones]
 */
export function useMovimientos(tipo, { texto = '', categoria = null } = {}) {
  const enContexto = useTransaccionesEnContexto();

  return useMemo(() => {
    const q = normalizar(texto).trim();

    return enContexto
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
  }, [enContexto, tipo, texto, categoria]);
}
