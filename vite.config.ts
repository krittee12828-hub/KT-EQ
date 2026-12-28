import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { VitePWA } from 'vite-plugin-pwa'

// GitHub Pages serves a project site from /<repo>/. The deploy workflow passes BASE_PATH.
// The './' default also works, because routing uses the URL hash.
const base = process.env.BASE_PATH || './'

export default defineConfig({
  base,
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      disable: !!process.env.SINGLE_FILE, // one file cannot carry a service worker
      registerType: 'prompt', // never reload by itself while audio is running
      manifestFilename: 'manifest.json',
      includeAssets: ['icons/*.png', 'icons/*.svg'],
      workbox: { globPatterns: ['**/*.{js,css,html,svg,png,mp3,wav,woff2}'], maximumFileSizeToCacheInBytes: 6_000_000 },
      manifest: {
        id: './', name: 'SMART EQ PRO', short_name: 'SMART EQ', lang: 'th',
        description: 'Intelligent Audio Equalizer & Sound Optimization System',
        start_url: '.', scope: '.', display: 'standalone',
        background_color: '#0B0F14', theme_color: '#0B0F14',
        icons: [
          { src: 'icons/icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png' },
          { src: 'icons/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
    }),
  ],
  worker: { format: 'es' },
  build: { target: 'es2022', assetsInlineLimit: process.env.SINGLE_FILE ? (file: string) => file.endsWith('.woff2') : 0 }, // worklets must be real files, not data: URLs
  test: { environment: 'node', include: ['tests/unit/**/*.test.ts'] },
})
