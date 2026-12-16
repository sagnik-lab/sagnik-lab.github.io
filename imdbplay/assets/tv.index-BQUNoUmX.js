import { c as e } from "./useSelector-Arju1Fqk.js";
import { n as t, s as n, t as r } from "./footer-CsWNUCO3.js";
import { t as i } from "./useQuery-fu1fQfhM.js";
import { i as a } from "./tmdb-xYjEm1g-.js";
import { t as o } from "./seo-content-DO8e_ssh.js";
import { t as s } from "./genre-bar-453Kxwzo.js";
import { t as c } from "./poster-card-CJ4i30rc.js";
import { t as l } from "./lazy-media-row-CX_zopGE.js";
import { t as u } from "./page-header-BLPAznfu.js";
var d = e();
function f() {
  let e = i({ queryKey: [`t-popular`], queryFn: () => a.popularTv() }),
    f = e.data?.results;
  return (0, d.jsxs)(`div`, {
    className: `min-h-screen`,
    children: [
      (0, d.jsx)(t, {}),
      (0, d.jsxs)(`main`, {
        className: `pt-24`,
        children: [
          (0, d.jsx)(u, {
            icon: (0, d.jsx)(n, { className: `h-3 w-3` }),
            eyebrow: `Series`,
            title: `TV Shows`,
            description: `Binge worthy series across every genre. Streaming free.`,
          }),
          (0, d.jsx)(s, { type: `tv` }),
          (0, d.jsxs)(`div`, {
            className: `mt-10 space-y-12`,
            children: [
              (0, d.jsx)(l, {
                title: `Trending This Week`,
                queryKey: [`t-trending`],
                mediaType: `tv`,
                queryFn: () => a.trendingTv(),
              }),
              (0, d.jsx)(l, {
                title: `Airing Today`,
                queryKey: [`t-airing-v2`],
                mediaType: `tv`,
                queryFn: () => a.airingNow(),
              }),
              (0, d.jsx)(l, {
                title: `Top Rated Shows`,
                queryKey: [`t-top`],
                mediaType: `tv`,
                queryFn: () => a.topRatedTv(),
              }),
              (0, d.jsxs)(`section`, {
                className: `mx-auto max-w-7xl px-4 sm:px-6`,
                children: [
                  (0, d.jsx)(`h2`, {
                    className: `text-lg sm:text-xl font-semibold tracking-tight mb-3 sm:mb-4`,
                    children: `Popular Right Now`,
                  }),
                  (0, d.jsx)(`div`, {
                    className: `grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-6`,
                    children:
                      e.isLoading || !f
                        ? Array.from({ length: 20 }).map((e, t) =>
                            (0, d.jsx)(
                              `div`,
                              {
                                className: `aspect-[2/3] rounded-2xl sm:rounded-3xl skeleton`,
                              },
                              t,
                            ),
                          )
                        : f
                            .filter((e) => e.poster_path || e.backdrop_path)
                            .map((e) =>
                              (0, d.jsx)(
                                `div`,
                                {
                                  className: `w-full [&>a]:w-full`,
                                  children: (0, d.jsx)(c, {
                                    m: { ...e, media_type: `tv` },
                                  }),
                                },
                                e.id,
                              ),
                            ),
                  }),
                ],
              }),
            ],
          }),
          (0, d.jsx)(o, {}),
        ],
      }),
      (0, d.jsx)(r, { trust: !0 }),
    ],
  });
}
export { f as component };
