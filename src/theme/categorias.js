// ---------------------------------------------------------------------------
// Tema visual por categoría: icono + colores
// ---------------------------------------------------------------------------
// Cada categoría tiene:
//   - icono:   componente de lucide-react
//   - color:   color sólido (para gráficos y acentos)
//   - claseChip: clases Tailwind para el icono circular de las tarjetas
// Mantener esta paleta dentro de la familia fucsia / rosa / violeta.
// ---------------------------------------------------------------------------
import {
  Shirt,
  Tags,
  Scissors,
  Sparkles,
  Plug,
  HandCoins,
  MoreHorizontal,
} from 'lucide-react';

export const TEMA_CATEGORIAS = {
  Alquiler: {
    icono: Shirt,
    color: '#c026d3',
    claseChip: 'bg-marca-100 text-marca-700',
  },
  Venta: {
    icono: Tags,
    color: '#db2777',
    claseChip: 'bg-rosa-100 text-rose-600',
  },
  'Ajustes/Costura': {
    icono: Scissors,
    color: '#9333ea',
    claseChip: 'bg-purple-100 text-purple-700',
  },
  'Mantenimiento/Tintorería': {
    icono: Sparkles,
    color: '#e879f9',
    claseChip: 'bg-fuchsia-100 text-fuchsia-700',
  },
  Servicios: {
    icono: Plug,
    color: '#f472b6',
    claseChip: 'bg-pink-100 text-pink-700',
  },
  Trabajadora: {
    icono: HandCoins,
    color: '#be185d',
    claseChip: 'bg-rose-100 text-rose-700',
  },
  Otros: {
    icono: MoreHorizontal,
    color: '#a78bfa',
    claseChip: 'bg-violet-100 text-violet-700',
  },
};

/** Devuelve el tema de una categoría (con respaldo en "Otros"). */
export function temaDeCategoria(categoria) {
  return TEMA_CATEGORIAS[categoria] ?? TEMA_CATEGORIAS.Otros;
}

/**
 * Paleta ordenada para series de gráficos cuando se necesita un arreglo de
 * colores (ej. Recharts). Familia fucsia + complementarios.
 */
export const PALETA_GRAFICOS = [
  '#c026d3',
  '#db2777',
  '#e879f9',
  '#9333ea',
  '#f472b6',
  '#a78bfa',
  '#f0abfc',
  '#be185d',
];
