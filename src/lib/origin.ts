// The address the visitor actually used. Don't take it from request.url: `next start` builds that from the address it
// listens on (localhost:3000), so behind a proxy like `tailscale serve` every redirect would point at localhost.
// The Host header keeps the real name. The protocol still comes from request.url, which Next sets from X-Forwarded-Proto.

const HOST = /^([a-z0-9-]+\.)*[a-z0-9-]+(:\d{1,5})?$|^\[[0-9a-f:.]+\](:\d{1,5})?$/i;
const LOOPBACK = /^(localhost|127\.0\.0\.1|\[::1\])(:\d+)?$/;

/** The site's origin as the browser sees it, such as https://my-pc.tailnet.ts.net. */
export function siteOrigin(request: Request): string {
  const url = new URL(request.url);
  const host = request.headers.get("host") ?? "";
  return HOST.test(host) ? `${url.protocol}//${host}` : url.origin;
}

/** The request was made to localhost on this computer, not through a proxy or a network name. */
export const isLoopbackHost = (request: Request) => LOOPBACK.test(request.headers.get("host") ?? "");
