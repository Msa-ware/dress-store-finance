// ---------------------------------------------------------------------------
// Contexto global de transacciones (estado + operaciones CRUD)
// ---------------------------------------------------------------------------
// Cualquier componente puede leer la lista y crear / editar / borrar registros
// con el hook `useTransacciones()`. La persistencia se delega al repositorio.
// ---------------------------------------------------------------------------
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { repositorio } from '../data/repository';

const TransaccionesContext = createContext(null);

export function TransaccionesProvider({ children }) {
  const [transacciones, setTransacciones] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  // Carga inicial desde el repositorio.
  useEffect(() => {
    let activo = true;
    repositorio
      .listar()
      .then((datos) => {
        if (activo) setTransacciones(datos);
      })
      .catch((e) => activo && setError(e))
      .finally(() => activo && setCargando(false));
    return () => {
      activo = false;
    };
  }, []);

  const crearTransaccion = useCallback(async (datos) => {
    const creada = await repositorio.crear(datos);
    setTransacciones((prev) => [...prev, creada]);
    return creada;
  }, []);

  const actualizarTransaccion = useCallback(async (id, datos) => {
    const actualizada = await repositorio.actualizar(id, datos);
    setTransacciones((prev) => prev.map((t) => (t.id === id ? actualizada : t)));
    return actualizada;
  }, []);

  const eliminarTransaccion = useCallback(async (id) => {
    await repositorio.eliminar(id);
    setTransacciones((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const reiniciarDatos = useCallback(async () => {
    const semilla = await repositorio.reiniciarConSemilla();
    setTransacciones(semilla);
  }, []);

  const valor = useMemo(
    () => ({
      transacciones,
      cargando,
      error,
      crearTransaccion,
      actualizarTransaccion,
      eliminarTransaccion,
      reiniciarDatos,
    }),
    [
      transacciones,
      cargando,
      error,
      crearTransaccion,
      actualizarTransaccion,
      eliminarTransaccion,
      reiniciarDatos,
    ],
  );

  return (
    <TransaccionesContext.Provider value={valor}>{children}</TransaccionesContext.Provider>
  );
}

/** Hook de acceso al contexto de transacciones. */
export function useTransacciones() {
  const ctx = useContext(TransaccionesContext);
  if (!ctx) {
    throw new Error('useTransacciones debe usarse dentro de <TransaccionesProvider>');
  }
  return ctx;
}
