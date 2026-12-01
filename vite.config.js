import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// GitHub Pages serves the site from https://<user>.github.io/brainbridge/,
// so production builds need that sub-path as base. Locally we keep '/'.
export default defineConfig(({ command }) => ({
  base: command === 'build' ? '/brainbridge/' : '/',
  plugins: [react(), tailwindcss()],
}))
