import { blogPathForPost } from '#blog-slug'

const PUBLIC_PAGES = [
  { loc: '/', changefreq: 'weekly', priority: 1 },
  { loc: '/about', changefreq: 'monthly', priority: 0.8 },
  { loc: '/faqs', changefreq: 'weekly', priority: 0.8 },
  { loc: '/contact-us', changefreq: 'monthly', priority: 0.7 },
  { loc: '/blogs', changefreq: 'weekly', priority: 0.8 },
  { loc: '/sell-gift-cards', changefreq: 'weekly', priority: 0.9 },
  { loc: '/crypto-trading', changefreq: 'weekly', priority: 0.9 },
  { loc: '/bill-payments', changefreq: 'weekly', priority: 0.9 },
  { loc: '/naira-to-kenya-shilling', changefreq: 'weekly', priority: 0.9 },
  { loc: '/privacy-policy', changefreq: 'yearly', priority: 0.3 },
  { loc: '/terms', changefreq: 'yearly', priority: 0.3 },
]

// Public pages are listed here so the four service URLs stay in the sitemap
// even if page scanning misses them. Published articles are dynamic routes.
export default defineSitemapEventHandler(async () => {
  const pages = PUBLIC_PAGES.map((page) => ({ ...page }))

  try {
    const supabase = getSupabaseAdmin()
    const { data, error } = await supabase
      .from('blog_posts')
      .select('slug, title, updated_at, created_at')
      .eq('status', 'published')

    if (error) {
      console.error('[sitemap] could not list published posts:', error.message)
      return pages
    }

    const posts = (data || [])
      .map((row) => {
        const loc = blogPathForPost(row)
        if (!loc || loc === '/blogs') return null
        const lastmod = row.updated_at || row.created_at
        return lastmod ? { loc, lastmod } : { loc }
      })
      .filter(Boolean)

    return [...pages, ...posts]
  } catch (error) {
    console.error('[sitemap] published posts unavailable:', error?.message || error)
    return pages
  }
})
