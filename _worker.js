// Weiche fuer alle Herzseiten: <name>.mein-alltagsherz.de -> Ordner /<name>/
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const host = url.hostname.toLowerCase();
    if (host.endsWith(".pages.dev")) return env.ASSETS.fetch(request);
    const sub = host.split(".")[0];
    if (!/^[a-z0-9-]+$/.test(sub) || !host.endsWith(".mein-alltagsherz.de")) {
      return new Response("Seite nicht gefunden", { status: 404 });
    }
    const path = url.pathname === "/" ? "/" : url.pathname;
    const target = new URL(request.url);
    target.pathname = "/" + sub + path;
    const res = await env.ASSETS.fetch(new Request(target.toString(), request));
    if (res.status === 404) {
      return Response.redirect("https://mein-alltagsherz.de/", 302);
    }
    return res;
  }
};
