import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Stable vendor chunks: app code changes don't invalidate framework caches.
function vendorChunk(id) {
  if (!id.includes('node_modules')) return undefined
  if (/[\\/]node_modules[\\/](react|react-dom|scheduler|react-router|react-router-dom|@remix-run)[\\/]/.test(id)) return 'react-vendor'
  if (/[\\/]node_modules[\\/](framer-motion|motion-dom|motion-utils)[\\/]/.test(id)) return 'motion'
  if (/[\\/]node_modules[\\/](react-helmet-async|react-fast-compare|shallowequal)[\\/]/.test(id)) return 'helmet'
  if (/[\\/]node_modules[\\/]react-icons[\\/]/.test(id)) return 'icons'
  return undefined
}

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  ssr: {
    // react-helmet-async ships CJS only; bundle it so the SSR entry can import named exports.
    noExternal: ['react-helmet-async'],
  },
  build: {
    rollupOptions: {
      output: { manualChunks: vendorChunk },
    },
  },
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true,
        timeout: 60000,
        proxyTimeout: 60000,
      },
    },
  },
})
