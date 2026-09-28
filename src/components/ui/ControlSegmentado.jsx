// ---------------------------------------------------------------------------
// Control segmentado: grupo de botones donde solo uno está activo.
// Se reutiliza para el selector de periodo (Día/Semana/Mes) y para el
// selector de tipo (Ingreso/Egreso) en el formulario.
// ---------------------------------------------------------------------------
export default function ControlSegmentado({ opciones, valor, onCambiar, className = '' }) {
  return (
    <div
      className={`inline-flex rounded-2xl bg-marca-50 p-1 ring-1 ring-marca-100 ${className}`}
      role="tablist"
    >
      {opciones.map((op) => {
        const activo = op === valor;
        return (
          <button
            key={op}
            role="tab"
            aria-selected={activo}
            onClick={() => onCambiar(op)}
            className={`flex-1 whitespace-nowrap rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors ${
              activo
                ? 'bg-white text-marca-700 shadow-sm'
                : 'text-slate-500 hover:text-marca-600'
            }`}
          >
            {op}
          </button>
        );
      })}
    </div>
  );
}
