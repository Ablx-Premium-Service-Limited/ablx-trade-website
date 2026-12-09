/**
 * IndexNow (https://www.indexnow.org/documentation).
 * The key is public on purpose: search engines fetch
 * /66c22e780b2c1eff369047bf711c767e.txt to prove this host owns the URLs.
 * To rotate it, replace that file and INDEXNOW_KEY together.
 */
const INDEXNOW_KEY = '66c22e780b2c1eff369047bf711c767e'
const INDEXNOW_ENDPOINT = 'https://api.indexnow.org/indexnow'

function siteOrigin() {
  const env = process.env
  const configured = useRuntimeConfig().public?.siteUrl
  return String(env['NUXT_PUBLIC_SITE_URL'] || configured || 'https://ablxtrade.com').replace(
    /\/$/,
    ''
  )
}

function shouldNotify() {
  if (process.env.NODE_ENV !== 'production') return false
  const context = process.env.CONTEXT
  return !context || context === 'production'
}

/**
 * Tell IndexNow that these absolute URLs or site paths changed.
 * Failures are logged and never thrown — a missed ping must not fail a save.
 */
export async function notifyIndexNow(paths) {
  if (!shouldNotify()) return

  const origin = siteOrigin()
  let host
  try {
    host = new URL(origin).host
  } catch {
    return
  }

  const urlList = [...new Set(paths || [])]
    .map((path) => {
      if (typeof path !== 'string' || !path) return ''
      if (path.startsWith('http://') || path.startsWith('https://')) return path
      return origin + (path.startsWith('/') ? path : `/${path}`)
    })
    .filter((url) => {
      try {
        return new URL(url).host === host
      } catch {
        return false
      }
    })

  for (let i = 0; i < urlList.length; i += 10000) {
    await postChunk(host, origin, urlList.slice(i, i + 10000))
  }
}

/** Published article paths, plus the blog index when any article changed. */
export async function notifyBlogPaths(paths) {
  const articles = [
    ...new Set(
      (paths || []).filter((path) => typeof path === 'string' && path.startsWith('/blogs/'))
    )
  ]
  if (!articles.length) return
  await notifyIndexNow([...articles, '/blogs'])
}

async function postChunk(host, origin, urlList) {
  if (!urlList.length) return

  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), 8000)

  try {
    const response = await fetch(INDEXNOW_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify({
        host,
        key: INDEXNOW_KEY,
        keyLocation: `${origin}/${INDEXNOW_KEY}.txt`,
        urlList
      }),
      signal: controller.signal
    })

    if (!response.ok) {
      const text = await response.text().catch(() => '')
      console.error(`[indexnow] ${response.status} ${text}`.trim())
      return
    }

    console.info(`[indexnow] submitted ${urlList.length} url(s)`)
  } catch (error) {
    console.error('[indexnow]', error?.message || error)
  } finally {
    clearTimeout(timer)
  }
}
