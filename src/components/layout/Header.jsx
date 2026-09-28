// ---------------------------------------------------------------------------
// Cabecera fija: identidad del negocio + filtros globales (tienda y periodo)
// ---------------------------------------------------------------------------
import { Gem } from 'lucide-react';
import SelectorTienda from '../filtros/SelectorTienda';
import SelectorPeriodo from '../filtros/SelectorPeriodo';
import NavegadorPeriodo from '../filtros/NavegadorPeriodo';
import { modoDatos } from '../../data/repository';

export default function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-marca-100 bg-rosa-50/80 backdrop-blur-md">
      <div className="mx-auto max-w-2xl px-4 pt-4 pb-3">
        {/* Fila 1: logo + nombre + selector de tienda */}
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="grid h-10 w-10 place-items-center rounded-2xl bg-gradient-to-br from-marca-500 to-marca-700 text-white shadow-suave">
              <Gem size={20} />
            </span>
            <div className="leading-tight">
              <h1 className="text-[15px] font-extrabold text-slate-800">Vestidos XV</h1>
              <div className="flex items-center gap-1.5">
                <p className="text-[11px] font-medium text-marca-500">Control financiero</p>
                <IndicadorDatos />
              </div>
            </div>
          </div>
          <SelectorTienda />
        </div>

        {/* Fila 2: selector de periodo + navegador (flechas, mes/año, "Hoy") */}
        <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <SelectorPeriodo />
          <NavegadorPeriodo />
        </div>
      </div>
    </header>
  );
}

/** Puntito que indica si los datos se guardan en la nube o solo en este equipo. */
function IndicadorDatos() {
  const enNube = modoDatos === 'nube';
  return (
    <span
      title={
        enNube
          ? 'Conectado a la base de datos (los datos se comparten)'
          : 'Solo en este dispositivo (sin base de datos)'
      }
      className={`inline-flex items-center gap-1 rounded-full px-1.5 py-0.5 text-[10px] font-semibold ${
        enNube ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-500'
      }`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${enNube ? 'bg-emerald-500' : 'bg-slate-400'}`}
      />
      {enNube ? 'Nube' : 'Local'}
    </span>
  );
}
