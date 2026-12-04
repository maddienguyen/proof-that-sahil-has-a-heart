import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Relative base ensures assets work both locally and when deployed to GitHub Pages subpaths.
export default defineConfig({
  plugins: [react()],
  base: './',
})
