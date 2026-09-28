// ---------------------------------------------------------------------------
// Repositorio: almacenamiento local del navegador (localStorage)
// ---------------------------------------------------------------------------
// Implementa el "contrato" que espera la app. Para escalar a un backend real
// (Supabase, API propia), basta con crear otro archivo que exponga las mismas
// funciones y cambiarlo en ./index.js. El resto de la app no se entera.
//
// Contrato:
//   listar()                -> Promise<Transaccion[]>
//   crear(datos)            -> Promise<Transaccion>
//   actualizar(id, datos)   -> Promise<Transaccion>
//   eliminar(id)            -> Promise<void>
//   reiniciarConSemilla()   -> Promise<Transaccion[]>
// ---------------------------------------------------------------------------
import { CLAVE_ALMACENAMIENTO } from '../../config/constants';
import { TRANSACCIONES_SEMILLA, nuevoId } from '../seedData';

/** Lee y parsea el arreglo crudo desde localStorage. */
function leerCrudo() {
  try {
    const texto = localStorage.getItem(CLAVE_ALMACENAMIENTO);
    if (!texto) return null;
    const datos = JSON.parse(texto);
    return Array.isArray(datos) ? datos : null;
  } catch {
    return null;
  }
}

/** Guarda el arreglo completo en localStorage. */
function escribirCrudo(transacciones) {
  localStorage.setItem(CLAVE_ALMACENAMIENTO, JSON.stringify(transacciones));
}

/** Convierte a número o null (para campos opcionales tipo sueldo/comisión/abono). */
function numeroOpcional(valor) {
  return valor !== null && valor !== undefined && valor !== '' ? Number(valor) : null;
}

/** Normaliza un registro entrante (tipos correctos, id, valores por defecto). */
function normalizarTransaccion(datos) {
  const contrato = (datos.contrato ?? '').toString().trim();
  const trabajador = (datos.trabajador ?? '').toString().trim();
  return {
    id: datos.id ?? nuevoId(),
    fecha: datos.fecha ?? new Date().toISOString(),
    tipo: datos.tipo,
    categoria: datos.categoria,
    monto: Number(datos.monto) || 0,
    tienda: datos.tienda,
    descripcion: (datos.descripcion ?? '').trim(),
    // N° de contrato y N° de abono: para pagos parciales de un cliente
    // (ej. "Contrato 000041", "Abono 2"). Método de pago: Efectivo/BCP/Yape/Plin/Otros.
    contrato: contrato || null,
    abono: numeroOpcional(datos.abono),
    // Contrato pagado al 100% (se marca en el abono que lo completa).
    cancelado: Boolean(datos.cancelado),
    metodoPago: datos.metodoPago || null,
    // Pago a trabajadora (categoría "Trabajadora"): nombre + desglose sueldo/comisión.
    trabajador: trabajador || null,
    sueldo: numeroOpcional(datos.sueldo),
    comision: numeroOpcional(datos.comision),
  };
}

export const localStorageRepo = {
  /** Devuelve todas las transacciones. Siembra datos de ejemplo la 1.ª vez. */
  async listar() {
    let datos = leerCrudo();
    if (datos === null) {
      datos = TRANSACCIONES_SEMILLA;
      escribirCrudo(datos);
    }
    return datos;
  },

  /** Crea una transacción nueva y la devuelve ya normalizada. */
  async crear(datos) {
    const registro = normalizarTransaccion(datos);
    const actuales = (await this.listar()).slice();
    actuales.push(registro);
    escribirCrudo(actuales);
    return registro;
  },

  /** Actualiza una transacción existente por id. */
  async actualizar(id, datos) {
    const actuales = (await this.listar()).slice();
    const indice = actuales.findIndex((t) => t.id === id);
    if (indice === -1) throw new Error(`No existe la transacción ${id}`);
    const actualizado = normalizarTransaccion({ ...actuales[indice], ...datos, id });
    actuales[indice] = actualizado;
    escribirCrudo(actuales);
    return actualizado;
  },

  /** Elimina una transacción por id. */
  async eliminar(id) {
    const actuales = (await this.listar()).filter((t) => t.id !== id);
    escribirCrudo(actuales);
  },

  /** Borra todo y vuelve a cargar los datos de ejemplo. */
  async reiniciarConSemilla() {
    const semilla = TRANSACCIONES_SEMILLA.map((t) => ({ ...t }));
    escribirCrudo(semilla);
    return semilla;
  },
};
