// The blog (blog.maniq.cc). Static files come from the repo root;
// this script only sends the old address blog.ravindran.in/<path>
// to https://blog.maniq.cc/<path> (301). The maniq.cc home page is a
// separate repo and Worker (maniq-home).
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.hostname.toLowerCase() === "blog.ravindran.in") {
      return new Response(null, {
        status: 301,
        headers: { Location: `https://blog.maniq.cc${url.pathname}${url.search}` },
      });
    }
    return env.ASSETS.fetch(request);
  },
};
