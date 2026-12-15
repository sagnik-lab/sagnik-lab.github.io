import { c as e } from "./useSelector-Arju1Fqk.js";
import { c as t, n, t as r } from "./footer-CsWNUCO3.js";
import { t as i } from "./useQuery-fu1fQfhM.js";
import { i as a } from "./tmdb-xYjEm1g-.js";
import { t as o } from "./media-row-B-p01Bsx.js";
import { t as s } from "./seo-content-DO8e_ssh.js";
import { t as c } from "./genre-bar-453Kxwzo.js";
import { t as l } from "./poster-card-CJ4i30rc.js";
import { t as u } from "./lazy-media-row-CX_zopGE.js";
import { t as d } from "./page-header-BLPAznfu.js";
var f = e(),
  p = 1e3 * 60 * 60 * 24,
  m = (e) => new Date(e).toISOString().slice(0, 10),
  h = [
    {
      key: `bw-blockbusters`,
      title: `All Time Blockbusters`,
      fn: () =>
        a.discoverMovies({
          with_original_language: `hi`,
          sort_by: `revenue.desc`,
          "vote_count.gte": 200,
        }),
    },
    {
      key: `bw-upcoming`,
      title: `Coming Soon in Bollywood`,
      fn: () =>
        a.discoverMovies({
          with_original_language: `hi`,
          region: `IN`,
          sort_by: `popularity.desc`,
          "primary_release_date.gte": m(Date.now()),
          "primary_release_date.lte": m(Date.now() + p * 180),
        }),
    },
    {
      key: `bw-top`,
      title: `Top Rated Hindi Films`,
      fn: () =>
        a.discoverMovies({
          with_original_language: `hi`,
          sort_by: `vote_average.desc`,
          "vote_count.gte": 300,
        }),
    },
    {
      key: `bw-classics`,
      title: `Golden Era Classics`,
      fn: () =>
        a.discoverMovies({
          with_original_language: `hi`,
          sort_by: `vote_average.desc`,
          "vote_count.gte": 200,
          "primary_release_date.lte": `2005-12-31`,
        }),
    },
    {
      key: `bw-hindi-tv`,
      title: `Hindi Web Series & TV`,
      type: `tv`,
      fn: () =>
        a.discoverTv({
          with_original_language: `hi`,
          sort_by: `popularity.desc`,
        }),
    },
    {
      key: `bw-action`,
      title: `Bollywood Action`,
      fn: () =>
        a.discoverMovies({
          with_original_language: `hi`,
          with_genres: `28`,
          sort_by: `popularity.desc`,
        }),
    },
    {
      key: `bw-romance`,
      title: `Bollywood Romance`,
      fn: () =>
        a.discoverMovies({
          with_original_language: `hi`,
          with_genres: `10749`,
          sort_by: `popularity.desc`,
        }),
    },
    {
      key: `bw-south`,
      title: `South Indian Cinema`,
      fn: () =>
        a.discoverMovies({
          with_original_language: `ta|te|ml|kn`,
          sort_by: `popularity.desc`,
          "vote_count.gte": 100,
        }),
    },
  ];
function g() {
  let e = i({
      queryKey: [`bw-trending`],
      queryFn: () =>
        a.discoverMovies({
          with_original_language: `hi`,
          region: `IN`,
          sort_by: `popularity.desc`,
          "primary_release_date.gte": m(Date.now() - p * 365),
        }),
    }),
    g = e.data?.results?.filter((e) => e.poster_path || e.backdrop_path);
  return (0, f.jsxs)(`div`, {
    className: `min-h-screen`,
    children: [
      (0, f.jsx)(n, {}),
      (0, f.jsxs)(`main`, {
        className: `pt-24`,
        children: [
          (0, f.jsx)(d, {
            icon: (0, f.jsx)(t, { className: `h-3 w-3` }),
            eyebrow: `Made in India`,
            title: `Bollywood & Indian Cinema`,
            description: `Latest Hindi blockbusters, evergreen classics, web series and South Indian hits. Free HD streaming, no login.`,
          }),
          (0, f.jsx)(c, { type: `movie` }),
          (0, f.jsxs)(`div`, {
            className: `mt-10 space-y-12`,
            children: [
              (0, f.jsx)(o, {
                title: `Trending Bollywood This Year`,
                items: e.data?.results?.map((e) => ({
                  ...e,
                  media_type: `movie`,
                })),
                loading: e.isLoading,
              }),
              h.map((e) =>
                (0, f.jsx)(
                  u,
                  {
                    title: e.title,
                    queryKey: [e.key],
                    mediaType: e.type ?? `movie`,
                    queryFn: e.fn,
                  },
                  e.key,
                ),
              ),
              (0, f.jsxs)(`section`, {
                className: `mx-auto max-w-7xl px-4 sm:px-6`,
                children: [
                  (0, f.jsx)(`h2`, {
                    className: `text-lg sm:text-xl font-semibold tracking-tight mb-3 sm:mb-4`,
                    children: `Popular in India Right Now`,
                  }),
                  (0, f.jsx)(`div`, {
                    className: `grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-6`,
                    children: g
                      ? g.map((e) =>
                          (0, f.jsx)(
                            `div`,
                            {
                              className: `w-full [&>a]:w-full`,
                              children: (0, f.jsx)(l, {
                                m: { ...e, media_type: `movie` },
                              }),
                            },
                            e.id,
                          ),
                        )
                      : Array.from({ length: 20 }).map((e, t) =>
                          (0, f.jsx)(
                            `div`,
                            {
                              className: `aspect-[2/3] rounded-2xl sm:rounded-3xl skeleton`,
                            },
                            t,
                          ),
                        ),
                  }),
                ],
              }),
            ],
          }),
          (0, f.jsx)(s, {}),
        ],
      }),
      (0, f.jsx)(r, { trust: !0 }),
    ],
  });
}
export { g as component };
