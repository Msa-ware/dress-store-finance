// ---------------------------------------------------------------------------
// Navegador de periodo: flechas para ir al periodo anterior/siguiente,
// selector directo de mes o año (según corresponda) y botón "Hoy".
// ---------------------------------------------------------------------------
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useFiltros } from '../../context/FiltrosContext';
import { esPeriodoActual, etiquetaRango } from '../../utils/fechas';

const MESES = [
  'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
  'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre',
];

export default function NavegadorPeriodo() {
  const { periodo, fechaReferencia, setFechaReferencia, moverPeriodo, irAHoy } = useFiltros();
  const esActual = esPeriodoActual(periodo, fechaReferencia);

  /** Cambia solo el mes, conservando el año actual de la referencia. */
  const cambiarMes = (mesIndice) => {
    const nueva = new Date(fechaReferencia);
    nueva.setDate(1); // evita saltos por meses de distinta longitud
    nueva.setMonth(mesIndice);
    setFechaReferencia(nueva);
  };

  /** Cambia solo el año, conservando mes/día cuando aplica. */
  const cambiarAnio = (anio) => {
    if (!anio || Number.isNaN(Number(anio))) return;
    const nueva = new Date(fechaReferencia);
    nueva.setFullYear(Number(anio));
    setFechaReferencia(nueva);
  };

  return (
    <div className="flex items-center gap-1.5">
      <BotonFlecha direccion="anterior" onClick={() => moverPeriodo(-1)} />

      {/* Selector directo: mes+año para 'Mes', solo año para 'Año' */}
      {periodo === 'Mes' ? (
        <div className="flex items-center gap-1">
          <select
            aria-label="Elegir mes"
            value={fechaReferencia.getMonth()}
            onChange={(e) => cambiarMes(Number(e.target.value))}
            className="rounded-xl bg-white py-1 pl-2 pr-6 text-xs font-semibold text-slate-700 ring-1 ring-marca-200 focus:outline-none focus:ring-2 focus:ring-marca-400"
          >
            {MESES.map((m, i) => (
              <option key={m} value={i}>
                {m}
              </option>
            ))}
          </select>
          <input
            type="number"
            aria-label="Elegir año"
            value={fechaReferencia.getFullYear()}
            onChange={(e) => cambiarAnio(e.target.value)}
            className="w-16 rounded-xl bg-white py-1 px-2 text-xs font-semibold text-slate-700 ring-1 ring-marca-200 focus:outline-none focus:ring-2 focus:ring-marca-400"
          />
        </div>
      ) : periodo === 'Año' ? (
        <input
          type="number"
          aria-label="Elegir año"
          value={fechaReferencia.getFullYear()}
          onChange={(e) => cambiarAnio(e.target.value)}
          className="w-20 rounded-xl bg-white py-1 px-2 text-center text-xs font-semibold text-slate-700 ring-1 ring-marca-200 focus:outline-none focus:ring-2 focus:ring-marca-400"
        />
      ) : (
        <span className="min-w-[7rem] text-center text-xs font-medium text-slate-500">
          {etiquetaRango(periodo, fechaReferencia)}
        </span>
      )}

      <BotonFlecha direccion="siguiente" onClick={() => moverPeriodo(1)} />

      {!esActual && (
        <button
          onClick={irAHoy}
          className="ml-1 rounded-full bg-marca-100 px-2.5 py-1 text-[11px] font-semibold text-marca-700 hover:bg-marca-200"
        >
          Hoy
        </button>
      )}
    </div>
  );
}

function BotonFlecha({ direccion, onClick }) {
  const Icono = direccion === 'anterior' ? ChevronLeft : ChevronRight;
  return (
    <button
      onClick={onClick}
      aria-label={`Periodo ${direccion}`}
      className="grid h-7 w-7 place-items-center rounded-full text-marca-500 hover:bg-marca-100"
    >
      <Icono size={16} />
    </button>
  );
}
