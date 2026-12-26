export function getSupabaseEnv() {
  const url = process.env.PROJECT_URL;
  const key = process.env.PUBLISHABLE_KEY;
  if (!url || !key) {
    throw new Error("Missing PROJECT_URL or PUBLISHABLE_KEY");
  }
  return { url, key };
}
