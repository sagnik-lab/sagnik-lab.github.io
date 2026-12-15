import { c as e } from "./useSelector-Arju1Fqk.js";
import { _ as t, n, t as r, u as i } from "./footer-CsWNUCO3.js";
import { t as a } from "./useQuery-fu1fQfhM.js";
import { i as o } from "./tmdb-xYjEm1g-.js";
import { c as s, o as c } from "./index-Bm3Ynoxw.js";
import { t as l } from "./page-header-BLPAznfu.js";
var u = e();
function d() {
  let { data: e } = a({
      queryKey: [`providers`, `movie`, `IN`],
      queryFn: () => o.watchProviders(`movie`, `IN`),
    }),
    d = (t) => s(e?.results?.find((e) => e.provider_id === t)?.logo_path);
  return (0, u.jsxs)(`div`, {
    className: `min-h-screen`,
    children: [
      (0, u.jsx)(n, {}),
      (0, u.jsx)(`main`, {
        className: `pt-24 pb-16`,
        children: (0, u.jsx)(l, {
          icon: (0, u.jsx)(i, { className: `h-3 w-3` }),
          eyebrow: `Available platforms`,
          title: `Watch by platform`,
          description: `Pick a platform to see what is new on it, the most watched titles, and Hindi plus South Indian picks. Everything plays free in HD on IMDB Play.`,
          children: (0, u.jsx)(`div`, {
            className: `mt-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4`,
            children: c.map((e) => {
              let n = d(e.logoId);
              return (0, u.jsxs)(
                t,
                {
                  to: `/platform/$slug`,
                  params: { slug: e.slug },
                  className: `group rounded-3xl glass-panel p-4 hover-lift hover:border-brand/40`,
                  children: [
                    (0, u.jsx)(`div`, {
                      className: `grid h-14 w-14 place-items-center overflow-hidden rounded-2xl bg-white/10 ring-1 ring-white/10 shadow-md transition-transform duration-300 group-hover:scale-105`,
                      children: n
                        ? (0, u.jsx)(`img`, {
                            src: n,
                            alt: `${e.name} logo`,
                            loading: `lazy`,
                            className: `h-full w-full object-cover`,
                          })
                        : (0, u.jsx)(`span`, {
                            className: `text-lg font-bold text-brand`,
                            children: e.name.slice(0, 1),
                          }),
                    }),
                    (0, u.jsx)(`div`, {
                      className: `mt-3 text-sm font-semibold`,
                      children: e.name,
                    }),
                    (0, u.jsx)(`p`, {
                      className: `mt-1 text-xs text-muted-foreground line-clamp-2`,
                      children: e.tagline,
                    }),
                  ],
                },
                e.slug,
              );
            }),
          }),
        }),
      }),
      (0, u.jsx)(r, { trust: !0 }),
    ],
  });
}
export { d as component };
