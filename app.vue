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
  },
})

useHead({
  titleTemplate: (title) =>
    title ? `${title} | AblxTrade` : "AblxTrade – Your Gateway to Seamless Trading",

  link: [
    {
      rel: "canonical",
      key: "canonical",
      href: computed(() => {
        const path = route.path === '/' ? '' : route.path.replace(/\/$/, '')
        return `https://ablxtrade.com${path}`
      }),
    }
  ],

  meta: [
  {
      name: 'google-site-verification',
      content: 'XIqdZ2NPk9fBcal_leBJO4SGUxffyEweDPxnr9rpu44'
    },
    { name: "description", content: "Experience seamless trading with AblxTrade. Join us today and take your trading to the next level!" },

    // Open Graph
    { property: "og:type", content: "website" },
    { property: "og:site_name", content: "AblxTrade" },
    { property: "og:url", content: "https://ablxtrade.com" + route.path },
    { property: "og:title", content: "AblxTrade – Your Gateway to Seamless Trading" },
    { property: "og:description", content: "Experience seamless trading with AblxTrade. Join us today and take your trading to the next level" },
    { property: "og:image", content: "https://ablxtrade.com/favi.png" },

    // Twitter Cards
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: "AblxTrade – Your Gateway to Seamless Trading" },
    { name: "twitter:description", content: "Experience seamless trading with AblxTrade. Join us today and take your trading to the next level" },
    { name: "twitter:image", content: "https://ablxtrade.com/favi.png" }
  ],

  // Add Google Analytics scripts here
  script: [
    {
      src: "https://www.googletagmanager.com/gtag/js?id=G-MFE8253FY8",
      async: true
    },
    {
      innerHTML: `
        window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        gtag('js', new Date());
        gtag('config', 'G-MFE8253FY8');
      `,
      type: 'text/javascript'
    }
  ],
  __dangerouslyDisableSanitizersByTagID: {
    'ga-inline': ['innerHTML']
  }
})
</script>