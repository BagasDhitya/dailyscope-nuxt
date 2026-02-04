import type { SitemapOptions } from "@nuxtjs/sitemap";

const sitemapConfig: SitemapOptions = {
  hostname: "https://dailyscopeindonesia.vercel.app/",
  routes: async () => {
    const { blogs } = await import("./composables/useBlogList");
    return blogs.value.map((blog) => `/blogs/${blog.objectId}`);
  },
};

export default sitemapConfig;
