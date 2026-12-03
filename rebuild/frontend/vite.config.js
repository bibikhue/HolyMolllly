import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'
import { defineConfig } from 'vite'
import { fileURLToPath } from 'node:url'
import process from 'node:process'

// https://vite.dev/config/
export default defineConfig({
  envDir: fileURLToPath(new URL('..', import.meta.url)),
  envPrefix: 'VITE_',
  // Plotly dependencies reference Node's global in browser builds.
  define: {
    global: 'globalThis',
  },
  server: {
    allowedHosts: (process.env.VITE_ALLOWED_HOSTS || '').split(',').map(host => host.trim()).filter(Boolean),
    watch: { usePolling: process.env.DEV_USE_POLLING === 'true' },
    proxy: {
      '/api': process.env.API_PROXY_TARGET || 'http://localhost:8000',
    },
  },
  plugins: [
    react(),
    babel({ presets: [reactCompilerPreset()] })
  ],
})
