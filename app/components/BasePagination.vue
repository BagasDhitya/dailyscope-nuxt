<script setup lang="ts">
type Props = {
    currentPage: number
    totalPages: number
}

const props = defineProps<Props>()
const emit = defineEmits<{
    (e: "change", page: number): void
}>()

const goToPage = (page: number) => {
    if (page < 1 || page > props.totalPages) return
    emit("change", page)
}
</script>

<template>
    <div class="flex items-center justify-center gap-2 mt-10">
        <button class="px-3 py-1 rounded border text-sm"
            :class="currentPage === 1 ? 'opacity-50 cursor-not-allowed' : ''" @click="goToPage(currentPage - 1)">
            Prev
        </button>

        <button v-for="page in totalPages" :key="page" class="px-3 py-1 rounded border text-sm" :class="page === currentPage
                ? 'bg-blue-600 text-white border-blue-600'
                : 'hover:bg-gray-100'
            " @click="goToPage(page)">
            {{ page }}
        </button>

        <button class="px-3 py-1 rounded border text-sm"
            :class="currentPage === totalPages ? 'opacity-50 cursor-not-allowed' : ''"
            @click="goToPage(currentPage + 1)">
            Next
        </button>
    </div>
</template>
