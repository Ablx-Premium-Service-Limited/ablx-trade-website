<template>
  <SchemaGlobal />
  <div>
    <NuxtRouteAnnouncer />
    <NuxtPage />
  </div>
</template>

<script setup>
const route = useRoute()

const { isDark } = useTheme()
useHead({
  htmlAttrs: {
    class: computed(() => (isDark.value ? 'dark' : '')),
    lang: 'en',
  },
})

useHead({
  titleTemplate: (title) => title || 'ABLX Trade | Gift Cards, Crypto and Digital Payments',

  link: [
    {
      rel: 'canonical',
      key: 'canonical',
      href: computed(() => {
        const path = route.path === '/' ? '' : route.path.replace(/\/$/, '')
        return `https://ablxtrade.com${path}`
      }),
    },
  ],

  meta: [
    {
      name: 'google-site-verification',
      content: 'XIqdZ2NPk9fBcal_leBJO4SGUxffyEweDPxnr9rpu44',
    },
  ],

  script: [
    {
      src: 'https://www.googletagmanager.com/gtag/js?id=G-MFE8253FY8',
      async: true,
    },
    {
      innerHTML: `
        window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        gtag('js', new Date());
        gtag('config', 'G-MFE8253FY8');
      `,
      type: 'text/javascript',
    },
  ],
  __dangerouslyDisableSanitizersByTagID: {
    'ga-inline': ['innerHTML'],
  },
})
</script>
