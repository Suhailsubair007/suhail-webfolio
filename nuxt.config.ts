import tailwindcss from '@tailwindcss/vite'
import { marked } from 'marked'
import type { Plugin } from 'vite'
import { caseStudies, posts, site } from './shared/content'

/**
 * Turns `import body from './post.md'` into an HTML string at build time,
 * so no Markdown parser ships to the browser.
 */
function markdown(): Plugin {
  return {
    name: 'portfolio:markdown',
    enforce: 'pre',
    async transform(source, id) {
      if (!id.endsWith('.md')) return
      const html = await marked.parse(source, { gfm: true })
      return { code: `export default ${JSON.stringify(html)}`, map: null }
    },
  }
}

export default defineNuxtConfig({

  modules: ['@nuxt/eslint', '@nuxt/fonts'],

  ssr: true,

  components: [{ path: '~/components', pathPrefix: false }],
  devtools: { enabled: true },

  app: {
    head: {
      htmlAttrs: { lang: site.lang },
      viewport: 'width=device-width, initial-scale=1, viewport-fit=cover',
      meta: [
        { name: 'theme-color', content: '#040807' },
        { name: 'color-scheme', content: 'dark' },
      ],
      script: [
        // Reveal bootstrap. Sections fade in as they scroll into view, and
        // waiting for the app bundle to do that left them blank on a slow
        // connection. This runs straight from the HTML instead: it opts the
        // page into the hidden state (html.rv, see motion.css) and reveals
        // each [data-reveal] on sight. The bundle's directive takes over
        // for anything rendered later.
        {
          key: 'reveal-boot',
          tagPosition: 'head',
          innerHTML: `(function(){var d=document.documentElement;if(!('IntersectionObserver' in window))return;d.classList.add('rv');function go(){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('is-revealed');io.unobserve(e.target)}})},{threshold:0.12,rootMargin:'0px 0px -10% 0px'});document.querySelectorAll('[data-reveal]').forEach(function(el){io.observe(el)})}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go()})()`,
        },
        // Vercel Web Analytics. The plain script rather than
        // @vercel/analytics, whose Vue integration only accepts vue-router 4.
        // It counts client-side navigations as page views on its own. The
        // path is served by Vercel, so locally it 404s and does nothing.
        {
          key: 'vercel-analytics-queue',
          innerHTML: 'window.va=window.va||function(){(window.vaq=window.vaq||[]).push(arguments)}',
        },
        { key: 'vercel-analytics', src: '/_vercel/insights/script.js', defer: true },
      ],
      link: [
        { rel: 'icon', href: '/favicon.ico', sizes: '48x48' },
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'icon', type: 'image/png', sizes: '64x64', href: '/favicon.png' },
        { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
        { rel: 'alternate', type: 'application/rss+xml', title: `${site.shortTitle} — Writing`, href: '/feed.xml' },
      ],
    },
  },

  css: ['~/assets/css/main.css'],

  runtimeConfig: {
    public: {
      siteUrl: 'https://www.suhailsubair.online',
    },
  },

  routeRules: {
    '/**': { prerender: true },
  },

  experimental: {
    payloadExtraction: false,
    // Case-study chunks load when a link is hovered or touched, not as soon
    // as it scrolls into view: no spending a slow connection on pages the
    // visitor may never open.
    defaults: { nuxtLink: { prefetchOn: { visibility: false, interaction: true } } },
  },
  compatibilityDate: '2026-09-01',

  nitro: {
    prerender: {
      crawlLinks: true,
      failOnError: true,
      routes: [
        '/',
        '/sitemap.xml',
        '/feed.xml',
        '/llms.txt',
        '/writing',
        ...caseStudies.map(entry => `/work/${entry.slug}`),
        ...posts.map(post => `/writing/${post.slug}`),
      ],
    },
  },

  vite: {
    plugins: [tailwindcss(), markdown()],
  },

  typescript: { strict: true, typeCheck: false },

  eslint: {
    config: { stylistic: true },
  },

  fonts: {
    families: [
      { name: 'Archivo', provider: 'google', weights: [800, 900], styles: ['normal'], preload: true },
      { name: 'Instrument Sans', provider: 'google', weights: [400, 500, 600], styles: ['normal'], preload: true },
      { name: 'Geist Mono', provider: 'google', weights: [400, 500], styles: ['normal'] },
    ],
    defaults: { subsets: ['latin'] },
  },
})
