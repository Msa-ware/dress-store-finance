// ---------------------------------------------------------------------------
// Ícono personalizado: motocicleta (para gastos de "Motorizado" / delivery).
// lucide-react no trae un ícono de moto, así que se dibuja uno simple con el
// mismo estilo de trazo del resto de íconos. Misma API que lucide-react.
// ---------------------------------------------------------------------------
export default function IconoMoto({ size = 24, className = '', ...props }) {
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
      {/* Dos ruedas + chasis con asiento y manubrio */}
      <circle cx="5" cy="17" r="3" />
      <circle cx="19" cy="17" r="3" />
      <path d="M5 17h4l2-6h5l3 6" />
      <path d="M16 11l1.5-3" />
    </svg>
  );
}
