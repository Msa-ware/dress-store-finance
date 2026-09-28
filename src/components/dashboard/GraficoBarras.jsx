// ---------------------------------------------------------------------------
// Gráfico de barras horizontales redondeadas: monto por categoría.
// Ideal para egresos (se ve el ranking de gastos de un vistazo).
// ---------------------------------------------------------------------------
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Cell,
  ResponsiveContainer,
  Tooltip,
} from 'recharts';
import TooltipMoneda from './TooltipMoneda';
import EstadoVacio from '../ui/EstadoVacio';
import { temaDeCategoria } from '../../theme/categorias';

export default function GraficoBarras({ datos }) {
  // `datos`: [{ categoria, total, porcentaje }]
  const total = datos.reduce((acc, d) => acc + d.total, 0);
  if (total === 0) return <EstadoVacio mensaje="Sin datos para el gráfico" />;

  // Altura proporcional a la cantidad de categorías (mín. 160).
  const altura = Math.max(160, datos.length * 44);

  return (
    <ResponsiveContainer width="100%" height={altura}>
      <BarChart
        data={datos}
        layout="vertical"
        margin={{ top: 4, right: 16, bottom: 4, left: 8 }}
        barCategoryGap={12}
      >
        <XAxis
          type="number"
          hide
        />
        <YAxis
          type="category"
          dataKey="categoria"
          width={96}
          tickLine={false}
          axisLine={false}
          tick={{ fontSize: 11, fill: '#64748b' }}
        />
        <Tooltip
          content={<TooltipMoneda />}
          cursor={{ fill: 'rgba(217, 70, 239, 0.06)' }}
        />
        <Bar dataKey="total" name="Gasto" radius={[8, 8, 8, 8]} barSize={18}>
          {datos.map((d) => (
            <Cell key={d.categoria} fill={temaDeCategoria(d.categoria).color} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}
