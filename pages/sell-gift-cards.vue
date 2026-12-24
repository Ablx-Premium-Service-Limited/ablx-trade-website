<template>
<div class="min-h-screen bg-[#F4F7FB] dark:bg-gray-950 text-slate-800 dark:text-gray-100">
<Navigation />

<main>
  <!-- Hero -->
  <section class="pt-24 pb-16 md:pt-32 md:pb-20">
    <div class="container mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
      <div>
        <div class="inline-flex items-center bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-300 rounded-full px-4 py-2 mb-6">
          <i class="fas fa-gift mr-2 text-base"></i>
          <span class="text-sm font-semibold">Gift card trading</span>
        </div>

        <h1 class="text-4xl md:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-6 leading-tight">
          {{ page.h1 }}
        </h1>

        <p class="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl mb-8">
          {{ page.intro }}
        </p>

        <div class="flex flex-col sm:flex-row gap-3 mb-8">
          <a
            :href="APP_URL"
            class="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#1D4ED8] text-white font-semibold shadow-lg shadow-blue-600/20 hover:bg-[#1E40AF] transition-colors"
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

        <div class="grid grid-cols-3 gap-4 max-w-md">
          <div>
            <div class="text-lg font-extrabold text-slate-900 dark:text-white">Live rates</div>
            <div class="text-sm text-slate-500 dark:text-slate-400">Shown before you submit</div>
          </div>
          <div>
            <div class="text-lg font-extrabold text-slate-900 dark:text-white">Fast check</div>
            <div class="text-sm text-slate-500 dark:text-slate-400">Quick verification</div>
          </div>
          <div>
            <div class="text-lg font-extrabold text-slate-900 dark:text-white">24/7</div>
            <div class="text-sm text-slate-500 dark:text-slate-400">Human support</div>
          </div>
        </div>
      </div>

      <div>
        <img
          src="/images/home/design/design-gift-woman.jpg"
          alt="Customer trading gift cards on a smartphone"
          class="w-full h-[320px] sm:h-[420px] lg:h-[480px] object-cover rounded-[1.75rem] shadow-xl"
        />
      </div>
    </div>
  </section>

  <!-- Gift cards available -->
  <section class="py-16 md:py-20 bg-white dark:bg-gray-900">
    <div class="container mx-auto px-4 sm:px-6">
      <div class="max-w-3xl mb-10">
        <h2 class="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-3">
          {{ page.sections[0].heading }}
        </h2>
        <p class="text-base md:text-lg text-slate-600 dark:text-slate-300">
          {{ page.sections[0].text }}
        </p>
      </div>
    </div>
  </section>

  <!-- How to submit -->
  <section class="py-16 md:py-20 bg-[#F4F7FB] dark:bg-gray-950">
    <div class="container mx-auto px-4 sm:px-6">
      <div class="max-w-3xl mb-10">
        <h2 class="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-3">
          {{ page.sections[1].heading }}
        </h2>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
        <article
          v-for="(step, i) in page.sections[1].ordered"
          :key="step"
          class="card-hover flex gap-4 p-6 rounded-[1.5rem] bg-white dark:bg-gray-900 border border-slate-100 dark:border-gray-800 shadow-sm"
        >
          <div class="flex-shrink-0 w-10 h-10 rounded-full bg-[#1D4ED8] text-white font-bold flex items-center justify-center">
            {{ i + 1 }}
          </div>
          <p class="text-slate-700 dark:text-slate-200 leading-relaxed">{{ step }}</p>
        </article>
      </div>
    </div>
  </section>

  <!-- What to check -->
  <section class="py-16 md:py-20 bg-white dark:bg-gray-900">
    <div class="container mx-auto px-4 sm:px-6">
      <div class="max-w-3xl mb-10">
        <h2 class="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-3">
          {{ page.sections[2].heading }}
        </h2>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
        <article
          v-for="bullet in page.sections[2].bullets"
          :key="bullet"
          class="card-hover flex gap-3 p-6 rounded-[1.5rem] bg-[#F8FAFC] dark:bg-gray-950 border border-slate-100 dark:border-gray-800"
        >
          <div class="flex-shrink-0 w-8 h-8 rounded-full bg-sky-50 dark:bg-sky-500/10 text-[#1D4ED8] flex items-center justify-center">
            <i class="fas fa-check text-sm"></i>
          </div>
          <p class="text-slate-700 dark:text-slate-200 leading-relaxed">{{ bullet }}</p>
        </article>
      </div>
    </div>
  </section>

  <!-- FAQ -->
  <section class="py-16 md:py-20 bg-[#F4F7FB] dark:bg-gray-950">
    <div class="container mx-auto px-4 sm:px-6">
      <div class="max-w-3xl mx-auto text-center mb-10">
        <h2 class="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-3">
          Frequently asked questions
        </h2>
      </div>

      <div class="max-w-3xl mx-auto">
        <FAQItem
          v-for="(faq, i) in page.faqs"
          :key="faq.question"
          :faq="faq"
          :is-active="activeFAQ === i"
          @toggle="activeFAQ = activeFAQ === i ? null : i"
        />
      </div>
    </div>
  </section>

  <!-- Closing CTA -->
  <section class="py-16 md:py-20 bg-[#F4F7FB] dark:bg-gray-950">
    <div class="container mx-auto px-4 sm:px-6">
      <div class="rounded-[1.75rem] bg-gradient-to-r from-[#1D4ED8] to-[#1E3A8A] text-white px-6 py-8 md:px-10 md:py-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
        <div class="max-w-xl">
          <h2 class="text-3xl md:text-4xl font-extrabold tracking-tight mb-3">
            {{ page.closingHeading }}
          </h2>
          <p class="text-white/85 text-base md:text-lg">
            {{ page.closingText }}
          </p>
        </div>

        <div class="flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3">
          <a
            :href="APP_URL"
            class="inline-flex items-center justify-center px-6 py-3 rounded-full bg-[#38BDF8] text-slate-900 font-semibold hover:bg-sky-300 transition-colors"
          >
            Open ABLX Trade
          </a>
          <a
            href="https://apps.apple.com/ng/app/ablxtrade-giftcards-crypto/id6476493549"
            class="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-white text-slate-900 font-semibold"
          >
            <i class="fab fa-apple"></i>
            Get the iOS app
          </a>
          <a
            href="https://play.google.com/store/apps/details?id=app.ablxtrade.com"
            class="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-white text-slate-900 font-semibold"
          >
            <i class="fab fa-google-play"></i>
            Get the Android app
          </a>
        </div>
      </div>
    </div>
  </section>

  <!-- Related pages -->
  <section class="py-16 md:py-20 bg-white dark:bg-gray-900">
    <div class="container mx-auto px-4 sm:px-6">
      <div class="max-w-3xl">
        <h2 class="text-2xl font-bold mb-4 text-slate-900 dark:text-white">Related pages</h2>
        <div class="flex flex-wrap gap-3">
          <NuxtLink
            v-for="link in page.related"
            :key="link.href"
            :to="link.href"
            class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#F8FAFC] dark:bg-gray-950 border border-slate-100 dark:border-gray-800 text-slate-700 dark:text-slate-200 font-medium hover:border-[#1D4ED8] hover:text-[#1D4ED8] transition-colors"
          >
            {{ link.label }}
            <i class="fas fa-arrow-right text-xs"></i>
          </NuxtLink>
        </div>
      </div>
    </div>
  </section>

  <Footer />
</main>
</div>
</template>

<script setup>
import { ref } from 'vue'
import { APP_URL } from '~/composables/usePageSeo'

const activeFAQ = ref(null)

usePageSeo({
  title: 'Sell Gift Cards in Nigeria | ABLX Trade',
  description: 'Find out how to submit supported gift cards through ABLX Trade. Check available card types and current rates in the app.',
  path: '/sell-gift-cards',
  image: '/og/gift-cards.jpg',
  imageAlt: 'Sell gift cards with ABLX Trade',
})

const page = {
  h1: 'Sell Gift Cards with ABLX Trade',
  intro: 'Have a gift card you no longer need? ABLX Trade gives customers a way to submit supported gift cards through the platform and review the available rate before placing a trade. The cards and options available to you are shown in the app.',
  sections: [
    {
      heading: 'Gift cards available for trading',
      text: 'The gift cards available for trade can change. Sign in to ABLX Trade and check the current list before submitting a card. The app shows the options available for your account and the rate shown for the trade.',
    },
    {
      heading: 'How to submit a gift card',
      ordered: [
        'Open ABLX Trade and sign in or create an account.',
        'Go to the gift card section and choose a card from the available list.',
        'Enter the requested card information and follow the submission instructions.',
        'Review the trade details and submit. Follow the in-app status and payment instructions.',
      ],
    },
    {
      heading: 'What to check before submitting',
      bullets: [
        'Confirm that the card type and region match the options shown in the app.',
        'Enter the card details carefully and follow the submission requirements.',
        'Review the rate and the settlement details shown before confirming.',
        'Use ABLX Trade’s official support channels if you need help with a pending or rejected submission.',
      ],
    },
  ],
  faqs: [
    {
      question: 'How can I sell a gift card in Nigeria?',
      answer: 'Open ABLX Trade, sign in, select the gift card option and check the list of supported cards. Follow the instructions in the app to submit your card and review the trade details before confirming.',
    },
    {
      question: 'Which gift cards can I sell?',
      answer: 'The supported list can change. Check the gift card section in the app for the card types and regions currently available to your account.',
    },
    {
      question: 'Where can I see the rate for my gift card?',
      answer: 'Check the rate shown in the app for the selected card before submitting the trade. Rates may vary by card type, region and other trade details.',
    },
    {
      question: 'How do I check the status of a gift card trade?',
      answer: 'Use the transaction or trade history in your ABLX Trade account to review the status. Contact support through the official channels if you need help.',
    },
  ],
  closingHeading: 'Ready to check your gift card options?',
  closingText: 'Open ABLX Trade to see the gift cards currently available and review the trade details before you submit.',
  related: [
    { label: 'Crypto trading', href: '/crypto-trading' },
    { label: 'Bill payments', href: '/bill-payments' },
    { label: 'Naira to Kenyan shilling conversion', href: '/naira-to-kenya-shilling' },
  ],
}
</script>
