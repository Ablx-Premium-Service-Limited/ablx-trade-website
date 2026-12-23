const SITE_URL = 'https://ablxtrade.com'
const SITE_NAME = 'ABLX Trade'

function absoluteUrl(pathOrUrl) {
  if (!pathOrUrl) return SITE_URL
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl
  const path = pathOrUrl.startsWith('/') ? pathOrUrl : `/${pathOrUrl}`
  return `${SITE_URL}${path}`
}

function canonicalFor(path) {
  if (!path || path === '/') return SITE_URL
  return `${SITE_URL}${path.replace(/\/$/, '')}`
}

export function usePageSeo({
  title,
  description,
  path,
  image,
  imageAlt,
  type = 'website',
  breadcrumbs = [],
  robots = 'index, follow',
} = {}) {
  const canonical = canonicalFor(path)
  const ogImage = absoluteUrl(image)
  const crumbs = breadcrumbs.length
    ? breadcrumbs
    : path && path !== '/'
      ? [
          { name: 'Home', path: '/' },
          { name: title, path },
        ]
      : [{ name: 'Home', path: '/' }]

  useSeoMeta({
    title,
    description,
    ogTitle: title,
    ogDescription: description,
    ogImage,
    ogImageAlt: imageAlt || title,
    ogUrl: canonical,
    ogType: type,
    ogSiteName: SITE_NAME,
    ogLocale: 'en_US',
    twitterCard: 'summary_large_image',
    twitterTitle: title,
    twitterDescription: description,
    twitterImage: ogImage,
    twitterImageAlt: imageAlt || title,
    robots,
  })

  useHead({
    link: [{ rel: 'canonical', href: canonical, key: 'canonical' }],
    script: [
      {
        key: `breadcrumb-${path || 'home'}`,
        type: 'application/ld+json',
        innerHTML: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: crumbs.map((crumb, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: crumb.name,
            item: canonicalFor(crumb.path),
          })),
        }),
      },
    ],
  })
}

export const APP_URL = 'https://app.ablxtrade.com'
export const ANDROID_APP_URL = 'https://play.google.com/store/apps/details?id=app.ablxtrade.com'
export const IOS_APP_URL = 'https://apps.apple.com/ng/app/ablxtrade-giftcards-crypto/id6476493549'
