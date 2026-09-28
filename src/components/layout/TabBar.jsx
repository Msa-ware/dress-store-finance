// ---------------------------------------------------------------------------
// Navegación inferior fija (estilo app móvil). 4 pestañas.
// ---------------------------------------------------------------------------
import { TrendingUp, TrendingDown, Scale, Settings } from 'lucide-react';
import { PESTANAS } from '../../config/constants';

const ITEMS = [
  { id: PESTANAS.INGRESOS, etiqueta: 'Ingresos', icono: TrendingUp },
  { id: PESTANAS.EGRESOS, etiqueta: 'Egresos', icono: TrendingDown },
  { id: PESTANAS.BALANCE, etiqueta: 'Balance', icono: Scale },
  { id: PESTANAS.ADMIN, etiqueta: 'Registro', icono: Settings },
];

export default function TabBar({ activa, onCambiar }) {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-30 border-t border-marca-100 bg-white/95 backdrop-blur-md pb-[env(safe-area-inset-bottom)]">
      <div className="mx-auto flex max-w-2xl">
        {ITEMS.map(({ id, etiqueta, icono: Icono }) => {
          const activo = activa === id;
          return (
            <button
              key={id}
              onClick={() => onCambiar(id)}
              aria-current={activo ? 'page' : undefined}
              className={`flex flex-1 flex-col items-center gap-1 py-2.5 text-[11px] font-semibold transition-colors ${
                activo ? 'text-marca-600' : 'text-slate-400 hover:text-marca-500'
              }`}
            >
              <span
                className={`grid h-8 w-8 place-items-center rounded-xl transition-colors ${
                  activo ? 'bg-marca-100' : 'bg-transparent'
                }`}
              >
                <Icono size={18} />
              </span>
              {etiqueta}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
