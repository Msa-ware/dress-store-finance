// ---------------------------------------------------------------------------
// Barra intermedia: buscador por palabra clave + filtro de categoría en
// "pills" deslizables horizontalmente.
// ---------------------------------------------------------------------------
import { Search, X, Clock } from 'lucide-react';
import { temaDeCategoria } from '../../theme/categorias';
import { esBusquedaGlobal } from '../../hooks/useMovimientos';

export default function BuscadorFiltro({
  texto,
  onTexto,
  categoria,
  onCategoria,
  categorias,
}) {
  const buscandoGlobal = esBusquedaGlobal(texto);

  return (
    <div className="space-y-3">
      {/* Buscador */}
      <div className="relative">
        <Search
          size={16}
          className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-marca-400"
        />
        <input
          type="text"
          value={texto}
          onChange={(e) => onTexto(e.target.value)}
          placeholder="Buscar por contrato, descripción, categoría…"
          className="w-full rounded-2xl bg-white py-2.5 pl-9 pr-9 text-sm text-slate-700 shadow-suave ring-1 ring-marca-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-marca-400"
        />
        {texto && (
          <button
            onClick={() => onTexto('')}
            className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-1 text-slate-400 hover:bg-marca-50"
            aria-label="Limpiar búsqueda"
          >
            <X size={14} />
          </button>
        )}
      </div>

      {/* Aviso: mientras se busca, se ignora el periodo (Día/Semana/Mes/Año) */}
      {buscandoGlobal && (
        <p className="flex items-center gap-1.5 px-1 text-[11px] font-medium text-marca-500">
          <Clock size={12} />
          Buscando en todas las fechas (no solo en el periodo elegido arriba)
        </p>
      )}

      {/* Pills de categoría */}
      <div className="sin-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4">
        <Pill activo={categoria === null} onClick={() => onCategoria(null)}>
          Todas
        </Pill>
        {categorias.map((cat) => {
          const tema = temaDeCategoria(cat);
          const Icono = tema.icono;
          return (
            <Pill
              key={cat}
              activo={categoria === cat}
              onClick={() => onCategoria(categoria === cat ? null : cat)}
            >
              <Icono size={13} />
              {cat}
            </Pill>
          );
        })}
      </div>
    </div>
  );
}

/** Botón "pill" individual. */
function Pill({ activo, onClick, children }) {
  return (
    <button
      onClick={onClick}
      className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
        activo
          ? 'bg-marca-600 text-white shadow-suave'
          : 'bg-white text-slate-500 ring-1 ring-marca-100 hover:text-marca-600'
      }`}
    >
      {children}
    </button>
  );
}
