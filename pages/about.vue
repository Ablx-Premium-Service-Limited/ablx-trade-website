<template>
<div class="min-h-screen bg-[#F4F7FB] dark:bg-gray-950 text-slate-800 dark:text-gray-100">
<Navigation />

<main>
  <!-- About hero -->
  <section class="fade-in pt-24 pb-16 md:pt-32 md:pb-20">
    <div class="container mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
      <div>
        <h1 class="text-4xl md:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-6 leading-tight">
          Building the Future of Global Finance
        </h1>

        <p class="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl mb-8">
          <strong class="text-slate-900 dark:text-white">ABLX Trade is operated by Ablx Premium Service Limited.</strong>
          We provide reliable financial services for customers in Nigeria, Kenya, and around the world—making gift card trading, crypto exchange, bill payments, and cross-border transfers clear and accessible.
        </p>

        <div class="flex flex-col sm:flex-row gap-3">
          <a
            :href="APP_URL"
            class="inline-flex items-center justify-center px-6 py-3.5 rounded-full bg-[#1D4ED8] text-white font-semibold shadow-lg shadow-blue-600/20 hover:bg-[#1E40AF] transition-colors"
          >
            Open ABLX Trade
            <i class="fas fa-arrow-right text-sm" aria-hidden="true"></i>
          </a>
          <a
            href="https://apps.apple.com/ng/app/ablxtrade-giftcards-crypto/id6476493549"
            class="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-white dark:bg-gray-900 border border-slate-200 dark:border-gray-700 text-slate-800 dark:text-white font-semibold hover:border-slate-300 transition-colors"
          >
            <i class="fab fa-apple"></i>
            Get the iOS app
          </a>
          <a
            href="https://play.google.com/store/apps/details?id=app.ablxtrade.com"
            class="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-white dark:bg-gray-900 border border-slate-200 dark:border-gray-700 text-slate-800 dark:text-white font-semibold hover:border-slate-300 transition-colors"
          >
            <i class="fab fa-google-play"></i>
            Get the Android app
          </a>
        </div>
      </div>

      <div>
        <img
          src="/images/home/design/design-hero-woman.jpg"
          alt="ABLX Trade customer using the mobile app on a smartphone"
          class="w-full h-[320px] sm:h-[420px] lg:h-[480px] object-cover rounded-[1.75rem] shadow-xl"
        />
      </div>
    </div>
  </section>

  <!-- Our story and mission -->
  <section class="fade-in py-16 md:py-20 bg-white dark:bg-gray-900">
    <div class="container mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <div class="lg:col-span-5">
        <h2 class="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-3">
          Our story and mission
        </h2>
        <p class="text-slate-500 dark:text-slate-400">Where value meet exchange.</p>
      </div>
      <div class="lg:col-span-7 p-6 md:p-8 rounded-[1.5rem] bg-[#F8FAFC] dark:bg-gray-950 border border-slate-100 dark:border-gray-800 shadow-sm space-y-4">
        <p class="text-base md:text-lg text-slate-800 dark:text-gray-100 leading-relaxed">
          ABLX Trade was created to remove friction from everyday digital value exchange. Whether someone is converting a gift card after freelance work, managing crypto holdings, paying utility bills, or supporting family across borders, they deserve clear rates and dependable settlement.
        </p>
        <p class="text-slate-600 dark:text-slate-300 leading-relaxed">
          <strong class="text-slate-900 dark:text-white">ABLX Trade is operated by Ablx Premium Service Limited.</strong>
          Built for customers in Nigeria, available in Kenya, and open to customers globally, our platform brings together practical tools in one straightforward experience on web, iOS, and Android.
        </p>
      </div>
    </div>
  </section>

  <!-- Our platform and services -->
  <section id="services" class="fade-in py-16 md:py-20 bg-[#F4F7FB] dark:bg-gray-950">
    <div class="container mx-auto px-4 sm:px-6">
      <div class="max-w-3xl mb-10">
        <h2 class="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-3">
          Our platform and services
        </h2>
        <p class="text-base md:text-lg text-slate-600 dark:text-slate-300">
          Four core services designed for everyday users, freelancers, students, teachers, and small business owners.
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <article
          v-for="service in services"
          :key="service.title"
          class="card-hover h-full flex flex-col justify-between gap-4 p-5 rounded-[1.5rem] bg-white dark:bg-gray-900 border border-slate-100 dark:border-gray-800 shadow-sm"
        >
          <div class="flex flex-col gap-4">
            <img :src="service.image" :alt="service.imageAlt" loading="lazy" class="w-full h-52 object-cover rounded-2xl">
            <div class="flex items-start justify-between gap-4">
              <div>
                <h3 class="text-xl font-bold text-slate-900 dark:text-white">{{ service.title }}</h3>
                <p class="text-sm text-slate-500 dark:text-slate-400">{{ service.subtitle }}</p>
              </div>
              <div class="w-10 h-10 rounded-xl bg-[#F8FAFC] dark:bg-gray-950 border border-slate-100 dark:border-gray-800 text-[#1D4ED8] flex items-center justify-center">
                <i :class="service.icon" aria-hidden="true"></i>
              </div>
            </div>
            <p class="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{{ service.description }}</p>
          </div>
          <NuxtLink :to="service.href" class="inline-flex items-center gap-2 text-[#1D4ED8] dark:text-sky-300 font-semibold hover:underline">
            {{ service.cta }}
            <i class="fas fa-arrow-right text-sm" aria-hidden="true"></i>
          </NuxtLink>
        </article>
      </div>
    </div>
  </section>

  <!-- Values that guide every transaction -->
  <section class="fade-in py-16 md:py-20 bg-white dark:bg-gray-900">
    <div class="container mx-auto px-4 sm:px-6">
      <div class="max-w-3xl mb-10">
        <h2 class="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-3">
          Values that guide every transaction
        </h2>
        <p class="text-base md:text-lg text-slate-600 dark:text-slate-300">
          Clear communication, dependable technology, and accessible support.
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-5">
        <article
          v-for="value in values"
          :key="value.title"
          class="card-hover h-full p-6 rounded-[1.5rem] bg-[#F8FAFC] dark:bg-gray-950 border border-slate-100 dark:border-gray-800"
        >
          <div class="w-11 h-11 rounded-full bg-sky-50 dark:bg-sky-500/10 text-[#1D4ED8] flex items-center justify-center mb-4">
            <i :class="value.icon" aria-hidden="true"></i>
          </div>
          <h3 class="text-xl font-bold text-slate-900 dark:text-white mb-2">{{ value.title }}</h3>
          <p class="text-slate-600 dark:text-slate-300 leading-relaxed">{{ value.description }}</p>
        </article>
      </div>
    </div>
  </section>

  <FAQ />

  <CTA />
</main>
<Footer />
</div>
</template>

<script setup>
import { APP_URL } from '~/composables/usePageSeo'

usePageSeo({
  title: 'About ABLX Trade | Our Platform and Services',
  description: 'Learn about ABLX Trade, the platform operated by Ablx Premium Service Limited, and the digital services available to customers.',
  path: '/about',
  image: '/og/about.jpg',
  imageAlt: 'About ABLX Trade, operated by Ablx Premium Service Limited',
})

const services = [
  {
    title: 'Gift card trading',
    subtitle: 'Transparent live rates',
    description: 'Trade popular gift cards at clear upfront rates with fast verification and payout straight to your wallet or local bank.',
    href: '/sell-gift-cards',
    cta: 'Trade gift cards',
    icon: 'fas fa-gift',
    image: '/images/home/design/design-gift-woman.jpg',
    imageAlt: 'Customer trading gift cards on a smartphone',
  },
  {
    title: 'Crypto trading',
    subtitle: 'Supported digital assets',
    description: 'Buy, sell, and convert supported cryptocurrencies cleanly without cluttered order books or confusing steps.',
    href: '/crypto-trading',
    cta: 'Trade crypto',
    icon: 'fab fa-bitcoin',
    image: '/images/home/design/design-crypto-woman.jpg',
    imageAlt: 'Customer checking crypto exchange rates on a phone',
  },
  {
    title: 'Bill payments',
    subtitle: 'Airtime, data, power and TV',
    description: 'Pay everyday bills—airtime, mobile data, electricity, and TV subscriptions—directly from your ABLX Trade balance.',
    href: '/bill-payments',
    cta: 'Pay bills',
    icon: 'fas fa-file-invoice',
    image: '/images/home/design/design-bills-woman.jpg',
    imageAlt: 'Customer paying household bills on a smartphone',
  },
  {
    title: 'Cross-border payments',
    subtitle: 'Live corridors in-app',
    description: 'Send money across borders; available routes shown in the app with upfront exchange rates before you confirm.',
    href: '/naira-to-kenya-shilling',
    cta: 'See conversion routes',
    icon: 'fas fa-exchange-alt',
    image: '/images/home/design/design-fx-man.jpg',
    imageAlt: 'Customer sending a cross-border payment from a phone',
  },
]

const values = [
  {
    title: 'Clear rates upfront',
    description: 'You see the exact amount you will receive before initiating any trade or cross-border transfer.',
    icon: 'fas fa-eye',
  },
  {
    title: 'Built for speed',
    description: 'Streamlined verification and settlement workflows help everyday users move value without unnecessary waiting.',
    icon: 'fas fa-bolt',
  },
  {
    title: 'Real human support',
    description: 'Reach our team directly by email or regional phone lines in Nigeria and Kenya whenever you need assistance.',
    icon: 'fas fa-headset',
  },
]
</script>
