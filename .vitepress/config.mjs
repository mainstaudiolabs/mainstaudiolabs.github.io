import { defineConfig } from 'vitepress'

export default defineConfig({
  title: "Main St Audio Labs",
  description: "Record-Inspired Audio Tools and Signal Processors",
  // 21/12/2026: sitemap para Google Search Console (sin las paginas de ejemplo de VitePress)
  sitemap: {
    hostname: 'https://mainstaudiolabs.github.io',
    transformItems: (items) => items
      .filter((i) => !/-examples/.test(i.url))
      .map((i) => ({ ...i, url: i.url.replace(/\.html$/, '') }))
  },
  head: [
    ['meta', { name: 'color-scheme', content: 'light dark' }]
  ],
  // 24/12/2026: direccion canonica (sin .html). GitHub Pages sirve cada pagina en /x y en /x.html, y Google las tomaba
  // como duplicadas. Es la misma forma que usan el sitemap y los enlaces del sitio.
  transformHead: ({ pageData }) => {
    if (pageData.isNotFound || pageData.relativePath === '404.md') return []
    const path = pageData.relativePath.replace(/(^|\/)index\.md$/, '$1').replace(/\.md$/, '')
    return [['link', { rel: 'canonical', href: 'https://mainstaudiolabs.github.io/' + path }]]
  },

  themeConfig: {
    aside: false,
    docFooter: {
      prev: false,
      next: false
    }
  },

  // 12/10/2026: solo ingles (se sacaron castellano y japones)
  locales: {
    root: {
      label: 'English',
      lang: 'en'
    }
  }
})
