import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Change BASE to your GitHub repo name when deploying to GitHub Pages
// e.g. if your repo is github.com/yourname/resumeai → base: '/resumeai/'
// For local dev, leave as '/'
const BASE = process.env.GITHUB_PAGES ? '/resumeai/' : '/'

export default defineConfig({
  plugins: [react()],
  base: BASE,
})
