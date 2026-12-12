import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'
import { defineConfig } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    babel({ presets: [reactCompilerPreset()] }),
    VitePWA({
      registerType: 'autoUpdate',

      includeAssets: [
        'favicon-32.png',
        'apple-touch-icon.png'
      ],

      manifest: {
        id: '/',
        name: 'Anuranga24 Admin',
        short_name: 'Anuranga24',
        description: 'Anuranga24 Vehicle Rental Admin Management System',

        theme_color: '#FFCC00',
        background_color: '#111111',

        display: 'standalone',
        orientation: 'portrait',
        start_url: '/login',
        scope: '/',

        icons: [
          {
            src: '/pwa-192.png',
            sizes: '192x192',
            type: 'image/png'
          },
          {
            src: '/pwa-512.png',
            sizes: '512x512',
            type: 'image/png'
          }
        ]
      }
    })
  ],
})
