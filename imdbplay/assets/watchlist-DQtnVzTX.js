import { c as e } from "./useSelector-Arju1Fqk.js";
import { _ as t, g as n, n as r, p as i, t as a } from "./footer-CsWNUCO3.js";
import { t as o } from "./page-header-BLPAznfu.js";
import { n as s, t as c } from "./library-DrB0rUkv.js";
import { t as l } from "./library-row-ktDKaLxK.js";
var u = n(`circle-play`, [
    [
      `path`,
      {
        d: `M9 9.003a1 1 0 0 1 1.517-.859l4.997 2.997a1 1 0 0 1 0 1.718l-4.997 2.997A1 1 0 0 1 9 14.996z`,
        key: `kmsa83`,
      },
    ],
    [`circle`, { cx: `12`, cy: `12`, r: `10`, key: `1mglay` }],
  ]),
  d = e();
function f() {
  let { items: e } = c(),
    { items: n } = s(),
    f = e.length === 0 && n.length === 0;
  return (0, d.jsxs)(`div`, {
    className: `min-h-screen`,
    children: [
      (0, d.jsx)(r, {}),
      (0, d.jsxs)(`main`, {
        className: `pt-24`,
        children: [
          (0, d.jsx)(o, {
            icon: (0, d.jsx)(i, { className: `h-3 w-3` }),
            eyebrow: `Your Library`,
            title: `My List`,
            description: `Everything you saved, plus what you were watching last.`,
          }),
          (0, d.jsxs)(`div`, {
            className: `mt-10 space-y-12`,
            children: [
              e.length > 0 &&
                (0, d.jsx)(l, {
                  title: `Continue Watching`,
                  items: e,
                  removable: !0,
                }),
              n.length > 0 &&
                (0, d.jsx)(l, { title: `Saved Titles`, items: n }),
              f &&
                (0, d.jsx)(`div`, {
                  className: `mx-auto max-w-2xl px-4 sm:px-6`,
                  children: (0, d.jsxs)(`div`, {
                    className: `rounded-[2rem] glass-panel p-8 sm:p-10 text-center animate-sheet-in`,
                    children: [
                      (0, d.jsx)(`div`, {
                        className: `mx-auto grid h-16 w-16 place-items-center rounded-3xl bg-brand/15 text-brand specular shadow-[0_12px_30px_-12px] shadow-brand/40`,
                        children: (0, d.jsx)(u, { className: `h-8 w-8` }),
                      }),
                      (0, d.jsx)(`h2`, {
                        className: `mt-4 text-lg font-semibold`,
                        children: `Nothing here yet`,
                      }),
                      (0, d.jsx)(`p`, {
                        className: `mt-2 text-sm text-muted-foreground`,
                        children: `Tap the heart on any movie or show to save it here. Anything you start watching also shows up automatically.`,
                      }),
                      (0, d.jsxs)(`div`, {
                        className: `mt-5 flex flex-wrap justify-center gap-2`,
                        children: [
                          (0, d.jsx)(t, {
                            to: `/movies`,
                            className: `inline-flex h-10 items-center rounded-full bg-brand px-5 text-sm font-semibold text-brand-foreground shadow-[0_10px_24px_-10px] shadow-brand/60 specular press`,
                            children: `Browse Movies`,
                          }),
                          (0, d.jsx)(t, {
                            to: `/tv`,
                            className: `inline-flex h-10 items-center rounded-full glass-chip px-5 text-sm font-semibold press`,
                            children: `Browse TV Shows`,
                          }),
                          (0, d.jsx)(t, {
                            to: `/bollywood`,
                            className: `inline-flex h-10 items-center rounded-full glass-chip px-5 text-sm font-semibold press`,
                            children: `Bollywood`,
                          }),
                        ],
                      }),
                    ],
                  }),
                }),
            ],
          }),
        ],
      }),
      (0, d.jsx)(a, {}),
    ],
  });
}
export { f as component };
