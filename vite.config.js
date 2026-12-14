import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'
import process from 'node:process'


export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')

  const backendURL = process.env.VITE_API_BASE_URL || env.VITE_API_BASE_URL
  const frontendURL = process.env.VITE_FRONTEND_URL || env.VITE_FRONTEND_URL
  const allowedHosts = [backendURL, frontendURL].flatMap((value) => {
    if (!value) return []

    try {
      return [new URL(value).hostname]
    } catch {
      // Ignore unset or malformed URLs so config loading (including builds)
      // does not fail before Vite starts.
      return []
    }
  })

  return {
    plugins: [
      react(),
      VitePWA({
        registerType: 'autoUpdate',
        manifest: {
          name: 'Saritha Designer Studio',
          short_name: 'Designer Studio',
          description: '',
          theme_color: '#ffffff',
          background_color: '#ffffff',
          display: 'standalone',
          orientation: 'any',
          start_url: '/',
          scope: '/',
          icons: [
            { src: '/logo_192.png', sizes: '192x192', type: 'image/png' },
            { src: '/logo_512.png', sizes: '512x512', type: 'image/png' },
            {
              src: '/logo_512.png',
              sizes: '512x512',
              type: 'image/png',
              purpose: 'any maskable'
            }
          ]
        },
       workbox: {
        globPatterns: [
          '**/*.{js,css,html,ico,png,svg,woff2}'
        ],

        maximumFileSizeToCacheInBytes: 4 * 1024 * 1024
      }
      })
    ],

    server: {
      allowedHosts: [
        ...allowedHosts
      ],
      port: 5173,
      open: true,
      host: true
    }
  }
})
