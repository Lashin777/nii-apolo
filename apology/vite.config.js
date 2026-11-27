import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Relative base path so the built site works on both Netlify (/) and GitHub Pages (/repo-name/)
  base: './',
})
