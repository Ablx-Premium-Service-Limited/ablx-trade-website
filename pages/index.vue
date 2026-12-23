<template>
  <div id="app" class="bg-[#F4F7FB] dark:bg-gray-950 text-gray-800 dark:text-gray-100">
    <Navigation />
    <Hero />
    <ServiceSummaries />
    <Features />
    <HowItWorks />
    <Testimonials />
    <FAQ />
    <CTA />
    <Footer />
  </div>
</template>

<script setup>
usePageSeo({
  title: 'ABLX Trade | Gift Cards, Crypto and Digital Payments',
  description: 'Explore ABLX Trade for gift card and crypto trading, NGN and KES services, and everyday digital payments. See available services in the app.',
  path: '/',
  image: '/og/home.jpg',
  imageAlt: 'ABLX Trade gift cards, crypto and digital payments',
  breadcrumbs: [{ name: 'Home', path: '/' }],
})
</script>
