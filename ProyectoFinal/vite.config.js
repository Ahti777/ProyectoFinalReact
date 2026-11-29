import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    strictPort: true, // da error en vez de saltar a otro puerto si está ocupado
    open: true,       // abre el navegador al arrancar
  },
})
