<template>
  <span class="hidden" aria-hidden="true"></span>
</template>

<script setup>
useHead({
  script: [
    {
      key: 'schema-organization-website',
      type: 'application/ld+json',
      innerHTML: JSON.stringify([
        {
          '@context': 'https://schema.org',
          '@type': 'Organization',
          name: 'ABLX Trade',
          legalName: 'Ablx Premium Service Limited',
          url: 'https://ablxtrade.com',
          logo: 'https://ablxtrade.com/asset-1-1.png',
          email: 'support@ablxtrade.com',
          telephone: ['+2348109657477', '+254115392088'],
          areaServed: ['NG', 'KE', 'Worldwide'],
          address: [
            {
              '@type': 'PostalAddress',
              streetAddress: '19, Olabode Street, Ikotun',
              addressLocality: 'Lagos',
              addressCountry: 'NG',
            },
            {
              '@type': 'PostalAddress',
              streetAddress: 'Columbia Height',
              addressLocality: 'Kiambu',
              addressCountry: 'KE',
            },
          ],
          contactPoint: [
            {
              '@type': 'ContactPoint',
              telephone: '+2348109657477',
              contactType: 'customer support',
              areaServed: ['NG', 'Worldwide'],
              availableLanguage: ['English'],
              email: 'support@ablxtrade.com',
            },
            {
              '@type': 'ContactPoint',
              telephone: '+254115392088',
              contactType: 'customer support',
              areaServed: ['KE', 'Worldwide'],
              availableLanguage: ['English'],
              email: 'support@ablxtrade.com',
            },
          ],
          sameAs: [
            'https://www.facebook.com/profile.php?id=100095155584258',
            'https://x.com/ablxtrade',
            'https://www.instagram.com/ablxtrade/',
            'https://www.linkedin.com/in/ablxtrade/',
          ],
        },
        {
          '@context': 'https://schema.org',
          '@type': 'WebSite',
          name: 'ABLX Trade',
          url: 'https://ablxtrade.com',
          description: 'ABLX Trade is built for customers in Nigeria, available in Kenya, and open globally. Trade gift cards and crypto, pay bills, and send money across borders.',
        },
      ]),
    },
  ],
})
</script>
