<template>
  <section id="testimonials" class="fade-in py-16 md:py-20 bg-white dark:bg-gray-900">
    <div class="container mx-auto px-4 sm:px-6">
      <div class="max-w-3xl mb-10">
        <h2 class="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-3">
          Trusted by everyday people in Nigeria, Kenya and beyond
        </h2>
        <p class="text-base md:text-lg text-slate-600 dark:text-slate-300">
          Join thousands of customers using ABLX Trade in Nigeria, Kenya, and globally
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        <article
          v-for="testimonial in testimonials"
          :key="testimonial.id"
          class="rounded-[1.5rem] border border-slate-100 dark:border-gray-800 bg-[#F8FAFC] dark:bg-gray-950 p-6"
        >
          <p class="text-slate-700 dark:text-slate-200 leading-relaxed mb-5">{{ testimonial.content }}</p>
          <div class="flex items-center gap-3">
            <img
              :src="testimonial.photo"
              :alt="`${testimonial.name}, ${testimonial.role} from ${testimonial.location}`"
              class="w-12 h-12 rounded-full object-cover"
              loading="lazy"
            />
            <div>
              <h3 class="font-bold text-slate-900 dark:text-white">{{ testimonial.name }}</h3>
              <p class="text-sm text-slate-500">{{ testimonial.role }}, {{ testimonial.location }}</p>
            </div>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<script setup>
const testimonials = [
  {
    id: 1,
    name: 'Chinedu O.',
    location: 'Lagos, Nigeria',
    role: 'Business Owner',
    photo: '/images/home/design/design-avatar-5.jpg',
    content: '"Sending money to family abroad has never been easier. The transaction is instant compared with traditional banks."',
  },
  {
    id: 2,
    name: 'Amina K.',
    location: 'Nairobi, Kenya',
    role: 'Freelancer',
    photo: '/images/home/design/design-avatar-1.jpg',
    content: '"I use ABLX for all my bill payments and crypto investments. The interface is so user-friendly and the customer support is excellent."',
  },
  {
    id: 3,
    name: 'James M.',
    location: 'Accra, Ghana',
    role: 'Digital Marketer',
    photo: '/images/home/design/design-avatar-3.jpg',
    content: '"As a freelancer working with international clients, ABLX has made receiving payments and converting to local currency seamless."',
  },
  {
    id: 4,
    name: 'Sarah T.',
    location: 'Kampala, Uganda',
    role: 'Teacher',
    photo: '/images/home/design/design-avatar-4.jpg',
    content: '"The security features give me peace of mind. I can manage my finances safely and the multi-currency support is a game-changer!"',
  },
  {
    id: 5,
    name: 'David L.',
    location: 'Abuja, Nigeria',
    role: 'Entrepreneur',
    photo: '/images/home/design/design-avatar-2.jpg',
    content: '"ABLX has revolutionized how I handle cross-border transactions. Fast, reliable, and the exchange rates are unbeatable."',
  },
  {
    id: 6,
    name: 'Mariam B.',
    location: 'Dar es Salaam, Tanzania',
    role: 'Student',
    photo: '/images/home/design/design-avatar-6.jpg',
    content: '"From savings to investments and everyday transactions, ABLX is my all-in-one financial solution. Highly recommended!"',
  },
]
</script>
