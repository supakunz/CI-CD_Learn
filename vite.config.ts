import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base: '/ci-cd-learn/', // ชื่อ repo ที่ build เมื่อ deploy
})
