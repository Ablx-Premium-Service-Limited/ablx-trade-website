<template>
    <!-- Template remains exactly the same - no changes -->
    <div class="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50/30">
        <!-- Navigation -->
        <Navigation />

        <!-- Loading State -->
        <div v-if="loading" class="min-h-screen flex items-center justify-center">
            <div class="text-center">
                <i class="fas fa-spinner fa-spin text-4xl text-blue-500 mb-4"></i>
                <p class="text-xl text-gray-600 dark:text-gray-400">Loading article...</p>
            </div>
        </div>

        <!-- Error State -->
        <div v-else-if="error" class="min-h-screen flex items-center justify-center">
            <div class="text-center max-w-md mx-auto">
                <i class="fas fa-exclamation-triangle text-6xl text-red-500 mb-4"></i>
                <h2 class="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-4">{{ loadFailed ? "Couldn't load article" : "Article Not Found" }}</h2>
                <p class="text-gray-600 dark:text-gray-400 mb-6">{{ loadFailed ? "The blog is unavailable right now. Please try again in a moment." : "The article you're looking for doesn't exist or may have been moved." }}</p>
                <NuxtLink to="/blogs"
                    class="gradient-bg text-white px-6 py-3 rounded-lg hover:shadow-lg transition-all duration-300">
                    Back to Blog
                </NuxtLink>
            </div>
        </div>

        <!-- Blog Content -->
        <div v-else-if="post">
            <!-- Blog Header -->
            <section class="md:pt-24 pt-10 pb-6 bg-white dark:bg-gray-900">
                <div class="container mx-auto px-4 sm:px-6">
                    <div class="max-w-7xl mx-auto">
                        <!-- Breadcrumb -->
                        <nav class="flex items-center space-x-2 text-sm text-gray-500 dark:text-gray-400 mb-8 ">
                            <NuxtLink to="/" class="hover:text-blue-600 transition-colors">Home</NuxtLink>
                            <i class="fas fa-chevron-right text-xs"></i>
                            <NuxtLink to="/blogs" class="hover:text-blue-600 transition-colors">Blog</NuxtLink>
                            <i class="fas fa-chevron-right text-xs"></i>
                            <span class="text-gray-800 dark:text-gray-100 font-medium">{{ post.tags?.[0] || 'General' }}</span>
                        </nav>

                        <!-- Article Header -->
                        <article class="">
                            <div class="flex items-center mb-6">
                                <span
                                    class="bg-gradient-to-r from-blue-500 to-purple-600 text-white text-sm font-medium px-4 py-2 rounded-full">
                                    {{ post.tags?.[0] || 'General' }}
                                </span>
                                <span class="text-gray-500 dark:text-gray-400 text-sm ml-4">{{ formatDate(post.createdAt) }}</span>
                                <div class="flex items-center text-gray-500 dark:text-gray-400 text-sm ml-4">
                                    <i class="fas fa-eye mr-1"></i>
                                    <span>{{ post.views || '1.2K' }}</span>
                                </div>
                                <div class="flex items-center text-gray-500 dark:text-gray-400 text-sm ml-4">
                                    <i class="fas fa-clock mr-1"></i>
                                    <span>{{ calculateReadTime(post.content) }}</span>
                                </div>
                            </div>

                            <h1 class="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-gray-800 dark:text-gray-100 leading-tight">
                                {{ post.title }}
                            </h1>

                        </article>
                    </div>
                </div>
            </section>

            <!-- Featured Image -->
            <section v-if="post.coverImage" class="py-8 bg-white dark:bg-gray-900">
                <div class="container mx-auto px-4 sm:px-6">
                    <div class="max-w-4xl mx-auto ">
                        <div class="relative h-96 rounded-3xl overflow-hidden shadow-2xl">
                            <img :src="post.coverImage" :alt="post.title" class="w-full h-full object-cover">
                            <div class="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                        </div>
                    </div>
                </div>
            </section>

            <!-- Article Content -->
            <section class="py-16 bg-white dark:bg-gray-900">
                <div class="container px-4 sm:px-6">
                    <div class="max-w-7xl mx-auto">
                        <div class="grid grid-cols-1 lg:grid-cols-4 gap-12">
                            <!-- Main Content -->
                            <div class="lg:col-span-3">
                                <article class="prose prose-lg max-w-none ">
                                    <!-- Dynamic Content from JSON -->
                                    <div v-if="post.content" v-html="post.content" class="blog-content"
                                        ref="contentElement"></div>

                                    <!-- Fallback Content -->
                                    <div v-else>
                                        <!-- Introduction -->
                                        <div id="introduction" class="mb-12">
                                            <p class="text-xl text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
                                                This article provides valuable insights into current trends and
                                                developments in the financial technology space.
                                            </p>
                                        </div>

                                        <!-- Key Points -->
                                        <div class="bg-blue-50 rounded-2xl p-8 mb-12">
                                            <h3 class="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-6 flex items-center">
                                                <i class="fas fa-key mr-3 text-blue-500"></i>
                                                Key Takeaways
                                            </h3>
                                            <ul class="space-y-4">
                                                <li class="flex items-start">
                                                    <i class="fas fa-check-circle text-green-500 mr-3 mt-1 text-lg"></i>
                                                    <span class="text-gray-700 dark:text-gray-300">Important insights and analysis</span>
                                                </li>
                                                <li class="flex items-start">
                                                    <i class="fas fa-check-circle text-green-500 mr-3 mt-1 text-lg"></i>
                                                    <span class="text-gray-700 dark:text-gray-300">Current market trends and
                                                        developments</span>
                                                </li>
                                                <li class="flex items-start">
                                                    <i class="fas fa-check-circle text-green-500 mr-3 mt-1 text-lg"></i>
                                                    <span class="text-gray-700 dark:text-gray-300">Future outlook and predictions</span>
                                                </li>
                                            </ul>
                                        </div>

                                        <!-- Conclusion -->
                                        <div id="conclusion" class="mb-12">
                                            <h2 class="text-3xl font-bold text-gray-800 dark:text-gray-100 mb-6">Conclusion</h2>
                                            <p class="text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
                                                The financial technology landscape continues to evolve rapidly, offering
                                                new opportunities and challenges for investors and users alike.
                                            </p>
                                        </div>
                                    </div>

                                    <!-- Call to Action -->
                                    <div
                                        class="bg-gradient-to-br from-green-50 to-blue-50 dark:from-green-500/10 dark:to-blue-500/10 rounded-2xl p-8 border border-green-200 dark:border-green-500/30">
                                        <h3 class="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-4">Start Your Crypto Journey
                                            Today
                                        </h3>
                                        <p class="text-gray-700 dark:text-gray-300 mb-6">
                                            Ready to explore cryptocurrency opportunities? ABLX provides
                                            secure,
                                            user-friendly platforms for trading and managing your digital assets.
                                        </p>
                                        <div class="flex flex-col w-full sm:justify-center sm:flex-row gap-4"
                                            ref="buttons">
                                            <a href="https://apps.apple.com/ng/app/ablxtrade-giftcards-crypto/id6476493549"
                                                class="group px-8 py-4 bg-white text-blue-600 font-bold rounded-xl shadow-2xl hover:shadow-3xl transition-all duration-300 flex items-center justify-center hover:scale-105">
                                                <i class="fab fa-apple mr-3 text-xl"></i>
                                                <div class="text-left">
                                                    <div class="text-xs opacity-70">Download on</div>
                                                    <div>App Store</div>
                                                </div>
                                            </a>

                                            <a href="https://play.google.com/store/apps/details?id=app.ablxtrade.com"
                                                class="group px-8 py-4 bg-gray-900 text-white font-bold rounded-xl shadow-2xl hover:shadow-3xl transition-all duration-300 flex items-center justify-center hover:scale-105">
                                                <i class="fab fa-google-play mr-3 text-xl"></i>
                                                <div class="text-left">
                                                    <div class="text-xs opacity-70">Get it on</div>
                                                    <div>Google Play</div>
                                                </div>
                                            </a>

                                            <a href="https://app.ablxtrade.com" target="_blank"
                                                class="group px-8 py-4 bg-gradient-to-r from-yellow-400 to-yellow-600 text-gray-900 font-bold rounded-xl shadow-2xl hover:shadow-3xl transition-all duration-300 flex items-center justify-center hover:scale-105 border-2 border-yellow-400">
                                                <i class="fas fa-rocket mr-3 text-xl"></i>
                                                <div class="text-left">
                                                    <div class="text-xs opacity-70">Launch</div>
                                                    <div>Web App</div>
                                                </div>
                                            </a>
                                        </div>
                                    </div>
                                </article>

                                <!-- Article Actions -->
                                <div class="flex items-center justify-between py-8 border-t border-gray-200 dark:border-gray-700 mt-12">
                                    <div class="flex items-center space-x-4">
                                        <span class="text-gray-600 dark:text-gray-400">Share this article:</span>
                                        <div class="flex space-x-2">
                                            <button @click="shareOnTwitter"
                                                class="w-10 h-10 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center hover:bg-blue-200 transition-colors">
                                                <i class="fab fa-twitter"></i>
                                            </button>
                                            <button @click="shareOnLinkedIn"
                                                class="w-10 h-10 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center hover:bg-blue-200 transition-colors">
                                                <i class="fab fa-linkedin-in"></i>
                                            </button>
                                            <button @click="shareOnFacebook"
                                                class="w-10 h-10 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center hover:bg-blue-200 transition-colors">
                                                <i class="fab fa-facebook-f"></i>
                                            </button>
                                            <button @click="copyLink"
                                                class="w-10 h-10 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center hover:bg-blue-200 transition-colors">
                                                <i class="fas fa-link"></i>
                                            </button>
                                        </div>
                                    </div>
                                    <button @click="toggleBookmark"
                                        class="flex items-center text-gray-600 dark:text-gray-400 hover:text-blue-600 transition-colors">
                                        <i :class="isBookmarked ? 'fas text-yellow-500' : 'far'"
                                            class="fa-bookmark mr-2"></i>
                                        {{ isBookmarked ? 'Saved' : 'Save for later' }}
                                    </button>
                                </div>
                            </div>

                            <!-- Sidebar -->
                            <div class="lg:col-span-1">
                                <div class="sticky top-24 space-y-8">
                                    <!-- Table of Contents -->
                                    <div v-if="tableOfContents.length > 0"
                                        class="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-100 dark:border-gray-700">
                                        <h3 class="text-xl font-bold mb-4 text-gray-800 dark:text-gray-100 flex items-center">
                                            <i class="fas fa-list-ol mr-3 text-blue-500"></i>
                                            Contents
                                        </h3>
                                        <nav class="space-y-2">
                                            <a v-for="item in tableOfContents" :key="item.id" :href="`#${item.id}`"
                                                class="block text-gray-600 dark:text-gray-400 hover:text-blue-600 transition-colors py-2 border-b border-gray-100 dark:border-gray-700 last:border-b-0"
                                                @click="scrollToSection">
                                                {{ item.text }}
                                            </a>
                                        </nav>
                                    </div>

                                    <!-- Related Posts -->
                                    <div class="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-100 dark:border-gray-700">
                                        <h3 class="text-xl font-bold mb-4 text-gray-800 dark:text-gray-100 flex items-center">
                                            <i class="fas fa-newspaper mr-3 text-green-500"></i>
                                            Related Articles
                                        </h3>
                                        <div class="space-y-4">
                                            <div v-for="related in relatedPosts" :key="related.id"
                                                class="flex items-start p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors duration-300 group">
                                                <img :src="related.coverImage" :alt="related.title"
                                                    class="w-16 h-16 rounded-lg object-cover mr-4 flex-shrink-0">
                                                <div>
                                                    <h4
                                                        class="font-semibold text-gray-800 dark:text-gray-100 text-sm mb-1 group-hover:text-blue-600 transition-colors duration-300 line-clamp-2">
                                                        <NuxtLink :to="blogPathForPost(related)">{{ related.title }}
                                                        </NuxtLink>
                                                    </h4>
                                                    <div class="flex items-center text-gray-500 dark:text-gray-400 text-xs">
                                                        <span>{{ formatDate(related.createdAt) }}</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <!-- Author Bio -->
            <section class="py-16 bg-gray-50 dark:bg-gray-950">
                <div class="container mx-auto px-4 sm:px-6">
                    <div class="max-w-4xl mx-auto">
                        <div class="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg border border-gray-100 dark:border-gray-700 ">
                            <div class="flex items-start">
                                <img :src="post.author?.photo || 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop&crop=face&auto=format'"
                                    :alt="post.author?.name" class="w-20 h-20 rounded-full mr-6">
                                <div class="flex-1">
                                    <h3 class="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-2">About the Author</h3>
                                    <h4 class="text-lg font-semibold text-blue-600 mb-2">{{ post.author?.name }}</h4>
                                    <div class="flex items-center space-x-4">
                                        <span class="text-gray-500 dark:text-gray-400 text-sm">Follow:</span>
                                        <div class="flex space-x-3">
                                            <a href="https://x.com/ablxtrade?s=11&t=0wg6bruDtVmOhaFsfSg3TQ"
                                                class="text-gray-400 dark:text-gray-500 hover:text-blue-600 transition-colors">
                                                <i class="fab fa-twitter"></i>
                                            </a>
                                            <a href="https://www.linkedin.com/in/ablxtrade/"
                                                class="text-gray-400 dark:text-gray-500 hover:text-blue-600 transition-colors">
                                                <i class="fab fa-linkedin-in"></i>
                                            </a>
                                            <a href="https://www.instagram.com/ablxtrade/?igshid=MzRlODBiNWFlZA%3D%3D"
                                                class="text-gray-400 dark:text-gray-500 hover:text-blue-600 transition-colors">
                                                <i class="fab fa-instagram"></i>
                                            </a>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <!-- More Articles -->
            <section class="py-16 bg-white dark:bg-gray-900">
                <div class="container mx-auto px-4 sm:px-6">
                    <div class="max-w-7xl mx-auto">
                        <div class="text-center mb-12">
                            <h2 class="text-3xl md:text-4xl font-bold mb-6 text-gray-800 dark:text-gray-100">
                                More <span class="gradient-text">Articles</span> You Might Like
                            </h2>
                            <p class="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                                Explore more insights about cryptocurrency, blockchain, and financial technology.
                            </p>
                        </div>

                        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
                            <article v-for="article in moreArticles" :key="article.id"
                                class="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-lg card-hover border border-gray-100 dark:border-gray-700 ">
                                <div class="relative h-48 overflow-hidden">
                                    <img :src="article.coverImage" :alt="article.title"
                                        class="w-full h-full object-cover transition-transform duration-500 hover:scale-110">
                                    <div class="absolute top-4 left-4">
                                        <span
                                            class="bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm text-gray-800 dark:text-gray-100 text-xs font-medium px-3 py-1 rounded-full">
                                            {{ article.tags?.[0] || 'General' }}
                                        </span>
                                    </div>
                                </div>

                                <div class="p-6">
                                    <h3
                                        class="text-xl font-bold mb-3 text-gray-800 dark:text-gray-100 leading-tight hover:text-blue-600 transition-colors duration-300">
                                        <NuxtLink :to="blogPathForPost(article)">{{ article.title }}</NuxtLink>
                                    </h3>

                                    <p class="text-gray-600 dark:text-gray-400 mb-4 leading-relaxed line-clamp-2">
                                        {{ article.excerpt?.trim() || blogMetaDescription(article) || 'Read this article for valuable insights.' }}
                                    </p>

                                    <div class="flex items-center justify-between pt-4 border-t border-gray-100 dark:border-gray-700">
                                        <div class="flex items-center">
                                            <img :src="article.author?.photo || 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop&crop=face&auto=format'"
                                                :alt="article.author?.name" class="w-8 h-8 rounded-full mr-3">
                                            <span class="text-sm font-medium text-gray-700 dark:text-gray-300">{{ article.author?.name ||
                                                'ABLX Team' }}</span>
                                        </div>
                                        <NuxtLink :to="blogPathForPost(article)"
                                            class="text-blue-600 hover:text-blue-700 font-medium text-sm flex items-center transition-colors duration-300">
                                            Read More
                                            <i class="fas fa-arrow-right ml-1 text-xs"></i>
                                        </NuxtLink>
                                    </div>
                                </div>
                            </article>
                        </div>
                    </div>
                </div>
            </section>
        </div>

        <!-- Footer -->
        <Footer />
    </div>
</template>

<script setup>
    import { useRuntimeConfig } from '#imports'
    import { blogPathForPost, blogMetaDescription } from '#blog-slug'
    
    // Get the route parameter (title-based slug; API resolves to document _id)
    const route = useRoute()
    const blogSlug = computed(() => {
      const p = route.params.slug
      const raw = Array.isArray(p) ? p[0] : p
      return raw != null ? String(raw) : ''
    })
    const config = useRuntimeConfig()
    
    const email = ref('')
    const isSubscribing = ref(false)
    const isBookmarked = ref(false)
    const moreArticles = ref([])
    const tableOfContents = ref([])
    const contentElement = ref(null)

    const siteUrl = config.public.siteUrl || 'https://ablxtrade.com'
    const currentUrl = computed(() => `${siteUrl}/blogs/${encodeURIComponent(blogSlug.value)}`)

    function toAbsoluteAssetUrl(url) {
      if (!url || typeof url !== 'string') return null
      const t = url.trim()
      if (/^https?:\/\//i.test(t)) return t
      if (t.startsWith('//')) return `https:${t}`
      const base = siteUrl.replace(/\/$/, '')
      const path = t.startsWith('/') ? t : `/${t}`
      return `${base}${path}`
    }

    const { data: apiResponse, error: apiError, pending: loading } = await useFetch(
      () => `/api/blog/${encodeURIComponent(blogSlug.value)}`,
      {
        key: computed(() => `blog-post-${blogSlug.value}`),
        watch: [blogSlug],
      }
    )

    const post = computed(() => (apiResponse.value?.success ? apiResponse.value.post : null))
    const relatedPosts = computed(() => apiResponse.value?.relatedPosts || [])
    const error = computed(() => {
      if (loading.value) return false
      if (apiError.value) return true
      if (apiResponse.value != null && apiResponse.value.success === false) return true
      return false
    })
    const loadFailed = computed(() => {
      const status = apiError.value?.statusCode || apiError.value?.status
      return Boolean(apiError.value) && status !== 404
    })
    
    const seoTitle = computed(() => {
      if (error.value && !post.value) return 'Article Not Found | ABLX Blog'
      if (post.value) return `${post.value.title} | ABLX Fintech Blog`
      return 'ABLX Fintech Blog'
    })

    const seoDescription = computed(() => {
      if (error.value && !post.value) {
        return 'The requested blog article could not be found. Explore other fintech articles on ABLX Blog.'
      }
      if (post.value) {
        const primary = blogMetaDescription(post.value)
        if (primary) return primary
        const ex = post.value.excerpt && String(post.value.excerpt).trim()
        if (ex) return ex
      }
      return 'Read insightful articles about financial technology, cryptocurrency trends, and trading strategies on ABLX Fintech Blog.'
    })

    const seoImage = computed(() => {
      const raw = post.value?.coverImage || post.value?.featuredImage
      return toAbsoluteAssetUrl(raw) || `${siteUrl}/og/blog.jpg`
    })
    
    const seoKeywords = computed(() => 
      post.value?.keywords || post.value?.tags?.join(', ') || 
      'cryptocurrency, fintech, trading, blockchain, digital assets, finance'
    )

    function calculateReadTime(content) {
      if (!content) return '3 min read'
      const text = content.replace(/<[^>]*>/g, '')
      const wordCount = text.split(/\s+/).filter(word => word.length > 0).length
      const readTime = Math.max(1, Math.ceil(wordCount / 200))
      return `${readTime} min read`
    }
    
    // Structured Data for Rich Results
    const structuredData = computed(() => {
      if (!post.value) return null
      
      return {
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        "headline": post.value.title,
        "description": seoDescription.value,
        "image": seoImage.value,
        "author": {
          "@type": "Organization",
          "name": "ABLX Trade",
          "url": siteUrl
        },
        "publisher": {
          "@type": "Organization",
          "name": "ABLX Trade",
          "logo": {
            "@type": "ImageObject",
            "url": `${siteUrl}/favi.png`
          }
        },
        "datePublished": post.value.publishedAt || post.value.createdAt,
        "dateModified": post.value.updatedAt || post.value.publishedAt || post.value.createdAt,
        "mainEntityOfPage": {
          "@type": "WebPage",
          "@id": currentUrl.value
        },
        "keywords": seoKeywords.value,
        "wordCount": post.value.content ? post.value.content.split(' ').length : 0,
        "timeRequired": `PT${calculateReadTime(post.value.content).replace(' min read', 'M')}`,
        "url": currentUrl.value,
        "articleSection": post.value.category || "Fintech"
      }
    })
    
    // Breadcrumb Structured Data
    const breadcrumbData = computed(() => ({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": siteUrl
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Blog",
          "item": `${siteUrl}/blogs`
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": post.value?.title || "Article",
          "item": currentUrl.value
        }
      ]
    }))
    
    useSeoMeta({
      title: seoTitle,
      description: seoDescription,
      ogTitle: seoTitle,
      ogDescription: seoDescription,
      ogImage: seoImage,
      ogImageAlt: computed(() => post.value?.title || 'ABLX Fintech Blog Article'),
      ogUrl: currentUrl,
      ogType: 'article',
      ogSiteName: 'ABLX Trade',
      ogLocale: 'en_US',
      twitterCard: 'summary_large_image',
      twitterTitle: seoTitle,
      twitterDescription: seoDescription,
      twitterImage: seoImage,
      twitterSite: '@ablxtrade',
      twitterCreator: '@ablxtrade',
      keywords: seoKeywords,
      author: 'ABLX Trade',
      robots: computed(() =>
        error.value && !post.value
          ? 'noindex, follow'
          : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
      ),
      articlePublishedTime: computed(() => post.value?.publishedAt || post.value?.createdAt),
      articleModifiedTime: computed(
        () => post.value?.updatedAt || post.value?.publishedAt || post.value?.createdAt
      ),
      articleAuthor: 'ABLX Trade',
      articleSection: computed(() => post.value?.category || 'Fintech'),
      articleTag: computed(() => post.value?.tags || ['fintech', 'cryptocurrency']),
    })
    
    useHead(() => ({
      htmlAttrs: {
        lang: 'en',
        prefix: 'og: https://ogp.me/ns#',
      },
      link: [
        { rel: 'canonical', href: currentUrl.value },
        {
          rel: 'amphtml',
          href: `${siteUrl}/amp/blogs/${encodeURIComponent(blogSlug.value)}`,
        },
        { rel: 'author', href: `${siteUrl}/about` },
        { rel: 'publisher', href: siteUrl },
        { rel: 'alternate', hreflang: 'x-default', href: currentUrl.value },
      ],
      meta: [
        {
          name: 'googlebot',
          content: 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1',
        },
        {
          name: 'bingbot',
          content: 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1',
        },
        { name: 'thumbnail', content: seoImage.value },
        { property: 'article:author', content: 'ABLX Trade' },
        { property: 'article:publisher', content: siteUrl },
        {
          property: 'article:description',
          content: seoDescription.value,
        },
      ],
      script: !structuredData.value
        ? []
        : [
            { type: 'application/ld+json', innerHTML: JSON.stringify(structuredData.value) },
            { type: 'application/ld+json', innerHTML: JSON.stringify(breadcrumbData.value) },
          ],
    }))

    const fetchMoreArticles = async () => {
      try {
        const response = await fetch('/api/blog/posts?status=published&limit=3')

        if (response.ok) {
          const data = await response.json()

          if (data.success) {
            moreArticles.value = data.posts
              .filter(p => p.id !== post.value?.id)
              .slice(0, 3)
          }
        }
      } catch (err) {
        console.error('Error fetching more articles:', err)
        moreArticles.value = []
      }
    }

    const generateTableOfContents = () => {
      if (!contentElement.value) return

      const headings = contentElement.value.querySelectorAll('h1, h2, h3')
      const toc = []

      headings.forEach((heading, index) => {
        const text = heading.textContent || heading.innerText
        const id = text.toLowerCase()
          .replace(/[^\w\s-]/g, '')
          .replace(/\s+/g, '-')
          .replace(/--+/g, '-')

        heading.id = id || `section-${index}`

        heading.setAttribute('aria-label', text)

        toc.push({
          id: heading.id,
          text: text,
          level: parseInt(heading.tagName.charAt(1))
        })
      })

      tableOfContents.value = toc
    }

    watch(
      () => post.value?.id,
      async (id) => {
        if (!id) {
          moreArticles.value = []
          return
        }
        await fetchMoreArticles()
      },
      { immediate: true }
    )

    watch(
      () => post.value?.content,
      async () => {
        await nextTick()
        generateTableOfContents()
      },
      { flush: 'post' }
    )

    watch([post, blogSlug], () => {
      if (!import.meta.client) return
      const bookmarks = JSON.parse(localStorage.getItem('ablx_blog_bookmarks') || '[]')
      isBookmarked.value =
        bookmarks.includes(blogSlug.value) ||
        !!(post.value?.id && bookmarks.includes(post.value.id))
    }, { immediate: true })

    const subscribeNewsletter = async () => {
      if (!email.value || !validateEmail(email.value)) return
      
      isSubscribing.value = true
      try {
        const response = await fetch('/api/newsletter/subscribe', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email: email.value })
        })
        
        if (response.ok) {
          alert(`Thank you for subscribing with ${email.value}! You'll receive our latest insights.`)
          email.value = ''
        }
      } catch (err) {
        console.error('Subscription error:', err)
      } finally {
        isSubscribing.value = false
      }
    }
    
    const validateEmail = (email) => {
      const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      return re.test(email)
    }
    
    const toggleBookmark = () => {
      isBookmarked.value = !isBookmarked.value
      // Save to localStorage
      if (typeof window !== 'undefined') {
        const bookmarks = JSON.parse(localStorage.getItem('ablx_blog_bookmarks') || '[]')
        if (isBookmarked.value) {
          bookmarks.push(blogSlug.value)
        } else {
          const index = bookmarks.indexOf(blogSlug.value)
          if (index > -1) bookmarks.splice(index, 1)
        }
        localStorage.setItem('ablx_blog_bookmarks', JSON.stringify(bookmarks))
      }
    }
    
    const shareOnTwitter = () => {
      const text = `Check out "${post.value.title}" on ABLX Trade Blog`
      const url = currentUrl.value
      const via = 'ablxtrade'
      const hashtags = post.value?.tags?.slice(0, 2).join(',') || 'fintech,crypto'
      
      window.open(
        `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}&via=${via}&hashtags=${hashtags}`,
        '_blank',
        'noopener,noreferrer'
      )
    }
    
    const shareOnLinkedIn = () => {
      const url = currentUrl.value
      window.open(
        `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`,
        '_blank',
        'noopener,noreferrer'
      )
    }
    
    const shareOnFacebook = () => {
      const url = currentUrl.value
      window.open(
        `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
        '_blank',
        'noopener,noreferrer'
      )
    }
    
    const copyLink = async () => {
      try {
        await navigator.clipboard.writeText(currentUrl.value)
        // Show toast notification instead of alert
        const toast = document.createElement('div')
        toast.textContent = 'Link copied to clipboard!'
        toast.style.cssText = 'position:fixed;top:20px;right:20px;background:#10B981;color:white;padding:12px;border-radius:8px;z-index:1000;'
        document.body.appendChild(toast)
        setTimeout(() => toast.remove(), 3000)
      } catch (err) {
        console.error('Failed to copy link:', err)
      }
    }
    
    const scrollToSection = (event) => {
      event.preventDefault()
      const targetId = event.target.getAttribute('href').substring(1)
      const targetElement = document.getElementById(targetId)
      if (targetElement) {
        // Add smooth scroll with offset for fixed headers
        const offset = 100
        const elementPosition = targetElement.getBoundingClientRect().top
        const offsetPosition = elementPosition + window.pageYOffset - offset
    
        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        })
        
        // Update URL hash without scrolling
        history.pushState(null, null, `#${targetId}`)
      }
    }
    
    const formatDate = (dateString) => {
      const date = new Date(dateString)
      return date.toLocaleDateString('en-US', { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric',
        timeZone: 'UTC'
      })
    }
    
    // Initialize reading progress
    const readingProgress = ref(0)

    onMounted(() => {
      // Setup reading progress
      if (typeof window !== 'undefined') {
        window.addEventListener('scroll', () => {
          const scrollTop = window.pageYOffset
          const docHeight = document.body.scrollHeight - window.innerHeight
          const scrollPercent = (scrollTop / docHeight) * 100
          readingProgress.value = scrollPercent
        })
      }
      
      // Check if bookmarked
      if (typeof window !== 'undefined') {
        const bookmarks = JSON.parse(localStorage.getItem('ablx_blog_bookmarks') || '[]')
        isBookmarked.value =
          bookmarks.includes(blogSlug.value) ||
          (post.value?.id && bookmarks.includes(post.value.id))
      }
    })
    
    // Cleanup
    onBeforeUnmount(() => {
      if (typeof window !== 'undefined') {
        window.removeEventListener('scroll', () => {})
      }
    })
    </script>


<style scoped>
/* All CSS remains exactly the same - no changes */
.gradient-bg {
    background: linear-gradient(135deg, #2563eb 0%, #7c3aed 100%);
}

:global(.dark .gradient-bg) {
    background: linear-gradient(135deg, #1e40af 0%, #5b21b6 100%);
}

.gradient-text {
    background: linear-gradient(135deg, #2563eb 0%, #7c3aed 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
}

.card-hover {
    transition: all 0.3s ease;
}

.card-hover:hover {
    transform: translateY(-5px);
    box-shadow: 0 20px 40px -12px rgba(0, 0, 0, 0.25);
}

.backdrop-blur-sm {
    backdrop-filter: blur(8px);
}

.line-clamp-2 {
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
}

/* Enhanced container padding */
.container {
    max-width: 1200px;
    margin-left: auto;
    margin-right: auto;
    padding-left: 1rem;
    padding-right: 1rem;
}

@media (min-width: 640px) {
    .container {
        padding-left: 1.5rem;
        padding-right: 1.5rem;
    }
}

/* Article content styling */
.prose {
    color: var(--blog-text);
}

.prose h2 {
    color: var(--blog-heading);
    font-weight: 700;
    margin-top: 2em;
    margin-bottom: 1em;
    line-height: 1.3;
}

.prose p {
    margin-bottom: 1.5em;
    line-height: 1.7;
    font-size: 1.125rem;
}

.prose ul {
    margin-bottom: 1.5em;
}

.prose li {
    margin-bottom: 0.5em;
    line-height: 1.6;
}

/* Smooth scrolling */
html {
    scroll-behavior: smooth;
}

/* Loading animation */
.fa-spinner {
    animation: spin 1s linear infinite;
}

@keyframes spin {
    from {
        transform: rotate(0deg);
    }

    to {
        transform: rotate(360deg);
    }
}

/* Custom scrollbar for better UX */
::-webkit-scrollbar {
    width: 8px;
}

::-webkit-scrollbar-track {
    background: #f1f5f9;
}

::-webkit-scrollbar-thumb {
    background: #cbd5e1;
    border-radius: 4px;
}

::-webkit-scrollbar-thumb:hover {
    background: #94a3b8;
}

/* Focus styles for accessibility */
button:focus,
a:focus {
    outline: 2px solid #3b82f6;
    outline-offset: 2px;
}

/* Print styles */
@media print {
    .no-print {
        display: none !important;
    }

    .prose {
        font-size: 12pt;
        line-height: 1.6;
    }

    .gradient-text {
        background: none;
        -webkit-text-fill-color: #1f2937;
        color: #1f2937;
    }
}

/* Blog content styling */
.blog-content :deep(h1),
.blog-content :deep(h2),
.blog-content :deep(h3),
.blog-content :deep(h4),
.blog-content :deep(h5),
.blog-content :deep(h6) {
    color: var(--blog-heading);
    font-weight: 700;
    margin-top: 2em;
    margin-bottom: 1em;
    line-height: 1.3;
    scroll-margin-top: 100px;
    /* Add scroll margin for better scrolling experience */
}

.blog-content :deep(h1) {
    font-size: 2.25em;
}

.blog-content :deep(h2) {
    font-size: 1.875em;
}

.blog-content :deep(h3) {
    font-size: 1.5em;
}

.blog-content :deep(h4) {
    font-size: 1.25em;
}

.blog-content :deep(p) {
    margin-bottom: 1.5em;
    line-height: 1.7;
    font-size: 1.125rem;
    color: var(--blog-text);
}

.blog-content :deep(ul),
.blog-content :deep(ol) {
    margin-bottom: 1.5em;
    padding-left: 1.5em;
}

.blog-content :deep(li) {
    margin-bottom: 0.5em;
    line-height: 1.6;
}

.blog-content :deep(img) {
    border-radius: 1rem;
    margin: 2em 0;
    max-width: 100%;
    height: auto;
}

.blog-content :deep(a) {
    color: var(--blog-link);
    text-decoration: underline;
}

.blog-content :deep(a:hover) {
    color: var(--blog-link-hover);
}

.blog-content :deep(em) {
    font-style: italic;
    color: var(--blog-muted);
}

.blog-content :deep(strong) {
    font-weight: 700;
    color: var(--blog-heading);
}
</style>