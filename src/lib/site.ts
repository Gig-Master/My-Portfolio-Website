// Public base URL of the deployed site, used for canonical / Open Graph / structured-data URLs.
// Set VITE_SITE_URL in your hosting environment (e.g. Vercel) to your real domain.
const envUrl = import.meta.env["VITE_SITE_URL"] as string | undefined;
export const SITE_URL = envUrl ? envUrl.replace(/\/$/, "") : "https://example.com";
