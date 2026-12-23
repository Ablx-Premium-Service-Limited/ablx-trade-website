export default defineNuxtPlugin(() => {
  const track = (eventName, params) => {
    if (typeof window === 'undefined' || typeof window.gtag !== 'function') return
    window.gtag('event', eventName, params)
  }

  const onClick = (event) => {
    const link = event.target?.closest?.('a')
    if (!link) return

    const href = link.getAttribute('href') || ''
    const text = (link.textContent || '').replace(/\s+/g, ' ').trim()
    const label = text || href

    if (text.includes('Open ABLX Trade') || href.includes('app.ablxtrade.com')) {
      track('open_ablx_trade', {
        event_category: 'cta',
        event_label: label,
        link_url: href,
      })
    }

    const isSupportOrContact =
      href.startsWith('mailto:') ||
      href.startsWith('tel:') ||
      href.includes('/contact-us') ||
      /support|contact/i.test(text)

    if (isSupportOrContact) {
      track('support_contact_click', {
        event_category: 'support',
        event_label: label,
        link_url: href,
      })
    }
  }

  document.addEventListener('click', onClick)
})
