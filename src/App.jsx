// ---------------------------------------------------------------------------
// Componente raíz: providers + estructura de pantalla (header / contenido / tabs)
// ---------------------------------------------------------------------------
import { useState } from 'react';
import { TransaccionesProvider, useTransacciones } from './context/TransaccionesContext';
import { FiltrosProvider } from './context/FiltrosContext';
import { PESTANAS } from './config/constants';
import Header from './components/layout/Header';
import TabBar from './components/layout/TabBar';
import PaginaIngresos from './pages/PaginaIngresos';
import PaginaEgresos from './pages/PaginaEgresos';
import PaginaBalance from './pages/PaginaBalance';
import PaginaAdmin from './pages/PaginaAdmin';

/** Mapa pestaña -> componente de página. */
const PAGINAS = {
  [PESTANAS.INGRESOS]: PaginaIngresos,
  [PESTANAS.EGRESOS]: PaginaEgresos,
  [PESTANAS.BALANCE]: PaginaBalance,
  [PESTANAS.ADMIN]: PaginaAdmin,
};

export default function App() {
  return (
    <TransaccionesProvider>
      <FiltrosProvider>
        <Contenido />
      </FiltrosProvider>
    </TransaccionesProvider>
  );
}

/** Contenido interno (ya dentro de los providers). */
function Contenido() {
  const [pestana, setPestana] = useState(PESTANAS.INGRESOS);
  const { cargando, error } = useTransacciones();
  const Pagina = PAGINAS[pestana];

  return (
    <div className="min-h-screen">
      <Header />

      {/* pb-24 deja espacio para la barra inferior fija */}
      <main className="mx-auto max-w-2xl px-4 pb-24 pt-5">
        {error ? (
          <div className="rounded-2xl bg-rose-50 p-4 text-sm text-rose-600">
            <p className="font-semibold">Ocurrió un error al cargar los datos.</p>
            {error.message && (
              <p className="mt-1 text-xs text-rose-500">{error.message}</p>
            )}
            <p className="mt-2 text-xs text-rose-400">
              Si acabas de conectar Supabase, revisa las variables de entorno y que
              la tabla <code>transacciones</code> exista con su policy.
            </p>
          </div>
        ) : cargando ? (
          <Cargando />
        ) : (
          <Pagina />
        )}
      </main>

      <TabBar activa={pestana} onCambiar={setPestana} />
    </div>
  );
}

/** Esqueleto de carga simple. */
function Cargando() {
  return (
    <div className="space-y-4">
      <div className="h-28 animate-pulse rounded-3xl bg-marca-100/70" />
      <div className="h-56 animate-pulse rounded-3xl bg-marca-100/50" />
      <div className="h-40 animate-pulse rounded-3xl bg-marca-100/40" />
    </div>
  );
}
