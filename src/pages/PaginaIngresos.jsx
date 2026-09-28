// ---------------------------------------------------------------------------
// Pestaña INGRESOS
//   Zona superior:  total del periodo + gráfico de dona por categoría
//   Zona inferior:  buscador + lista de ingresos agrupada por día
// ---------------------------------------------------------------------------
import { useMemo, useState } from 'react';
import { ArrowDownToLine } from 'lucide-react';
import Tarjeta from '../components/ui/Tarjeta';
import TarjetaResumen from '../components/dashboard/TarjetaResumen';
import GraficoDona from '../components/dashboard/GraficoDona';
import BuscadorFiltro from '../components/movimientos/BuscadorFiltro';
import ListaMovimientos from '../components/movimientos/ListaMovimientos';
import { useContratosCancelados, useMovimientos } from '../hooks/useMovimientos';
import { porCategoria } from '../utils/calculos';
import { CATEGORIAS_POR_TIPO } from '../config/constants';

export default function PaginaIngresos() {
  // Filtros locales de esta pestaña
  const [texto, setTexto] = useState('');
  const [categoria, setCategoria] = useState(null);

  // Lista ya filtrada por tienda + periodo (global) y texto + categoría (local)
  const ingresos = useMovimientos('Ingreso', { texto, categoria });
  const contratosCancelados = useContratosCancelados();

  // Para los totales y el gráfico usamos SIN el filtro local, así el dashboard
  // resume todo el periodo aunque el usuario esté buscando algo puntual.
  const ingresosDelPeriodo = useMovimientos('Ingreso');
  const total = useMemo(
    () => ingresosDelPeriodo.reduce((acc, t) => acc + t.monto, 0),
    [ingresosDelPeriodo],
  );
  const serieCategorias = useMemo(
    () => porCategoria(ingresosDelPeriodo, 'Ingreso'),
    [ingresosDelPeriodo],
  );

  return (
    <div className="space-y-5">
      {/* --- Dashboard --- */}
      <TarjetaResumen
        etiqueta="Ingresos del periodo"
        monto={total}
        tono="ingreso"
        icono={ArrowDownToLine}
        detalle={`${ingresosDelPeriodo.length} movimiento(s)`}
      />

      <Tarjeta className="p-5">
        <h2 className="mb-3 text-sm font-bold text-slate-700">Ingresos por categoría</h2>
        <GraficoDona datos={serieCategorias} />
      </Tarjeta>

      {/* --- Detalle de movimientos --- */}
      <div className="space-y-3">
        <h2 className="px-1 text-sm font-bold text-slate-700">Movimientos</h2>
        <BuscadorFiltro
          texto={texto}
          onTexto={setTexto}
          categoria={categoria}
          onCategoria={setCategoria}
          categorias={CATEGORIAS_POR_TIPO.Ingreso}
        />
        <ListaMovimientos
          transacciones={ingresos}
          mensajeVacio="No hay ingresos que coincidan"
          contratosCancelados={contratosCancelados}
        />
      </div>
    </div>
  );
}
