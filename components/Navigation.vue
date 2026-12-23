<template>
 <nav class="w-full z-50 fixed transition-all duration-300 bg-white/95 dark:bg-gray-950/95 backdrop-blur-md shadow-sm">
 <div class="container mx-auto w-full px-4 md:py-4 py-1">
 <div class="flex justify-between w-full items-center">
 <div class="flex items-center">
 <a href="/" class="flex items-center gap-2">
 <div class="w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold text-lg">
 <img :src="'/favi.png'" alt="ABLX Trade logo" class="w-10 h-10" />
 </div>
 <span class="font-display font-extrabold text-slate-900 dark:text-white">ABLX Trade</span>
 </a>
 </div>

 <div class="hidden md:flex items-center space-x-8">
 <div class="relative" @mouseenter="servicesOpen = true" @mouseleave="servicesOpen = false">
 <button
 type="button"
 class="nav-link font-medium transition-all duration-300 relative group text-slate-700 hover:text-slate-900 dark:text-slate-200 dark:hover:text-white"
 :aria-expanded="servicesOpen ? 'true' : 'false'"
 aria-haspopup="true"
 @click="servicesOpen = !servicesOpen"
 >
 Services
 </button>
 <div
 v-show="servicesOpen"
 class="absolute left-0 mt-2 w-72 rounded-xl bg-white dark:bg-gray-900 shadow-xl border border-gray-100 dark:border-gray-700 py-2"
 >
 <a
 v-for="service in serviceLinks"
 :key="service.href"
 :href="service.href"
 class="block px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-blue-50 dark:hover:bg-gray-800"
 >
 {{ service.name }}
 </a>
 </div>
 </div>

 <a v-for="link in navigationLinks" :key="link.name" :href="link.href"
 class="nav-link font-medium transition-all duration-300 relative group text-slate-700 hover:text-slate-900 dark:text-slate-200 dark:hover:text-white">
 {{ link.name }}
 <span
 class="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#1D4ED8] transition-all duration-300 group-hover:w-full"></span>
 </a>
 </div>

 <div class="hidden lg:flex items-center space-x-4">
 <ThemeToggle :light="true" />
 <a href="https://app.ablxtrade.com"
 class="px-6 py-2.5 font-semibold shadow-lg hover:shadow-xl transition-all duration-300 rounded-full bg-[#1D4ED8] text-white hover:bg-[#1E40AF]"
 >
 Open ABLX Trade
 </a>
 </div>

 <div class="md:hidden flex items-center space-x-1">
 <ThemeToggle :light="true" />
 <button class="p-2 rounded-lg transition-colors text-slate-800 dark:text-gray-100"
 :aria-expanded="mobileMenuOpen ? 'true' : 'false'"
 aria-label="Open menu"
 @click="toggleMobileMenu">
 <i class="fas fa-bars text-xl"></i>
 </button>
 </div>
 </div>

 <div
 class="md:hidden mt-4 backdrop-blur-md rounded-2xl border overflow-hidden transition-all duration-300 bg-white dark:bg-gray-900 border-slate-100 dark:border-gray-800"
 :class="mobileMenuOpen ? 'max-h-[40rem] opacity-100' : 'max-h-0 opacity-0'"
 >
 <div class="p-6 space-y-4">
 <div>
 <p class="font-semibold py-2 text-slate-900 dark:text-gray-100">Services</p>
 <a
 v-for="service in serviceLinks"
 :key="service.href"
 :href="service.href"
 class="block font-medium py-2 pl-3 transition-colors border-b border-slate-100 dark:border-gray-800 text-slate-800 dark:text-gray-100 hover:text-[#1D4ED8]"
 @click="closeMobileMenu"
 >
 {{ service.name }}
 </a>
 </div>
 <a v-for="link in navigationLinks" :key="link.name" :href="link.href"
 class="block font-medium py-2 transition-colors border-b border-slate-100 dark:border-gray-800 last:border-b-0 text-slate-800 dark:text-gray-100 hover:text-[#1D4ED8]"
 @click="closeMobileMenu">
 {{ link.name }}
 </a>
 <div class="pt-4 space-y-3">
 <a
 href="https://app.ablxtrade.com"
 class="block w-full text-center px-4 py-3 font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 bg-[#1D4ED8] text-white"
 >
 Open ABLX Trade
 </a>
 </div>
 </div>
 </div>
 </div>
 </nav>
</template>

<script setup>
import { ref } from 'vue'

const mobileMenuOpen = ref(false)
const servicesOpen = ref(false)

const serviceLinks = [
 { name: 'Sell gift cards', href: '/sell-gift-cards' },
 { name: 'Crypto trading', href: '/crypto-trading' },
 { name: 'Bill payments', href: '/bill-payments' },
 { name: 'Naira to Kenyan shilling conversion', href: '/naira-to-kenya-shilling' },
]

const navigationLinks = [
 { name: 'About Us', href: '/about' },
 { name: 'Testimonials', href: '/#testimonials' },
 { name: 'Contact Us', href: '/contact-us' },
 { name: 'FAQs', href: '/faqs' }
]

const toggleMobileMenu = () => {
 mobileMenuOpen.value = !mobileMenuOpen.value
}
const closeMobileMenu = () => {
 mobileMenuOpen.value = false
}
</script>

<style scoped>
.nav-link {
 position: relative;
 padding: 8px 0;
 transition: all 0.3s ease;
}
html {
 scroll-behavior: smooth;
}
button:focus-visible,
a:focus-visible {
 outline-offset: 2px;
 border-radius: 8px;
}
</style>