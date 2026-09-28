// ---------------------------------------------------------------------------
// Cliente de Supabase
// ---------------------------------------------------------------------------
// Lee las credenciales de las variables de entorno de Vite (archivo .env o
// panel de la plataforma de despliegue). Si NO están configuradas, la app
// sigue funcionando con almacenamiento local del navegador.
// ---------------------------------------------------------------------------
import { createClient } from '@supabase/supabase-js';

/**
 * Limpia errores típicos al pegar valores en el .env:
 *  - espacios / saltos de línea alrededor
 *  - comillas al inicio/fin  ("https://..."  ->  https://...)
 *  - una o varias barras "/" al final de la URL (causan "Invalid path...")
 */
function limpiar(valor) {
  if (typeof valor !== 'string') return valor;
  return valor.trim().replace(/^['"]|['"]$/g, '').replace(/\/+$/, '');
}

const url = limpiar(import.meta.env.VITE_SUPABASE_URL);
const anonKey = limpiar(import.meta.env.VITE_SUPABASE_ANON_KEY);

/** true cuando hay credenciales de Supabase disponibles. */
export const haySupabase = Boolean(url && anonKey);

// Aviso en desarrollo para verificar a qué proyecto se está conectando.
if (import.meta.env.DEV) {
  if (haySupabase) {
    // La URL del proyecto no es secreta; ayuda a detectar errores de copiado.
    console.info('[datos] Supabase conectado a:', url);
  } else {
    console.info('[datos] Modo local (sin credenciales de Supabase).');
  }
}

/** Instancia del cliente (o null si todavía no se configuró Supabase). */
export const supabase = haySupabase ? createClient(url, anonKey) : null;
