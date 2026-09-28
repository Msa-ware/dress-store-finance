// ---------------------------------------------------------------------------
// Formulario para crear o editar un movimiento.
// Sirve para ambos casos: si recibe `inicial`, precarga los campos (editar).
// ---------------------------------------------------------------------------
import { useMemo, useState } from 'react';
import Boton from '../ui/Boton';
import ControlSegmentado from '../ui/ControlSegmentado';
import {
  CATEGORIA_TRABAJADORA,
  CATEGORIAS_POR_TIPO,
  METODOS_PAGO,
  TIENDAS,
  TIPOS,
} from '../../config/constants';
import { ahoraParaInput } from '../../utils/fechas';
import { formatearMoneda } from '../../utils/formato';

/** Estado inicial del formulario a partir de una transacción (o vacío). */
function estadoDesde(inicial) {
  if (inicial) {
    return {
      tipo: inicial.tipo,
      monto: String(inicial.monto),
      categoria: inicial.categoria,
      tienda: inicial.tienda,
      fecha: ahoraParaInput(new Date(inicial.fecha)),
      descripcion: inicial.descripcion ?? '',
      contrato: inicial.contrato ?? '',
      abono: inicial.abono != null ? String(inicial.abono) : '',
      cancelado: Boolean(inicial.cancelado),
      metodoPago: inicial.metodoPago ?? '',
      trabajador: inicial.trabajador ?? '',
      sueldo: inicial.sueldo != null ? String(inicial.sueldo) : '',
      comision: inicial.comision != null ? String(inicial.comision) : '',
    };
  }
  return {
    tipo: 'Ingreso',
    monto: '',
    categoria: CATEGORIAS_POR_TIPO.Ingreso[0],
    tienda: TIENDAS[0],
    fecha: ahoraParaInput(),
    descripcion: '',
    contrato: '',
    abono: '',
    cancelado: false,
    metodoPago: '',
    trabajador: '',
    sueldo: '',
    comision: '',
  };
}

export default function FormularioMovimiento({ inicial, onGuardar, onCancelar }) {
  const [form, setForm] = useState(() => estadoDesde(inicial));
  const [errores, setErrores] = useState({});
  const [enviando, setEnviando] = useState(false);
  const [errorEnvio, setErrorEnvio] = useState('');

  // Categorías que se muestran según el tipo elegido.
  const categoriasDisponibles = useMemo(
    () => CATEGORIAS_POR_TIPO[form.tipo],
    [form.tipo],
  );

  // El contrato y el N° de abono solo aplican a dinero que entra (un cliente
  // pagando un contrato de alquiler/venta), no a gastos.
  const esAbonoDeContrato = form.tipo === 'Ingreso';

  // "Trabajadora": el monto no se escribe directo, se arma solo (Sueldo + Comisión).
  const esPagoTrabajadora = form.categoria === CATEGORIA_TRABAJADORA;
  const montoCalculado = (Number(form.sueldo) || 0) + (Number(form.comision) || 0);

  /** Actualiza un campo del formulario. */
  const set = (campo, valor) => setForm((f) => ({ ...f, [campo]: valor }));

  /** Limpia los campos que no aplican a la categoría final dada. */
  const limpiarSegunCategoria = (f, categoria) => ({
    ...f,
    categoria,
    trabajador: categoria === CATEGORIA_TRABAJADORA ? f.trabajador : '',
    sueldo: categoria === CATEGORIA_TRABAJADORA ? f.sueldo : '',
    comision: categoria === CATEGORIA_TRABAJADORA ? f.comision : '',
  });

  /** Al cambiar el tipo, asegura que la categoría siga siendo válida. */
  const cambiarTipo = (tipo) => {
    setForm((f) => {
      const categoriaValida = CATEGORIAS_POR_TIPO[tipo].includes(f.categoria)
        ? f.categoria
        : CATEGORIAS_POR_TIPO[tipo][0];
      return {
        ...limpiarSegunCategoria(f, categoriaValida),
        tipo,
        // Si pasa a Egreso, contrato/abono/cancelado no tienen sentido.
        contrato: tipo === 'Egreso' ? '' : f.contrato,
        abono: tipo === 'Egreso' ? '' : f.abono,
        cancelado: tipo === 'Egreso' ? false : f.cancelado,
      };
    });
  };

  /** Al cambiar la categoría, limpia los campos de trabajadora si ya no aplica. */
  const cambiarCategoria = (categoria) => {
    setForm((f) => limpiarSegunCategoria(f, categoria));
  };

  /** Validación simple. */
  const validar = () => {
    const e = {};
    if (esPagoTrabajadora) {
      if (montoCalculado <= 0) {
        e.monto = 'Ingresa el sueldo y/o la comisión';
      }
    } else {
      const montoNum = Number(form.monto);
      if (!form.monto || Number.isNaN(montoNum) || montoNum <= 0) {
        e.monto = 'Ingresa un monto mayor a 0';
      }
    }
    if (!form.fecha) e.fecha = 'Elige una fecha';
    setErrores(e);
    return Object.keys(e).length === 0;
  };

  const enviar = async (ev) => {
    ev.preventDefault();
    if (!validar()) return;
    setEnviando(true);
    setErrorEnvio('');
    try {
      await onGuardar({
        tipo: form.tipo,
        monto: esPagoTrabajadora ? montoCalculado : Number(form.monto),
        categoria: form.categoria,
        tienda: form.tienda,
        fecha: new Date(form.fecha).toISOString(),
        descripcion: form.descripcion.trim(),
        contrato: form.contrato.trim() || null,
        abono: form.abono ? Number(form.abono) : null,
        cancelado: esAbonoDeContrato ? Boolean(form.cancelado) : false,
        metodoPago: form.metodoPago || null,
        trabajador: esPagoTrabajadora ? form.trabajador.trim() || null : null,
        sueldo: esPagoTrabajadora && form.sueldo ? Number(form.sueldo) : null,
        comision: esPagoTrabajadora && form.comision ? Number(form.comision) : null,
      });
      // Si onGuardar no lanzó error, todo salió bien (el que llama cierra el modal).
    } catch (err) {
      // Antes este error se perdía en silencio: el modal se quedaba igual sin
      // avisar nada. Ahora se muestra para poder diagnosticar (ej. errores de
      // Supabase / RLS / conexión).
      console.error('Error al guardar movimiento:', err);
      setErrorEnvio(err?.message || 'No se pudo guardar el movimiento. Intenta de nuevo.');
    } finally {
      setEnviando(false);
    }
  };

  return (
    <form onSubmit={enviar} className="space-y-4">
      {/* Tipo */}
      <Campo etiqueta="Tipo de movimiento">
        <ControlSegmentado
          opciones={TIPOS}
          valor={form.tipo}
          onCambiar={cambiarTipo}
          className="w-full"
        />
      </Campo>

      {/* Categoría */}
      <Campo etiqueta="Categoría">
        <Select value={form.categoria} onChange={(e) => cambiarCategoria(e.target.value)}>
          {categoriasDisponibles.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </Select>
      </Campo>

      {/* Tienda */}
      <Campo etiqueta="Tienda">
        <Select value={form.tienda} onChange={(e) => set('tienda', e.target.value)}>
          {TIENDAS.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </Select>
      </Campo>

      {/* Monto: normal, o desglose Sueldo + Comisión si es pago a trabajadora */}
      {esPagoTrabajadora ? (
        <>
          <Campo etiqueta="Nombre de la trabajadora (opcional)">
            <input
              type="text"
              value={form.trabajador}
              onChange={(e) => set('trabajador', e.target.value)}
              placeholder="Ej. María Pérez"
              className="w-full rounded-2xl bg-white py-2.5 px-3 text-sm text-slate-800 ring-1 ring-marca-200 focus:outline-none focus:ring-2 focus:ring-marca-400"
            />
          </Campo>

          <div className="grid grid-cols-2 gap-3">
            <Campo etiqueta="Sueldo (S/)">
              <input
                type="number"
                inputMode="decimal"
                step="0.01"
                min="0"
                value={form.sueldo}
                onChange={(e) => set('sueldo', e.target.value)}
                placeholder="0.00"
                className="w-full rounded-2xl bg-white py-2.5 px-3 text-sm text-slate-800 ring-1 ring-marca-200 focus:outline-none focus:ring-2 focus:ring-marca-400"
              />
            </Campo>
            <Campo etiqueta="Comisión (S/)">
              <input
                type="number"
                inputMode="decimal"
                step="0.01"
                min="0"
                value={form.comision}
                onChange={(e) => set('comision', e.target.value)}
                placeholder="0.00"
                className="w-full rounded-2xl bg-white py-2.5 px-3 text-sm text-slate-800 ring-1 ring-marca-200 focus:outline-none focus:ring-2 focus:ring-marca-400"
              />
            </Campo>
          </div>

          <div className="flex items-center justify-between rounded-2xl bg-marca-50 px-4 py-2.5">
            <span className="text-xs font-semibold text-marca-700">Total del egreso</span>
            <span className="nums text-sm font-extrabold text-marca-700">
              {formatearMoneda(montoCalculado)}
            </span>
          </div>
          {errores.monto && (
            <p className="text-xs font-medium text-rose-600">{errores.monto}</p>
          )}
        </>
      ) : (
        <Campo etiqueta="Monto (S/)" error={errores.monto}>
          <div className="relative">
            <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sm font-semibold text-slate-400">
              S/
            </span>
            <input
              type="number"
              inputMode="decimal"
              step="0.01"
              min="0"
              value={form.monto}
              onChange={(e) => set('monto', e.target.value)}
              placeholder="0.00"
              className="w-full rounded-2xl bg-white py-2.5 pl-10 pr-3 text-sm text-slate-800 ring-1 ring-marca-200 focus:outline-none focus:ring-2 focus:ring-marca-400"
            />
          </div>
        </Campo>
      )}

      {/* Contrato + N° de abono: solo para dinero que entra (pagos de clientes) */}
      {esAbonoDeContrato && (
        <div className="grid grid-cols-2 gap-3">
          <Campo etiqueta="N° de contrato (opcional)">
            <input
              type="text"
              value={form.contrato}
              onChange={(e) => set('contrato', e.target.value)}
              placeholder="Ej. 000041"
              className="w-full rounded-2xl bg-white py-2.5 px-3 text-sm text-slate-800 ring-1 ring-marca-200 focus:outline-none focus:ring-2 focus:ring-marca-400"
            />
          </Campo>
          <Campo etiqueta="N° de abono (opcional)">
            <input
              type="number"
              inputMode="numeric"
              min="1"
              step="1"
              value={form.abono}
              onChange={(e) => set('abono', e.target.value)}
              placeholder="Ej. 2"
              className="w-full rounded-2xl bg-white py-2.5 px-3 text-sm text-slate-800 ring-1 ring-marca-200 focus:outline-none focus:ring-2 focus:ring-marca-400"
            />
          </Campo>
        </div>
      )}

      {/* Marca el contrato como pagado al 100% (aplica a todos sus abonos) */}
      {esAbonoDeContrato && (
        <label className="flex cursor-pointer items-center gap-2.5 rounded-2xl bg-white px-3.5 py-2.5 ring-1 ring-marca-200">
          <input
            type="checkbox"
            checked={form.cancelado}
            onChange={(e) => set('cancelado', e.target.checked)}
            className="h-4 w-4 rounded border-marca-300 text-marca-600 focus:ring-marca-400"
          />
          <span className="text-sm font-medium text-slate-700">
            Contrato cancelado{' '}
            <span className="font-normal text-slate-400">(pagado al 100%)</span>
          </span>
        </label>
      )}

      {/* Método de pago */}
      <Campo etiqueta="Método de pago (opcional)">
        <Select value={form.metodoPago} onChange={(e) => set('metodoPago', e.target.value)}>
          <option value="">Sin especificar</option>
          {METODOS_PAGO.map((m) => (
            <option key={m} value={m}>
              {m}
            </option>
          ))}
        </Select>
      </Campo>

      {/* Fecha y hora */}
      <Campo etiqueta="Fecha y hora" error={errores.fecha}>
        <input
          type="datetime-local"
          value={form.fecha}
          onChange={(e) => set('fecha', e.target.value)}
          className="w-full rounded-2xl bg-white py-2.5 px-3 text-sm text-slate-800 ring-1 ring-marca-200 focus:outline-none focus:ring-2 focus:ring-marca-400"
        />
      </Campo>

      {/* Descripción */}
      <Campo etiqueta="Descripción (opcional)">
        <textarea
          rows={2}
          value={form.descripcion}
          onChange={(e) => set('descripcion', e.target.value)}
          placeholder="Ej. Vestido fucsia con pedrería"
          className="w-full resize-none rounded-2xl bg-white py-2.5 px-3 text-sm text-slate-800 ring-1 ring-marca-200 focus:outline-none focus:ring-2 focus:ring-marca-400"
        />
      </Campo>

      {/* Error al guardar (ej. problema de conexión con la base de datos) */}
      {errorEnvio && (
        <p className="rounded-2xl bg-rose-50 px-3 py-2 text-xs font-medium text-rose-600">
          {errorEnvio}
        </p>
      )}

      {/* Acciones */}
      <div className="flex gap-3 pt-1">
        {onCancelar && (
          <Boton variante="secundario" onClick={onCancelar} className="flex-1">
            Cancelar
          </Boton>
        )}
        <Boton type="submit" disabled={enviando} className="flex-1">
          {enviando ? 'Guardando…' : inicial ? 'Guardar cambios' : 'Registrar'}
        </Boton>
      </div>
    </form>
  );
}

/* --------------------------- Subcomponentes UI --------------------------- */

function Campo({ etiqueta, error, children }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-semibold text-slate-500">{etiqueta}</span>
      {children}
      {error && <span className="mt-1 block text-xs font-medium text-rose-600">{error}</span>}
    </label>
  );
}

function Select({ children, ...props }) {
  return (
    <div className="relative">
      <select
        {...props}
        className="w-full appearance-none rounded-2xl bg-white py-2.5 pl-3 pr-9 text-sm text-slate-800 ring-1 ring-marca-200 focus:outline-none focus:ring-2 focus:ring-marca-400"
      >
        {children}
      </select>
      <svg
        className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-marca-400"
        viewBox="0 0 20 20"
        fill="currentColor"
      >
        <path
          fillRule="evenodd"
          d="M5.23 7.21a.75.75 0 011.06.02L10 10.94l3.71-3.71a.75.75 0 111.06 1.06l-4.24 4.24a.75.75 0 01-1.06 0L5.21 8.29a.75.75 0 01.02-1.08z"
          clipRule="evenodd"
        />
      </svg>
    </div>
  );
}
