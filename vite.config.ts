import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// ✅ Change BASE below (Project: '/<REPO_NAME>/', User/Org: '/')
const BASE = process.env.VITE_BASE ?? '/'

export default defineConfig({
  plugins: [react()],
  base: BASE,
})
