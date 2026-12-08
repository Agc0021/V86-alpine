export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname.startsWith("/alpine/")) {
      const target = "https://dl-cdn.alpinelinux.org" + url.pathname;
      const resp = await fetch(target);
      const headers = new Headers(resp.headers);
      headers.set("Access-Control-Allow-Origin", "*");
      headers.set("Cache-Control", "public, max-age=3600");
      return new Response(resp.body, { status: resp.status, headers });
    }
    return env.ASSETS.fetch(request);
  }
};
