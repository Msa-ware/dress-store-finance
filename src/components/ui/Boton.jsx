// ---------------------------------------------------------------------------
// Botón con variantes de estilo. Centralizar aquí mantiene la coherencia
// visual en toda la app.
// ---------------------------------------------------------------------------

const VARIANTES = {
  primario:
    'bg-marca-600 text-white hover:bg-marca-700 active:bg-marca-800 shadow-suave',
  secundario:
    'bg-marca-50 text-marca-700 hover:bg-marca-100 ring-1 ring-marca-200',
  fantasma: 'bg-transparent text-marca-700 hover:bg-marca-50',
  peligro: 'bg-rose-50 text-rose-600 hover:bg-rose-100 ring-1 ring-rose-200',
};

const TAMANOS = {
  sm: 'text-xs px-3 py-1.5 gap-1.5',
  md: 'text-sm px-4 py-2.5 gap-2',
  lg: 'text-base px-5 py-3 gap-2',
};

export default function Boton({
  children,
  variante = 'primario',
  tamano = 'md',
  className = '',
  type = 'button',
  ...props
}) {
  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center rounded-2xl font-semibold transition-colors disabled:opacity-50 disabled:pointer-events-none ${VARIANTES[variante]} ${TAMANOS[tamano]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
