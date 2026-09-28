// Selector de periodo: Día | Semana | Mes | Año. Usa el control segmentado.
import ControlSegmentado from '../ui/ControlSegmentado';
import { PERIODOS } from '../../config/constants';
import { useFiltros } from '../../context/FiltrosContext';

export default function SelectorPeriodo() {
  const { periodo, setPeriodo } = useFiltros();
  return (
    <ControlSegmentado
      opciones={PERIODOS}
      valor={periodo}
      onCambiar={setPeriodo}
      className="w-full sm:w-auto"
    />
  );
}
