import { c as e } from "./useSelector-Arju1Fqk.js";
import { o as t } from "./footer-CsWNUCO3.js";
import { t as n } from "./play-CdyOTbk3.js";
import { t as r } from "./library-DrB0rUkv.js";
var i = e();
function a({ title: e, items: a, emptyHint: o, removable: s }) {
  let { remove: c } = r();
  return a.length
    ? (0, i.jsxs)(`section`, {
        children: [
          (0, i.jsxs)(`div`, {
            className: `mx-auto max-w-7xl px-4 sm:px-6 mb-3 sm:mb-4 flex items-center justify-between`,
            children: [
              (0, i.jsx)(`h2`, {
                className: `text-lg sm:text-xl font-semibold tracking-tight`,
                children: e,
              }),
              (0, i.jsx)(`span`, {
                className: `rounded-full glass-chip px-2.5 py-1 text-[11px] font-medium text-muted-foreground`,
                children: `Saved on this device`,
              }),
            ],
          }),
          (0, i.jsx)(`div`, {
            className: `mx-auto max-w-7xl px-4 sm:px-6`,
            children: (0, i.jsx)(`div`, {
              className: `hide-scrollbar -mx-1 flex snap-x snap-mandatory gap-3 overflow-x-auto px-1 pt-1 pb-4 sm:gap-4`,
              children: a.map((e) => {
                let r =
                    e.type === `movie`
                      ? `/movie/${e.id}`
                      : e.season
                        ? `/tv/${e.id}?s=${e.season}&e=${e.episode ?? 1}`
                        : `/tv/${e.id}`,
                  a = e.backdrop || e.poster || ``;
                return (0, i.jsxs)(
                  `div`,
                  {
                    className: `group relative w-[260px] sm:w-[300px] shrink-0 snap-start hover-lift`,
                    children: [
                      (0, i.jsx)(`a`, {
                        href: `/imdbplay${r}`,
                        children: (0, i.jsxs)(`div`, {
                          className: `relative aspect-video overflow-hidden rounded-2xl sm:rounded-3xl bg-muted ring-1 ring-(--glass-border) shadow-[0_12px_30px_-16px_rgb(0_0_0/0.6)] transition-all duration-400 group-hover:ring-brand/60 group-hover:shadow-[0_26px_50px_-20px_rgb(0_0_0/0.75)]`,
                          children: [
                            a
                              ? (0, i.jsx)(`img`, {
                                  src: a,
                                  alt: e.title,
                                  loading: `lazy`,
                                  className: `h-full w-full object-cover transition duration-700 ease-out group-hover:scale-[1.05]`,
                                })
                              : (0, i.jsx)(`div`, {
                                  className: `h-full w-full grid place-items-center text-xs text-muted-foreground`,
                                  children: e.title,
                                }),
                            (0, i.jsx)(`div`, {
                              className: `absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent`,
                            }),
                            (0, i.jsx)(`div`, {
                              className: `pointer-events-none absolute inset-0 rounded-[inherit] shadow-[inset_0_1px_0_0_rgb(255_255_255/0.12)]`,
                            }),
                            (0, i.jsx)(`div`, {
                              className: `absolute inset-x-2.5 bottom-2.5`,
                              children: (0, i.jsxs)(`div`, {
                                className: `flex items-center gap-2.5 rounded-2xl scrim px-2 py-2`,
                                children: [
                                  (0, i.jsx)(`span`, {
                                    className: `grid h-9 w-9 shrink-0 place-items-center rounded-full bg-brand text-brand-foreground shadow-[0_8px_20px_-8px] shadow-brand/60 specular`,
                                    children: (0, i.jsx)(n, {
                                      className: `h-4 w-4 fill-current ml-0.5`,
                                    }),
                                  }),
                                  (0, i.jsxs)(`div`, {
                                    className: `min-w-0`,
                                    children: [
                                      (0, i.jsx)(`div`, {
                                        className: `truncate text-sm font-semibold text-white`,
                                        children: e.title,
                                      }),
                                      (0, i.jsx)(`div`, {
                                        className: `truncate text-[11px] text-white/70`,
                                        children:
                                          e.type === `tv` && e.season
                                            ? `Resume S${e.season} E${e.episode ?? 1}`
                                            : `Continue watching`,
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                            }),
                          ],
                        }),
                      }),
                      s &&
                        (0, i.jsx)(`button`, {
                          onClick: () => c(e.id, e.type),
                          "aria-label": `Remove from continue watching`,
                          className: `absolute top-2.5 right-2.5 grid h-8 w-8 place-items-center rounded-full scrim opacity-0 transition group-hover:opacity-100 press`,
                          children: (0, i.jsx)(t, { className: `h-3.5 w-3.5` }),
                        }),
                    ],
                  },
                  `${e.type}-${e.id}`,
                );
              }),
            }),
          }),
        ],
      })
    : o
      ? (0, i.jsxs)(`section`, {
          className: `mx-auto max-w-7xl px-4 sm:px-6`,
          children: [
            (0, i.jsx)(`h2`, {
              className: `text-xl sm:text-2xl font-semibold tracking-tight`,
              children: e,
            }),
            (0, i.jsx)(`p`, {
              className: `mt-2 text-sm text-muted-foreground`,
              children: o,
            }),
          ],
        })
      : null;
}
export { a as t };
