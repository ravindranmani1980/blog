// One Worker serves two sites from this repo:
//   maniq.cc       -> the home page, from the home/ folder
//   blog.maniq.cc  -> the blog, from the repo root (as before)
// and sends old or extra addresses to the right place:
//   blog.ravindran.in/<path> -> 301 https://blog.maniq.cc/<path>
//   www.maniq.cc/<path>      -> 301 https://maniq.cc/<path>

const BLOG = "blog.maniq.cc";
const HOME = "maniq.cc";

// Files the home page shares with the blog (served from the repo root).
const SHARED = new Set(["/blog.css", "/favicon.ico", "/favicon.svg", "/apple-touch-icon.png"]);

// Home page addresses -> files in home/
const HOME_FILES = {
  "/": "/home/",
  "/index.html": "/home/",
  "/robots.txt": "/home/robots.txt",
  "/sitemap.xml": "/home/sitemap.xml",
};

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const host = url.hostname.toLowerCase();

    if (host === "blog.ravindran.in") {
      return redirect(`https://${BLOG}${url.pathname}${url.search}`);
    }
    if (host === `www.${HOME}`) {
      return redirect(`https://${HOME}${url.pathname}${url.search}`);
    }

    if (host === HOME) {
      if (SHARED.has(url.pathname)) return env.ASSETS.fetch(request);
      const file = HOME_FILES[url.pathname];
      if (file) return env.ASSETS.fetch(new Request(new URL(file, url), request));
      return notFound(env, url, "/home/404");
    }

    // Blog (blog.maniq.cc, and local testing). The home/ folder is not part of the blog.
    if (url.pathname === "/home" || url.pathname.startsWith("/home/")) {
      return notFound(env, url, "/404");
    }
    return env.ASSETS.fetch(request);
  },
};

function redirect(location) {
  return new Response(null, { status: 301, headers: { Location: location } });
}

async function notFound(env, url, page) {
  const res = await env.ASSETS.fetch(new URL(page, url));
  return new Response(res.body, { status: 404, headers: res.headers });
}
