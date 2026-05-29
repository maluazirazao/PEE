import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  
   server: {
    proxy: {
      // Alinhamento correto: sem barra no localhost e com dois pontos antes da porta
      "/api": "http://localhost:3000"
    }
  },

  plugins: [react()],
})
