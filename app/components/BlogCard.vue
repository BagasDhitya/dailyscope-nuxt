<script setup lang="ts">
import type { BlogCardProps, BlogCategory } from "~/types/blog";

defineProps<BlogCardProps & { priority?: boolean }>()

const categoryClassMap: Record<BlogCategory, string> = {
    health: "bg-green-100 text-green-700",
    business: "bg-yellow-100 text-yellow-700",
    sports: "bg-blue-500 text-white",
    entertainment: "bg-orange-100 text-orange-700",
}
</script>

<template>
    <NuxtLink :to="`/blogs/${id}`" class="
      block
      rounded-xl
      bg-white
      shadow-sm
      hover:shadow-md
      transition
      overflow-hidden
    ">
        <!-- Image -->
        <div class="relative">
            <NuxtImg :src="image" :alt="title" width="400" height="192" format="webp" sizes="sm:100vw md:50vw lg:33vw"
                class="h-48 w-full object-cover" :loading="priority ? 'eager' : 'lazy'"
                :fetchpriority="priority ? 'high' : 'auto'" />

            <!-- Category Badge -->
            <span class="
          absolute
          top-3
          left-3
          px-3
          py-1
          rounded-full
          text-xs
          font-medium
          capitalize
        " :class="categoryClassMap[category]">
                {{ category }}
            </span>
        </div>

        <!-- Content -->
        <div class="p-4 space-y-2">
            <h2 class="text-lg font-semibold text-gray-800">
                {{ title }}
            </h2>

            <p class="text-sm text-gray-600 line-clamp-3">
                {{ content }}
            </p>
        </div>
    </NuxtLink>
</template>
