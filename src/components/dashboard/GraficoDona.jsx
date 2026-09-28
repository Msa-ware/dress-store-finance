// ---------------------------------------------------------------------------
// Gráfico de dona: distribución de un total por categoría.
// Muestra el total al centro y una leyenda compacta debajo.
// ---------------------------------------------------------------------------
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import TooltipMoneda from './TooltipMoneda';
import EstadoVacio from '../ui/EstadoVacio';
import { temaDeCategoria } from '../../theme/categorias';
import { formatearMoneda } from '../../utils/formato';

export default function GraficoDona({ datos }) {
  // `datos`: [{ categoria, total, porcentaje }]
  const total = datos.reduce((acc, d) => acc + d.total, 0);

  if (total === 0) {
    return <EstadoVacio mensaje="Sin datos para el gráfico" />;
  }

  return (
    <div>
      <div className="relative">
        <ResponsiveContainer width="100%" height={200}>
          <PieChart>
            <Pie
              data={datos}
              dataKey="total"
              nameKey="categoria"
              cx="50%"
              cy="50%"
              innerRadius={58}
              outerRadius={88}
              paddingAngle={2}
              stroke="none"
            >
              {datos.map((d) => (
                <Cell key={d.categoria} fill={temaDeCategoria(d.categoria).color} />
              ))}
            </Pie>
            <Tooltip content={<TooltipMoneda />} />
          </PieChart>
        </ResponsiveContainer>

        {/* Total al centro */}
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">
            Total
          </span>
          <span className="nums text-lg font-extrabold text-slate-800">
            {formatearMoneda(total)}
          </span>
        </div>
      </div>

      {/* Leyenda */}
      <ul className="mt-3 grid grid-cols-2 gap-x-3 gap-y-1.5">
        {datos.map((d) => (
          <li key={d.categoria} className="flex items-center gap-2 text-xs">
            <span
              className="inline-block h-2.5 w-2.5 shrink-0 rounded-full"
              style={{ backgroundColor: temaDeCategoria(d.categoria).color }}
            />
            <span className="min-w-0 flex-1 truncate text-slate-600">{d.categoria}</span>
            <span className="nums font-semibold text-slate-500">
              {d.porcentaje.toFixed(0)}%
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
