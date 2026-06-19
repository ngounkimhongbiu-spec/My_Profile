import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Replace 'YOUR_GITHUB_USERNAME' with your actual GitHub username
// e.g. if your GitHub is github.com/kimhong123 → base: '/portfolio/'
export default defineConfig({
  plugins: [react()],
  base: '/portfolio/',
})
