import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Configuración de Vite. Abre el navegador automáticamente al levantar el servidor.
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    open: true,
  },
});
