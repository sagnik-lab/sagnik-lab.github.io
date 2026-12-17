import { c as e, f as t, l as n } from "./useSelector-Arju1Fqk.js";
import { g as r, n as i, t as a } from "./footer-CsWNUCO3.js";
import { t as o } from "./useQuery-fu1fQfhM.js";
import { a as s, i as c, t as l } from "./tmdb-xYjEm1g-.js";
import {
  a as u,
  b as d,
  i as f,
  n as p,
  o as m,
  r as h,
  t as g,
  x as _,
} from "./takedown-notice-BUoL2-0j.js";
import { t as v } from "./media-row-B-p01Bsx.js";
import { t as y } from "./star-MvmHLno1.js";
import { f as b, m as x } from "./index-Bm3Ynoxw.js";
import { t as S } from "./library-DrB0rUkv.js";
var C = r(`clock`, [
    [`circle`, { cx: `12`, cy: `12`, r: `10`, key: `1mglay` }],
    [`path`, { d: `M12 6v6l4 2`, key: `mmk7yg` }],
  ]),
  w = t(n()),
  T = e();
function E() {
  let e = b.useLoaderData(),
    { id: t } = b.useParams(),
    { record: n } = S();
  (0, w.useEffect)(() => {
    e.__dmca ||
      n({
        id: e.id,
        type: `movie`,
        title: e.title || e.original_title || `Movie`,
        poster: l.poster(e.poster_path, `w500`),
        backdrop: l.backdrop(e.backdrop_path, `w780`),
        year: (e.release_date || ``).slice(0, 4),
        rating: e.vote_average,
      });
  }, [e.id]);
  let { data: r } = o({
      queryKey: [`m-similar`, t],
      queryFn: async () => c.similar(`movie`, t),
    }),
    E = l.backdrop(e.backdrop_path, `w1280`),
    D = l.poster(e.poster_path, `w500`),
    O = (e.release_date || ``).slice(0, 4),
    k = e.title || e.original_title || `Movie`;
  return e.__dmca
    ? (0, T.jsx)(g, { record: e.__dmca, fallbackTitle: k, type: `movie` })
    : (0, T.jsxs)(`div`, {
        className: `min-h-screen`,
        children: [
          (0, T.jsx)(i, {}),
          (0, T.jsxs)(`main`, {
            children: [
              (0, T.jsxs)(`div`, {
                className: `relative isolate pt-16`,
                children: [
                  (0, T.jsxs)(`div`, {
                    className: `pointer-events-none absolute inset-0 -z-10 h-[64vh] max-h-[720px] overflow-hidden`,
                    children: [
                      E &&
                        (0, T.jsx)(`img`, {
                          src: E,
                          alt: ``,
                          className: `pointer-events-none h-full w-full object-cover`,
                        }),
                      (0, T.jsx)(`div`, {
                        className: `pointer-events-none absolute inset-0 bg-gradient-to-t from-background via-background/70 to-background/30`,
                      }),
                      (0, T.jsx)(`div`, {
                        className: `pointer-events-none absolute inset-0 bg-[radial-gradient(120%_80%_at_50%_100%,transparent_50%,var(--background)_100%)]`,
                      }),
                    ],
                  }),
                  (0, T.jsx)(`div`, {
                    className: `mx-auto max-w-7xl px-4 sm:px-6 pt-14 sm:pt-24 pb-6`,
                    children: (0, T.jsx)(`div`, {
                      className: `rounded-[1.75rem] sm:rounded-[2rem] glass-panel p-5 sm:p-8 animate-fade-up`,
                      children: (0, T.jsxs)(`div`, {
                        className: `grid md:grid-cols-[200px_1fr] gap-6 md:gap-8 items-start`,
                        children: [
                          D &&
                            (0, T.jsx)(`img`, {
                              src: D,
                              alt: k,
                              className: `hidden md:block w-[200px] rounded-3xl shadow-[0_30px_60px_-24px_rgb(0_0_0/0.8)] ring-1 ring-white/15`,
                            }),
                          (0, T.jsxs)(`div`, {
                            className: `min-w-0`,
                            children: [
                              e.tagline &&
                                (0, T.jsx)(`div`, {
                                  className: `mb-2 inline-flex items-center rounded-full bg-brand/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-brand`,
                                  children: e.tagline,
                                }),
                              (0, T.jsx)(`h1`, {
                                className: `text-3xl sm:text-5xl font-bold tracking-tight text-balance`,
                                children: k,
                              }),
                              (0, T.jsxs)(`div`, {
                                className: `mt-4 flex flex-wrap items-center gap-2 text-sm text-muted-foreground`,
                                children: [
                                  typeof e.vote_average == `number` &&
                                    e.vote_average > 0 &&
                                    (0, T.jsxs)(`span`, {
                                      className: `inline-flex items-center gap-1 rounded-full glass-chip px-2.5 py-1 text-xs font-semibold text-foreground`,
                                      children: [
                                        (0, T.jsx)(y, {
                                          className: `h-3.5 w-3.5 fill-brand text-brand`,
                                        }),
                                        e.vote_average.toFixed(1),
                                      ],
                                    }),
                                  O &&
                                    (0, T.jsxs)(`span`, {
                                      className: `inline-flex items-center gap-1.5 rounded-full glass-chip px-2.5 py-1 text-xs font-medium`,
                                      children: [
                                        (0, T.jsx)(_, {
                                          className: `h-3.5 w-3.5`,
                                        }),
                                        ` `,
                                        O,
                                      ],
                                    }),
                                  e.runtime
                                    ? (0, T.jsxs)(`span`, {
                                        className: `inline-flex items-center gap-1.5 rounded-full glass-chip px-2.5 py-1 text-xs font-medium`,
                                        children: [
                                          (0, T.jsx)(C, {
                                            className: `h-3.5 w-3.5`,
                                          }),
                                          ` `,
                                          Math.floor(e.runtime / 60),
                                          `h `,
                                          e.runtime % 60,
                                          `m`,
                                        ],
                                      })
                                    : null,
                                  e.genres
                                    ?.slice(0, 3)
                                    .map((e) =>
                                      (0, T.jsx)(
                                        `span`,
                                        {
                                          className: `rounded-full glass-chip px-2.5 py-1 text-xs font-medium`,
                                          children: e.name,
                                        },
                                        e.id,
                                      ),
                                    ),
                                  (0, T.jsx)(p, { type: `movie`, id: e.id }),
                                ],
                              }),
                              e.overview &&
                                (0, T.jsx)(`p`, {
                                  className: `mt-4 max-w-3xl text-sm sm:text-base text-muted-foreground leading-relaxed`,
                                  children: e.overview,
                                }),
                              (0, T.jsx)(u, {
                                library: {
                                  id: e.id,
                                  type: `movie`,
                                  title: k,
                                  poster: l.poster(e.poster_path, `w500`),
                                  backdrop: l.backdrop(e.backdrop_path, `w780`),
                                  year: O,
                                  rating: e.vote_average,
                                },
                                share: {
                                  title: k,
                                  type: `movie`,
                                  year: O,
                                  rating: e.vote_average,
                                  overview: e.overview,
                                  genres: e.genres?.map((e) => e.name),
                                  url: m(e.id),
                                },
                              }),
                            ],
                          }),
                        ],
                      }),
                    }),
                  }),
                ],
              }),
              (0, T.jsx)(`div`, {
                className: `relative z-10 mx-auto max-w-6xl px-4 sm:px-6 mt-2 sm:mt-4`,
                children: (0, T.jsx)(d, {
                  type: `movie`,
                  tmdbId: e.id,
                  imdbId: e.imdb_id || e.external_ids?.imdb_id,
                  trailerKey: s(e),
                }),
              }),
              (0, T.jsx)(h, { cast: e.credits?.cast }),
              r?.results &&
                r.results.length > 0 &&
                (0, T.jsx)(`div`, {
                  className: `mt-14`,
                  children: (0, T.jsx)(v, {
                    title: `More Like This`,
                    items: r.results.map((e) => ({
                      ...e,
                      media_type: `movie`,
                    })),
                  }),
                }),
              (0, T.jsx)(f, { media: x(e) }),
            ],
          }),
          (0, T.jsx)(a, {}),
        ],
      });
}
export { E as component };
