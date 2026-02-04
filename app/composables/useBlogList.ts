import type { BlogCardProps } from "~/types/blog";

export function useBlogList() {
  const PAGE_SIZE = 10;

  // =====================
  // STATE
  // =====================
  const currentPage = ref(1);

  // input asli dari user
  const search = ref("");

  // hasil debounce (dipakai query)
  const debouncedSearch = ref("");

  const selectedCategory = ref<string | null>(null);

  // =====================
  // DEBOUNCE SEARCH
  // =====================
  let searchTimeout: ReturnType<typeof setTimeout> | null = null;

  watch(search, (value) => {
    if (searchTimeout) clearTimeout(searchTimeout);

    searchTimeout = setTimeout(() => {
      debouncedSearch.value = value;
      currentPage.value = 1; // reset page
    }, 400);
  });

  // =====================
  // WHERE CLAUSE
  // =====================
  const whereClause = computed(() => {
    const clauses: string[] = [];

    if (debouncedSearch.value.trim()) {
      clauses.push(
        `(title LIKE '%${debouncedSearch.value}%' OR content LIKE '%${debouncedSearch.value}%')`,
      );
    }

    if (selectedCategory.value) {
      clauses.push(`category='${selectedCategory.value}'`);
    }

    return clauses.length ? clauses.join(" AND ") : null;
  });

  // =====================
  // FETCH BLOG LIST
  // =====================
  const {
    data: blogs,
    pending,
    error,
  } = useAsyncData<(BlogCardProps & { objectId: string })[]>(
    "blogs-list",
    () => {
      const query: Record<string, any> = {
        pageSize: PAGE_SIZE,
        offset: (currentPage.value - 1) * PAGE_SIZE,
      };

      if (whereClause.value) {
        query.where = whereClause.value;
      }

      return $fetch("/api/blogs", { query });
    },
    {
      watch: [currentPage, debouncedSearch, selectedCategory],
    },
  );

  // =====================
  // FETCH TOTAL COUNT
  // =====================
  const { data: totalCount } = useAsyncData<number>(
    "blogs-count",
    () => {
      const query: Record<string, any> = {};

      if (whereClause.value) {
        query.where = whereClause.value;
      }

      return $fetch("/api/blogs-count", { query });
    },
    {
      watch: [debouncedSearch, selectedCategory],
    },
  );

  const totalPages = computed(() =>
    Math.ceil((totalCount.value || 0) / PAGE_SIZE),
  );

  // =====================
  // FETCH CATEGORY LIST
  // =====================
  const { data: categories } = useAsyncData<string[]>("blog-categories", () =>
    $fetch("/api/blog-categories"),
  );

  // =====================
  // RESET PAGE ON CATEGORY CHANGE
  // =====================
  watch(selectedCategory, () => {
    currentPage.value = 1;
  });

  return {
    // data
    blogs,
    categories,
    pending,
    error,

    // pagination
    currentPage,
    totalPages,

    // filter
    search, // v-model input
    selectedCategory,
  };
}
