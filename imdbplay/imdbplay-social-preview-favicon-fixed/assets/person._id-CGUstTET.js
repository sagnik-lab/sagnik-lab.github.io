import { c as e, f as t, i as n, l as r } from "./useSelector-Arju1Fqk.js";
import { _ as i, n as a, t as o } from "./footer-CsWNUCO3.js";
import { t as s } from "./useQuery-fu1fQfhM.js";
import { i as c } from "./tmdb-xYjEm1g-.js";
import { t as l } from "./arrow-left-DEAXVs55.js";
import { d as u } from "./index-Bm3Ynoxw.js";
import { t as d } from "./poster-card-CJ4i30rc.js";
var f = t(r()),
  p = e();
function m() {
  let { id: e } = u.useParams(),
    t = n(),
    [r, m] = (0, f.useState)(`all`),
    [h, g] = (0, f.useState)(!1),
    { data: _, isLoading: v } = s({
      queryKey: [`person`, e],
      queryFn: () => c.person(e),
    }),
    y = (0, f.useMemo)(() => {
      let e = [
          ...(_?.combined_credits?.cast ?? []),
          ...(_?.combined_credits?.crew ?? []),
        ],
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
        );
    }, [_]),
    b = r === `all` ? y : y.filter((e) => e.media_type === r),
    x = {
      all: y.length,
      movie: y.filter((e) => e.media_type === `movie`).length,
      tv: y.filter((e) => e.media_type === `tv`).length,
    };
  return (0, p.jsxs)(`div`, {
    className: `min-h-screen`,
    children: [
      (0, p.jsx)(a, {}),
      (0, p.jsx)(`main`, {
        className: `pt-24`,
        children: (0, p.jsxs)(`div`, {
          className: `mx-auto max-w-7xl px-4 sm:px-6`,
          children: [
            (0, p.jsxs)(`button`, {
              type: `button`,
              onClick: () => t.history.back(),
              className: `inline-flex h-9 items-center gap-1.5 rounded-full glass-chip px-3.5 text-sm font-medium text-muted-foreground hover:text-foreground press`,
              children: [(0, p.jsx)(l, { className: `h-4 w-4` }), ` Back`],
            }),
            v
              ? (0, p.jsxs)(`div`, {
                  className: `mt-6 flex gap-5`,
                  children: [
                    (0, p.jsx)(`div`, {
                      className: `h-28 w-28 sm:h-36 sm:w-36 rounded-full skeleton`,
                    }),
                    (0, p.jsxs)(`div`, {
                      className: `flex-1 space-y-3 pt-4`,
                      children: [
                        (0, p.jsx)(`div`, {
                          className: `h-8 w-48 skeleton rounded`,
                        }),
                        (0, p.jsx)(`div`, {
                          className: `h-4 w-72 skeleton rounded`,
                        }),
                      ],
                    }),
                  ],
                })
              : _
                ? (0, p.jsxs)(`div`, {
                    className: `mt-6 flex flex-col sm:flex-row gap-5 sm:gap-8 rounded-[2rem] glass-panel p-5 sm:p-8 animate-fade-up`,
                    children: [
                      (0, p.jsx)(`div`, {
                        className: `h-28 w-28 sm:h-40 sm:w-40 shrink-0 overflow-hidden rounded-full bg-muted ring-1 ring-white/15 shadow-[0_20px_40px_-20px_rgb(0_0_0/0.8)]`,
                        children:
                          _.profile_path &&
                          (0, p.jsx)(`img`, {
                            src: `https://image.tmdb.org/t/p/w342${_.profile_path}`,
                            alt: _.name,
                            className: `h-full w-full object-cover`,
                          }),
                      }),
                      (0, p.jsxs)(`div`, {
                        className: `min-w-0`,
                        children: [
                          (0, p.jsx)(`h1`, {
                            className: `text-3xl sm:text-5xl font-bold tracking-tight`,
                            children: _.name,
                          }),
                          (0, p.jsx)(`div`, {
                            className: `mt-3 flex flex-wrap gap-2 text-xs`,
                            children: [
                              _.known_for_department,
                              _.birthday ? `Born ${_.birthday}` : null,
                              _.place_of_birth,
                            ]
                              .filter(Boolean)
                              .map((e) =>
                                (0, p.jsx)(
                                  `span`,
                                  {
                                    className: `rounded-full glass-chip px-2.5 py-1 font-medium text-muted-foreground`,
                                    children: e,
                                  },
                                  String(e),
                                ),
                              ),
                          }),
                          _.biography &&
                            (0, p.jsx)(`p`, {
                              className: `mt-3 max-w-3xl text-sm leading-relaxed text-muted-foreground ${h ? `` : `line-clamp-3`}`,
                              children: _.biography,
                            }),
                          _.biography &&
                            _.biography.length > 280 &&
                            (0, p.jsx)(`button`, {
                              type: `button`,
                              onClick: () => g((e) => !e),
                              className: `mt-1 text-sm font-medium text-brand hover:underline`,
                              children: h ? `Show less` : `Read more`,
                            }),
                        ],
                      }),
                    ],
                  })
                : (0, p.jsxs)(`p`, {
                    className: `mt-6 text-muted-foreground`,
                    children: [
                      `Could not find this person. `,
                      (0, p.jsx)(i, {
                        to: `/search`,
                        search: { q: `` },
                        className: `text-brand`,
                        children: `Search again`,
                      }),
                    ],
                  }),
            y.length > 0 &&
              (0, p.jsxs)(p.Fragment, {
                children: [
                  (0, p.jsxs)(`div`, {
                    className: `mt-10 flex items-center justify-between gap-3`,
                    children: [
                      (0, p.jsx)(`h2`, {
                        className: `text-lg sm:text-xl font-semibold tracking-tight`,
                        children: `All work, newest first`,
                      }),
                      (0, p.jsx)(`div`, {
                        className: `flex rounded-full glass-chip p-1 text-xs sm:text-sm`,
                        children: [`all`, `movie`, `tv`].map((e) =>
                          (0, p.jsxs)(
                            `button`,
                            {
                              type: `button`,
                              onClick: () => m(e),
                              className: `rounded-full px-3.5 py-1.5 font-medium transition-all duration-200 press ${r === e ? `bg-foreground text-background shadow-sm` : `text-muted-foreground hover:text-foreground`}`,
                              children: [
                                e === `all`
                                  ? `All`
                                  : e === `movie`
                                    ? `Movies`
                                    : `Shows`,
                                ` `,
                                x[e],
                              ],
                            },
                            e,
                          ),
                        ),
                      }),
                    ],
                  }),
                  (0, p.jsx)(`div`, {
                    className: `mt-5 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-6 pb-10`,
                    children: b.map((e) =>
                      (0, p.jsx)(
                        `div`,
                        {
                          className: `w-full [&>a]:w-full`,
                          children: (0, p.jsx)(d, { m: e }),
                        },
                        `${e.media_type}-${e.id}`,
                      ),
                    ),
                  }),
                ],
              }),
          ],
        }),
      }),
      (0, p.jsx)(o, {}),
    ],
  });
}
export { m as component };
