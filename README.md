# Vestidos XV · Control Financiero

Aplicación web (mobile-first) para llevar el control de **ingresos, egresos y ganancias**
de un negocio de **alquiler y venta de vestidos de quinceañera** con 2 tiendas físicas.

Pensada para personas no técnicas: interfaz tipo app de banco, tarjetas grandes,
colores fucsia / rosa pastel y gráficos claros.

---

## 🚀 Puesta en marcha

Requisitos: **Node.js 18+**.

```bash
npm install
npm run dev
```

Se abre en `http://localhost:5173`.

Otros comandos:

```bash
npm run build     # genera la versión de producción en /dist
npm run preview   # sirve /dist localmente para probar
```

---

## 🧭 Cómo se usa

- **Cabecera:** elige la **tienda** (o "Ambas") y el **periodo** (Día / Semana / Mes / Año).
  Con las flechas ‹ › te mueves al periodo anterior/siguiente; en Mes y Año puedes elegirlo
  directamente (selector de mes + año). El botón **"Hoy"** aparece cuando no estás viendo
  el periodo actual, para volver rápido. Todo lo que se ve debajo respeta estos filtros.
- **Ingresos:** total del periodo + dona por categoría + lista de ingresos por día (verde `+S/`).
- **Egresos:** total gastado + barras por categoría + lista de gastos por día (rojo `-S/`).
- **Balance:** ganancia neta (verde si hay ganancia, rojo si hay pérdida), comparativo
  Ingresos vs Egresos y totales por tienda.
- **Registro (Admin):** botón para registrar un movimiento y acciones rápidas para
  **editar** ✏️ o **eliminar** 🗑️ cada registro.
- **Abonos de contrato:** al registrar un **Ingreso**, además de la descripción puedes
  poner **N° de contrato** (ej. `000041`), **N° de abono** (1, 2, 3…) y **método de pago**
  (Efectivo/BCP/Yape/Plin/Otros). Aparecen como etiquetas de color en la tarjeta del
  movimiento, y también se pueden buscar (ej. escribir "000041" o "Yape" en el buscador).
- **Contrato cancelado:** al registrar el abono que **completa el pago** de un vestido,
  marca el check **"Contrato cancelado (pagado al 100%)"**. A partir de ahí, ese abono
  (y también los abonos anteriores del mismo contrato, aunque estén en otro mes) muestran
  una etiqueta roja grande **"CANCELADO"** bien visible, en Ingresos y en Registro.
- **Pago a trabajadora:** en un **Egreso**, elige la categoría **"Trabajadora"** y
  aparecen los campos **Nombre**, **Sueldo** y **Comisión** en vez del monto normal —
  el total del egreso (lo que se suma a los gastos) se calcula solo (Sueldo + Comisión).
- **Alquiler Estreno / Alquiler Vitrina:** el alquiler se registra como una de estas dos
  categorías — Estreno (ícono celeste) o Vitrina (ícono fucsia) — para diferenciar el
  tipo de vestido alquilado.
- **Motorizado:** categoría de Egreso para gastos de delivery/mensajería (ícono de moto).
- **Comida:** categoría de Egreso para gastos de alimentación (ícono de cubiertos).
- **Gastos Personales:** aparece como una tienda más en el selector — úsala para separar
  gastos que no son del negocio sin mezclarlos con las cuentas de las tiendas.
- **Buscar por contrato:** al escribir algo en el buscador (Ingresos/Egresos), la
  búsqueda ignora el periodo elegido y revisa **todas las fechas** de la tienda
  seleccionada — así encuentras un contrato aunque sus abonos estén en meses distintos.

---

## 🗂️ Estructura del proyecto

```
src/
├── config/          Constantes del dominio (tiendas, categorías, tipos, periodos)
├── data/
│   ├── seedData.js          Datos de ejemplo (se cargan la 1.ª vez)
│   └── repository/          Capa de datos intercambiable
│       ├── index.js         ← se elige aquí el backend activo
│       ├── localStorageRepo.js   (activo por defecto)
│       └── supabaseRepo.js       (plantilla para escalar a la nube)
├── context/         Estado global: TransaccionesContext + FiltrosContext
├── hooks/           useMovimientos: aplica los filtros y devuelve listas listas
├── utils/           fechas · formato · calculos  (funciones puras, sin React)
├── theme/           Icono/color por categoría y por método de pago, paleta de gráficos
├── components/
│   ├── ui/          Piezas base: Tarjeta, Boton, Badge, Modal, ControlSegmentado…
│   ├── layout/      Header, TabBar
│   ├── filtros/     SelectorTienda, SelectorPeriodo, NavegadorPeriodo
│   ├── dashboard/   TarjetaResumen, GraficoDona, GraficoBarras, GraficoComparativo
│   ├── movimientos/ TarjetaMovimiento, ListaMovimientos, BuscadorFiltro
│   ├── registro/    FormularioMovimiento
│   └── icons/       Íconos a medida que no trae lucide-react (vestido, moto)
└── pages/           PaginaIngresos, PaginaEgresos, PaginaBalance, PaginaAdmin
```

### Modelo de datos (`Transaccion`)

| campo         | tipo    | valores                                                                              |
| ------------- | ------- | ----------------------------------------------------------------------------------- |
| `id`          | string  | uuid                                                                                |
| `fecha`       | string  | ISO (`2026-09-08T14:30:00.000Z`)                                                    |
| `tipo`        | string  | `Ingreso` \| `Egreso`                                                               |
| `categoria`   | string  | ver `CATEGORIAS` en `src/config/constants.js` (incluye `Trabajadora`)               |
| `monto`       | number  | decimal en soles (en pagos a trabajadora = Sueldo + Comisión, calculado solo)       |
| `tienda`      | string  | ver `TIENDAS` en `src/config/constants.js`                                          |
| `descripcion` | string  | texto libre                                                                         |
| `contrato`    | string \| null | N° de contrato del cliente, opcional (solo Ingresos)                         |
| `abono`       | number \| null | N° de abono / pago parcial, opcional (solo Ingresos)                         |
| `cancelado`   | boolean | Contrato pagado al 100% (se marca en el abono que lo completa)                      |
| `metodoPago`  | string \| null | `Efectivo`, `BCP`, `Yape`, `Plin`, `Otros`, opcional                         |
| `trabajador`  | string \| null | Nombre, solo cuando `categoria` es `Trabajadora`                             |
| `sueldo`      | number \| null | Solo cuando `categoria` es `Trabajadora`                                     |
| `comision`    | number \| null | Solo cuando `categoria` es `Trabajadora`                                     |

---

## 💾 Base de datos (Supabase)

La capa de datos vive en `src/data/repository/` y **elige el backend sola**:

| ¿Hay variables `VITE_SUPABASE_*`? | Modo | Dónde se guardan los datos |
| --- | --- | --- |
| No | **Local** | Solo en ese navegador (`localStorage`) |
| Sí | **Nube** | Tabla `transacciones` de Supabase (compartida entre dispositivos) |

El puntito junto a "Control financiero" en la cabecera muestra el modo actual.

### Activar el modo Nube

1. Crea una cuenta gratis en <https://supabase.com> y un proyecto nuevo.
2. En **SQL Editor** pega y ejecuta:

   ```sql
   create table transacciones (
     id          uuid primary key default gen_random_uuid(),
     fecha       timestamptz not null default now(),
     tipo        text not null check (tipo in ('Ingreso','Egreso')),
     categoria   text not null,
     monto       numeric not null,
     tienda      text not null,
     descripcion text default '',
     contrato    text,       -- N° de contrato del cliente (opcional)
     abono       integer,    -- N° de abono / pago parcial (opcional)
     cancelado   boolean default false,  -- contrato pagado al 100%
     metodo_pago text,       -- Efectivo, BCP, Yape, Plin, Otros (opcional)
     trabajador  text,       -- nombre, solo categoría "Trabajadora" (opcional)
     sueldo      numeric,    -- solo categoría "Trabajadora" (opcional)
     comision    numeric     -- solo categoría "Trabajadora" (opcional)
   );

   -- Permisos: app familiar sencilla, se permite leer/escribir con la anon key
   alter table transacciones enable row level security;

   create policy "acceso total anon" on transacciones
     for all to anon
     using (true) with check (true);
   ```

   > **¿Ya tenías la tabla creada de antes?** No la vuelvas a crear (daría error de
   > "ya existe"). En vez de eso corre esto, que agrega las columnas que falten sin
   > tocar lo que ya tenías guardado (se puede correr varias veces sin problema):
   > ```sql
   > alter table transacciones
   >   add column if not exists contrato text,
   >   add column if not exists abono integer,
   >   add column if not exists cancelado boolean default false,
   >   add column if not exists metodo_pago text,
   >   add column if not exists trabajador text,
   >   add column if not exists sueldo numeric,
   >   add column if not exists comision numeric;
   > ```
   > Si después de correrlo la app sigue diciendo *"Could not find the '...' column
   > ... in the schema cache"*, refresca el caché de Supabase: en el mismo SQL Editor
   > ejecuta `NOTIFY pgrst, 'reload schema';` (o entra a **Settings → API** y usa el
   > botón para recargar el esquema). Luego recarga la página de la app.

3. **Project Settings → API**: copia `Project URL` y `anon public key`.
4. En la raíz del proyecto crea `.env` (copiando `.env.example`):

   ```
   VITE_SUPABASE_URL=https://xxxxx.supabase.co
   VITE_SUPABASE_ANON_KEY=eyJhbGci...
   ```

5. `npm install` y `npm run dev`. La cabecera debe mostrar **"Nube"** en verde.

> Ningún otro archivo necesita cambios: `supabaseRepo.js` ya está implementado.

> **Nota de seguridad:** la `anon key` viaja en el frontend, así que cualquiera
> con el link podría escribir. Para un negocio familiar suele ser aceptable.
> Si quieres proteger el acceso, lo más simple es añadir una pantalla de PIN
> (pídemelo) o usar Supabase Auth.

---

## 🌐 Publicar para verlo desde el celular (link compartible)

La forma más simple y gratuita es **Vercel**:

1. Sube el proyecto a un repositorio de **GitHub**.
2. Entra a <https://vercel.com> con tu cuenta de GitHub → **Add New → Project**
   → elige el repositorio.
3. Vercel detecta Vite solo. En **Environment Variables** agrega las dos
   `VITE_SUPABASE_URL` y `VITE_SUPABASE_ANON_KEY` (mismos valores del `.env`).
4. **Deploy**. En ~1 minuto te da un link tipo `https://vestidos-xv.vercel.app`.
5. Ese link se abre en cualquier celular. En el navegador del teléfono:
   **Menú → "Agregar a pantalla de inicio"** y queda como una app.

Cada vez que hagas `git push`, Vercel vuelve a publicar automáticamente.

(Alternativa equivalente: **Netlify**, mismo flujo.)

---

## 🎨 Personalización

- **Colores:** `tailwind.config.js` → paleta `marca` (fucsia) y `rosa` (pastel).
- **Categorías / iconos:** `src/theme/categorias.js`.
- **Tiendas y categorías nuevas:** `src/config/constants.js`.

---

## 🛠️ Stack

React 18 + Vite · Tailwind CSS · Recharts · lucide-react · Supabase (opcional)
