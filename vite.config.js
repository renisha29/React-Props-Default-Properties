import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  base: '/React-Props-Default-Properties/',
  devtools: {
    apply: 'serve',
  },
  plugins: [react()],
})
