import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

import { cloudflare } from "@cloudflare/vite-plugin";

const BUILD_VERSION = (process.env.A_CURA_BUILD_VERSION ??= String(Date.now()));

// https://vitejs.dev/config/
export default defineConfig({
  base: './',
  define: {
    __APP_VERSION__: JSON.stringify(BUILD_VERSION),
  },
  plugins: [
    react(),
    cloudflare(),
    {
      name: 'emit-version-json',
      generateBundle() {
        if (this.environment?.name === 'client') {
          this.emitFile({
            type: 'asset',
            fileName: 'version.json',
            source: JSON.stringify({ version: BUILD_VERSION }),
          });
        }
      },
    },
  ],
  server: {
    host: '0.0.0.0',
    port: 3000,
    open: false,
    allowedHosts: true
  }
})
