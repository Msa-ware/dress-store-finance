// ---------------------------------------------------------------------------
// Lista de movimientos agrupada por día, con subtotal por bloque.
// ---------------------------------------------------------------------------
import { useMemo } from 'react';
import TarjetaMovimiento from './TarjetaMovimiento';
import EstadoVacio from '../ui/EstadoVacio';
import { agruparPorDia } from '../../utils/fechas';
import { formatearMoneda } from '../../utils/formato';

export default function ListaMovimientos({
  transacciones,
  onEditar,
  onEliminar,
  mensajeVacio,
  contratosCancelados,
}) {
  const grupos = useMemo(() => agruparPorDia(transacciones), [transacciones]);

  if (grupos.length === 0) {
    return <EstadoVacio mensaje={mensajeVacio} />;
  }

  return (
    <div className="space-y-5">
      {grupos.map((grupo) => (
        <section key={grupo.clave}>
          {/* Encabezado del día: etiqueta + subtotal */}
          <div className="mb-2 flex items-center justify-between px-1">
            <h3 className="text-xs font-bold uppercase tracking-wide text-slate-400">
              {grupo.etiqueta}
            </h3>
            <span
              className={`nums text-xs font-semibold ${
                grupo.subtotal >= 0 ? 'text-ingreso' : 'text-egreso'
              }`}
            >
              {grupo.subtotal >= 0 ? '+' : '-'}
              {formatearMoneda(Math.abs(grupo.subtotal))}
            </span>
          </div>

          <div className="space-y-2">
            {grupo.items.map((t) => (
              <TarjetaMovimiento
                key={t.id}
                transaccion={t}
                onEditar={onEditar}
                onEliminar={onEliminar}
                contratoCancelado={Boolean(t.contrato) && contratosCancelados?.has(t.contrato)}
              />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
