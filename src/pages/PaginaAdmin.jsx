// ---------------------------------------------------------------------------
// Pestaña REGISTRO (Modo Admin)
//   - Botón para registrar un movimiento nuevo (abre formulario en modal)
//   - Lista de registros con acciones rápidas: editar / eliminar
//   - Utilidad para recargar los datos de ejemplo
// ---------------------------------------------------------------------------
import { useMemo, useState } from 'react';
import { Plus, RotateCcw } from 'lucide-react';
import Tarjeta from '../components/ui/Tarjeta';
import Boton from '../components/ui/Boton';
import Modal from '../components/ui/Modal';
import DialogoConfirmar from '../components/ui/DialogoConfirmar';
import ControlSegmentado from '../components/ui/ControlSegmentado';
import ListaMovimientos from '../components/movimientos/ListaMovimientos';
import FormularioMovimiento from '../components/registro/FormularioMovimiento';
import { useTransacciones } from '../context/TransaccionesContext';
import { useContratosCancelados, useTransaccionesEnContexto } from '../hooks/useMovimientos';

export default function PaginaAdmin() {
  const {
    transacciones,
    crearTransaccion,
    actualizarTransaccion,
    eliminarTransaccion,
    reiniciarDatos,
  } = useTransacciones();
  const enContexto = useTransaccionesEnContexto();
  const contratosCancelados = useContratosCancelados();

  // Qué registros mostrar: los del periodo/tienda actual o absolutamente todos.
  const [alcance, setAlcance] = useState('Periodo');
  const lista = useMemo(() => {
    const base = alcance === 'Periodo' ? enContexto : transacciones;
    return [...base].sort((a, b) => new Date(b.fecha) - new Date(a.fecha));
  }, [alcance, enContexto, transacciones]);

  // Estado de los diálogos
  const [modalAbierto, setModalAbierto] = useState(false);
  const [editando, setEditando] = useState(null); // transacción o null (=nuevo)
  const [aEliminar, setAEliminar] = useState(null);

  const abrirNuevo = () => {
    setEditando(null);
    setModalAbierto(true);
  };
  const abrirEditar = (t) => {
    setEditando(t);
    setModalAbierto(true);
  };
  const cerrarModal = () => setModalAbierto(false);

  const guardar = async (datos) => {
    if (editando) {
      await actualizarTransaccion(editando.id, datos);
    } else {
      await crearTransaccion(datos);
    }
    cerrarModal();
  };

  const confirmarEliminar = async () => {
    if (aEliminar) await eliminarTransaccion(aEliminar.id);
    setAEliminar(null);
  };

  return (
    <div className="space-y-5">
      {/* Acción principal */}
      <Boton onClick={abrirNuevo} tamano="lg" className="w-full">
        <Plus size={18} />
        Registrar movimiento
      </Boton>

      {/* Controles de la lista */}
      <div className="flex items-center justify-between gap-3">
        <ControlSegmentado
          opciones={['Periodo', 'Todos']}
          valor={alcance}
          onCambiar={setAlcance}
        />
        <span className="text-xs font-medium text-slate-400">
          {lista.length} registro(s)
        </span>
      </div>

      {/* Lista con acciones */}
      <Tarjeta className="p-4">
        <ListaMovimientos
          transacciones={lista}
          onEditar={abrirEditar}
          onEliminar={(t) => setAEliminar(t)}
          mensajeVacio="Aún no hay registros"
          contratosCancelados={contratosCancelados}
        />
      </Tarjeta>

      {/* Utilidad: recargar ejemplos */}
      <button
        onClick={reiniciarDatos}
        className="mx-auto flex items-center gap-1.5 text-xs font-medium text-slate-400 hover:text-marca-600"
      >
        <RotateCcw size={13} />
        Reiniciar con datos de ejemplo
      </button>

      {/* Modal de formulario (crear / editar) */}
      <Modal
        abierto={modalAbierto}
        onCerrar={cerrarModal}
        titulo={editando ? 'Editar movimiento' : 'Nuevo movimiento'}
      >
        <FormularioMovimiento
          inicial={editando}
          onGuardar={guardar}
          onCancelar={cerrarModal}
        />
      </Modal>

      {/* Confirmación de borrado */}
      <DialogoConfirmar
        abierto={Boolean(aEliminar)}
        titulo="Eliminar movimiento"
        mensaje={
          aEliminar
            ? `Se eliminará "${aEliminar.descripcion || aEliminar.categoria}" por S/ ${aEliminar.monto.toFixed(2)}. Esta acción no se puede deshacer.`
            : ''
        }
        onConfirmar={confirmarEliminar}
        onCancelar={() => setAEliminar(null)}
      />
    </div>
  );
}
