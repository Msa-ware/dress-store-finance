// Diálogo de confirmación para acciones destructivas (ej. eliminar registro).
import Modal from './Modal';
import Boton from './Boton';

export default function DialogoConfirmar({
  abierto,
  titulo = '¿Confirmar?',
  mensaje,
  textoConfirmar = 'Eliminar',
  onConfirmar,
  onCancelar,
}) {
  return (
    <Modal abierto={abierto} onCerrar={onCancelar} titulo={titulo}>
      <p className="text-sm text-slate-600">{mensaje}</p>
      <div className="mt-5 flex gap-3">
        <Boton variante="secundario" onClick={onCancelar} className="flex-1">
          Cancelar
        </Boton>
        <Boton variante="peligro" onClick={onConfirmar} className="flex-1">
          {textoConfirmar}
        </Boton>
      </div>
    </Modal>
  );
}
