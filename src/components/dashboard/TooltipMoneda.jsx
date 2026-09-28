// Tooltip compartido para los gráficos de Recharts: muestra nombre + monto.
import { formatearMoneda } from '../../utils/formato';

export default function TooltipMoneda({ active, payload, label }) {
  if (!active || !payload?.length) return null;

  return (
    <div className="rounded-xl bg-white px-3 py-2 text-xs shadow-flotante ring-1 ring-marca-100">
      {label && <p className="mb-1 font-bold text-slate-700">{label}</p>}
      {payload.map((entrada, i) => (
        <p key={i} className="flex items-center gap-2 text-slate-600">
          <span
            className="inline-block h-2 w-2 rounded-full"
            style={{ backgroundColor: entrada.color || entrada.payload?.fill }}
          />
          <span className="font-medium">{entrada.name}:</span>
          <span className="nums font-semibold">{formatearMoneda(entrada.value)}</span>
        </p>
      ))}
    </div>
  );
}
