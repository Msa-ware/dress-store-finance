// Contenedor visual reutilizable: fondo blanco, bordes redondeados y sombra suave.
export default function Tarjeta({ children, className = '', ...props }) {
  return (
    <div
      className={`rounded-3xl bg-white/90 backdrop-blur-sm shadow-suave ring-1 ring-marca-100 ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
