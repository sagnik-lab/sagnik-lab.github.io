import { c as e, f as t, l as n } from "./useSelector-Arju1Fqk.js";
import { _ as r, h as i, n as a, r as o, t as s } from "./footer-CsWNUCO3.js";
import { t as c } from "./useQueries-26vsy7vM.js";
import { t as l } from "./useQuery-fu1fQfhM.js";
import { i as u, n as d, r as f, t as p } from "./tmdb-xYjEm1g-.js";
import { n as m, t as h } from "./media-row-B-p01Bsx.js";
import { t as g } from "./info-DSle47zb.js";
import { t as _ } from "./play-CdyOTbk3.js";
import { t as v } from "./star-MvmHLno1.js";
import { _ as y, a as b, c as x } from "./index-Bm3Ynoxw.js";
import { n as S, t as C } from "./lazy-media-row-CX_zopGE.js";
import { n as w, t as T } from "./library-DrB0rUkv.js";
import { t as E } from "./library-row-ktDKaLxK.js";
var D = t(n(), 1),
  O = e(),
  k = 8e3;
function A({ items: e }) {
  let t = (e ?? []).filter((e) => e.backdrop_path && e.overview).slice(0, 6),
    [n, a] = (0, D.useState)(0),
    [s, c] = (0, D.useState)(!1),
    [h, y] = (0, D.useState)([0, 1]),
    b = (0, D.useRef)(null);
  ((0, D.useEffect)(() => {
    if (t.length < 2 || s) return;
    let e = window.setInterval(() => a((e) => (e + 1) % t.length), k);
    return () => window.clearInterval(e);
  }, [t.length, s]),
    (0, D.useEffect)(() => {
      let e = (n + 1) % Math.max(t.length, 1);
      y((t) =>
        t.includes(n) && t.includes(e) ? t : Array.from(new Set([...t, n, e])),
      );
    }, [n, t.length]));
  let x = (e) => a((n) => (n + e + t.length) % Math.max(t.length, 1)),
    S = t[n],
    C = S?.media_type === `tv` || (!S?.title && S?.name) ? `tv` : `movie`,
    w = C === `movie` ? `/movie/$id` : `/tv/$id`,
    T = l({
      queryKey: [`tmdb-logo`, C, S?.id],
      queryFn: () => u.logo(C, S.id),
      enabled: !!S,
      staleTime: 1 / 0,
    }).data;
  return (0, O.jsxs)(`section`, {
    className: `group/hero relative isolate min-h-[92svh] sm:min-h-[88vh] w-full overflow-hidden bg-background`,
    onMouseEnter: () => c(!0),
    onMouseLeave: () => c(!1),
    onTouchStart: (e) => (b.current = e.touches[0].clientX),
    onTouchEnd: (e) => {
      if (b.current == null) return;
      let t = e.changedTouches[0].clientX - b.current;
      (Math.abs(t) > 50 && x(t < 0 ? 1 : -1), (b.current = null));
    },
    children: [
      (0, O.jsx)(`div`, {
        className: `absolute inset-0 -z-20`,
        children: t.map((e, t) => {
          if (!h.includes(t)) return null;
          let r = t === n;
          return (0, O.jsx)(
            `div`,
            {
              className: o(
                `absolute inset-0 transition-opacity duration-[1200ms] ease-out`,
                r ? `opacity-100` : `opacity-0`,
              ),
              children: (0, O.jsx)(`img`, {
                src: p.backdrop(e.backdrop_path, `w1280`),
                srcSet: `${p.backdrop(e.backdrop_path, `w780`)} 780w, ${p.backdrop(e.backdrop_path, `w1280`)} 1280w`,
                sizes: `100vw`,
                alt: ``,
                decoding: `async`,
                loading: t === 0 ? `eager` : `lazy`,
                fetchPriority: t === 0 ? `high` : `low`,
                className: o(
                  `h-full w-full object-cover object-[center_20%] will-change-transform`,
                  r && `animate-ken-burns`,
                ),
              }),
            },
            e.id,
          );
        }),
      }),
      S &&
        (0, O.jsx)(
          `div`,
          {
            className: `pointer-events-none absolute inset-0 -z-10 overflow-hidden [mask-image:linear-gradient(to_top,black_30%,transparent_78%)]`,
            children: (0, O.jsx)(`img`, {
              src: p.backdrop(S.backdrop_path, `w300`),
              alt: ``,
              "aria-hidden": !0,
              decoding: `async`,
              className: `h-full w-full scale-150 object-cover opacity-60 blur-3xl saturate-150`,
            }),
          },
          `glow-${S.id}`,
        ),
      (0, O.jsx)(`div`, {
        className: `pointer-events-none absolute inset-0 -z-10 bg-gradient-to-t from-background via-background/70 via-[38%] to-transparent to-[72%]`,
      }),
      (0, O.jsx)(`div`, {
        className: `pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-background/80 via-background/25 via-[45%] to-transparent to-[80%] hidden sm:block`,
      }),
      (0, O.jsx)(`div`, {
        className: `pointer-events-none absolute inset-x-0 top-0 -z-10 h-40 bg-gradient-to-b from-background/70 to-transparent`,
      }),
      (0, O.jsx)(`div`, {
        className: `pointer-events-none absolute inset-0 -z-10 opacity-[0.05] mix-blend-overlay bg-noise`,
      }),
      t.length > 1 &&
        (0, O.jsxs)(O.Fragment, {
          children: [
            (0, O.jsx)(`button`, {
              onClick: () => x(-1),
              "aria-label": `Previous`,
              className: `hidden lg:grid absolute left-5 top-1/2 -translate-y-1/2 z-10 h-11 w-11 place-items-center rounded-full scrim opacity-0 transition hover:bg-black/70 group-hover/hero:opacity-100 press`,
              children: (0, O.jsx)(m, { className: `h-5 w-5` }),
            }),
            (0, O.jsx)(`button`, {
              onClick: () => x(1),
              "aria-label": `Next`,
              className: `hidden lg:grid absolute right-5 top-1/2 -translate-y-1/2 z-10 h-11 w-11 place-items-center rounded-full scrim opacity-0 transition hover:bg-black/70 group-hover/hero:opacity-100 press`,
              children: (0, O.jsx)(i, { className: `h-5 w-5` }),
            }),
          ],
        }),
      (0, O.jsxs)(`div`, {
        className: `relative mx-auto flex min-h-[92svh] sm:min-h-[88vh] max-w-7xl flex-col justify-end px-4 sm:px-6 pb-10 sm:pb-14 pt-32`,
        children: [
          (0, O.jsx)(`h1`, {
            className: `sr-only`,
            children: `Watch Latest Movies, Web Series & TV Shows Free in HD | IMDbPlay`,
          }),
          (0, O.jsxs)(`div`, {
            className: `flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between`,
            children: [
              (0, O.jsx)(
                `div`,
                {
                  className: `max-w-2xl animate-fade-up`,
                  children: S
                    ? (0, O.jsxs)(O.Fragment, {
                        children: [
                          (0, O.jsxs)(`div`, {
                            className: `mb-3 flex items-center gap-2 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.18em] text-brand text-shadow-hero`,
                            children: [
                              (0, O.jsx)(`span`, {
                                className: `h-1.5 w-1.5 rounded-full bg-brand shadow-[0_0_12px_2px] shadow-brand/60`,
                              }),
                              `#`,
                              n + 1,
                              ` Trending this week`,
                            ],
                          }),
                          T
                            ? (0, O.jsxs)(O.Fragment, {
                                children: [
                                  (0, O.jsx)(`h2`, {
                                    className: `sr-only`,
                                    children: d(S),
                                  }),
                                  (0, O.jsx)(`img`, {
                                    src: T,
                                    alt: d(S),
                                    className: `max-h-28 sm:max-h-40 lg:max-h-48 w-auto max-w-full object-contain object-left drop-shadow-[0_10px_30px_rgb(0_0_0/0.65)]`,
                                  }),
                                ],
                              })
                            : (0, O.jsx)(`h2`, {
                                className: `text-balance text-4xl sm:text-6xl lg:text-7xl font-bold tracking-[-0.02em] leading-[0.98] text-shadow-hero`,
                                children: d(S),
                              }),
                          (0, O.jsxs)(`div`, {
                            className: `mt-4 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm text-foreground/80 text-shadow-hero`,
                            children: [
                              (0, O.jsx)(`span`, {
                                className: `font-medium text-foreground`,
                                children: C === `tv` ? `Series` : `Film`,
                              }),
                              (0, O.jsx)(`span`, {
                                className: `text-foreground/40`,
                                children: `·`,
                              }),
                              (0, O.jsx)(`span`, { children: f(S) }),
                              typeof S.vote_average == `number` &&
                                S.vote_average > 0 &&
                                (0, O.jsxs)(O.Fragment, {
                                  children: [
                                    (0, O.jsx)(`span`, {
                                      className: `text-foreground/40`,
                                      children: `·`,
                                    }),
                                    (0, O.jsxs)(`span`, {
                                      className: `inline-flex items-center gap-1`,
                                      children: [
                                        (0, O.jsx)(v, {
                                          className: `h-3.5 w-3.5 fill-brand text-brand`,
                                        }),
                                        S.vote_average.toFixed(1),
                                      ],
                                    }),
                                  ],
                                }),
                              (0, O.jsx)(`span`, {
                                className: `text-foreground/40`,
                                children: `·`,
                              }),
                              (0, O.jsx)(`span`, {
                                className: `rounded-[4px] border border-foreground/30 px-1.5 py-px text-[10px] font-semibold tracking-wider text-foreground/80`,
                                children: `HD`,
                              }),
                            ],
                          }),
                          (0, O.jsx)(`p`, {
                            className: `mt-4 max-w-xl text-sm sm:text-[15px] leading-relaxed text-foreground/75 line-clamp-2 sm:line-clamp-3 text-shadow-hero`,
                            children: S.overview,
                          }),
                          (0, O.jsxs)(`div`, {
                            className: `mt-6 flex flex-wrap items-center gap-2.5`,
                            children: [
                              (0, O.jsxs)(r, {
                                to: w,
                                params: { id: String(S.id) },
                                search: C === `movie` ? void 0 : { s: 1, e: 1 },
                                className: `group inline-flex h-12 items-center gap-2.5 rounded-full bg-foreground pl-5 pr-6 text-sm font-semibold text-background shadow-[0_16px_40px_-14px_rgb(0_0_0/0.8)] transition-all duration-300 hover:-translate-y-0.5 hover:brightness-95 press`,
                                children: [
                                  (0, O.jsx)(_, {
                                    className: `h-4 w-4 fill-current transition group-hover:translate-x-0.5`,
                                  }),
                                  `Play now`,
                                ],
                              }),
                              (0, O.jsxs)(r, {
                                to: w,
                                params: { id: String(S.id) },
                                className: `inline-flex h-12 items-center gap-2 rounded-full glass-panel px-6 text-sm font-semibold hover:bg-(--chip-bg-hover) press`,
                                children: [
                                  (0, O.jsx)(g, { className: `h-4 w-4` }),
                                  `Details`,
                                ],
                              }),
                            ],
                          }),
                        ],
                      })
                    : (0, O.jsxs)(`div`, {
                        className: `space-y-3`,
                        children: [
                          (0, O.jsx)(`div`, {
                            className: `h-3 w-32 skeleton rounded-full`,
                          }),
                          (0, O.jsx)(`div`, {
                            className: `h-14 w-3/4 skeleton rounded-2xl`,
                          }),
                          (0, O.jsx)(`div`, {
                            className: `h-4 w-1/2 skeleton rounded-full`,
                          }),
                          (0, O.jsx)(`div`, {
                            className: `h-4 w-2/3 skeleton rounded-full`,
                          }),
                        ],
                      }),
                },
                S?.id ?? n,
              ),
              t.length > 1 &&
                (0, O.jsx)(`div`, {
                  className: `hidden lg:flex shrink-0 items-end gap-2`,
                  children: t.map((e, t) => {
                    let r = t === n;
                    return (0, O.jsxs)(
                      `button`,
                      {
                        onClick: () => a(t),
                        "aria-label": `Show ${d(e)}`,
                        "aria-current": r,
                        className: o(
                          `group/thumb relative overflow-hidden rounded-xl ring-1 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] press`,
                          r
                            ? `h-[72px] w-32 ring-white/50 shadow-[0_18px_40px_-16px_rgb(0_0_0/0.9)]`
                            : `h-14 w-24 ring-white/10 opacity-60 hover:opacity-100 hover:ring-white/30`,
                        ),
                        children: [
                          (0, O.jsx)(`img`, {
                            src: p.backdrop(e.backdrop_path, `w300`),
                            alt: ``,
                            loading: `lazy`,
                            decoding: `async`,
                            className: `h-full w-full object-cover`,
                          }),
                          (0, O.jsx)(`div`, {
                            className: `absolute inset-0 bg-gradient-to-t from-black/60 to-transparent`,
                          }),
                          (0, O.jsx)(`div`, {
                            className: `absolute inset-x-2 bottom-1.5 truncate text-left text-[10px] font-semibold text-white/90`,
                            children: d(e),
                          }),
                          r &&
                            (0, O.jsx)(`div`, {
                              className: `absolute inset-x-0 bottom-0 h-[3px] bg-white/20`,
                              children: (0, O.jsx)(
                                `div`,
                                {
                                  className: `h-full w-full bg-brand animate-progress`,
                                  style: {
                                    animationPlayState: s
                                      ? `paused`
                                      : `running`,
                                  },
                                },
                                `${e.id}-${s}`,
                              ),
                            }),
                        ],
                      },
                      e.id,
                    );
                  }),
                }),
            ],
          }),
          t.length > 1 &&
            (0, O.jsx)(`div`, {
              className: `mt-7 flex gap-1.5 lg:hidden`,
              children: t.map((e, t) =>
                (0, O.jsxs)(
                  `button`,
                  {
                    onClick: () => a(t),
                    "aria-label": `Slide ${t + 1}`,
                    className: `relative h-1 flex-1 overflow-hidden rounded-full bg-white/20`,
                    children: [
                      t < n &&
                        (0, O.jsx)(`span`, {
                          className: `absolute inset-0 bg-white/70`,
                        }),
                      t === n &&
                        (0, O.jsx)(
                          `span`,
                          {
                            className: `absolute inset-0 bg-brand animate-progress`,
                            style: {
                              animationPlayState: s ? `paused` : `running`,
                            },
                          },
                          `${e.id}-${s}`,
                        ),
                    ],
                  },
                  e.id,
                ),
              ),
            }),
        ],
      }),
    ],
  });
}
var j = [
  { id: 247769, label: `The Great Indian Kapil Show` },
  { id: 262838, label: `India's Got Latent` },
];
async function M(e) {
  let t = ((await u.detail(`tv`, e.id)).seasons ?? [])
      .filter((e) => e.season_number > 0)
      .sort((e, t) => t.season_number - e.season_number),
    n = new Date().toISOString().slice(0, 10);
  for (let r of t.slice(0, 3)) {
    let t = ((await u.seasonEpisodes(e.id, r.season_number)).episodes ?? [])
      .filter((e) => e.still_path && e.air_date && e.air_date <= n)
      .slice(-5)
      .reverse();
    if (t.length !== 0)
      return t.map((t) => ({
        key: `${e.id}-${r.season_number}-${t.episode_number}`,
        showId: e.id,
        show: e.label,
        season: r.season_number,
        episode: t.episode_number,
        name: t.name,
        still: p.backdrop(t.still_path, `w780`),
        airDate: t.air_date,
      }));
  }
  return [];
}
function N() {
  let e = (0, D.useRef)(null),
    t = S(e),
    n = c({
      queries: j.map((e) => ({
        queryKey: [`curated-comedy`, e.id],
        queryFn: () => M(e),
        staleTime: 1e3 * 60 * 60,
        enabled: t,
      })),
    }),
    i = n.some((e) => e.isLoading || !e.data),
    a = n.map((e) =>
      (e.data ?? []).slice().sort((e, t) => t.airDate.localeCompare(e.airDate)),
    ),
    o = [],
    s = Math.max(0, ...a.map((e) => e.length));
  for (let e = 0; e < s; e++) for (let t of a) t[e] && o.push(t[e]);
  return !i && o.length === 0
    ? null
    : (0, O.jsxs)(`section`, {
        ref: e,
        className: `mx-auto max-w-7xl px-4 sm:px-6`,
        children: [
          (0, O.jsx)(`div`, {
            className: `mb-3 flex items-end justify-between gap-3`,
            children: (0, O.jsxs)(`div`, {
              children: [
                (0, O.jsx)(`h2`, {
                  className: `text-lg sm:text-xl font-semibold tracking-tight`,
                  children: `Class of Comedy`,
                }),
                (0, O.jsx)(`p`, {
                  className: `text-xs sm:text-sm text-muted-foreground`,
                  children: `Latest released episodes from India's favourite comedy shows.`,
                }),
              ],
            }),
          }),
          (0, O.jsx)(`div`, {
            className: `hide-scrollbar -mx-1 flex gap-3 overflow-x-auto scroll-smooth px-1 pt-1 pb-4 snap-x snap-mandatory sm:gap-4`,
            children: i
              ? Array.from({ length: 6 }).map((e, t) =>
                  (0, O.jsx)(
                    `div`,
                    {
                      className: `aspect-video w-[80%] shrink-0 rounded-2xl sm:rounded-3xl skeleton sm:w-[48%] lg:w-[32%]`,
                    },
                    t,
                  ),
                )
              : o.map((e) =>
                  (0, O.jsx)(
                    r,
                    {
                      to: `/tv/$id`,
                      params: { id: String(e.showId) },
                      search: { s: e.season, e: e.episode },
                      className: `group relative w-[80%] shrink-0 snap-start overflow-hidden rounded-2xl sm:rounded-3xl bg-card ring-1 ring-(--glass-border) shadow-[0_12px_30px_-16px_rgb(0_0_0/0.6)] hover-lift hover:ring-brand/50 sm:w-[48%] lg:w-[32%]`,
                      children: (0, O.jsxs)(`div`, {
                        className: `relative aspect-video w-full overflow-hidden`,
                        children: [
                          (0, O.jsx)(`img`, {
                            src: e.still,
                            alt: `${e.show} season ${e.season} episode ${e.episode} - ${e.name}`,
                            loading: `lazy`,
                            className: `h-full w-full object-cover transition duration-700 ease-out group-hover:scale-105`,
                          }),
                          (0, O.jsx)(`div`, {
                            className: `absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent`,
                          }),
                          (0, O.jsx)(`div`, {
                            className: `pointer-events-none absolute inset-0 shadow-[inset_0_1px_0_0_rgb(255_255_255/0.12)]`,
                          }),
                          (0, O.jsxs)(`div`, {
                            className: `absolute inset-x-2.5 bottom-2.5 rounded-2xl scrim px-3 py-2`,
                            children: [
                              (0, O.jsx)(`p`, {
                                className: `text-[10px] font-semibold uppercase tracking-wider text-brand`,
                                children: e.show,
                              }),
                              (0, O.jsxs)(`p`, {
                                className: `truncate text-sm font-medium text-white`,
                                children: [
                                  `S`,
                                  e.season,
                                  ` E`,
                                  e.episode,
                                  ` · `,
                                  e.name,
                                ],
                              }),
                            ],
                          }),
                          (0, O.jsx)(`div`, {
                            className: `absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full bg-brand text-brand-foreground shadow-[0_8px_20px_-8px] shadow-brand/60 specular opacity-0 scale-90 transition-all duration-300 group-hover:opacity-100 group-hover:scale-100`,
                            children: (0, O.jsx)(_, {
                              className: `h-4 w-4 fill-current ml-0.5`,
                            }),
                          }),
                        ],
                      }),
                    },
                    e.key,
                  ),
                ),
          }),
        ],
      });
}
var P = [`netflix`, `prime-video`, `sonyliv`, `zee5`, `apple-tv-plus`];
function F() {
  let { data: e } = l({
      queryKey: [`providers`, `movie`, `IN`],
      queryFn: () => u.watchProviders(`movie`, `IN`),
    }),
    t = (t) => x(e?.results?.find((e) => e.provider_id === t)?.logo_path),
    n = b.filter((e) => P.includes(e.slug));
  return (0, O.jsx)(`section`, {
    className: `py-2`,
    children: (0, O.jsxs)(`div`, {
      className: `mx-auto max-w-7xl px-4 sm:px-6`,
      children: [
        (0, O.jsxs)(`div`, {
          className: `mb-4 flex items-end justify-between`,
          children: [
            (0, O.jsxs)(`div`, {
              children: [
                (0, O.jsx)(`h2`, {
                  className: `text-lg sm:text-xl font-semibold tracking-tight`,
                  children: `Watch by Platform`,
                }),
                (0, O.jsx)(`p`, {
                  className: `text-xs sm:text-sm text-muted-foreground`,
                  children: `Pick your OTT and start streaming free in HD`,
                }),
              ],
            }),
            (0, O.jsxs)(r, {
              to: `/platforms`,
              className: `hidden sm:inline-flex items-center gap-1 rounded-full glass-chip px-3.5 py-1.5 text-xs sm:text-sm font-medium text-brand press`,
              children: [
                `See all platforms`,
                (0, O.jsx)(i, { className: `h-3.5 w-3.5` }),
              ],
            }),
          ],
        }),
        (0, O.jsx)(`div`, {
          className: `grid grid-cols-5 gap-2 sm:gap-4`,
          children: n.map((e) => {
            let n = t(e.logoId);
            return (0, O.jsxs)(
              r,
              {
                to: `/platform/$slug`,
                params: { slug: e.slug },
                className: o(
                  `group flex flex-col items-center rounded-2xl sm:rounded-3xl glass-panel p-2 sm:p-4 hover-lift`,
                  `hover:border-brand/40`,
                ),
                children: [
                  (0, O.jsx)(`div`, {
                    className: `grid h-10 w-10 sm:h-14 sm:w-14 place-items-center overflow-hidden rounded-xl sm:rounded-2xl bg-white/10 ring-1 ring-white/10 shadow-md transition-transform duration-300 group-hover:scale-105`,
                    children: n
                      ? (0, O.jsx)(`img`, {
                          src: n,
                          alt: `${e.name} logo`,
                          loading: `lazy`,
                          className: `h-full w-full object-cover`,
                        })
                      : (0, O.jsx)(`span`, {
                          className: `text-sm sm:text-lg font-bold text-brand`,
                          children: e.name.slice(0, 1),
                        }),
                  }),
                  (0, O.jsx)(`span`, {
                    className: `mt-2 text-[10px] sm:text-xs font-medium text-center line-clamp-1`,
                    children: e.name,
                  }),
                ],
              },
              e.slug,
            );
          }),
        }),
        (0, O.jsx)(`div`, {
          className: `mt-3 sm:hidden text-center`,
          children: (0, O.jsxs)(r, {
            to: `/platforms`,
            className: `inline-flex items-center gap-1 rounded-full glass-chip px-3.5 py-1.5 text-xs font-medium text-brand press`,
            children: [
              `See all platforms`,
              (0, O.jsx)(i, { className: `h-3.5 w-3.5` }),
            ],
          }),
        }),
      ],
    }),
  });
}
var I = () =>
  new Date(Date.now() - 1e3 * 60 * 60 * 24 * 365).toISOString().slice(0, 10);
function L() {
  let { trending: e } = y.useLoaderData(),
    { items: t } = T(),
    { items: n } = w(),
    r = l({
      queryKey: [`trending`],
      queryFn: () => u.trending(`week`),
      initialData: e ?? void 0,
    });
  return (0, O.jsxs)(`div`, {
    className: `min-h-screen`,
    children: [
      (0, O.jsx)(a, {}),
      (0, O.jsxs)(`main`, {
        children: [
          (0, O.jsx)(A, { items: r.data?.results }),
          (0, O.jsxs)(`div`, {
            className: `space-y-10 sm:space-y-14 py-10`,
            children: [
              t.length > 0 &&
                (0, O.jsx)(E, {
                  title: `Continue Watching`,
                  items: t,
                  removable: !0,
                }),
              n.length > 0 && (0, O.jsx)(E, { title: `My List`, items: n }),
              (0, O.jsx)(F, {}),
              (0, O.jsx)(h, {
                title: `Trending Now`,
                items: r.data?.results,
                loading: r.isLoading,
              }),
              (0, O.jsx)(C, {
                title: `Bollywood Hits`,
                queryKey: [`bollywood-trending`],
                mediaType: `movie`,
                queryFn: () =>
                  u.discoverMovies({
                    with_original_language: `hi`,
                    region: `IN`,
                    sort_by: `popularity.desc`,
                    "primary_release_date.gte": I(),
                  }),
              }),
              (0, O.jsx)(N, {}),
              (0, O.jsx)(C, {
                title: `Popular Movies`,
                queryKey: [`popular-movies`],
                mediaType: `movie`,
                queryFn: () => u.popularMovies(),
              }),
              (0, O.jsx)(C, {
                title: `Indian TV Serials`,
                queryKey: [`indian-tv`],
                mediaType: `tv`,
                queryFn: () =>
                  u.discoverTv({
                    with_original_language: `hi`,
                    sort_by: `popularity.desc`,
                  }),
              }),
              (0, O.jsx)(C, {
                title: `Popular TV Shows`,
                queryKey: [`popular-tv`],
                mediaType: `tv`,
                queryFn: () => u.popularTv(),
              }),
              (0, O.jsx)(C, {
                title: `South Indian Cinema`,
                queryKey: [`south-indian`],
                mediaType: `movie`,
                queryFn: () =>
                  u.discoverMovies({
                    with_original_language: `ta|te|ml|kn`,
                    sort_by: `popularity.desc`,
                  }),
              }),
              (0, O.jsx)(C, {
                title: `Now Playing in Theatres`,
                queryKey: [`now-playing`],
                mediaType: `movie`,
                queryFn: () => u.nowPlaying(),
              }),
              (0, O.jsx)(C, {
                title: `Top Rated Movies`,
                queryKey: [`top-movies`],
                mediaType: `movie`,
                queryFn: () => u.topRatedMovies(),
              }),
              (0, O.jsx)(C, {
                title: `Top Rated TV Shows`,
                queryKey: [`top-tv`],
                mediaType: `tv`,
                queryFn: () => u.topRatedTv(),
              }),
            ],
          }),
        ],
      }),
      (0, O.jsx)(s, {}),
    ],
  });
}
export { L as component };
