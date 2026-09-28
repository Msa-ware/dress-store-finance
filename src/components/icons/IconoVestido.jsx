// ---------------------------------------------------------------------------
// Ícono personalizado: silueta de vestido.
// lucide-react no trae un ícono de vestido (el más parecido, "Shirt", es en
// realidad un polo/camiseta), así que se dibuja uno a mano con el mismo estilo
// de trazo que el resto de íconos (stroke, sin relleno) para que combine.
// Sigue la misma API que un ícono de lucide-react (size, className, ...props)
// para poder usarse exactamente igual dentro de TEMA_CATEGORIAS.
// ---------------------------------------------------------------------------
export default function IconoVestido({ size = 24, className = '', ...props }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      {...props}
    >
      {/* Escote + cintura entallada + falda que se abre hacia el ruedo */}
      <path d="M9 3q3 2.5 6 0l-2 7 6 11H5l6-11-2-7Z" />
    </svg>
  );
}
