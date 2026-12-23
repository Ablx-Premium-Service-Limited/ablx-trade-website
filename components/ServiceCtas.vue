<template>
  <div class="flex flex-col sm:flex-row flex-wrap gap-3">
    <a
      :href="APP_URL"
      class="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-[#00AAFD] text-white font-semibold hover:shadow-lg transition-all"
    >
      Open ABLX Trade
    </a>
    <a
      :href="ANDROID_APP_URL"
      class="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-gray-900 text-white font-semibold hover:shadow-lg transition-all"
    >
      Get the Android app
    </a>
    <a
      :href="IOS_APP_URL"
      class="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-white text-blue-700 font-semibold border border-blue-200 hover:shadow-lg transition-all"
    >
      Get the iOS app
    </a>
  </div>
</template>

<script setup>
import { APP_URL, ANDROID_APP_URL, IOS_APP_URL } from '~/composables/usePageSeo'
</script>
