import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import tsconfigPaths from 'vite-tsconfig-paths'

const projectDir = dirname(fileURLToPath(import.meta.url))

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  // Stable resolution for Nitro/Vite hoisted bundles (relative ../ chains from
  // server/api/* break when inlined into .nuxt/dev/index.mjs on Windows).
  alias: {
    '#blog-slug': resolve(projectDir, 'utils/blogSlug.js'),
  },
  modules: [
    '@nuxtjs/seo',
    '@nuxtjs/sitemap'
  ],
  css: ['@/assets/css/index.css'],
  plugins: [
    '~/plugins/zoho-chat.client.js'
  ],
  postcss: {
    plugins: {
      tailwindcss: {},
      autoprefixer: {},
    },
  },
  site: {
    url: 'https://ablxtrade.com',   // IMPORTANT
    name: 'ABLX Trade',
    description: 'ABLX Trade is built for customers in Nigeria, available in Kenya, and open globally. Trade gift cards and crypto, pay bills, and send money across borders.',
    defaultLocale: 'en'
  },

  sitemap: {
    strictNuxtContentPaths: true,
    cacheMaxAgeSeconds: 3600,
    // Admin is a login wall. Keeping it in the sitemap is why Search Console
    // reports those URLs as discovered but not indexed.
    exclude: ['/admin/**'],
    urls: [
      '/sell-gift-cards',
      '/crypto-trading',
      '/bill-payments',
      '/naira-to-kenya-shilling',
    ],
    sources: ['/api/__sitemap__/urls'],
  },
  robots: {
    disallow: ['/admin'],
  },
  routeRules: {
    '/blogs/**': { 
      ssr: true,
      cors: true
    },
    '/admin/**': { 
      ssr: false,
      prerender: false 
    }
  },
  // Empty defaults on purpose: do NOT read process.env.SECRET here or Nuxt
  // will bake values into the Netlify function bundle and secrets-scanning fails.
  // Override at runtime via privateConfig (SUPABASE_* / ADMIN_*).
  runtimeConfig: {
    supabaseUrl: '',
    supabaseServiceRoleKey: '',
    adminEmail: '',
    adminPassword: '',
    adminSessionSecret: '',

    public: {
      siteUrl: 'https://ablxtrade.com',
      blogSubdomain: 'blogs.ablxtrade.com'
    }
  },
  vite: {
    plugins: [tsconfigPaths()],
  },
})
