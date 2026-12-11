// Single source of truth for the public site address.
// The bare domain laserhuis.com is the primary host (www redirects to it on
// Vercel), so every canonical, sitemap, Open Graph and JSON-LD URL uses it.
export const SITE_URL = "https://laserhuis.com";

export const absoluteUrl = (path = "/") =>
  `${SITE_URL}${path === "/" ? "/" : path.startsWith("/") ? path : `/${path}`}`;
