// ---------------------------------------------------------------------------
// Gráfico de barras enfrentadas: Ingresos vs Egresos.
// Si el filtro es "Ambas", muestra una pareja de barras por cada tienda;
// si es una sola tienda, muestra esa única pareja.
// ---------------------------------------------------------------------------
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  Legend,
} from 'recharts';
import TooltipMoneda from './TooltipMoneda';
import EstadoVacio from '../ui/EstadoVacio';
import { formatearMonedaCorta } from '../../utils/formato';

export default function GraficoComparativo({ datos }) {
  // `datos`: [{ etiqueta, Ingresos, Egresos }]
  const hayAlgo = datos.some((d) => d.Ingresos > 0 || d.Egresos > 0);
  if (!hayAlgo) return <EstadoVacio mensaje="Sin datos para el gráfico" />;

  return (
    <ResponsiveContainer width="100%" height={240}>
      <BarChart data={datos} margin={{ top: 8, right: 8, bottom: 4, left: 0 }} barGap={6}>
        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f5d0fe" />
        <XAxis
          dataKey="etiqueta"
          tickLine={false}
          axisLine={false}
          tick={{ fontSize: 11, fill: '#64748b' }}
        />
        <YAxis
          tickLine={false}
          axisLine={false}
          width={52}
          tick={{ fontSize: 10, fill: '#94a3b8' }}
          tickFormatter={formatearMonedaCorta}
        />
        <Tooltip content={<TooltipMoneda />} cursor={{ fill: 'rgba(217, 70, 239, 0.06)' }} />
        <Legend
          iconType="circle"
          wrapperStyle={{ fontSize: 12, paddingTop: 8 }}
        />
        <Bar dataKey="Ingresos" fill="#059669" radius={[6, 6, 0, 0]} maxBarSize={44} />
        <Bar dataKey="Egresos" fill="#e11d48" radius={[6, 6, 0, 0]} maxBarSize={44} />
      </BarChart>
    </ResponsiveContainer>
  );
}
