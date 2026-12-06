import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

import { cloudflare } from "@cloudflare/vite-plugin";

// https://vitejs.dev/config/
export default defineConfig({
  base: './',
  plugins: [react(), cloudflare()],
  server: {
    host: '0.0.0.0',
    port: 3000,
    open: false,
    allowedHosts: true
  }
})
