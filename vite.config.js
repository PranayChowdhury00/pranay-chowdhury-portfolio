import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

// Emits sitemap.xml and robots.txt using VITE_SITE_URL so the URL lives in one place.
function seoFiles(siteUrl) {
  const base = siteUrl.replace(/\/+$/, '')
  return {
    name: 'seo-files',
    generateBundle() {
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${base}/</loc>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>
`,
      })
      this.emitFile({
        type: 'asset',
        fileName: 'robots.txt',
        source: `User-agent: *
Allow: /

Sitemap: ${base}/sitemap.xml
`,
      })
    },
  }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_')
  const siteUrl = env.VITE_SITE_URL || 'https://your-site.vercel.app'
  return {
    plugins: [react(), seoFiles(siteUrl)],
    build: {
      target: 'es2020',
      sourcemap: false,
    },
  }
})
