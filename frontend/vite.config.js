import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
  server: {
    proxy: {
      '/login': 'http://localhost:3000',
      '/register': 'http://localhost:3000',
      '/order': 'http://localhost:3000',
      '/contact': 'http://localhost:3000',
      '/api': 'http://localhost:3000',
    }
  },
  optimizeDeps: {
    include: [
      'framer-motion',
      'lucide-react',
      'react-router-dom',
      'react-leaflet',
      'leaflet',
      'firebase/auth',
      'firebase/app'
    ]
  }
})
