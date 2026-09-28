// ---------------------------------------------------------------------------
// Pestaña EGRESOS
//   Zona superior:  total gastado + gráfico de barras por categoría de gasto
//   Zona inferior:  buscador + lista de egresos agrupada por día
// ---------------------------------------------------------------------------
import { useMemo, useState } from 'react';
import { ArrowUpFromLine } from 'lucide-react';
import Tarjeta from '../components/ui/Tarjeta';
import TarjetaResumen from '../components/dashboard/TarjetaResumen';
import GraficoBarras from '../components/dashboard/GraficoBarras';
import BuscadorFiltro from '../components/movimientos/BuscadorFiltro';
import ListaMovimientos from '../components/movimientos/ListaMovimientos';
import { useMovimientos } from '../hooks/useMovimientos';
import { porCategoria } from '../utils/calculos';
import { CATEGORIAS_POR_TIPO } from '../config/constants';

export default function PaginaEgresos() {
  const [texto, setTexto] = useState('');
  const [categoria, setCategoria] = useState(null);

  const egresos = useMovimientos('Egreso', { texto, categoria });

  const egresosDelPeriodo = useMovimientos('Egreso');
  const total = useMemo(
    () => egresosDelPeriodo.reduce((acc, t) => acc + t.monto, 0),
    [egresosDelPeriodo],
  );
  const serieCategorias = useMemo(
    () => porCategoria(egresosDelPeriodo, 'Egreso'),
    [egresosDelPeriodo],
  );

  return (
    <div className="space-y-5">
      {/* --- Dashboard --- */}
      <TarjetaResumen
        etiqueta="Total gastado en el periodo"
        monto={total}
        tono="egreso"
        icono={ArrowUpFromLine}
        detalle={`${egresosDelPeriodo.length} movimiento(s)`}
      />

      <Tarjeta className="p-5">
        <h2 className="mb-3 text-sm font-bold text-slate-700">Gastos por categoría</h2>
        <GraficoBarras datos={serieCategorias} />
      </Tarjeta>

      {/* --- Detalle de movimientos --- */}
      <div className="space-y-3">
        <h2 className="px-1 text-sm font-bold text-slate-700">Movimientos</h2>
        <BuscadorFiltro
          texto={texto}
          onTexto={setTexto}
          categoria={categoria}
          onCategoria={setCategoria}
          categorias={CATEGORIAS_POR_TIPO.Egreso}
        />
        <ListaMovimientos
          transacciones={egresos}
          mensajeVacio="No hay egresos que coincidan"
        />
      </div>
    </div>
  );
}
