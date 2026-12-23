<template>
  <div class="min-h-screen bg-gray-50 dark:bg-gray-950 text-gray-800 dark:text-gray-100">
    <Navigation />

    <article class="pt-28 pb-16">
      <div class="container mx-auto px-4 sm:px-6 max-w-3xl">
        <h1 class="text-3xl md:text-5xl font-bold leading-tight mb-6 text-gray-900 dark:text-gray-100">
          {{ page.h1 }}
        </h1>
        <p class="text-lg leading-relaxed mb-8 text-gray-700 dark:text-gray-300">
          {{ page.intro }}
        </p>

        <ServiceCtas class="mb-12" />

        <section v-for="section in page.sections" :key="section.heading" class="mb-10">
          <h2 class="text-2xl md:text-3xl font-bold mb-4 text-gray-900 dark:text-gray-100">
            {{ section.heading }}
          </h2>
          <p v-if="section.text" class="text-base md:text-lg leading-relaxed mb-4 text-gray-700 dark:text-gray-300">
            {{ section.text }}
          </p>
          <ol v-if="section.ordered" class="list-decimal pl-6 space-y-2 text-base md:text-lg text-gray-700 dark:text-gray-300">
            <li v-for="item in section.ordered" :key="item">{{ item }}</li>
          </ol>
          <ul v-if="section.bullets" class="list-disc pl-6 space-y-2 text-base md:text-lg text-gray-700 dark:text-gray-300">
            <li v-for="item in section.bullets" :key="item">{{ item }}</li>
          </ul>
        </section>

        <section class="mb-10">
          <h2 class="text-2xl md:text-3xl font-bold mb-6 text-gray-900 dark:text-gray-100">
            Frequently asked questions
          </h2>
          <div class="space-y-6">
            <div v-for="faq in page.faqs" :key="faq.question">
              <h3 class="text-xl font-bold mb-2 text-gray-900 dark:text-gray-100">{{ faq.question }}</h3>
              <p class="text-base md:text-lg leading-relaxed text-gray-700 dark:text-gray-300">{{ faq.answer }}</p>
            </div>
          </div>
        </section>

        <section class="mb-10 p-6 md:p-8 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800">
          <h2 class="text-2xl md:text-3xl font-bold mb-4 text-gray-900 dark:text-gray-100">
            {{ page.closingHeading }}
          </h2>
          <p class="text-base md:text-lg leading-relaxed mb-6 text-gray-700 dark:text-gray-300">
            {{ page.closingText }}
          </p>
          <ServiceCtas />
        </section>

        <section>
          <h2 class="text-2xl font-bold mb-4 text-gray-900 dark:text-gray-100">Related pages</h2>
          <ul class="space-y-2">
            <li v-for="link in page.related" :key="link.href">
              <a :href="link.href" class="text-blue-700 dark:text-blue-300 font-medium hover:underline">
                {{ link.label }}
              </a>
            </li>
          </ul>
        </section>
      </div>
    </article>

    <Footer />
  </div>
</template>

<script setup>
defineProps({
  page: {
    type: Object,
    required: true,
  },
})
</script>
