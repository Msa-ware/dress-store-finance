// Etiqueta pequeña tipo "pill". Se usa para la tienda dentro de cada tarjeta
// de movimiento y para chips informativos.
export default function Badge({ children, className = '' }) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold leading-none ${className}`}
    >
      {children}
    </span>
  );
}
