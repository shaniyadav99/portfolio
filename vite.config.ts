import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Relative base so the build works on GitHub Pages (/portfolio/) and Vercel alike.
export default defineConfig({
  plugins: [react()],
  base: './',
})
