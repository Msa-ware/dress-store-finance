// ---------------------------------------------------------------------------
// Selector de repositorio (capa de datos)
// ---------------------------------------------------------------------------
// Elige automáticamente el backend:
//   - Si hay credenciales de Supabase  -> base de datos en la nube (compartida)
//   - Si no                            -> almacenamiento local del navegador
//
// No hace falta tocar este archivo: basta con definir (o no) las variables
// VITE_SUPABASE_URL y VITE_SUPABASE_ANON_KEY.
// ---------------------------------------------------------------------------
import { localStorageRepo } from './localStorageRepo';
import { supabaseRepo } from './supabaseRepo';
import { haySupabase } from './supabaseClient';

/** Repositorio activo que usa toda la aplicación. */
export const repositorio = haySupabase ? supabaseRepo : localStorageRepo;

/** Modo de datos actual: 'nube' | 'local' (útil para mostrarlo en la UI). */
export const modoDatos = haySupabase ? 'nube' : 'local';
