// ---------------------------------------------------------------------------
// Repositorio: Supabase (base de datos en la nube)
// ---------------------------------------------------------------------------
// Se activa automáticamente cuando existen VITE_SUPABASE_URL y
// VITE_SUPABASE_ANON_KEY (ver ./index.js y ./supabaseClient.js).
//
// Requiere una tabla `transacciones` con estas columnas (SQL en el README):
//   id uuid pk default gen_random_uuid()
//   fecha timestamptz
//   tipo text            ('Ingreso' | 'Egreso')
//   categoria text
//   monto numeric
//   tienda text
//   descripcion text
//   contrato text        (N° de contrato del cliente, opcional)
//   abono integer        (N° de abono/pago parcial, opcional)
//   cancelado boolean    (contrato pagado al 100%, default false)
//   metodo_pago text     (Efectivo/BCP/Yape/Plin/Otros, opcional)
//   trabajador text      (nombre, solo categoría "Trabajadora")
//   sueldo numeric       (solo categoría "Trabajadora")
//   comision numeric     (solo categoría "Trabajadora")
//
// Expone el MISMO contrato que localStorageRepo, así que el resto de la app
// no cambia:
//   listar() · crear(datos) · actualizar(id, datos) · eliminar(id) · reiniciarConSemilla()
// ---------------------------------------------------------------------------
import { supabase } from './supabaseClient';
import { TRANSACCIONES_SEMILLA } from '../seedData';

const TABLA = 'transacciones';

/** Convierte una fila de la BD al tipo que usa la app (monto siempre número). */
function desdeFila(fila) {
  return {
    id: fila.id,
    fecha: fila.fecha,
    tipo: fila.tipo,
    categoria: fila.categoria,
    monto: Number(fila.monto) || 0,
    tienda: fila.tienda,
    descripcion: fila.descripcion ?? '',
    contrato: fila.contrato ?? null,
    abono: fila.abono ?? null,
    cancelado: Boolean(fila.cancelado),
    // La columna en la BD es "metodo_pago" (snake_case); en la app se usa metodoPago.
    metodoPago: fila.metodo_pago ?? null,
    trabajador: fila.trabajador ?? null,
    sueldo: fila.sueldo ?? null,
    comision: fila.comision ?? null,
  };
}

/** Prepara los datos que se envían a la BD (sin id: lo genera Postgres). */
function haciaFila(datos) {
  return {
    fecha: datos.fecha ?? new Date().toISOString(),
    tipo: datos.tipo,
    categoria: datos.categoria,
    monto: Number(datos.monto) || 0,
    tienda: datos.tienda,
    descripcion: (datos.descripcion ?? '').trim(),
    contrato: datos.contrato || null,
    abono: datos.abono ?? null,
    cancelado: Boolean(datos.cancelado),
    metodo_pago: datos.metodoPago || null,
    trabajador: datos.trabajador || null,
    sueldo: datos.sueldo ?? null,
    comision: datos.comision ?? null,
  };
}

export const supabaseRepo = {
  /** Devuelve todas las transacciones ordenadas de más reciente a más antigua. */
  async listar() {
    const { data, error } = await supabase
      .from(TABLA)
      .select('*')
      .order('fecha', { ascending: false });
    if (error) throw error;
    return (data ?? []).map(desdeFila);
  },

  /** Inserta una transacción y devuelve la fila creada. */
  async crear(datos) {
    const { data, error } = await supabase
      .from(TABLA)
      .insert(haciaFila(datos))
      .select()
      .single();
    if (error) throw error;
    return desdeFila(data);
  },

  /** Actualiza una transacción existente por id. */
  async actualizar(id, datos) {
    const { data, error } = await supabase
      .from(TABLA)
      .update(haciaFila(datos))
      .eq('id', id)
      .select()
      .single();
    if (error) throw error;
    return desdeFila(data);
  },

  /** Elimina una transacción por id. */
  async eliminar(id) {
    const { error } = await supabase.from(TABLA).delete().eq('id', id);
    if (error) throw error;
  },

  /**
   * Borra TODO y vuelve a cargar los datos de ejemplo.
   * Úsalo solo para pruebas; en producción normalmente no se necesita.
   */
  async reiniciarConSemilla() {
    // .neq con un id imposible => borra todas las filas
    const { error: errorBorrado } = await supabase
      .from(TABLA)
      .delete()
      .neq('id', '00000000-0000-0000-0000-000000000000');
    if (errorBorrado) throw errorBorrado;

    const filas = TRANSACCIONES_SEMILLA.map((t) => haciaFila(t));
    const { data, error } = await supabase.from(TABLA).insert(filas).select();
    if (error) throw error;
    return (data ?? []).map(desdeFila);
  },
};
