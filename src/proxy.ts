import { NextResponse, type NextRequest } from "next/server";
import {
  COMING_SOON_PATH,
  RETRY_AFTER_SECONDS,
  isMaintenanceOn,
  isPassThrough,
} from "@/lib/maintenance";

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const closed = isMaintenanceOn(process.env.MAINTENANCE_MODE);

  if (!closed) {
    /* The coming-soon page is only reachable while the site is closed */
    if (pathname === COMING_SOON_PATH) {
      return NextResponse.redirect(new URL("/", request.url));
    }
    return NextResponse.next();
  }

  if (isPassThrough(pathname)) return NextResponse.next();

  /* Keep the visitor's URL; serve the coming-soon page as "temporarily
   * unavailable" so search rankings survive the break. */
  return NextResponse.rewrite(new URL(COMING_SOON_PATH, request.url), {
    status: 503,
    headers: {
      "Retry-After": String(RETRY_AFTER_SECONDS),
      "Cache-Control": "no-store",
    },
  });
}
