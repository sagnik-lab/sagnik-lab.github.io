import { c as e } from "./useSelector-Arju1Fqk.js";
import { _ as t, n, t as r } from "./footer-CsWNUCO3.js";
import { t as i } from "./useQuery-fu1fQfhM.js";
import { i as a } from "./tmdb-xYjEm1g-.js";
import { a as o, c as s, i as c, l, s as u, u as d } from "./index-Bm3Ynoxw.js";
import { t as f } from "./lazy-media-row-CX_zopGE.js";
var p = e();
function m() {
  let e = c.useLoaderData(),
    m = l(e.movieIds),
    h = l(e.tvIds),
    g = e.region,
    { data: _ } = i({
      queryKey: [`providers`, `movie`, g],
      queryFn: () => a.watchProviders(`movie`, g),
    }),
    v = s(
      e.logoPath ??
        _?.results?.find((t) => t.provider_id === e.logoId)?.logo_path,
      `original`,
    ),
    y = e.companyIds?.length
      ? { with_companies: l(e.companyIds), include_adult: `true` }
      : null,
    b = y ?? { with_watch_providers: m, watch_region: g };
  b.sort_by = `popularity.desc`;
  let x = y ? { ...y } : { with_watch_providers: h, watch_region: g };
  return (
    (x.sort_by = `popularity.desc`),
    (0, p.jsxs)(`div`, {
      className: `min-h-screen`,
      children: [
        (0, p.jsx)(n, {}),
        (0, p.jsxs)(`main`, {
          className: `pt-24`,
          children: [
            (0, p.jsxs)(`div`, {
              className: `mx-auto max-w-7xl px-4 sm:px-6`,
              children: [
                (0, p.jsx)(t, {
                  to: `/platforms`,
                  className: `inline-flex items-center gap-1.5 rounded-full glass-chip px-3 py-1.5 text-xs font-medium text-muted-foreground hover:text-foreground press`,
                  children: `All platforms`,
                }),
                (0, p.jsxs)(`div`, {
                  className: `mt-4 flex items-center gap-4`,
                  children: [
                    v &&
                      (0, p.jsx)(`img`, {
                        src: v,
                        alt: `${e.name} logo`,
                        className: `h-16 w-16 rounded-3xl object-cover ring-1 ring-white/15 shadow-[0_16px_40px_-16px_rgb(0_0_0/0.7)]`,
                      }),
                    (0, p.jsxs)(`div`, {
                      children: [
                        (0, p.jsx)(`h1`, {
                          className: `text-3xl sm:text-5xl font-bold tracking-tight animate-fade-up`,
                          children: e.name,
                        }),
                        (0, p.jsx)(`p`, {
                          className: `mt-1 max-w-2xl text-muted-foreground`,
                          children: e.tagline,
                        }),
                      ],
                    }),
                  ],
                }),
                (0, p.jsxs)(`p`, {
                  className: `mt-4 inline-flex max-w-3xl items-center rounded-2xl glass-chip px-4 py-2.5 text-sm text-muted-foreground`,
                  children: [
                    `These titles are listed on `,
                    e.name,
                    ` in India. On IMDB Play you can watch them free in HD with multiple servers, no login and no subscription.`,
                  ],
                }),
              ],
            }),
            (0, p.jsxs)(`div`, {
              className: `mt-10 space-y-12`,
              children: [
                (0, p.jsx)(f, {
                  title: `New on ${e.name}`,
                  queryKey: [`pf`, e.slug, `new-movies`],
                  mediaType: `movie`,
                  queryFn: () =>
                    a.discoverMovies({
                      ...b,
                      "primary_release_date.gte": u(120),
                      "primary_release_date.lte": d(),
                    }),
                }),
                (0, p.jsx)(f, {
                  title: `Trending on ${e.name}`,
                  queryKey: [`pf`, e.slug, `trending-movies`],
                  mediaType: `movie`,
                  queryFn: () => a.discoverMovies(b),
                }),
                (0, p.jsx)(f, {
                  title: `New series on ${e.name}`,
                  queryKey: [`pf`, e.slug, `new-series`],
                  mediaType: `tv`,
                  queryFn: () =>
                    a.discoverTv({
                      ...x,
                      "first_air_date.gte": u(365),
                      "first_air_date.lte": d(),
                    }),
                }),
                (0, p.jsx)(f, {
                  title: `Popular series on ${e.name}`,
                  queryKey: [`pf`, e.slug, `series`],
                  mediaType: `tv`,
                  queryFn: () => a.discoverTv(x),
                }),
                e.indian &&
                  (0, p.jsxs)(p.Fragment, {
                    children: [
                      (0, p.jsx)(f, {
                        title: `Hindi movies on ${e.name}`,
                        queryKey: [`pf`, e.slug, `hindi`],
                        mediaType: `movie`,
                        queryFn: () =>
                          a.discoverMovies({
                            ...b,
                            with_original_language: `hi`,
                          }),
                      }),
                      (0, p.jsx)(f, {
                        title: `Hindi web series on ${e.name}`,
                        queryKey: [`pf`, e.slug, `hindi-series`],
                        mediaType: `tv`,
                        queryFn: () =>
                          a.discoverTv({ ...x, with_original_language: `hi` }),
                      }),
                      (0, p.jsx)(f, {
                        title: `South Indian on ${e.name}`,
                        queryKey: [`pf`, e.slug, `south`],
                        mediaType: `movie`,
                        queryFn: () =>
                          a.discoverMovies({
                            ...b,
                            with_original_language: `ta|te|ml|kn`,
                          }),
                      }),
                    ],
                  }),
                (0, p.jsx)(f, {
                  title: `Top rated on ${e.name}`,
                  queryKey: [`pf`, e.slug, `top-movies`],
                  mediaType: `movie`,
                  queryFn: () =>
                    a.discoverMovies({
                      ...b,
                      sort_by: `vote_average.desc`,
                      "vote_count.gte": 150,
                    }),
                }),
                (0, p.jsxs)(`section`, {
                  className: `mx-auto max-w-7xl px-4 sm:px-6`,
                  children: [
                    (0, p.jsx)(`h2`, {
                      className: `text-lg sm:text-xl font-semibold tracking-tight mb-3`,
                      children: `Switch platform`,
                    }),
                    (0, p.jsx)(`div`, {
                      className: `flex flex-wrap gap-2`,
                      children: o
                        .filter((t) => !t.hidden && t.slug !== e.slug)
                        .map((e) =>
                          (0, p.jsx)(
                            t,
                            {
                              to: `/platform/$slug`,
                              params: { slug: e.slug },
                              className: `rounded-full glass-chip px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground hover:border-brand/40 press`,
                              children: e.name,
                            },
                            e.slug,
                          ),
                        ),
                    }),
                  ],
                }),
              ],
            }),
          ],
        }),
        (0, p.jsx)(r, { trust: !0 }),
      ],
    })
  );
}
export { m as component };
