import { c as e, f as t, l as n } from "./useSelector-Arju1Fqk.js";
import { g as r, h as i } from "./footer-CsWNUCO3.js";
import { n as a, t as o } from "./poster-card-CJ4i30rc.js";
var s = r(`chevron-left`, [[`path`, { d: `m15 18-6-6 6-6`, key: `1wnfg3` }]]),
  c = t(n(), 1),
  l = e();
function u({ title: e, items: t, loading: n }) {
  let r = (0, c.useRef)(null),
    u = (e) => {
      let t = r.current;
      t && t.scrollBy({ left: e * (t.clientWidth * 0.85), behavior: `smooth` });
    };
  return (0, l.jsxs)(`section`, {
    className: `group/row relative`,
    children: [
      (0, l.jsxs)(`div`, {
        className: `mx-auto max-w-7xl px-4 sm:px-6 flex items-center justify-between mb-3 sm:mb-4`,
        children: [
          (0, l.jsx)(`h2`, {
            className: `text-lg sm:text-xl font-semibold tracking-tight`,
            children: e,
          }),
          (0, l.jsxs)(`div`, {
            className: `hidden md:flex items-center gap-1 rounded-full glass-chip p-1 opacity-0 transition-opacity duration-300 group-hover/row:opacity-100 focus-within:opacity-100`,
            children: [
              (0, l.jsx)(`button`, {
                onClick: () => u(-1),
                className: `grid h-8 w-8 place-items-center rounded-full transition hover:bg-(--chip-bg-hover) press`,
                "aria-label": `Scroll left`,
                children: (0, l.jsx)(s, { className: `h-4 w-4` }),
              }),
              (0, l.jsx)(`button`, {
                onClick: () => u(1),
                className: `grid h-8 w-8 place-items-center rounded-full transition hover:bg-(--chip-bg-hover) press`,
                "aria-label": `Scroll right`,
                children: (0, l.jsx)(i, { className: `h-4 w-4` }),
              }),
            ],
          }),
        ],
      }),
      (0, l.jsx)(`div`, {
        ref: r,
        className: `hide-scrollbar flex gap-3 sm:gap-4 overflow-x-auto scroll-smooth px-4 sm:px-6 pt-1 pb-3 [scroll-padding-inline:1rem] snap-x snap-mandatory md:snap-none`,
        children: (0, l.jsx)(`div`, {
          className: `mx-auto w-full max-w-[77rem] flex gap-3 sm:gap-4`,
          children:
            n || !t
              ? Array.from({ length: 8 }).map((e, t) => (0, l.jsx)(a, {}, t))
              : t
                  .filter((e) => e.poster_path || e.backdrop_path)
                  .map((e) =>
                    (0, l.jsx)(
                      `div`,
                      {
                        className: `snap-start`,
                        children: (0, l.jsx)(o, { m: e }),
                      },
                      `${e.media_type ?? ``}-${e.id}`,
                    ),
                  ),
        }),
      }),
    ],
  });
}
export { s as n, u as t };
