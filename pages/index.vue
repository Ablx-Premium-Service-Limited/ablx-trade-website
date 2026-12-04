<template>
  <div id="app" class="bg-gray-50 dark:bg-gray-950 text-gray-800 dark:text-gray-100">
    <Navigation />
    <Hero />
    <Features />
    <HowItWorks />
    <Testimonials />
    <FAQ />
    <CTA />
    <Footer />
  </div>
</template>

<script setup>
useHead({
  title: 'AblxTrade - Your Gateway to Seamless Trading',
  meta: [
    { name: 'description', content: 'Experience seamless trading with AblxTrade. Join us today and take your trading to the next level!' },
    { name: 'keywords', content: 'trading, finance, investment, AblxTrade, ablxtrade, online trading' },
    { name: 'viewport', content: 'width=device-width, initial-scale=1' },
  ],
});
</script>