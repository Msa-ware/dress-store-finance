// ---------------------------------------------------------------------------
// Constantes del dominio del negocio
// ---------------------------------------------------------------------------
// Centralizar aquí los valores permitidos facilita escalar: si mañana se abre
// una "Tienda 3" o se agrega una categoría, solo se cambia este archivo.
// ---------------------------------------------------------------------------

/**
 * Tiendas físicas del negocio, más un "cajón" aparte para gastos personales
 * (no es una tienda real, pero se filtra/reporta igual que una más).
 */
export const TIENDAS = ['Ensueno de Quinceanera', 'Valerys Dreams', 'Gastos Personales'];

/** Opciones del selector de tienda en la cabecera (incluye "Ambas"). */
export const OPCIONES_TIENDA = ['Ambas', ...TIENDAS];

/** Tipos de movimiento. */
export const TIPOS = ['Ingreso', 'Egreso'];

/** Periodos disponibles para filtrar los dashboards. */
export const PERIODOS = ['Día', 'Semana', 'Mes', 'Año'];

/**
 * Todas las categorías posibles.
 * Nota: "Alquiler" (a secas) ya no se ofrece para registrar — se reemplazó por
 * "Alquiler Estreno" / "Alquiler Vitrina" — pero se mantiene reconocida en
 * src/theme/categorias.js para que los movimientos antiguos sigan viéndose bien.
 */
export const CATEGORIAS = [
  'Alquiler Estreno',
  'Alquiler Vitrina',
  'Venta',
  'Ajustes/Costura',
  'Mantenimiento/Tintorería',
  'Servicios',
  'Trabajadora',
  'Motorizado',
  'Comida',
  'Otros',
];

/**
 * Categorías sugeridas según el tipo de movimiento.
 * Se usa en el formulario de registro para mostrar solo lo relevante.
 */
export const CATEGORIAS_POR_TIPO = {
  Ingreso: ['Alquiler Estreno', 'Alquiler Vitrina', 'Venta', 'Otros'],
  Egreso: [
    'Ajustes/Costura',
    'Mantenimiento/Tintorería',
    'Servicios',
    'Motorizado',
    'Comida',
    'Trabajadora',
    'Otros',
  ],
};

/** Categoría de egreso especial: pago a una trabajadora (sueldo + comisión). */
export const CATEGORIA_TRABAJADORA = 'Trabajadora';

/**
 * Métodos de pago para identificar cómo se cobró/pagó un movimiento
 * (ej. un abono de contrato en efectivo, por Yape, etc.).
 */
export const METODOS_PAGO = ['Efectivo', 'BCP', 'Yape', 'Plin', 'Otros'];

/** Clave usada para guardar los datos en el navegador (localStorage). */
export const CLAVE_ALMACENAMIENTO = 'xv_transacciones_v1';

/** Identificadores de las pestañas principales de la app. */
export const PESTANAS = {
  INGRESOS: 'ingresos',
  EGRESOS: 'egresos',
  BALANCE: 'balance',
  ADMIN: 'admin',
};
