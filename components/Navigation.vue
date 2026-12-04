<template>
  <nav class="w-full z-50 fixed transition-all duration-300" :class="navBackground">
    <div class="container mx-auto w-full px-4 md:py-4 py-1">
      <div class="flex justify-between w-full items-center">
        <!-- Logo -->
        <div class="flex items-center">
          <a href="/">
            <div class="w-12 h-12 rounded-xl flex items-center justify-center text-white font-bold text-lg">
              <img :src="logoSrc" alt="AblxTrade Logo" class="w-12 h-12" />
            </div>
          </a>
        </div>

        <!-- Desktop Navigation -->
        <div class="hidden md:flex items-center space-x-8">
          <a v-for="link in navigationLinks" :key="link.name" :href="link.href"
            class="nav-link font-medium transition-all duration-300 relative group"
            :class="hasLogo ? 'text-white/90 hover:text-white' : 'text-blue-700 hover:text-blue-900 dark:text-blue-300 dark:hover:text-blue-100'">
            {{ link.name }}
            <span
              class="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#00AAFD] transition-all duration-300 group-hover:w-full"></span>
          </a>
        </div>

        <!-- CTA Buttons -->
        <div class="hidden lg:flex items-center space-x-4">
          <ThemeToggle :light="hasLogo" />
          <button :class="hasLogo ? 'border border-white/40' : 'border border-transparent bg-[#00AAFD]'"
            class="px-8 py-2.5 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
            @click="scrollToHero">
            Get Started
          </button>
        </div>

        <!-- Mobile Menu Button -->
        <div class="md:hidden flex items-center space-x-1">
          <ThemeToggle :light="hasLogo" />
          <button class="p-2 rounded-lg transition-colors"
            :class="hasLogo ? 'text-white/90 hover:text-white' : 'text-black-700 hover:text-black-900 dark:text-gray-300 dark:hover:text-white'"
            @click="toggleMobileMenu">
            <i class="fas fa-bars text-xl"></i>
          </button>
        </div>
      </div>

      <!-- Mobile Menu -->
      <div
        class="md:hidden mt-4 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 overflow-hidden transition-all duration-300"
        :class="mobileMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'">
        <div class="p-6 space-y-4">
          <a v-for="link in navigationLinks" :key="link.name" :href="link.href"
            class="block font-medium py-2 transition-colors border-b border-white/10 last:border-b-0"
            @click="closeMobileMenu" :class="hasLogo ? 'text-white/90 hover:text-white' : 'text-black dark:text-gray-100'">
            {{ link.name }}
          </a>
          <div class="pt-4 space-y-3">
            <button
              class="w-full px-4 py-3 text-gray-900 font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
              @click="scrollToHero">
              Get Started
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Background Overlay for Mobile Menu -->
  </nav>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const mobileMenuOpen = ref(false)
const hasLogo = ref(true) // Set to false if logo image is not available
const isScrolled = ref(false)

const navigationLinks = [
  { name: 'About Us', href: '/about' },
  { name: 'Testimonials', href: '/#testimonials' },
  { name: 'Contact Us', href: '/contact-us' },
  { name: 'FAQs', href: '/faqs' }
]

const navBackground = ref('gradient-bg')
const logoSrc = computed(() =>
  hasLogo.value ? '/asset-1-1.png' : '/favi.png'
)

const toggleMobileMenu = () => {
  mobileMenuOpen.value = !mobileMenuOpen.value
}

const closeMobileMenu = () => {
  mobileMenuOpen.value = false
}

const scrollToHero = () => {
  const heroSection = document.getElementById('hero')
  if (heroSection) {
    heroSection.scrollIntoView({ behavior: 'smooth' })
  }
  closeMobileMenu()
}

const handleScroll = () => {
  isScrolled.value = window.scrollY > 50
  // Change background based on scroll position
  navBackground.value = isScrolled.value
    ? 'bg-white/90 dark:bg-gray-900/90 backdrop-blur-md shadow-lg'
    : 'gradient-bg'
  hasLogo.value = !isScrolled.value
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll)
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<style scoped>
.gradient-bg {
  background: linear-gradient(135deg, #00AAFD 0%, #2E53B0 100%);
  position: relative;
  overflow: hidden;
}

:global(.dark .gradient-bg) {
  background: linear-gradient(135deg, #0369a1 0%, #1e3a8a 100%);
}

.nav-link {
  position: relative;
  padding: 8px 0;
  transition: all 0.3s ease;
}

.nav-link:hover {
  transform: translateY(-2px);
}

/* Smooth transitions for mobile menu */
.mobile-menu-enter-active,
.mobile-menu-leave-active {
  transition: all 0.3s ease;
}

.mobile-menu-enter-from,
.mobile-menu-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}

/* Backdrop blur support for older browsers */
@supports not (backdrop-filter: blur(12px)) {
  .backdrop-blur-md {
    background-color: rgba(255, 255, 255, 0.95);
  }
}

/* Custom scroll behavior */
html {
  scroll-behavior: smooth;
}

/* Enhanced focus states for accessibility */
button:focus-visible,
a:focus-visible {
  outline-offset: 2px;
  border-radius: 8px;
}
</style>