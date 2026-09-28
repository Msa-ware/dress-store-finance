// ---------------------------------------------------------------------------
// Tarjeta destacada del dashboard: un número grande + etiqueta + dato extra.
// El color se adapta según `tono` ('ingreso' | 'egreso' | 'neutro' | 'auto').
// ---------------------------------------------------------------------------
import Tarjeta from '../ui/Tarjeta';
import { formatearMoneda } from '../../utils/formato';

const TONOS = {
  ingreso: 'from-emerald-500 to-emerald-600',
  egreso: 'from-rose-500 to-rose-600',
  neutro: 'from-marca-500 to-marca-700',
};

export default function TarjetaResumen({
  etiqueta,
  monto,
  tono = 'neutro',
  detalle,
  icono: Icono,
}) {
  // 'auto' -> verde si es positivo, rojo si es negativo
  const tonoFinal = tono === 'auto' ? (monto >= 0 ? 'ingreso' : 'egreso') : tono;
  const gradiente = TONOS[tonoFinal] ?? TONOS.neutro;

  return (
    <Tarjeta className={`overflow-hidden bg-gradient-to-br ${gradiente} !ring-0 text-white`}>
      <div className="p-5">
        <div className="flex items-start justify-between">
          <p className="text-xs font-semibold uppercase tracking-wide text-white/80">
            {etiqueta}
          </p>
          {Icono && (
            <span className="rounded-xl bg-white/20 p-1.5">
              <Icono size={16} />
            </span>
          )}
        </div>

        <p className="nums mt-2 text-3xl font-extrabold leading-none">
          {formatearMoneda(monto)}
        </p>

        {detalle && (
          <p className="mt-2 text-xs font-medium text-white/80">{detalle}</p>
        )}
      </div>
    </Tarjeta>
  );
}
