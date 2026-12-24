<template>
  <section id="features" class="fade-in py-16 md:py-20 bg-white dark:bg-gray-900">
    <div class="container mx-auto px-4 sm:px-6">
      <div class="max-w-3xl mb-10">
        <h2 class="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-3">
          One wallet for daily life and business
        </h2>
        <p class="text-base md:text-lg text-slate-600 dark:text-slate-300">
          ABLX provides comprehensive financial tools in one secure, intuitive platform
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-6 gap-4">
        <article
          v-for="feature in features"
          :key="feature.id"
          class="rounded-[1.35rem] border border-slate-100 dark:border-gray-800 bg-[#F8FAFC] dark:bg-gray-950 p-5"
          :class="feature.span"
        >
          <div class="w-10 h-10 rounded-xl bg-white dark:bg-gray-900 border border-slate-100 dark:border-gray-800 text-[#1D4ED8] flex items-center justify-center mb-4">
            <i :class="feature.icon"></i>
          </div>
          <h3 class="text-lg font-bold text-slate-900 dark:text-white mb-2">{{ feature.title }}</h3>
          <p class="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{{ feature.description }}</p>
        </article>
      </div>
    </div>
  </section>
</template>

<script setup>
const features = [
  {
    id: 1,
    icon: 'fa-solid fa-chart-line',
    title: 'Crypto Trading',
    description: 'Buy, sell, and trade cryptocurrencies with competitive rates and instant execution.',
    span: 'xl:col-span-3',
  },
  {
    id: 2,
    icon: 'fa-solid fa-globe-americas',
    title: 'Cross-Border Payments',
    description: 'Send money internationally with low fees and real-time exchange rates.',
    span: 'xl:col-span-3',
  },
  {
    id: 3,
    icon: 'fa-solid fa-tv',
    title: 'TV Subscriptions',
    description: 'Pay for DSTV, GOTV, Startimes and all major TV providers instantly.',
    span: 'xl:col-span-2',
  },
  {
    id: 4,
    icon: 'fa-solid fa-wifi',
    title: 'Airtime & Data',
    description: 'Recharge airtime and purchase data bundles for all networks in seconds.',
    span: 'xl:col-span-2',
  },
  {
    id: 5,
    icon: 'fa-solid fa-wallet',
    title: 'Wallet Funding',
    description: 'Instantly fund betting wallets and gaming accounts securely.',
    span: 'xl:col-span-2',
  },
  {
    id: 6,
    icon: 'fa-solid fa-bolt',
    title: 'Utility Bills',
    description: 'Pay electricity, water, and other utility bills seamlessly.',
    span: 'xl:col-span-3',
  },
  {
    id: 7,
    icon: 'fa-solid fa-exchange-alt',
    title: 'Quick Convert',
    description: 'Convert between currencies and cryptocurrencies in real-time.',
    span: 'xl:col-span-3',
  },
]
</script>
