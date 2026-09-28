// ---------------------------------------------------------------------------
// Datos de ejemplo (semilla)
// ---------------------------------------------------------------------------
// Se cargan la primera vez que se abre la app para que los dashboards no
// aparezcan vacíos. Las fechas se generan relativas a "hoy" para que siempre
// caigan dentro de los periodos Día / Semana / Mes.
// ---------------------------------------------------------------------------
import { TIENDAS } from '../config/constants';

/** Devuelve una fecha ISO de hace `dias` días, a una hora concreta. */
function hace(dias, hora = 12, minuto = 0) {
  const d = new Date();
  d.setDate(d.getDate() - dias);
  d.setHours(hora, minuto, 0, 0);
  return d.toISOString();
}

/** Genera un id único (con respaldo si el navegador no soporta randomUUID). */
export function nuevoId() {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) return crypto.randomUUID();
  return `id_${Date.now()}_${Math.random().toString(16).slice(2)}`;
}

/**
 * Lista de transacciones de ejemplo. Cada objeto sigue el modelo:
 * { id, fecha, tipo, categoria, monto, tienda, descripcion }
 */
export const TRANSACCIONES_SEMILLA = [
  // ---- Hoy ----
  {
    id: nuevoId(),
    fecha: hace(0, 10, 15),
    tipo: 'Ingreso',
    categoria: 'Alquiler Estreno',
    monto: 320,
    tienda: TIENDAS[0],
    descripcion: 'Vestido rosa palo + accesorios',
    contrato: '000041',
    abono: 1,
    metodoPago: 'Efectivo',
  },
  {
    id: nuevoId(),
    fecha: hace(0, 13, 30),
    tipo: 'Ingreso',
    categoria: 'Venta',
    monto: 780,
    tienda: TIENDAS[1],
    descripcion: 'Vestido lila con pedrería',
    contrato: '000038',
    abono: 2,
    cancelado: true,
    metodoPago: 'Yape',
  },
  {
    id: nuevoId(),
    fecha: hace(0, 16, 5),
    tipo: 'Egreso',
    categoria: 'Servicios',
    monto: 95,
    tienda: TIENDAS[0],
    descripcion: 'Recibo de luz',
  },
  {
    id: nuevoId(),
    fecha: hace(0, 18, 0),
    tipo: 'Egreso',
    categoria: 'Trabajadora',
    monto: 500,
    tienda: TIENDAS[0],
    descripcion: '',
    trabajador: 'María Pérez',
    sueldo: 400,
    comision: 100,
  },

  // ---- Ayer ----
  {
    id: nuevoId(),
    fecha: hace(1, 11, 0),
    tipo: 'Ingreso',
    categoria: 'Alquiler Vitrina',
    monto: 290,
    tienda: TIENDAS[1],
    descripcion: 'Alquiler vestido fucsia talla M',
  },
  {
    id: nuevoId(),
    fecha: hace(1, 15, 45),
    tipo: 'Egreso',
    categoria: 'Ajustes/Costura',
    monto: 60,
    tienda: TIENDAS[1],
    descripcion: 'Pago a modista por 3 arreglos',
  },
  {
    id: nuevoId(),
    fecha: hace(1, 18, 20),
    tipo: 'Ingreso',
    categoria: 'Otros',
    monto: 45,
    tienda: TIENDAS[0],
    descripcion: 'Venta de tiara y guantes',
  },

  // ---- Esta semana ----
  {
    id: nuevoId(),
    fecha: hace(3, 12, 10),
    tipo: 'Ingreso',
    categoria: 'Alquiler Estreno',
    monto: 350,
    tienda: TIENDAS[0],
    descripcion: 'Alquiler vestido dorado + corona',
  },
  {
    id: nuevoId(),
    fecha: hace(3, 17, 0),
    tipo: 'Egreso',
    categoria: 'Mantenimiento/Tintorería',
    monto: 120,
    tienda: TIENDAS[0],
    descripcion: 'Tintorería 8 vestidos',
  },
  {
    id: nuevoId(),
    fecha: hace(4, 10, 30),
    tipo: 'Ingreso',
    categoria: 'Venta',
    monto: 690,
    tienda: TIENDAS[1],
    descripcion: 'Venta vestido rosa cuarzo',
  },
  {
    id: nuevoId(),
    fecha: hace(5, 9, 50),
    tipo: 'Egreso',
    categoria: 'Servicios',
    monto: 140,
    tienda: TIENDAS[1],
    descripcion: 'Internet + teléfono',
  },
  {
    id: nuevoId(),
    fecha: hace(5, 14, 15),
    tipo: 'Ingreso',
    categoria: 'Alquiler Vitrina',
    monto: 300,
    tienda: TIENDAS[1],
    descripcion: 'Alquiler vestido turquesa',
  },
  {
    id: nuevoId(),
    fecha: hace(6, 16, 40),
    tipo: 'Egreso',
    categoria: 'Otros',
    monto: 35,
    tienda: TIENDAS[0],
    descripcion: 'Bolsas y ganchos de ropa',
  },

  // ---- Semanas anteriores del mes ----
  {
    id: nuevoId(),
    fecha: hace(9, 11, 20),
    tipo: 'Ingreso',
    categoria: 'Alquiler Estreno',
    monto: 330,
    tienda: TIENDAS[0],
    descripcion: 'Alquiler vestido coral',
  },
  {
    id: nuevoId(),
    fecha: hace(10, 13, 0),
    tipo: 'Ingreso',
    categoria: 'Venta',
    monto: 850,
    tienda: TIENDAS[0],
    descripcion: 'Venta vestido premium con cola',
  },
  {
    id: nuevoId(),
    fecha: hace(11, 15, 30),
    tipo: 'Egreso',
    categoria: 'Ajustes/Costura',
    monto: 90,
    tienda: TIENDAS[0],
    descripcion: 'Bordado y entallado',
  },
  {
    id: nuevoId(),
    fecha: hace(13, 10, 0),
    tipo: 'Egreso',
    categoria: 'Servicios',
    monto: 110,
    tienda: TIENDAS[1],
    descripcion: 'Recibo de luz',
  },
  {
    id: nuevoId(),
    fecha: hace(14, 12, 45),
    tipo: 'Ingreso',
    categoria: 'Alquiler Vitrina',
    monto: 310,
    tienda: TIENDAS[1],
    descripcion: 'Alquiler vestido menta',
  },
  {
    id: nuevoId(),
    fecha: hace(16, 17, 10),
    tipo: 'Ingreso',
    categoria: 'Alquiler Estreno',
    monto: 340,
    tienda: TIENDAS[0],
    descripcion: 'Alquiler vestido vino + estola',
  },
  {
    id: nuevoId(),
    fecha: hace(18, 9, 30),
    tipo: 'Egreso',
    categoria: 'Mantenimiento/Tintorería',
    monto: 160,
    tienda: TIENDAS[1],
    descripcion: 'Lavado en seco lote mensual',
  },
  {
    id: nuevoId(),
    fecha: hace(20, 14, 0),
    tipo: 'Ingreso',
    categoria: 'Venta',
    monto: 720,
    tienda: TIENDAS[1],
    descripcion: 'Venta vestido azul noche',
  },
  {
    id: nuevoId(),
    fecha: hace(22, 16, 25),
    tipo: 'Egreso',
    categoria: 'Otros',
    monto: 50,
    tienda: TIENDAS[0],
    descripcion: 'Artículos de limpieza',
  },
  {
    id: nuevoId(),
    fecha: hace(25, 11, 15),
    tipo: 'Ingreso',
    categoria: 'Alquiler Vitrina',
    monto: 360,
    tienda: TIENDAS[0],
    descripcion: 'Alquiler vestido blanco perla',
  },
];
