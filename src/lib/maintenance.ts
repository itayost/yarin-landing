/* ═══════════════════════ MAINTENANCE MODE ═══════════════════════
 * While MAINTENANCE_MODE is "true" (set in Vercel's environment variables,
 * then redeploy), every page shows /coming-soon with a 503 so search engines
 * treat the downtime as temporary. Unset it and redeploy to bring the site
 * back.
 */

export const COMING_SOON_PATH = "/coming-soon";

/* Ask crawlers to come back in a day */
export const RETRY_AFTER_SECONDS = 60 * 60 * 24;

export function isMaintenanceOn(value: string | undefined): boolean {
  return value?.trim().toLowerCase() === "true";
}

/* Requests that keep working while the site is closed: the coming-soon page
 * itself and the files it loads. */
export function isPassThrough(pathname: string): boolean {
  return (
    pathname === COMING_SOON_PATH ||
    pathname.startsWith("/_next/") ||
    pathname.startsWith("/images/") ||
    pathname === "/favicon.ico" ||
    pathname === "/icon.png"
  );
}
