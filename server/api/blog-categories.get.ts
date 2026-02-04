export default defineEventHandler(async () => {
  const config = useRuntimeConfig();

  const res = await $fetch<{ category?: string }[]>(
    `${config.public.backendlessBaseUrl}/data/posts`,
    {
      headers: {
        "application-id": config.backendlessAppId,
        "api-key": config.backendlessApiKey,
      },
      query: {
        props: "category",
        pageSize: 100, // wajib biar gak default 10
      },
    },
  );

  return [...new Set(res.map((item) => item.category).filter(Boolean))];
});
