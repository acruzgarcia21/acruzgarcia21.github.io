import { resolve } from 'node:path'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base: '/',
  appType: 'mpa',
  build: {
    rolldownOptions: {
      input: {
        home: resolve(import.meta.dirname, 'index.html'),
        cursedKnight: resolve(import.meta.dirname, 'projects/cursed-knight/index.html'),
        marketplace: resolve(import.meta.dirname, 'projects/sfsu-marketplace/index.html'),
        gameSmith: resolve(import.meta.dirname, 'projects/gamesmith/index.html'),
        fileSystem: resolve(import.meta.dirname, 'projects/file-system/index.html'),
      },
    },
  },
})
