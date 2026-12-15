import { c as e } from "./useSelector-Arju1Fqk.js";
import { _ as t, n, t as r } from "./footer-CsWNUCO3.js";
import { t as i } from "./useQueries-26vsy7vM.js";
import { i as a } from "./tmdb-xYjEm1g-.js";
import { t as o } from "./media-row-B-p01Bsx.js";
import { t as s } from "./seo-content-DO8e_ssh.js";
var c = e();
function l({ h1: e, intro: a, sections: l, rows: u }) {
  let d = i({
    queries: u.map((e) => ({ queryKey: [e.key], queryFn: e.fetch })),
  });
  return (0, c.jsxs)(`div`, {
    className: `min-h-screen`,
    children: [
      (0, c.jsx)(n, {}),
      (0, c.jsxs)(`main`, {
        className: `pt-24`,
        children: [
          (0, c.jsxs)(`header`, {
            className: `mx-auto max-w-4xl px-4 sm:px-6`,
            children: [
              (0, c.jsx)(`h1`, {
                className: `text-3xl sm:text-4xl font-bold tracking-tight text-balance`,
                children: e,
              }),
              (0, c.jsx)(`p`, {
                className: `mt-3 text-sm sm:text-base leading-relaxed text-muted-foreground`,
                children: a,
              }),
            ],
          }),
          (0, c.jsx)(`div`, {
            className: `mt-10 space-y-10`,
            children: u.map((e, t) => {
              let n = d[t]?.data;
              return n?.results?.length
                ? (0, c.jsx)(
                    o,
                    {
                      title: e.title,
                      items: n.results.map((t) => ({
                        ...t,
                        media_type: e.type,
                      })),
                    },
                    e.key,
                  )
                : null;
            }),
          }),
          (0, c.jsx)(`section`, {
            className: `mx-auto max-w-4xl px-4 sm:px-6 mt-14`,
            children: (0, c.jsxs)(`div`, {
              className: `rounded-3xl glass-panel p-5 sm:p-7 space-y-5`,
              children: [
                l.map((e) =>
                  (0, c.jsxs)(
                    `div`,
                    {
                      children: [
                        (0, c.jsx)(`h2`, {
                          className: `text-lg font-semibold tracking-tight`,
                          children: e.heading,
                        }),
                        (0, c.jsx)(`div`, {
                          className: `mt-2 text-sm leading-relaxed text-muted-foreground`,
                          children: e.body,
                        }),
                      ],
                    },
                    e.heading,
                  ),
                ),
                (0, c.jsxs)(`div`, {
                  className: `flex flex-wrap gap-2 text-xs [&>a]:rounded-full [&>a]:glass-chip [&>a]:px-3 [&>a]:py-1.5 [&>a]:font-medium [&>a]:text-muted-foreground`,
                  children: [
                    (0, c.jsx)(t, {
                      to: `/movies`,
                      className: `hover:text-foreground`,
                      children: `Movies`,
                    }),
                    (0, c.jsx)(t, {
                      to: `/tv`,
                      className: `hover:text-foreground`,
                      children: `TV and web series`,
                    }),
                    (0, c.jsx)(t, {
                      to: `/bollywood`,
                      className: `hover:text-foreground`,
                      children: `Bollywood`,
                    }),
                    (0, c.jsx)(t, {
                      to: `/search`,
                      search: { q: `` },
                      className: `hover:text-foreground`,
                      children: `Search`,
                    }),
                    (0, c.jsx)(t, {
                      to: `/request`,
                      className: `hover:text-foreground`,
                      children: `Request a title`,
                    }),
                  ],
                }),
              ],
            }),
          }),
          (0, c.jsx)(s, {}),
        ],
      }),
      (0, c.jsx)(r, {}),
    ],
  });
}
var u = {
  trendingMovies: {
    key: `lp-trending-movies`,
    title: `Trending movies to watch free`,
    type: `movie`,
    fetch: () => a.trendingMovies(),
  },
  popularMovies: {
    key: `lp-popular-movies`,
    title: `Popular movies`,
    type: `movie`,
    fetch: () => a.popularMovies(),
  },
  trendingTv: {
    key: `lp-trending-tv`,
    title: `Trending web series`,
    type: `tv`,
    fetch: () => a.trendingTv(),
  },
  popularTv: {
    key: `lp-popular-tv`,
    title: `Popular shows and web series`,
    type: `tv`,
    fetch: () => a.popularTv(),
  },
  hindi: {
    key: `lp-hindi`,
    title: `Hindi movies and dubbed picks`,
    type: `movie`,
    fetch: () =>
      a.discoverMovies({
        with_original_language: `hi`,
        sort_by: `popularity.desc`,
      }),
  },
};
export { u as n, l as t };
