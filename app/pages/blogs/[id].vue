<script setup lang="ts">
import type { BlogCategory } from "~/types/blog"
import { useBlogSeo } from "~/composables/useBlogSeo"

const route = useRoute()
const config = useRuntimeConfig()

const blogId = route.params.id as string

type BlogDetail = {
    objectId: string
    title: string
    image: string
    content: string
    category: BlogCategory
}

const { data: blog, pending, error } = await useAsyncData<BlogDetail | null>(
    `blog-${blogId}`,
    async () => {
        try {
            return await $fetch<BlogDetail>(
                `${config.public.backendlessBaseUrl}/data/posts/${blogId}`,
                {
                    headers: {
                        "Application-Id": config.backendlessAppId,
                        "API-Key": config.backendlessApiKey,
                    },
                }
            )
        } catch {
            return null
        }
    }
)

/**
 * 🔥 SEO AFTER DATA READY
 */
watchEffect(() => {
    if (!blog.value) return

    useBlogSeo({
        title: blog.value.title,
        category: blog.value.category,
        description: truncate(blog.value.content, 160),
    })
})

function truncate(text: string, maxLength: number) {
    return text.length > maxLength
        ? text.slice(0, maxLength).trim() + "…"
        : text
}
</script>


<template>
    <section class="max-w-3xl mx-auto px-4 py-10">
        <!-- Loading -->
        <div v-if="pending" class="text-gray-500">
            Loading blog...
        </div>

        <!-- Error / Not Found -->
        <div v-else-if="error || !blog" class="text-red-500">
            Blog not found
        </div>

        <!-- Content -->
        <article v-else>
            <!-- Category -->
            <span class="inline-block mb-4 px-3 py-1 rounded-full text-xs font-medium capitalize" :class="{
                'bg-green-100 text-green-700': blog.category === 'health',
                'bg-yellow-100 text-yellow-700': blog.category === 'business',
                'bg-blue-100 text-blue-700': blog.category === 'sports',
                'bg-orange-100 text-orange-700': blog.category === 'entertainment',
            }">
                {{ blog.category }}
            </span>

            <!-- Title -->
            <h1 class="text-3xl font-bold text-gray-900 mb-6">
                {{ blog.title }}
            </h1>

            <!-- Image -->
            <img :src="blog.image" :alt="blog.title" class="w-full h-72 object-cover rounded-xl mb-6" />

            <!-- Content -->
            <p class="text-gray-700 leading-relaxed whitespace-pre-line">
                {{ blog.content }}
            </p>

            <!-- Back -->
            <NuxtLink to="/blogs" class="inline-block mt-8 text-sm text-blue-600 hover:underline">
                ← Back to blogs
            </NuxtLink>
        </article>
    </section>
</template>
