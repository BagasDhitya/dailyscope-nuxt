import sitemapConfig from "./sitemap.config";

export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",

  devtools: { enabled: true },

  modules: [
    "@nuxtjs/tailwindcss",
    "@nuxt/image",
    ["@nuxtjs/sitemap", sitemapConfig], // ✅ TS-safe
    "@vueuse/motion",
  ],

  css: ["~/assets/css/tailwind.css"],

  runtimeConfig: {
    backendlessAppId: process.env.BACKENDLESS_APP_ID,
    backendlessApiKey: process.env.BACKENDLESS_API_KEY,
    public: {
      backendlessBaseUrl: "https://salientalarm-us.backendless.app/api",
    },
  },

  app: {
    head: {
      titleTemplate: "%s | DailyScope",
      meta: [
        { charset: "utf-8" },
        { name: "viewport", content: "width=device-width, initial-scale=1" },
        {
          name: "description",
          content:
            "DailyScope is an independent digital publication delivering curated insights on technology, product, and digital culture — helping readers focus on what truly matters.",
        },
        { name: "theme-color", content: "#10b981" }, // emerald-500
      ],
      link: [
        {
          rel: "icon",
          type: "image/png",
          href: "/logomynuxt.png",
        },
      ],
    },
  },
});
