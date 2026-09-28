// ---------------------------------------------------------------------------
// Pestaña GANANCIA / BALANCE GENERAL
//   - Ganancia neta (Ingresos - Egresos) con color condicional
//   - Gráfico comparativo Ingresos vs Egresos (por tienda del periodo)
//   - Resumen de totales por tienda
// ---------------------------------------------------------------------------
import { useMemo } from 'react';
import { Scale, TrendingUp, TrendingDown } from 'lucide-react';
import Tarjeta from '../components/ui/Tarjeta';
import TarjetaResumen from '../components/dashboard/TarjetaResumen';
import GraficoComparativo from '../components/dashboard/GraficoComparativo';
import { useTransaccionesEnContexto } from '../hooks/useMovimientos';
import { useFiltros } from '../context/FiltrosContext';
import {
  gananciaNeta,
  porTienda,
  totalEgresos,
  totalIngresos,
} from '../utils/calculos';
import { formatearMoneda } from '../utils/formato';

export default function PaginaBalance() {
  const enContexto = useTransaccionesEnContexto();
  const { tiendasActivas } = useFiltros();

  const ingresos = useMemo(() => totalIngresos(enContexto), [enContexto]);
  const egresos = useMemo(() => totalEgresos(enContexto), [enContexto]);
  const ganancia = useMemo(() => gananciaNeta(enContexto), [enContexto]);

  const resumenTiendas = useMemo(
    () => porTienda(enContexto, tiendasActivas),
    [enContexto, tiendasActivas],
  );

  // Datos para el gráfico comparativo: una pareja de barras por tienda.
  const datosComparativo = useMemo(
    () =>
      resumenTiendas.map((r) => ({
        etiqueta: r.tienda,
        Ingresos: r.ingresos,
        Egresos: r.egresos,
      })),
    [resumenTiendas],
  );

  return (
    <div className="space-y-5">
      {/* --- Ganancia neta --- */}
      <TarjetaResumen
        etiqueta={ganancia >= 0 ? 'Ganancia neta del periodo' : 'Pérdida del periodo'}
        monto={ganancia}
        tono="auto"
        icono={Scale}
        detalle={`Ingresos ${formatearMoneda(ingresos)}  ·  Egresos ${formatearMoneda(egresos)}`}
      />

      {/* --- Mini tarjetas ingresos / egresos --- */}
      <div className="grid grid-cols-2 gap-3">
        <MiniTotal
          etiqueta="Ingresos"
          monto={ingresos}
          icono={TrendingUp}
          clase="text-ingreso"
        />
        <MiniTotal
          etiqueta="Egresos"
          monto={egresos}
          icono={TrendingDown}
          clase="text-egreso"
        />
      </div>

      {/* --- Comparativo --- */}
      <Tarjeta className="p-5">
        <h2 className="mb-3 text-sm font-bold text-slate-700">Ingresos vs Egresos</h2>
        <GraficoComparativo datos={datosComparativo} />
      </Tarjeta>

      {/* --- Resumen por tienda --- */}
      <Tarjeta className="p-5">
        <h2 className="mb-3 text-sm font-bold text-slate-700">Totales por tienda</h2>
        <div className="space-y-2">
          {resumenTiendas.map((r) => (
            <div
              key={r.tienda}
              className="flex items-center justify-between rounded-2xl bg-marca-50/60 px-4 py-3"
            >
              <div>
                <p className="text-sm font-semibold text-slate-700">{r.tienda}</p>
                <p className="text-[11px] text-slate-400">
                  {formatearMoneda(r.ingresos)} − {formatearMoneda(r.egresos)}
                </p>
              </div>
              <span
                className={`nums text-sm font-extrabold ${
                  r.ganancia >= 0 ? 'text-ingreso' : 'text-egreso'
                }`}
              >
                {formatearMoneda(r.ganancia)}
              </span>
            </div>
          ))}
        </div>
      </Tarjeta>
    </div>
  );
}

/** Tarjeta pequeña de un único total. */
function MiniTotal({ etiqueta, monto, icono: Icono, clase }) {
  return (
    <Tarjeta className="p-4">
      <div className="flex items-center gap-2 text-slate-400">
        <Icono size={15} />
        <span className="text-xs font-semibold">{etiqueta}</span>
      </div>
      <p className={`nums mt-1 text-lg font-extrabold ${clase}`}>{formatearMoneda(monto)}</p>
    </Tarjeta>
  );
}
