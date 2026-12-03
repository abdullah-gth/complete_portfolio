export const API_BASE =
  import.meta.env.VITE_API_URL || "http://127.0.0.1:8000/api";

/**
 * Resolve a backend media path (e.g. `/media/hero_images/...`) to a full URL.
 */
export const getMediaUrl = (path?: string | null): string | undefined => {
  if (!path) return undefined;
  if (/^(https?:|data:|blob:)/i.test(path)) return path;
  const origin = API_BASE.replace(/\/api\/?$/, "");
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return `${origin}${normalizedPath}`;
};