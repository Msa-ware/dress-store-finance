/** @type {import('tailwindcss').Config} */

// -----------------------------------------------------------------------------
// Configuración de Tailwind CSS
// -----------------------------------------------------------------------------
// Paleta de la marca: fucsia como color principal + rosados pastel y violetas
// que combinan. Se expone como `marca-*` para usarla en todo el proyecto
// (ej. `bg-marca-600`, `text-marca-500`, `border-marca-200`).
// -----------------------------------------------------------------------------
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Fucsia principal (escala completa)
        marca: {
          50: '#fdf4ff',
          100: '#fae8ff',
          200: '#f5d0fe',
          300: '#f0abfc',
          400: '#e879f9',
          500: '#d946ef',
          600: '#c026d3', // color principal de acciones
          700: '#a21caf',
          800: '#86198f',
          900: '#701a75',
        },
        // Rosado pastel de apoyo (fondos, detalles suaves)
        rosa: {
          50: '#fff1f5',
          100: '#ffe4ec',
          200: '#fecdd8',
          300: '#fda4bd',
        },
        // Colores semánticos de finanzas
        ingreso: '#059669', // verde esmeralda para dinero que entra
        egreso: '#e11d48', // rojo rosado para dinero que sale
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      boxShadow: {
        // Sombra suave con tinte fucsia para las tarjetas
        suave: '0 6px 24px -8px rgba(192, 38, 211, 0.18)',
        flotante: '0 12px 40px -12px rgba(192, 38, 211, 0.28)',
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
      },
    },
  },
  plugins: [],
};
