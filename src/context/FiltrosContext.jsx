// ---------------------------------------------------------------------------
// Contexto de filtros globales: tienda + periodo + fecha de referencia
// ---------------------------------------------------------------------------
// Estos filtros viven en la cabecera y afectan a TODAS las pestañas.
// `fechaReferencia` es el "punto en el tiempo" que se está mirando: junto con
// `periodo` (Día/Semana/Mes/Año) define el rango exacto (ver utils/fechas.js).
// Empieza en "hoy", pero se puede mover con las flechas de navegación para
// revisar meses/semanas/años anteriores o siguientes.
//
// Los filtros locales de cada pestaña (búsqueda por texto, categoría) se
// manejan dentro de cada página, no aquí.
// ---------------------------------------------------------------------------
import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { OPCIONES_TIENDA, PERIODOS, TIENDAS } from '../config/constants';
import { desplazarPeriodo } from '../utils/fechas';

const FiltrosContext = createContext(null);

export function FiltrosProvider({ children }) {
  const [tienda, setTienda] = useState(OPCIONES_TIENDA[0]); // 'Ambas'
  const [periodo, setPeriodo] = useState('Mes'); // vista mensual por defecto
  const [fechaReferencia, setFechaReferencia] = useState(() => new Date());

  /** Mueve la fecha de referencia un periodo hacia atrás (-1) o adelante (+1). */
  const moverPeriodo = useCallback(
    (delta) => {
      setFechaReferencia((ref) => desplazarPeriodo(periodo, ref, delta));
    },
    [periodo],
  );

  /** Vuelve a mostrar el periodo que contiene a "hoy". */
  const irAHoy = useCallback(() => setFechaReferencia(new Date()), []);

  const valor = useMemo(() => {
    // Lista de tiendas concretas que aplica el filtro actual.
    const tiendasActivas = tienda === 'Ambas' ? TIENDAS : [tienda];
    return {
      tienda,
      setTienda,
      periodo,
      setPeriodo,
      fechaReferencia,
      setFechaReferencia,
      moverPeriodo,
      irAHoy,
      tiendasActivas,
    };
  }, [tienda, periodo, fechaReferencia, moverPeriodo, irAHoy]);

  return <FiltrosContext.Provider value={valor}>{children}</FiltrosContext.Provider>;
}

/** Hook de acceso a los filtros globales. */
export function useFiltros() {
  const ctx = useContext(FiltrosContext);
  if (!ctx) throw new Error('useFiltros debe usarse dentro de <FiltrosProvider>');
  return ctx;
}

export { PERIODOS, OPCIONES_TIENDA };
