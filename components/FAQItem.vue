<template>
  <div class="bg-white dark:bg-gray-900 rounded-2xl border border-slate-100 dark:border-gray-800 p-5 mb-3">
    <button
      type="button"
      class="w-full flex justify-between items-center gap-4 text-left"
      :aria-expanded="isActive ? 'true' : 'false'"
      @click="$emit('toggle')"
    >
      <h3 class="text-base md:text-lg font-bold text-slate-900 dark:text-white">{{ faq.question }}</h3>
      <i :class="`fas fa-chevron-${isActive ? 'up' : 'down'} text-slate-400`"></i>
    </button>
    <div class="mt-3 text-slate-600 dark:text-slate-300">
      <p class="whitespace-pre-line leading-relaxed" v-html="formatAnswer(faq.answer)"></p>

      <div v-if="faq.videoUrl" class="mt-4">
        <h4 class="text-md font-semibold text-slate-800 dark:text-gray-200 mb-3 flex items-center">
          <i class="fas fa-play-circle mr-2 text-red-500"></i>
          Watch Tutorial Video
        </h4>
        <div class="bg-slate-100 dark:bg-gray-950 rounded-lg overflow-hidden">
          <iframe
            class="w-full h-48 md:h-64"
            :src="`https://www.youtube.com/embed/${getVideoId(faq.videoUrl)}`"
            :title="`${faq.question} - Tutorial`"
            frameborder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowfullscreen
          ></iframe>
        </div>
        <p class="text-sm text-slate-500 mt-2">
          Learn more with our step-by-step video guide.
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  faq: {
    type: Object,
    required: true,
    default: () => ({
      id: '',
      question: '',
      answer: '',
      videoUrl: '',
    }),
  },
  isActive: {
    type: Boolean,
    default: false,
  },
})

defineEmits(['toggle'])

const formatAnswer = (answer) => {
  if (!answer) return ''

  return answer
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
}

const getVideoId = (url) => {
  if (!url) return ''

  const patterns = [
    /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&?#]+)/,
    /youtube\.com\/watch\?.*v=([^&?#]+)/,
    /youtu\.be\/([^&?#]+)/,
  ]

  for (const pattern of patterns) {
    const match = url.match(pattern)
    if (match && match[1]) {
      return match[1]
    }
  }

  return url
}
</script>
