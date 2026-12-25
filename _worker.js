export default {
  async fetch(request, env) {
    // Let Cloudflare serve real static assets first.
    const response = await env.ASSETS.fetch(request);

    // Astro generates dedicated HTML documents for the site's routes.
    // Do not rewrite unknown URLs to the homepage; real 404s should remain 404s.
    if (response.status === 404) {
      return response;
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
