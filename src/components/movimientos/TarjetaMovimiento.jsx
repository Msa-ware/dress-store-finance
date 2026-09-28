// ---------------------------------------------------------------------------
// Tarjeta de un movimiento, estilo app bancaria (Yape / BCP).
//   [icono] Descripción                       +S/ 320.00
//           [Tienda 1]  ·  14:35
// ---------------------------------------------------------------------------
import { CheckCircle2, Pencil, Trash2 } from 'lucide-react';
import Badge from '../ui/Badge';
import { temaDeCategoria } from '../../theme/categorias';
import { claseMetodoPago } from '../../theme/metodosPago';
import { CATEGORIA_TRABAJADORA } from '../../config/constants';
import { formatearMoneda, formatearMontoConSigno } from '../../utils/formato';
import { etiquetaHora } from '../../utils/fechas';

export default function TarjetaMovimiento({
  transaccion,
  onEditar,
  onEliminar,
  contratoCancelado = false,
}) {
  const {
    descripcion,
    categoria,
    tienda,
    monto,
    tipo,
    fecha,
    contrato,
    abono,
    metodoPago,
    trabajador,
    sueldo,
    comision,
  } = transaccion;
  const tema = temaDeCategoria(categoria);
  const Icono = tema.icono;
  const esIngreso = tipo === 'Ingreso';
  const conAcciones = Boolean(onEditar || onEliminar);
  const tieneDatosDePago = Boolean(contrato || abono || metodoPago);
  const esPagoTrabajadora = categoria === CATEGORIA_TRABAJADORA;
  const tituloPrincipal =
    descripcion || (esPagoTrabajadora && trabajador ? `Pago a ${trabajador}` : categoria);
  // Cancelado propio de este abono, o heredado de otro abono del mismo contrato.
  const estaCancelado = Boolean(transaccion.cancelado) || contratoCancelado;

  return (
    <div
      className={`flex items-center gap-3 rounded-2xl bg-white px-3 py-3 transition-shadow hover:shadow-suave ${
        estaCancelado ? 'ring-2 ring-red-300' : 'ring-1 ring-marca-100/70'
      }`}
    >
      {/* Icono circular temático */}
      <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-full ${tema.claseChip}`}>
        <Icono size={20} />
      </span>

      {/* Texto principal */}
      <div className="min-w-0 flex-1">
        {/* Aviso grande y llamativo: el contrato ya está pagado al 100% */}
        {estaCancelado && (
          <div className="mb-1 inline-flex items-center gap-1 rounded-full bg-red-600 px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-wide text-white">
            <CheckCircle2 size={13} />
            Cancelado
          </div>
        )}
        <p className="truncate text-sm font-semibold text-slate-800">{tituloPrincipal}</p>
        <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] text-slate-400">
          <Badge className="bg-marca-50 text-marca-600">{tienda}</Badge>
          <span>{categoria}</span>
          <span aria-hidden="true">·</span>
          <span>{etiquetaHora(fecha)}</span>
        </div>

        {/* Contrato / N° de abono / método de pago (abonos de clientes) */}
        {tieneDatosDePago && (
          <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
            {contrato && (
              <Badge className="bg-slate-100 text-slate-600">Contrato {contrato}</Badge>
            )}
            {abono && (
              <Badge className="bg-violet-50 text-violet-700">Abono {abono}</Badge>
            )}
            {metodoPago && (
              <Badge className={claseMetodoPago(metodoPago)}>{metodoPago}</Badge>
            )}
          </div>
        )}

        {/* Desglose de pago a trabajadora: nombre + Sueldo/Comisión */}
        {esPagoTrabajadora && (trabajador || sueldo || comision) && (
          <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
            {trabajador && (
              <Badge className="bg-rose-50 text-rose-700">{trabajador}</Badge>
            )}
            {(sueldo || comision) && (
              <Badge className="bg-slate-100 text-slate-600">
                {[
                  sueldo ? `Sueldo ${formatearMoneda(sueldo)}` : null,
                  comision ? `Comisión ${formatearMoneda(comision)}` : null,
                ]
                  .filter(Boolean)
                  .join(' + ')}
              </Badge>
            )}
          </div>
        )}
      </div>

      {/* Monto */}
      <div className="shrink-0 text-right">
        <p
          className={`nums text-sm font-extrabold ${
            esIngreso ? 'text-ingreso' : 'text-egreso'
          }`}
        >
          {formatearMontoConSigno(monto, tipo)}
        </p>

        {conAcciones && (
          <div className="mt-1.5 flex justify-end gap-1">
            {onEditar && (
              <button
                onClick={() => onEditar(transaccion)}
                className="rounded-lg p-1 text-slate-400 hover:bg-marca-50 hover:text-marca-600"
                aria-label="Editar movimiento"
              >
                <Pencil size={15} />
              </button>
            )}
            {onEliminar && (
              <button
                onClick={() => onEliminar(transaccion)}
                className="rounded-lg p-1 text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                aria-label="Eliminar movimiento"
              >
                <Trash2 size={15} />
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
