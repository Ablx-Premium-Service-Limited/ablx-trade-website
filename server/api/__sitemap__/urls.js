import { blogPathForPost } from '#blog-slug'

// Published articles are dynamic routes, so the page scanner never adds them.
// Google Search Console only sees URLs that are in this list.
export default defineSitemapEventHandler(async () => {
  try {
    const supabase = getSupabaseAdmin()
    const { data, error } = await supabase
      .from('blog_posts')
      .select('slug, title, updated_at, created_at')
      .eq('status', 'published')

    if (error) {
      console.error('[sitemap] could not list published posts:', error.message)
      return []
    }

    return (data || [])
      .map((row) => {
        const loc = blogPathForPost(row)
        if (!loc || loc === '/blogs') return null
        const lastmod = row.updated_at || row.created_at
        return lastmod ? { loc, lastmod } : { loc }
      })
      .filter(Boolean)
  } catch (error) {
    console.error('[sitemap] published posts unavailable:', error?.message || error)
    return []
  }
})
