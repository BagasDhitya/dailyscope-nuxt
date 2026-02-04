<script setup lang="ts">
import { useBlogSeo } from "~/composables/useBlogSeo"
import { useBlogList } from "~/composables/useBlogList"
import { useDebounce } from "@vueuse/core"
import { defineAsyncComponent } from "vue"

const {
    blogs,
    categories,
    pending,
    error,
    currentPage,
    totalPages,
    search,
    selectedCategory,
} = useBlogList()

/**
 * 🔥 Debounced search (INP optimization)
 */
const debouncedSearch = useDebounce(search, 300)

/**
 * 🔥 Lazy pagination (reduce unused JS)
 */
const BasePagination = defineAsyncComponent(
    () => import("~/components/BasePagination.vue")
)

const img = useImage()

/**
 * 🔥 LCP image URL (HARUS sama dengan <NuxtImg>)
 */
const lcpImageUrl = computed(() => {
    const image = blogs.value?.[0]?.image
    if (!image) return null

    return img(image, {
        width: 400,
        height: 192,
        format: "webp",
    })
})

/**
 * 🔥 SEO — update hanya saat page berubah
 */
watch(
    currentPage,
    (page) => {
        useBlogSeo({
            title: "Blog List",
            page,
        })
    },
    { immediate: true }
)

/**
 * 🔥 LCP preload (HANYA SEKALI)
 */
const lcpPreloaded = ref(false)

watch(lcpImageUrl, (url) => {
    if (!url || lcpPreloaded.value) return

    useHead({
        link: [
            {
                rel: "preload",
                as: "image",
                href: url,
                fetchpriority: "high",
                key: "lcp-image",
            },
        ],
    })

    lcpPreloaded.value = true
})
</script>

<template>
    <section class="max-w-7xl mx-auto px-4 py-14">
        <!-- HEADER -->
        <header class="mb-12">
            <span
                class="inline-block mb-4 rounded-full bg-emerald-100 px-4 py-1 text-sm font-semibold text-emerald-700">
                DailyScope — Editorial Stories
            </span>

            <h1 class="text-3xl md:text-4xl font-extrabold tracking-tight mb-4">
                Latest Stories
            </h1>

            <p class="max-w-2xl text-slate-600 text-lg">
                Curated insights on technology, product, and digital culture —
                thoughtfully selected to help you focus on what truly matters.
            </p>
        </header>

        <!-- SEARCH & FILTER -->
        <div class="flex flex-col sm:flex-row gap-4 mb-12">
            <input v-model="search" type="text" placeholder="Search stories, topics, or insights…"
                class="border border-slate-300 rounded-xl px-4 py-3 w-full focus:outline-none focus:ring-2 focus:ring-emerald-500" />

            <select v-model="selectedCategory"
                class="border border-slate-300 rounded-xl px-4 py-3 w-full sm:w-64 focus:outline-none focus:ring-2 focus:ring-emerald-500">
                <option :value="null">All Topics</option>
                <option v-for="cat in categories" :key="cat" :value="cat">
                    {{ cat }}
                </option>
            </select>
        </div>

        <!-- BLOG LIST -->
        <div v-if="!pending && !error" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            <!-- 🔥 LCP card = item pertama -->
            <BlogCard v-for="(blog, index) in blogs" :key="blog.objectId" :id="blog.objectId" :title="blog.title"
                :image="blog.image" :content="blog.content" :category="blog.category" :priority="index === 0" />
        </div>

        <!-- ERROR -->
        <div v-if="error" class="text-red-500 mt-8">
            Unable to load stories at the moment.
        </div>

        <!-- PAGINATION (lazy) -->
        <BasePagination v-if="totalPages > 1" class="mt-14" :current-page="currentPage" :total-pages="totalPages"
            @change="currentPage = $event" />

        <!-- GLOBAL LOADING -->
        <BaseLoading v-if="pending" :show="pending" text="Loading curated stories…" />
    </section>
</template>
