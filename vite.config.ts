import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    host: '0.0.0.0',
    allowedHosts: ['bday-10ky.onrender.com'],
  },
  preview: {
    host: '0.0.0.0',
    allowedHosts: ['hbd-xy3u.onrender.com', 'bday-ywwp.onrender.com', 'bday-10ky.onrender.com'],
  },
})
