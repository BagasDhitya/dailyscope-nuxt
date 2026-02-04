export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig();
  const query = getQuery(event);

  return $fetch(`${config.public.backendlessBaseUrl}/data/posts/count`, {
    headers: {
      "application-id": config.backendlessAppId,
      "api-key": config.backendlessApiKey,
    },
    query,
  });
});
