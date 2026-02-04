type BlogSeoOptions = {
  title?: string;
  description?: string;
  page?: number;
  category?: string;
};

export function useBlogSeo(options: BlogSeoOptions = {}) {
  const {
    title = "DailyScope",
    description = "DailyScope is an independent digital publication delivering curated insights on technology, products, and digital culture — helping readers understand what matters today.",
    page = 1,
    category,
  } = options;

  const pageSuffix = page > 1 ? ` – Page ${page}` : "";
  const categorySuffix = category ? ` | ${capitalize(category)}` : "";

  const finalTitle = `${title}${categorySuffix}${pageSuffix}`;

  useSeoMeta({
    // BASIC
    title: finalTitle,
    description,

    // OPEN GRAPH
    ogTitle: finalTitle,
    ogDescription: description,
    ogType: "website",
    ogSiteName: "DailyScope",

    // TWITTER
    twitterCard: "summary_large_image",
    twitterTitle: finalTitle,
    twitterDescription: description,
  });
}

/**
 * Utils kecil
 */
function capitalize(value: string) {
  return value.charAt(0).toUpperCase() + value.slice(1);
}
