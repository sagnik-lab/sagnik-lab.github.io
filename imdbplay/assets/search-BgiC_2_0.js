import { c as e, f as t, l as n } from "./useSelector-Arju1Fqk.js";
import { _ as r, c as i, l as a, n as o, t as s } from "./footer-CsWNUCO3.js";
import { u as c } from "./suspense-BONdI_Ex.js";
import { n as l, t as u } from "./useQuery-fu1fQfhM.js";
import { i as d, n as f } from "./tmdb-xYjEm1g-.js";
import { T as p, h as m, w as h } from "./index-Bm3Ynoxw.js";
import { t as g } from "./seo-content-DO8e_ssh.js";
import { n as _, r as v, t as y } from "./genres-D7tl1-dX.js";
import { t as b } from "./poster-card-CJ4i30rc.js";
var x = class extends c {
  constructor(e, t) {
    super(e, t);
  }
  bindMethods() {
    (super.bindMethods(),
      (this.fetchNextPage = this.fetchNextPage.bind(this)),
      (this.fetchPreviousPage = this.fetchPreviousPage.bind(this)));
  }
  setOptions(e) {
    ((e._type = `infinite`), super.setOptions(e));
  }
  getOptimisticResult(e) {
    return ((e._type = `infinite`), super.getOptimisticResult(e));
  }
  fetchNextPage(e) {
    return this.fetch({ ...e, meta: { fetchMore: { direction: `forward` } } });
  }
  fetchPreviousPage(e) {
    return this.fetch({ ...e, meta: { fetchMore: { direction: `backward` } } });
  }
  createResult(e, t) {
    let { state: n } = e,
      r = super.createResult(e, t),
      { isFetching: i, isRefetching: a, isError: o, isRefetchError: s } = r,
      c = n.fetchMeta?.fetchMore?.direction,
      l = o && c === `forward`,
      u = i && c === `forward`,
      d = o && c === `backward`,
      f = i && c === `backward`;
    return {
      ...r,
      fetchNextPage: this.fetchNextPage,
      fetchPreviousPage: this.fetchPreviousPage,
      hasNextPage: h(t, n.data),
      hasPreviousPage: p(t, n.data),
      isFetchNextPageError: l,
      isFetchingNextPage: u,
      isFetchPreviousPageError: d,
      isFetchingPreviousPage: f,
      isRefetchError: s && !l && !d,
      isRefetching: a && !u && !f,
    };
  }
};
function S(e, t) {
  return l(e, x, t);
}
var C = t(n()),
  w = e(),
  T = () => new Date().toISOString().slice(0, 10),
  E = [
    `Dhurandhar`,
    `Jawan`,
    `Pathaan`,
    `Animal`,
    `Stree 2`,
    `Mirzapur`,
    `Panchayat`,
    `Batman`,
    `Deadpool`,
    `Oppenheimer`,
    `Inception`,
    `Interstellar`,
  ];
function D(e) {
  let t = e.trim();
  if (!t) return [];
  let n = new Set(),
    r = t.toLowerCase(),
    i = r.replace(
      /\b(\w*?)([bcdfghjklmnpqrstvwxyz])a([rnlm])i\b/g,
      `$1$2aa$3i`,
    );
  i !== r && n.add(i);
  let a = r.replace(/([bcdfghjklmnpqrstvwxyz]y)a(?!a)/g, `$1aa`);
  a !== r && n.add(a);
  for (let [e, t] of [
    [`aa`, `a`],
    [`ee`, `i`],
    [`oo`, `u`],
    [`i`, `ee`],
  ]) {
    let i = r.split(e).join(t);
    i !== r && n.add(i);
  }
  for (let e = t.length - 1; e >= Math.max(3, t.length - 3); e--)
    n.add(t.slice(0, e));
  let o = new Set([
      `meri`,
      `mera`,
      `mere`,
      `teri`,
      `tera`,
      `tere`,
      `hamari`,
      `apna`,
      `apni`,
      `the`,
      `and`,
      `with`,
      `from`,
    ]),
    s = t.split(/\s+/).filter((e) => e.length > 3 && !o.has(e.toLowerCase()));
  for (let e of s) n.add(e);
  let c = t.replace(/(.)\1+/g, `$1`);
  return (c !== t && n.add(c), Array.from(n).filter((e) => e.length >= 3));
}
function O() {
  let { q: e, genre: t, type: n } = m.useSearch(),
    c = n === `tv` ? `tv` : `movie`,
    l = m.useNavigate(),
    [p, h] = (0, C.useState)(e);
  (0, C.useEffect)(() => h(e), [e]);
  let { data: x, isLoading: O } = u({
      queryKey: [`search`, e],
      queryFn: () => d.search(e),
      enabled: e.trim().length > 0,
    }),
    k = (x?.results ?? []).filter(
      (e) =>
        (e.media_type === `movie` || e.media_type === `tv`) &&
        (e.poster_path || e.backdrop_path),
    ),
    A = (x?.results ?? []).filter((e) => e.media_type === `person`),
    j = x?.results?.[0]?.media_type === `person` ? A[0] : void 0,
    { data: M } = u({
      queryKey: [`person`, String(j?.id)],
      queryFn: () => d.person(j.id),
      enabled: !!j,
    }),
    N = (0, C.useMemo)(() => {
      let e = M?.combined_credits?.cast ?? [],
        t = new Set();
      return e
        .filter(
          (e) =>
            (e.media_type === `movie` || e.media_type === `tv`) &&
            e.poster_path,
        )
        .filter((e) => {
          let n = `${e.media_type}-${e.id}`;
          return t.has(n) ? !1 : (t.add(n), !0);
        })
        .sort((e, t) =>
          (t.release_date || t.first_air_date || `9999`).localeCompare(
            e.release_date || e.first_air_date || `9999`,
          ),
        )
        .slice(0, 30);
    }, [M]),
    { data: P } = u({
      queryKey: [`genres`, c],
      queryFn: () => (c === `tv` ? d.tvGenres() : d.movieGenres()),
      staleTime: 1 / 0,
    }),
    F = [...(P?.genres ?? []), ...(c === `tv` ? y : [])],
    I = v(t) ? _[t] : void 0,
    L = S({
      queryKey: [`genre-browse`, c, t],
      enabled: !!t && !e.trim(),
      initialPageParam: 1,
      queryFn: ({ pageParam: e }) => {
        let n = I
          ? { with_keywords: I.keywords, include_adult: `true` }
          : { with_genres: t };
        return c === `tv`
          ? d.discoverTv({
              ...n,
              sort_by: `first_air_date.desc`,
              "first_air_date.lte": T(),
              "vote_count.gte": I ? 0 : 5,
              page: e,
            })
          : d.discoverMovies({
              ...n,
              sort_by: `primary_release_date.desc`,
              "primary_release_date.lte": T(),
              "vote_count.gte": I ? 0 : 10,
              page: e,
            });
      },
      getNextPageParam: (e, t) =>
        t.length < Math.min(e.total_pages, 20) ? t.length + 1 : void 0,
    }),
    R = (L.data?.pages ?? [])
      .flatMap((e) => e.results)
      .filter((e) => e.poster_path)
      .map((e) => ({ ...e, media_type: c })),
    z = F.find((e) => e.id === t)?.name,
    { data: B, isLoading: V } = u({
      queryKey: [`search-fuzzy`, e],
      enabled: e.trim().length > 0 && !O && k.length === 0 && A.length === 0,
      queryFn: async () => {
        let t = new Set(),
          n = [];
        for (let r of D(e))
          try {
            let e = ((await d.search(r)).results ?? []).filter(
              (e) =>
                (e.media_type === `movie` || e.media_type === `tv`) &&
                (e.poster_path || e.backdrop_path),
            );
            if (e.length > 0) {
              let i = e
                .slice(0, 3)
                .map((e) => e.id)
                .join(`,`);
              if (
                !t.has(i) &&
                (t.add(i), n.push({ term: r, items: e }), n.length >= 2)
              )
                break;
            }
          } catch {}
        return n;
      },
    }),
    H = B?.[0]?.term,
    U = (B ?? []).flatMap((e) => e.items).slice(0, 20);
  return (0, w.jsxs)(`div`, {
    className: `min-h-screen`,
    children: [
      (0, w.jsx)(o, {}),
      (0, w.jsxs)(`main`, {
        className: `pt-24`,
        children: [
          (0, w.jsxs)(`div`, {
            className: `mx-auto max-w-7xl px-4 sm:px-6`,
            children: [
              (0, w.jsx)(`h1`, {
                className: `text-3xl sm:text-5xl font-bold tracking-tight animate-fade-up`,
                children: `Search`,
              }),
              (0, w.jsx)(`form`, {
                onSubmit: (e) => {
                  (e.preventDefault(), l({ search: { q: p.trim(), type: n } }));
                },
                className: `mt-6 max-w-2xl animate-fade-up`,
                children: (0, w.jsxs)(`div`, {
                  className: `relative rounded-full glass-panel p-1.5 transition focus-within:border-brand/50 focus-within:ring-2 focus-within:ring-brand/20`,
                  children: [
                    (0, w.jsx)(a, {
                      className: `pointer-events-none absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground`,
                    }),
                    (0, w.jsx)(`input`, {
                      autoFocus: !0,
                      value: p,
                      onChange: (e) => h(e.target.value),
                      placeholder: `Movie, series or actor name (spelling can be rough)`,
                      className: `h-12 w-full rounded-full bg-transparent pl-12 pr-28 text-base placeholder:text-muted-foreground outline-none`,
                    }),
                    (0, w.jsx)(`button`, {
                      type: `submit`,
                      className: `absolute right-1.5 top-1/2 inline-flex h-10 -translate-y-1/2 items-center rounded-full bg-brand px-5 text-sm font-semibold text-brand-foreground shadow-[0_10px_24px_-10px] shadow-brand/60 specular press`,
                      children: `Search`,
                    }),
                  ],
                }),
              }),
              (0, w.jsxs)(`div`, {
                className: `mt-5 flex items-center gap-2`,
                children: [
                  (0, w.jsx)(`div`, {
                    className: `flex shrink-0 rounded-full glass-chip p-1 text-xs sm:text-sm`,
                    children: [`movie`, `tv`].map((e) =>
                      (0, w.jsx)(
                        `button`,
                        {
                          type: `button`,
                          onClick: () => l({ search: { q: ``, type: e } }),
                          className: `rounded-full px-3.5 py-1.5 font-medium transition-all duration-200 press ${c === e ? `bg-foreground text-background shadow-sm` : `text-muted-foreground hover:text-foreground`}`,
                          children: e === `movie` ? `Movies` : `Shows`,
                        },
                        e,
                      ),
                    ),
                  }),
                  (0, w.jsx)(`div`, {
                    className: `hide-scrollbar flex gap-2 overflow-x-auto py-1`,
                    children: F.map((n) =>
                      (0, w.jsx)(
                        `button`,
                        {
                          type: `button`,
                          onClick: () =>
                            l({
                              search: {
                                q: ``,
                                type: c,
                                genre: t === n.id ? void 0 : n.id,
                              },
                            }),
                          className: `shrink-0 rounded-full px-3.5 py-1.5 text-xs sm:text-sm font-medium press ${t === n.id && !e.trim() ? `bg-brand text-brand-foreground shadow-[0_8px_20px_-8px] shadow-brand/60 specular` : `glass-chip text-muted-foreground hover:text-foreground hover:border-brand/40`}`,
                          children: n.name,
                        },
                        n.id,
                      ),
                    ),
                  }),
                ],
              }),
              (0, w.jsxs)(`div`, {
                className: `mt-10`,
                children: [
                  !e.trim() &&
                    t &&
                    (0, w.jsxs)(`div`, {
                      children: [
                        (0, w.jsxs)(`h2`, {
                          className: `text-lg sm:text-xl font-semibold tracking-tight mb-4 sm:mb-5`,
                          children: [
                            z ?? `Genre`,
                            ` `,
                            c === `tv` ? `shows` : `movies`,
                            `, newest first`,
                          ],
                        }),
                        (0, w.jsxs)(`div`, {
                          className: `grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-6`,
                          children: [
                            R.map((e) =>
                              (0, w.jsx)(
                                `div`,
                                {
                                  className: `w-full [&>a]:w-full`,
                                  children: (0, w.jsx)(b, { m: e }),
                                },
                                `${e.media_type}-${e.id}`,
                              ),
                            ),
                            L.isLoading &&
                              Array.from({ length: 10 }).map((e, t) =>
                                (0, w.jsx)(
                                  `div`,
                                  {
                                    className: `aspect-[2/3] rounded-2xl sm:rounded-3xl skeleton`,
                                  },
                                  t,
                                ),
                              ),
                          ],
                        }),
                        L.hasNextPage &&
                          (0, w.jsx)(`div`, {
                            className: `mt-8 flex justify-center`,
                            children: (0, w.jsx)(`button`, {
                              type: `button`,
                              onClick: () => L.fetchNextPage(),
                              disabled: L.isFetchingNextPage,
                              className: `inline-flex h-11 items-center rounded-full glass-panel px-7 text-sm font-medium hover:border-brand/40 press disabled:opacity-60`,
                              children: L.isFetchingNextPage
                                ? `Loading...`
                                : `Load more`,
                            }),
                          }),
                      ],
                    }),
                  !e.trim() &&
                    !t &&
                    (0, w.jsxs)(`div`, {
                      className: `max-w-3xl rounded-[2rem] glass-panel p-6 sm:p-8 animate-sheet-in`,
                      children: [
                        (0, w.jsx)(`p`, {
                          className: `text-muted-foreground`,
                          children: `Start typing to find something to watch.`,
                        }),
                        (0, w.jsxs)(`div`, {
                          className: `mt-6`,
                          children: [
                            (0, w.jsx)(`div`, {
                              className: `text-[11px] font-semibold uppercase tracking-wider text-muted-foreground mb-3`,
                              children: `Popular searches`,
                            }),
                            (0, w.jsx)(`div`, {
                              className: `flex flex-wrap gap-2`,
                              children: E.map((e) =>
                                (0, w.jsx)(
                                  `button`,
                                  {
                                    type: `button`,
                                    onClick: () => l({ search: { q: e } }),
                                    className: `rounded-full glass-chip px-3.5 py-1.5 text-sm font-medium hover:border-brand/40 press`,
                                    children: e,
                                  },
                                  e,
                                ),
                              ),
                            }),
                          ],
                        }),
                      ],
                    }),
                  e.trim() &&
                    O &&
                    (0, w.jsx)(`div`, {
                      className: `grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-6`,
                      children: Array.from({ length: 15 }).map((e, t) =>
                        (0, w.jsx)(
                          `div`,
                          {
                            className: `aspect-[2/3] rounded-2xl sm:rounded-3xl skeleton`,
                          },
                          t,
                        ),
                      ),
                    }),
                  e.trim() &&
                    !O &&
                    A.length > 0 &&
                    (0, w.jsxs)(`div`, {
                      className: `mb-8`,
                      children: [
                        (0, w.jsx)(`div`, {
                          className: `text-[11px] font-semibold uppercase tracking-wider text-muted-foreground mb-3`,
                          children: `People`,
                        }),
                        (0, w.jsx)(`div`, {
                          className: `hide-scrollbar flex gap-3 overflow-x-auto pb-1`,
                          children: A.slice(0, 8).map((e) =>
                            (0, w.jsxs)(
                              r,
                              {
                                to: `/person/$id`,
                                params: { id: String(e.id) },
                                className: `group flex shrink-0 items-center gap-2.5 rounded-full glass-panel py-1 pl-1 pr-4 hover-lift hover:border-brand/40`,
                                children: [
                                  (0, w.jsx)(`span`, {
                                    className: `h-9 w-9 overflow-hidden rounded-full bg-muted ring-1 ring-white/10`,
                                    children:
                                      e.profile_path &&
                                      (0, w.jsx)(`img`, {
                                        src: `https://image.tmdb.org/t/p/w92${e.profile_path}`,
                                        alt: e.name,
                                        className: `h-full w-full object-cover`,
                                        loading: `lazy`,
                                      }),
                                  }),
                                  (0, w.jsx)(`span`, {
                                    className: `text-sm font-medium group-hover:text-brand`,
                                    children: e.name,
                                  }),
                                ],
                              },
                              e.id,
                            ),
                          ),
                        }),
                        j &&
                          N.length > 0 &&
                          (0, w.jsxs)(w.Fragment, {
                            children: [
                              (0, w.jsxs)(`div`, {
                                className: `mt-6 mb-4 flex items-baseline justify-between gap-3`,
                                children: [
                                  (0, w.jsxs)(`h2`, {
                                    className: `text-lg sm:text-xl font-semibold tracking-tight`,
                                    children: [j.name, `, newest first`],
                                  }),
                                  (0, w.jsx)(r, {
                                    to: `/person/$id`,
                                    params: { id: String(j.id) },
                                    className: `rounded-full glass-chip px-3.5 py-1.5 text-xs sm:text-sm font-medium text-brand press`,
                                    children: `See all`,
                                  }),
                                ],
                              }),
                              (0, w.jsx)(`div`, {
                                className: `grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-6`,
                                children: N.map((e) =>
                                  (0, w.jsx)(
                                    `div`,
                                    {
                                      className: `w-full [&>a]:w-full`,
                                      children: (0, w.jsx)(b, { m: e }),
                                    },
                                    `${e.media_type}-${e.id}`,
                                  ),
                                ),
                              }),
                            ],
                          }),
                      ],
                    }),
                  e.trim() &&
                    !O &&
                    k.length > 0 &&
                    (0, w.jsx)(`div`, {
                      className: `grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-6`,
                      children: k.map((e) =>
                        (0, w.jsx)(
                          `div`,
                          {
                            className: `w-full [&>a]:w-full`,
                            children: (0, w.jsx)(b, { m: e }),
                          },
                          `${e.media_type}-${e.id}`,
                        ),
                      ),
                    }),
                  e.trim() &&
                    !O &&
                    k.length === 0 &&
                    A.length === 0 &&
                    (0, w.jsxs)(`div`, {
                      className: `space-y-6`,
                      children: [
                        V &&
                          (0, w.jsx)(`p`, {
                            className: `text-sm text-muted-foreground`,
                            children: `Checking similar titles...`,
                          }),
                        !V &&
                          H &&
                          U.length > 0 &&
                          (0, w.jsxs)(w.Fragment, {
                            children: [
                              (0, w.jsxs)(`div`, {
                                className: `rounded-3xl glass-panel border-brand/30 px-5 py-4 text-sm animate-sheet-in`,
                                children: [
                                  (0, w.jsxs)(`div`, {
                                    className: `flex items-center gap-2 text-foreground`,
                                    children: [
                                      (0, w.jsx)(i, {
                                        className: `h-4 w-4 text-brand`,
                                      }),
                                      `No exact match for `,
                                      (0, w.jsxs)(`span`, {
                                        className: `font-semibold`,
                                        children: [`"`, e, `"`],
                                      }),
                                      `.`,
                                    ],
                                  }),
                                  (0, w.jsxs)(`div`, {
                                    className: `mt-1 text-muted-foreground`,
                                    children: [
                                      `Did you mean`,
                                      ` `,
                                      (0, w.jsx)(`button`, {
                                        type: `button`,
                                        onClick: () =>
                                          l({ search: { q: f(U[0]) } }),
                                        className: `font-semibold text-brand hover:underline`,
                                        children: f(U[0]),
                                      }),
                                      `? Showing close matches below.`,
                                    ],
                                  }),
                                  (0, w.jsxs)(`div`, {
                                    className: `mt-2 text-muted-foreground`,
                                    children: [
                                      `Looking for something else?`,
                                      ` `,
                                      (0, w.jsx)(r, {
                                        to: `/request`,
                                        className: `font-semibold text-brand hover:underline`,
                                        children: `Request it here`,
                                      }),
                                      ` `,
                                      `and we will add it.`,
                                    ],
                                  }),
                                ],
                              }),
                              (0, w.jsx)(`div`, {
                                className: `grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-6`,
                                children: U.map((e) =>
                                  (0, w.jsx)(
                                    `div`,
                                    {
                                      className: `w-full [&>a]:w-full`,
                                      children: (0, w.jsx)(b, { m: e }),
                                    },
                                    `${e.media_type}-${e.id}`,
                                  ),
                                ),
                              }),
                            ],
                          }),
                        !V &&
                          (!B || U.length === 0) &&
                          (0, w.jsxs)(`div`, {
                            className: `max-w-3xl rounded-[2rem] glass-panel p-6 sm:p-8 animate-sheet-in`,
                            children: [
                              (0, w.jsxs)(`p`, {
                                className: `text-muted-foreground`,
                                children: [
                                  `No results for "`,
                                  e,
                                  `". Try a shorter query, or pick one below.`,
                                ],
                              }),
                              (0, w.jsx)(`div`, {
                                className: `mt-4 flex flex-wrap gap-2`,
                                children: E.map((e) =>
                                  (0, w.jsx)(
                                    `button`,
                                    {
                                      type: `button`,
                                      onClick: () => l({ search: { q: e } }),
                                      className: `rounded-full glass-chip px-3.5 py-1.5 text-sm font-medium hover:border-brand/40 press`,
                                      children: e,
                                    },
                                    e,
                                  ),
                                ),
                              }),
                            ],
                          }),
                      ],
                    }),
                ],
              }),
            ],
          }),
          (0, w.jsx)(g, {}),
        ],
      }),
      (0, w.jsx)(s, { trust: !0 }),
    ],
  });
}
export { O as component };
