// Selector para alternar entre "Tienda 1", "Tienda 2" o "Ambas tiendas".
import { Store } from 'lucide-react';
import { OPCIONES_TIENDA } from '../../config/constants';
import { useFiltros } from '../../context/FiltrosContext';

export default function SelectorTienda() {
  const { tienda, setTienda } = useFiltros();

  return (
    <label className="relative flex items-center">
      <Store
        size={16}
        className="pointer-events-none absolute left-3 text-marca-500"
      />
      <select
        value={tienda}
        onChange={(e) => setTienda(e.target.value)}
        aria-label="Seleccionar tienda"
        className="appearance-none rounded-2xl bg-white/90 py-2 pl-9 pr-8 text-sm font-semibold text-slate-700 shadow-suave ring-1 ring-marca-200 focus:outline-none focus:ring-2 focus:ring-marca-400"
      >
        {OPCIONES_TIENDA.map((op) => (
          <option key={op} value={op}>
            {op === 'Ambas' ? 'Ambas tiendas' : op}
          </option>
        ))}
      </select>
      {/* Flechita del select */}
      <svg
        className="pointer-events-none absolute right-3 h-4 w-4 text-marca-400"
        viewBox="0 0 20 20"
        fill="currentColor"
      >
        <path
          fillRule="evenodd"
          d="M5.23 7.21a.75.75 0 011.06.02L10 10.94l3.71-3.71a.75.75 0 111.06 1.06l-4.24 4.24a.75.75 0 01-1.06 0L5.21 8.29a.75.75 0 01.02-1.08z"
          clipRule="evenodd"
        />
      </svg>
    </label>
  );
}
