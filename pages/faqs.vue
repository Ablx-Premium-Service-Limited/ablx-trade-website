<template>
  <div class="min-h-screen bg-[#F4F7FB] dark:bg-gray-950 text-slate-800 dark:text-gray-100">
    <Navigation />

    <main>
      <section class="fade-in pt-24 pb-12 md:pt-32 md:pb-16">
        <div class="container mx-auto px-4 sm:px-6">
          <div class="max-w-4xl mx-auto flex flex-col gap-6">
            <div class="inline-flex items-center self-start bg-emerald-50 dark:bg-emerald-500/10 text-emerald-800 dark:text-emerald-300 rounded-full px-4 py-2">
              <i class="fas fa-question-circle mr-2 text-base" aria-hidden="true"></i>
              <span class="text-sm font-semibold">Help Center · Always Up-to-Date</span>
            </div>

            <h1 class="text-4xl md:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight">
              Find Your Answers
            </h1>

            <p class="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
              Clear answers about ABLX Trade accounts, verification, gift card and crypto transactions, payments, withdrawals, and support.
            </p>

            <div class="relative">
              <i class="fas fa-search absolute left-5 top-1/2 -translate-y-1/2 text-slate-400" aria-hidden="true"></i>
              <input
                v-model="searchQuery"
                type="search"
                aria-label="Search frequently asked questions"
                placeholder="Search accounts, gift cards, crypto, withdrawals, or support..."
                class="w-full min-h-[56px] pl-14 pr-6 py-3.5 rounded-full bg-white dark:bg-gray-900 border border-slate-200 dark:border-gray-700 text-slate-900 dark:text-white placeholder:text-slate-400 shadow-sm focus:outline-none focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/20"
              />
            </div>

            <div
              v-if="categories.length > 1"
              role="group"
              aria-label="Filter FAQs by category"
              class="flex flex-wrap items-center gap-2"
            >
              <button
                v-for="category in categories"
                :key="category.id"
                type="button"
                :aria-pressed="activeCategory === category.id ? 'true' : 'false'"
                :class="[
                  'min-h-[44px] px-4 py-2 rounded-full text-sm font-semibold transition-colors',
                  activeCategory === category.id
                    ? 'bg-[#1D4ED8] text-white'
                    : 'bg-white dark:bg-gray-900 text-slate-800 dark:text-gray-100 border border-slate-200 dark:border-gray-700 hover:border-[#1D4ED8]',
                ]"
                @click="activeCategory = category.id"
              >
                {{ category.name }}
              </button>
            </div>
          </div>
        </div>
      </section>

      <section class="fade-in py-12 md:py-16 bg-white dark:bg-gray-900">
        <div class="container mx-auto px-4 sm:px-6">
          <div class="max-w-4xl mx-auto flex flex-col gap-4">
            <div class="flex items-center justify-between gap-4 mb-2">
              <h2 class="text-2xl md:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                All questions and answers
              </h2>
              <span class="text-sm font-semibold text-slate-500 dark:text-slate-400 tabular-nums">
                {{ filteredFaqs.length }} {{ filteredFaqs.length === 1 ? 'answer' : 'answers' }}
              </span>
            </div>

            <div
              v-if="pending"
              class="p-8 rounded-[1.5rem] bg-[#F8FAFC] dark:bg-gray-950 border border-slate-100 dark:border-gray-800 text-center"
            >
              <p class="text-slate-600 dark:text-slate-300">Loading frequently asked questions...</p>
            </div>

            <div
              v-else-if="errorMessage"
              class="p-8 rounded-[1.5rem] bg-[#F8FAFC] dark:bg-gray-950 border border-slate-100 dark:border-gray-800 text-center"
            >
              <p class="text-slate-600 dark:text-slate-300">{{ errorMessage }}</p>
            </div>

            <article
              v-for="faq in filteredFaqs"
              v-else
              :key="faq.id || faq.question"
              class="p-6 rounded-[1.5rem] bg-[#F8FAFC] dark:bg-gray-950 border border-slate-100 dark:border-gray-800 shadow-sm flex flex-col gap-2"
            >
              <span v-if="faq.categoryLabel" class="text-sm font-semibold text-[#1D4ED8] dark:text-sky-300">{{ faq.categoryLabel }}</span>
              <h3 class="text-lg md:text-xl font-bold text-slate-900 dark:text-white">{{ faq.question }}</h3>
              <div class="text-slate-600 dark:text-slate-300 leading-relaxed faq-answer" v-html="faq.answerHtml"></div>
            </article>

            <div
              v-if="!pending && !errorMessage && filteredFaqs.length === 0"
              class="p-8 rounded-[1.5rem] bg-[#F8FAFC] dark:bg-gray-950 border border-slate-100 dark:border-gray-800 text-center"
            >
              <p class="text-slate-600 dark:text-slate-300">
                No matching questions found. Try another keyword or
                <NuxtLink to="/contact-us" class="text-[#1D4ED8] dark:text-sky-300 hover:underline">contact customer support</NuxtLink>.
              </p>
            </div>
          </div>
        </div>
      </section>

      <CTA />
    </main>

    <Footer />
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import { MARKETING_FAQS } from '~/utils/marketingFaqs'

usePageSeo({
  title: 'ABLX Trade FAQs | Accounts, Gift Cards and Payments',
  description: 'Find answers about ABLX Trade accounts, verification, gift card and crypto transactions, payments, withdrawals and support.',
  path: '/faqs',
  image: '/og/faqs.jpg',
  imageAlt: 'ABLX Trade frequently asked questions',
})

const FAQS_API_URL = 'https://api.ablxtrade.com/api/faqs'

const searchQuery = ref('')
const activeCategory = ref('all')

const extractFaqItems = (payload) => {
  if (Array.isArray(payload)) return payload
  if (Array.isArray(payload?.data)) return payload.data
  if (Array.isArray(payload?.data?.data)) return payload.data.data
  return []
}

const extractLastPage = (payload) => {
  const lastPage = payload?.data?.last_page ?? payload?.last_page ?? 1
  return Number(lastPage) || 1
}

const formatCategoryLabel = (value) =>
  String(value)
    .replace(/[-_]+/g, ' ')
    .replace(/\b\w/g, (char) => char.toUpperCase())

const sanitizeFaqHtml = (value) =>
  String(value || '')
    .replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, '')
    .replace(/\son\w+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, '')

const toAnswerHtml = (answer) => {
  const raw = String(answer || '').trim()
  if (!raw) return ''
  if (/<[a-z][\s\S]*>/i.test(raw)) return sanitizeFaqHtml(raw)
  return sanitizeFaqHtml(raw).replace(/\n/g, '<br>')
}

const normalizeFaq = (item, index) => {
  const category = item.category || item.category_name || item.type || ''
  return {
    id: item.id ?? `faq-${index}`,
    question: item.question || item.title || '',
    answer: item.answer || item.content || '',
    answerHtml: toAnswerHtml(item.answer || item.content || ''),
    category: category ? String(category).toLowerCase() : '',
    categoryLabel: category ? formatCategoryLabel(category) : '',
  }
}

const fallbackFaqs = () => MARKETING_FAQS.map(normalizeFaq).filter((faq) => faq.question)

const fetchFaqs = async () => {
  try {
    const headers = { Accept: 'application/json' }
    const first = await $fetch(FAQS_API_URL, {
      query: { page: 1, limit: 100 },
      headers,
    })

    const items = [...extractFaqItems(first)]
    const lastPage = extractLastPage(first)

    for (let page = 2; page <= lastPage; page += 1) {
      const next = await $fetch(FAQS_API_URL, {
        query: { page, limit: 100 },
        headers,
      })
      items.push(...extractFaqItems(next))
    }

    const normalized = items.map(normalizeFaq).filter((faq) => faq.question)
    if (normalized.length) return normalized
  } catch {
    // The public FAQ API currently requires a signed-in session.
  }

  return fallbackFaqs()
}

const { data: faqs, pending, error } = await useAsyncData('marketing-faqs', fetchFaqs, {
  default: () => fallbackFaqs(),
})

const errorMessage = computed(() => {
  if (!error.value || (faqs.value || []).length) return ''
  return 'Unable to load frequently asked questions right now. Please try again later or contact customer support.'
})

const categories = computed(() => {
  const unique = [...new Set((faqs.value || []).map((faq) => faq.category).filter(Boolean))]
  return [
    { id: 'all', name: 'All topics' },
    ...unique.map((id) => ({
      id,
      name: formatCategoryLabel(id),
    })),
  ]
})

const filteredFaqs = computed(() => {
  const query = searchQuery.value.trim().toLowerCase()

  return (faqs.value || []).filter((faq) => {
    const matchesCategory = activeCategory.value === 'all' || faq.category === activeCategory.value
    const haystack = [faq.categoryLabel, faq.question, faq.answer].join(' ').toLowerCase()
    const matchesQuery = !query || haystack.includes(query)
    return matchesCategory && matchesQuery
  })
})
</script>

<style scoped>
.faq-answer :deep(a) {
  color: #1d4ed8;
  text-decoration: underline;
}

.faq-answer :deep(p + p) {
  margin-top: 0.75rem;
}
</style>
