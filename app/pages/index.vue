<script setup lang="ts">
import { useMotion } from "@vueuse/motion"

const heroRef = ref<HTMLElement | null>(null)
const featureRef = ref<HTMLElement | null>(null)
const aboutRef = ref<HTMLElement | null>(null)
const coverageRef = ref<HTMLElement | null>(null)
const ctaRef = ref<HTMLElement | null>(null)
const blobLeft = ref<HTMLElement | null>(null)
const blobRight = ref<HTMLElement | null>(null)

useMotion(heroRef, {
    initial: { opacity: 0, y: 40 },
    enter: { opacity: 1, y: 0, transition: { duration: 0.8 } },
})

useMotion(featureRef, {
    initial: { opacity: 0, y: 30 },
    enter: { opacity: 1, y: 0, transition: { delay: 0.2 } },
})

useMotion(aboutRef, {
    initial: { opacity: 0, y: 30 },
    enter: { opacity: 1, y: 0, transition: { delay: 0.3 } },
})

useMotion(coverageRef, {
    initial: { opacity: 0, y: 30 },
    enter: { opacity: 1, y: 0, transition: { delay: 0.4 } },
})

useMotion(ctaRef, {
    initial: { opacity: 0, scale: 0.95 },
    enter: { opacity: 1, scale: 1, transition: { delay: 0.3 } },
})

useMotion(blobLeft, {
    initial: { opacity: 0, scale: 0.8 },
    enter: { opacity: 0.6, scale: 1, transition: { duration: 1.2 } },
})

useMotion(blobRight, {
    initial: { opacity: 0, scale: 0.8 },
    enter: { opacity: 0.5, scale: 1, transition: { delay: 0.3, duration: 1.2 } },
})
</script>

<template>
    <div class="relative overflow-hidden bg-slate-100 text-slate-800">
        <!-- BLOBS -->
        <div ref="blobLeft"
            class="absolute -top-32 -left-32 h-[420px] w-[420px] rounded-full bg-emerald-400/40 blur-3xl" />
        <div ref="blobRight"
            class="absolute top-40 -right-32 h-[360px] w-[360px] rounded-full bg-emerald-500/30 blur-3xl" />

        <!-- HERO -->
        <section ref="heroRef"
            class="relative z-10 min-h-svh flex flex-col items-center justify-center text-center px-6">
            <span
                class="mb-4 inline-block rounded-full bg-emerald-100 px-4 py-1 text-sm font-semibold text-emerald-700">
                Independent Digital Publication
            </span>

            <h1 class="mb-4 text-4xl md:text-6xl font-extrabold tracking-tight">
                DailyScope
            </h1>

            <p class="mb-8 max-w-2xl text-base md:text-xl text-slate-600">
                DailyScope is a modern digital publication delivering curated insights on
                technology, products, and the digital world — helping readers understand
                what matters today.
            </p>

            <div class="flex gap-4">
                <NuxtLink to="/blogs"
                    class="px-6 py-3 rounded-xl bg-emerald-600 text-white hover:bg-emerald-500 transition font-semibold shadow-lg shadow-emerald-600/20">
                    Read Today’s Stories
                </NuxtLink>
                <a href="#about" class="px-6 py-3 rounded-xl border border-slate-300 hover:bg-slate-200 transition">
                    About DailyScope
                </a>
            </div>
        </section>

        <!-- CORE VALUES -->
        <section ref="featureRef" class="relative z-10 py-20">
            <div class="max-w-6xl mx-auto px-6 grid gap-6 md:grid-cols-3">
                <div class="rounded-2xl bg-white p-5 shadow-sm hover:shadow-lg transition">
                    <h3 class="text-lg font-semibold mb-2 text-emerald-600">
                        📰 Editorial Curation
                    </h3>
                    <p class="text-slate-600 text-sm leading-relaxed">
                        Every article is selected through an editorial lens — prioritizing
                        relevance and long-term value over noise.
                    </p>
                </div>

                <div class="rounded-2xl bg-white p-5 shadow-sm hover:shadow-lg transition">
                    <h3 class="text-lg font-semibold mb-2 text-emerald-600">
                        🔍 Context Over Clicks
                    </h3>
                    <p class="text-slate-600 text-sm leading-relaxed">
                        We explain the “why” behind the news, not just the headlines.
                    </p>
                </div>

                <div class="rounded-2xl bg-white p-5 shadow-sm hover:shadow-lg transition">
                    <h3 class="text-lg font-semibold mb-2 text-emerald-600">
                        ⚡ Performance First
                    </h3>
                    <p class="text-slate-600 text-sm leading-relaxed">
                        Built with modern standards for speed, accessibility, and focus.
                    </p>
                </div>
            </div>
        </section>

        <!-- ABOUT -->
        <section id="about" ref="aboutRef" class="relative z-10 py-20">
            <div class="max-w-5xl mx-auto px-6">
                <h2 class="text-3xl font-bold mb-6">
                    About DailyScope
                </h2>
                <p class="text-slate-600 text-base md:text-lg leading-relaxed">
                    DailyScope helps readers navigate the rapidly evolving digital landscape.
                    In a world overwhelmed by information, we slow things down — offering
                    carefully crafted stories that inform and provide perspective.
                    <br /><br />
                    Our editorial approach balances speed with depth, ensuring every piece
                    delivers meaningful insight.
                </p>
            </div>
        </section>

        <!-- COVERAGE -->
        <section ref="coverageRef" class="relative z-10 py-20">
            <div class="max-w-6xl mx-auto px-6">
                <h2 class="text-3xl font-bold mb-8 text-center">
                    What We Cover
                </h2>

                <div class="grid gap-6 md:grid-cols-3">
                    <div class="rounded-xl bg-white p-5 shadow-sm">
                        <h4 class="font-semibold mb-2">Technology</h4>
                        <p class="text-slate-600 text-sm">
                            Software, AI, and emerging technologies shaping the future.
                        </p>
                    </div>

                    <div class="rounded-xl bg-white p-5 shadow-sm">
                        <h4 class="font-semibold mb-2">Product & UX</h4>
                        <p class="text-slate-600 text-sm">
                            Product thinking, design systems, and user experience.
                        </p>
                    </div>

                    <div class="rounded-xl bg-white p-5 shadow-sm">
                        <h4 class="font-semibold mb-2">Digital Culture</h4>
                        <p class="text-slate-600 text-sm">
                            Trends and behaviors in the modern digital era.
                        </p>
                    </div>
                </div>
            </div>
        </section>

        <!-- CTA -->
        <section ref="ctaRef" class="relative z-10 py-24 flex items-center justify-center text-center px-6">
            <div>
                <h2 class="text-3xl font-bold mb-4">
                    Stay Informed. Stay Focused.
                </h2>
                <p class="text-slate-600 mb-6 max-w-xl mx-auto">
                    Explore today’s most relevant stories — thoughtfully curated and clearly explained.
                </p>

                <NuxtLink to="/blogs"
                    class="inline-block px-8 py-4 rounded-xl bg-emerald-600 text-white hover:bg-emerald-500 transition font-semibold shadow-lg shadow-emerald-600/20">
                    Explore DailyScope
                </NuxtLink>
            </div>
        </section>

        <!-- FOOTER -->
        <footer class="relative z-10 py-10 text-center text-slate-500 text-sm">
            © {{ new Date().getFullYear() }} DailyScope. Independent digital publication.
        </footer>
    </div>
</template>
