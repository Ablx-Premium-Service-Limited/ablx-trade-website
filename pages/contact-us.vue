<template>
  <div class="min-h-screen bg-[#F4F7FB] dark:bg-gray-950 text-slate-800 dark:text-gray-100">
    <Navigation />

    <div
      v-if="toast.show"
      :class="[
        'fixed top-4 right-4 z-50 max-w-sm w-full p-4 rounded-lg shadow-lg transform transition-all duration-300',
        toast.type === 'success'
          ? 'bg-green-50 dark:bg-green-500/10 border border-green-200 dark:border-green-500/30'
          : 'bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/30',
      ]"
      role="alert"
      @click="toast.show = false"
    >
      <div class="flex items-center">
        <div
          :class="[
            'flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center mr-3',
            toast.type === 'success'
              ? 'bg-green-100 dark:bg-green-500/20 text-green-600 dark:text-green-400'
              : 'bg-red-100 dark:bg-red-500/20 text-red-600 dark:text-red-400',
          ]"
        >
          <i :class="toast.type === 'success' ? 'fas fa-check' : 'fas fa-exclamation-triangle'"></i>
        </div>
        <div class="flex-1">
          <p
            :class="[
              'font-medium text-sm',
              toast.type === 'success' ? 'text-green-800 dark:text-green-300' : 'text-red-800 dark:text-red-300',
            ]"
          >
            {{ toast.message }}
          </p>
        </div>
        <button class="ml-4 text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300 transition-colors" type="button">
          <i class="fas fa-times"></i>
        </button>
      </div>
    </div>

    <main>
      <section class="fade-in pt-24 pb-12 md:pt-32 md:pb-16">
        <div class="container mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
          <div>
            <h1 class="text-4xl md:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-6 leading-tight">
              Get in Touch
            </h1>

            <p class="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl">
              Need help with your account, a transaction, or one of our services? Send us a message or reach our regional support teams directly.
            </p>
          </div>

          <div>
            <img
              src="/images/home/support-woman.jpg"
              alt="ABLX Trade customer support specialist wearing a headset"
              class="w-full h-[320px] sm:h-[420px] lg:h-[480px] object-cover rounded-[1.75rem] shadow-xl"
            />
          </div>
        </div>
      </section>

      <section class="fade-in pb-16 md:pb-20">
        <div class="container mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div class="lg:col-span-7 p-6 md:p-8 rounded-[1.5rem] bg-white dark:bg-gray-900 border border-slate-100 dark:border-gray-800 shadow-sm">
            <h2 class="text-2xl md:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-2">
              Send us a message
            </h2>
            <p class="text-slate-600 dark:text-slate-300 mb-8">
              Include your registered email or transaction reference so our team can assist you faster.
            </p>

            <form class="space-y-5" @submit.prevent="submitForm">
              <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label for="firstName" class="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">First name</label>
                  <input
                    id="firstName"
                    v-model="form.firstName"
                    type="text"
                    required
                    placeholder="Chinedu"
                    class="w-full min-h-[48px] px-4 py-3 rounded-xl bg-white dark:bg-gray-950 border border-slate-200 dark:border-gray-700 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/20"
                  />
                </div>
                <div>
                  <label for="lastName" class="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Last name</label>
                  <input
                    id="lastName"
                    v-model="form.lastName"
                    type="text"
                    required
                    placeholder="Okafor"
                    class="w-full min-h-[48px] px-4 py-3 rounded-xl bg-white dark:bg-gray-950 border border-slate-200 dark:border-gray-700 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/20"
                  />
                </div>
              </div>

              <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label for="email" class="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Email</label>
                  <div class="relative">
                    <i class="fas fa-envelope absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" aria-hidden="true"></i>
                    <input
                      id="email"
                      v-model="form.email"
                      type="email"
                      required
                      inputmode="email"
                      placeholder="you@example.com"
                      class="w-full min-h-[48px] pl-11 pr-4 py-3 rounded-xl bg-white dark:bg-gray-950 border border-slate-200 dark:border-gray-700 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/20"
                    />
                  </div>
                </div>
                <div>
                  <label for="phone" class="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Phone</label>
                  <div class="relative">
                    <i class="fas fa-phone absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" aria-hidden="true"></i>
                    <input
                      id="phone"
                      v-model="form.phone"
                      type="tel"
                      inputmode="tel"
                      placeholder="+234 810 000 0000"
                      class="w-full min-h-[48px] pl-11 pr-4 py-3 rounded-xl bg-white dark:bg-gray-950 border border-slate-200 dark:border-gray-700 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/20"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label for="subject" class="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Subject</label>
                <select
                  id="subject"
                  v-model="form.subject"
                  required
                  class="w-full min-h-[48px] px-4 py-3 rounded-xl bg-white dark:bg-gray-950 border border-slate-200 dark:border-gray-700 text-slate-900 dark:text-white focus:outline-none focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/20"
                >
                  <option value="">Select a topic</option>
                  <option value="crypto-trading">Crypto Trading Support</option>
                  <option value="payments">Cross-Border Payments</option>
                  <option value="bill-payments">Bill Payments</option>
                  <option value="airtime-data">Airtime &amp; Data</option>
                  <option value="account">Account Issues</option>
                  <option value="security">Security Concerns</option>
                  <option value="partnership">Partnership Inquiry</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label for="message" class="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Message</label>
                <textarea
                  id="message"
                  v-model="form.message"
                  rows="5"
                  required
                  placeholder="Share details about your account, trade, or question..."
                  class="w-full px-4 py-3 rounded-xl bg-white dark:bg-gray-950 border border-slate-200 dark:border-gray-700 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/20 resize-none"
                ></textarea>
              </div>

              <button
                type="submit"
                :disabled="isSubmitting"
                class="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-full bg-[#1D4ED8] text-white font-semibold shadow-lg shadow-blue-600/20 hover:bg-[#1E40AF] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <i v-if="!isSubmitting" class="fas fa-paper-plane" aria-hidden="true"></i>
                <i v-else class="fas fa-spinner fa-spin" aria-hidden="true"></i>
                {{ isSubmitting ? 'Sending...' : 'Send message' }}
              </button>
            </form>
          </div>

          <div class="lg:col-span-5 flex flex-col gap-4">
            <article class="p-6 rounded-[1.5rem] bg-white dark:bg-gray-900 border border-slate-100 dark:border-gray-800 shadow-sm">
              <div class="flex items-center gap-3 mb-3">
                <div class="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-500/10 text-[#1D4ED8] flex items-center justify-center">
                  <i class="fas fa-envelope" aria-hidden="true"></i>
                </div>
                <h2 class="text-lg font-bold text-slate-900 dark:text-white">Email support</h2>
              </div>
              <p class="text-sm text-slate-600 dark:text-slate-300 mb-3">
                For account inquiries, transaction checks, and general assistance:
              </p>
              <a href="mailto:support@ablxtrade.com" class="font-semibold text-[#1D4ED8] dark:text-sky-300 hover:underline">
                support@ablxtrade.com
              </a>
            </article>

            <article class="p-6 rounded-[1.5rem] bg-white dark:bg-gray-900 border border-slate-100 dark:border-gray-800 shadow-sm">
              <div class="flex items-center gap-3 mb-3">
                <div class="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-500/10 text-[#1D4ED8] flex items-center justify-center">
                  <i class="fas fa-phone" aria-hidden="true"></i>
                </div>
                <h2 class="text-lg font-bold text-slate-900 dark:text-white">Phone lines</h2>
              </div>
              <p class="text-sm text-slate-600 dark:text-slate-300 mb-3">
                Speak directly with our regional customer support teams:
              </p>
              <div class="flex flex-col gap-1">
                <a href="tel:+2348109657477" class="text-slate-900 dark:text-white hover:underline">Nigeria: +2348109657477</a>
                <a href="tel:+254115392088" class="text-slate-900 dark:text-white hover:underline">Kenya: +254115392088</a>
              </div>
            </article>

            <article class="p-6 rounded-[1.5rem] bg-white dark:bg-gray-900 border border-slate-100 dark:border-gray-800 shadow-sm">
              <div class="flex items-center gap-3 mb-3">
                <div class="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-500/10 text-[#1D4ED8] flex items-center justify-center">
                  <i class="fas fa-map-marker-alt" aria-hidden="true"></i>
                </div>
                <h2 class="text-lg font-bold text-slate-900 dark:text-white">Nigeria office</h2>
              </div>
              <p class="text-slate-900 dark:text-white">19, Olabode Street, Ikotun, Lagos</p>
              <p class="text-sm text-slate-500 dark:text-slate-400 mt-1">Operated by Ablx Premium Service Limited</p>
            </article>

            <article class="p-6 rounded-[1.5rem] bg-white dark:bg-gray-900 border border-slate-100 dark:border-gray-800 shadow-sm">
              <div class="flex items-center gap-3 mb-3">
                <div class="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-500/10 text-[#1D4ED8] flex items-center justify-center">
                  <i class="fas fa-map-marker-alt" aria-hidden="true"></i>
                </div>
                <h2 class="text-lg font-bold text-slate-900 dark:text-white">Kenya office</h2>
              </div>
              <p class="text-slate-900 dark:text-white">Columbia Height, Kiambu, Kenya</p>
              <p class="text-sm text-slate-500 dark:text-slate-400 mt-1">East Africa regional support hub</p>
            </article>
          </div>
        </div>
      </section>

      <section id="faqs" class="fade-in py-16 md:py-20 bg-white dark:bg-gray-900">
        <div class="container mx-auto px-4 sm:px-6">
          <div class="max-w-3xl mx-auto mb-10">
            <h2 class="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-3">
              Support questions &amp; answers
            </h2>
            <p class="text-base md:text-lg text-slate-600 dark:text-slate-300">
              Quick answers about availability and reaching our team.
            </p>
          </div>

          <div class="max-w-3xl mx-auto flex flex-col gap-4">
            <article
              v-for="faq in faqs"
              :key="faq.question"
              class="p-6 rounded-[1.5rem] bg-[#F8FAFC] dark:bg-gray-950 border border-slate-100 dark:border-gray-800"
            >
              <h3 class="text-lg font-bold text-slate-900 dark:text-white mb-2">{{ faq.question }}</h3>
              <p v-if="faq.answerHtml" class="text-slate-600 dark:text-slate-300 leading-relaxed">
                You can email
                <a href="mailto:support@ablxtrade.com" class="text-[#1D4ED8] dark:text-sky-300 hover:underline">support@ablxtrade.com</a>
                or call our Nigeria (+2348109657477) and Kenya (+254115392088) support lines.
              </p>
              <p v-else class="text-slate-600 dark:text-slate-300 leading-relaxed">{{ faq.answer }}</p>
            </article>
          </div>
        </div>
      </section>

      <CTA />
    </main>

    <Footer />
  </div>
</template>

<script setup>
import { ref } from 'vue'

usePageSeo({
  title: 'Contact ABLX Trade | Customer Support',
  description: 'Contact ABLX Trade about your account, a transaction or a service. Find the current support channels and how to reach the team.',
  path: '/contact-us',
  image: '/og/contact.jpg',
  imageAlt: 'Contact ABLX Trade customer support',
})

const form = ref({
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  subject: '',
  message: '',
})

const isSubmitting = ref(false)

const toast = ref({
  show: false,
  message: '',
  type: 'success',
})

const showToast = (message, type = 'success') => {
  toast.value = {
    show: true,
    message,
    type,
  }

  setTimeout(() => {
    toast.value.show = false
  }, 5000)
}

const submitForm = async () => {
  isSubmitting.value = true

  try {
    const response = await $fetch('https://api.ablxtrade.com/api/contact', {
      method: 'POST',
      body: form.value,
    })

    if (response.status === true) {
      showToast(response.message || 'Your message has been sent successfully! We will get back to you soon.', 'success')

      form.value = {
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
      }
    } else {
      showToast(response.message || 'Failed to send message. Please try again.', 'error')
    }
  } catch (error) {
    console.error('Form submission error:', error)

    const errorMessage = error.data?.message ||
      error.data?.statusMessage ||
      error.message ||
      'Failed to send message. Please try again.'
    showToast(errorMessage, 'error')
  } finally {
    isSubmitting.value = false
  }
}

const faqs = [
  {
    question: 'Where is ABLX Trade available?',
    answer: 'ABLX Trade is built for customers in Nigeria, available in Kenya, and open globally.',
  },
  {
    question: 'What should I include when contacting support about a transaction?',
    answer: 'Share the email address on your ABLX Trade account, the service used, and your transaction reference so our team can locate it right away.',
  },
  {
    question: 'How can I reach ABLX Trade directly?',
    answerHtml: true,
  },
]
</script>
