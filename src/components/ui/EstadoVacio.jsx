import { Inbox } from 'lucide-react';

// Mensaje amable cuando no hay datos que mostrar (lista o gráfico vacío).
export default function EstadoVacio({ mensaje = 'Sin movimientos en este periodo', icono: Icono = Inbox }) {
  return (
    <div className="flex flex-col items-center justify-center gap-2 py-10 text-center text-slate-400">
      <div className="rounded-full bg-marca-50 p-3 text-marca-400">
        <Icono size={22} />
      </div>
      <p className="text-sm font-medium">{mensaje}</p>
    </div>
  );
}
