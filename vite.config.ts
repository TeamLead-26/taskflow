import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  // The empty prefix ('') loads every variable from the .env files, including
  // DEV_PROXY_TARGET, which has no VITE_ prefix and is therefore never sent to the browser.
  const env = loadEnv(mode, '.', '')
  const proxyTarget = env.DEV_PROXY_TARGET

  return {
    plugins: [react(), tailwindcss()],
    // Dev only: forward /api requests to the backend, so the browser sees one origin (no CORS setup needed).
    server: proxyTarget
      ? { proxy: { '/api': { target: proxyTarget, changeOrigin: true } } }
      : undefined,
  }
})
