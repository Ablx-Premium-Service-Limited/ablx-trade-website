<template>
  <footer class="bg-white dark:bg-gray-950 text-slate-700 dark:text-slate-300 border-t border-slate-100 dark:border-gray-800 py-12">
    <div class="container mx-auto px-4 sm:px-6">
      <div class="grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <div class="flex items-center gap-2 mb-4">
            <img src="/favi.png" alt="ABLX Trade logo" class="w-9 h-9" />
            <span class="font-display font-extrabold text-slate-900 dark:text-white">ABLX Trade</span>
          </div>
          <p class="text-slate-500 dark:text-slate-400">Where value meet exchange.</p>
          <p class="text-slate-500 dark:text-slate-400 mt-3">ABLX Trade is operated by Ablx Premium Service Limited.</p>
          <p class="mt-3">
            <a href="mailto:support@ablxtrade.com" class="hover:text-[#1D4ED8]">support@ablxtrade.com</a>
          </p>
          <p>
            <a href="tel:+2348109657477" class="hover:text-[#1D4ED8]">+2348109657477</a> (Nigeria)
          </p>
          <p>
            <a href="tel:+254115392088" class="hover:text-[#1D4ED8]">+254115392088</a> (Kenya)
          </p>
          <div class="flex space-x-4 mt-4">
            <a href="https://www.facebook.com/profile.php?id=100095155584258" class="text-slate-400 hover:text-[#1D4ED8]" aria-label="ABLX Trade on Facebook"><i
                class="fab fa-facebook-f"></i></a>
            <a href="https://x.com/ablxtrade?s=11&t=0wg6bruDtVmOhaFsfSg3TQ" class="text-slate-400 hover:text-[#1D4ED8]" aria-label="ABLX Trade on X"><i
                class="fab fa-twitter"></i></a>
            <a href="https://www.instagram.com/ablxtrade/?igshid=MzRlODBiNWFlZA%3D%3D"
              class="text-slate-400 hover:text-[#1D4ED8]" aria-label="ABLX Trade on Instagram"><i class="fab fa-instagram"></i></a>
            <a href="https://www.linkedin.com/in/ablxtrade/" class="text-slate-400 hover:text-[#1D4ED8]" aria-label="ABLX Trade on LinkedIn"><i
                class="fab fa-linkedin-in"></i></a>
          </div>
        </div>

        <div>
          <h3 class="text-lg font-bold mb-4 text-slate-900 dark:text-white">Products</h3>
          <ul class="space-y-2">
            <li><a href="/sell-gift-cards" class="text-slate-500 hover:text-[#1D4ED8]">Sell gift cards</a></li>
            <li><a href="/crypto-trading" class="text-slate-500 hover:text-[#1D4ED8]">Crypto trading</a></li>
            <li><a href="/bill-payments" class="text-slate-500 hover:text-[#1D4ED8]">Bill payments</a></li>
            <li><a href="/naira-to-kenya-shilling" class="text-slate-500 hover:text-[#1D4ED8]">Naira to Kenyan shilling conversion</a></li>
            <li><a href="/bill-payments" class="text-slate-500 hover:text-[#1D4ED8]">Airtime & Data</a></li>
          </ul>
        </div>

        <div>
          <h3 class="text-lg font-bold mb-4 text-slate-900 dark:text-white">Company</h3>
          <ul class="space-y-2">
            <li><a href="/about" class="text-slate-500 hover:text-[#1D4ED8]">About Us</a></li>
            <li><a href="/blogs" class="text-slate-500 hover:text-[#1D4ED8]">Blog</a></li>
          </ul>
        </div>

        <div>
          <h3 class="text-lg font-bold mb-4 text-slate-900 dark:text-white">Support</h3>
          <ul class="space-y-2">
            <li><a href="/contact-us" class="text-slate-500 hover:text-[#1D4ED8]">Contact Us</a></li>
            <li><a href="/privacy-policy" class="text-slate-500 hover:text-[#1D4ED8]">Privacy Policy</a></li>
            <li><a href="/terms" class="text-slate-500 hover:text-[#1D4ED8]">Terms of Service</a></li>
          </ul>
        </div>
      </div>

      <div class="border-t border-slate-100 dark:border-gray-800 mt-8 pt-8 text-center text-slate-500">
        <p>&copy; {{ new Date().getFullYear() }} ABLX Trade. All rights reserved.</p>
      </div>
    </div>
  </footer>
</template>

<script>
export default {
  name: 'Footer'
}
</script>
