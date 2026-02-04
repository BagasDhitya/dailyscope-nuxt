export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig();
  const q = getQuery(event);

  const params = new URLSearchParams();

  if (q.pageSize) params.set("pageSize", String(q.pageSize));
  if (q.offset) params.set("offset", String(q.offset));
  if (q.where) params.set("where", String(q.where));

  const baseUrl =
    `${config.public.backendlessBaseUrl}/data/posts?` + params.toString();

  // ✅ Backendless system field
  const finalUrl = `${baseUrl}&sortBy=created%20DESC`;

  return $fetch(finalUrl, {
    headers: {
      "application-id": config.backendlessAppId,
      "api-key": config.backendlessApiKey,
    },
  });
});
