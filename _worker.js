/** One piece of a file, for players that ask for it in pieces. */
async function part(response, from, to) {
  const body = await response.arrayBuffer(), size = body.byteLength, headers = new Headers(response.headers);
  const start = from === "" ? Math.max(0, size - Number(to)) : Number(from), end = from === "" || to === "" ? size - 1 : Math.min(Number(to), size - 1);
  if (start > end) { headers.set("Content-Range", `bytes */${size}`); return new Response(null, { status: 416, headers }); }
  headers.set("Content-Range", `bytes ${start}-${end}/${size}`); headers.set("Content-Length", String(end - start + 1));
  return new Response(body.slice(start, end + 1), { status: 206, headers });
}

export default {
  async fetch(request, env) {
    // Safari only plays a video if the server can send it in parts, and Cloudflare's file server does not.
    // wrangler.jsonc sends just the videos through here first.
    if (new URL(request.url).pathname.endsWith(".mp4")) {
      const whole = await env.ASSETS.fetch(new Request(request.url)), range = /^bytes=(\d*)-(\d*)$/.exec(request.headers.get("range") || "");
      if (whole.status !== 200) return whole;
      const video = new Response(request.method === "HEAD" ? null : whole.body, whole); video.headers.set("Accept-Ranges", "bytes");
      return range && request.method === "GET" && (range[1] || range[2]) ? part(video, range[1], range[2]) : video;
    }

    // Let Cloudflare serve real static assets first.
    const response = await env.ASSETS.fetch(request);

    // Astro generates dedicated HTML documents for the site's routes.
    // Do not rewrite unknown URLs to the homepage; real 404s should remain 404s.
    if (response.status === 404) {
      // Addresses of pages get the 404 page, files a short answer. Neither may be remembered: while a new
      // version spreads, a file can be missing for a few seconds, and the rule for built files ("keep this
      // for a year") would make a browser believe that for a whole year.
      const isFile = /\.\w+$/.test(new URL(request.url).pathname), page = isFile ? null : await env.ASSETS.fetch(new Request(new URL("/404", request.url)));
      const headers = new Headers(page && page.ok ? page.headers : { "Content-Type": "text/plain; charset=utf-8", "X-Content-Type-Options": "nosniff" }); headers.set("Cache-Control", "no-store");
      return new Response(request.method === "HEAD" ? null : page && page.ok ? page.body : "Not found", { status: 404, headers });
    }

    // For HTML pages, add our security headers.
    const contentType = response.headers.get("content-type") || "";
    if (contentType.includes("text/html")) {
      const headers = new Headers(response.headers);

      // Keep one authoritative HTTP CSP for the Worker deployment.
      // It permits the Google Analytics tag, AdSense, and Cloudflare Web Analytics
      // resources observed on the production site without removing the rest of the policy.
      headers.set(
        "Content-Security-Policy",
        "default-src 'self'; base-uri 'self'; object-src 'none'; frame-ancestors 'self'; form-action 'self'; script-src 'self' 'unsafe-inline' https://*.googletagmanager.com https://*.google-analytics.com https://*.googlesyndication.com https://*.doubleclick.net https://*.googleadservices.com https://*.adtrafficquality.google https://www.googletagservices.com https://adservice.google.com https://www.google.com https://www.gstatic.com https://fundingchoicesmessages.google.com https://static.cloudflareinsights.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' data: https://fonts.gstatic.com; img-src 'self' data: blob: https://*.googleusercontent.com https://*.gstatic.com https://www.google.com https://*.googletagmanager.com https://*.google-analytics.com https://*.googlesyndication.com https://*.doubleclick.net https://*.googleadservices.com https://*.adtrafficquality.google https://fundingchoicesmessages.google.com; connect-src 'self' https://yoaybrhxjwugjauwzrua.supabase.co https://*.googletagmanager.com https://*.google-analytics.com https://*.analytics.google.com https://analytics.google.com https://www.google.com https://*.googlesyndication.com https://*.doubleclick.net https://*.googleadservices.com https://*.adtrafficquality.google https://csi.gstatic.com https://fundingchoicesmessages.google.com https://cloudflareinsights.com; frame-src 'self' https://*.googlesyndication.com https://*.doubleclick.net https://*.googleadservices.com https://*.adtrafficquality.google https://www.google.com https://fundingchoicesmessages.google.com; worker-src 'self' blob:; manifest-src 'self'; media-src 'self' blob:; upgrade-insecure-requests"
      );

      headers.set("X-Content-Type-Options", "nosniff");
      headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
      headers.set("X-Frame-Options", "SAMEORIGIN");
      headers.set("Cross-Origin-Opener-Policy", "same-origin-allow-popups");
      headers.set("Cross-Origin-Resource-Policy", "same-origin");
      headers.set("Strict-Transport-Security", "max-age=31536000; includeSubDomains");
      headers.set("X-Permitted-Cross-Domain-Policies", "none");
      headers.set("Origin-Agent-Cluster", "?1");

      return new Response(response.body, {
        status: response.status,
        statusText: response.statusText,
        headers,
      });
    }

    return response;
  }
};
