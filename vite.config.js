
import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'
import process from 'node:process'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')

  const backendURL = new URL(env.VITE_API_BASE_URL).hostname
  const frontendURL = new URL(env.VITE_FRONTEND_URL).hostname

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
            {
              src: '/logo192.png',
              sizes: '192x192',
              type: 'image/png'
            },
            {
              src: '/logo512.png',
              sizes: '512x512',
              type: 'image/png'
            },
            {
              src: '/logo512.png',
              sizes: '512x512',
              type: 'image/png',
              purpose: 'any maskable'
            }
          ]
        },

        workbox: {
          globPatterns: [
            '**/*.{js,css,html,ico,png,svg,woff2}'
          ]
        },

        devOptions: {
          enabled: true
        }
      })
    ],

    server: {
      allowedHosts: [backendURL, frontendURL],
      port: 5173,
      open: true,
      host: true,
    },
  }
})
