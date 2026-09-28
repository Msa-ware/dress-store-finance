// ---------------------------------------------------------------------------
// Modal / hoja inferior (bottom sheet en celular, centrado en escritorio)
// ---------------------------------------------------------------------------
import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';

export default function Modal({ abierto, onCerrar, titulo, children }) {
  // Cerrar con la tecla Escape y bloquear el scroll del fondo.
  useEffect(() => {
    if (!abierto) return;
    const alPresionar = (e) => e.key === 'Escape' && onCerrar();
    document.addEventListener('keydown', alPresionar);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', alPresionar);
      document.body.style.overflow = '';
    };
  }, [abierto, onCerrar]);

  if (!abierto) return null;

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-end sm:items-center sm:justify-center">
      {/* Fondo oscuro */}
      <div
        className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
        onClick={onCerrar}
        aria-hidden="true"
      />

      {/* Contenido */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label={titulo}
        className="relative w-full sm:max-w-lg max-h-[92vh] overflow-y-auto rounded-t-3xl sm:rounded-3xl bg-white shadow-flotante animate-[subir_.2s_ease-out]"
      >
        <div className="sticky top-0 flex items-center justify-between gap-4 border-b border-marca-100 bg-white px-5 py-4">
          <h2 className="text-base font-bold text-slate-800">{titulo}</h2>
          <button
            onClick={onCerrar}
            className="rounded-full p-1.5 text-slate-400 hover:bg-marca-50 hover:text-marca-700"
            aria-label="Cerrar"
          >
            <X size={20} />
          </button>
        </div>
        <div className="p-5">{children}</div>
      </div>

      <style>{`@keyframes subir{from{transform:translateY(16px);opacity:.6}to{transform:translateY(0);opacity:1}}`}</style>
    </div>,
    document.body,
  );
}
