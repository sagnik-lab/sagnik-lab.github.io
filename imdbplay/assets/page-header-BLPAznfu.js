import { c as e } from "./useSelector-Arju1Fqk.js";
import { r as t } from "./footer-CsWNUCO3.js";
var n = e();
function r({
  eyebrow: e,
  icon: r,
  title: i,
  description: a,
  children: o,
  className: s,
  width: c = `7xl`,
}) {
  return (0, n.jsxs)(`div`, {
    className: t(
      `mx-auto px-4 sm:px-6`,
      c === `3xl` ? `max-w-3xl` : c === `4xl` ? `max-w-4xl` : `max-w-7xl`,
      s,
    ),
    children: [
      (e || r) &&
        (0, n.jsxs)(`div`, {
          className: `inline-flex items-center gap-2 rounded-full glass-chip px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-brand animate-sheet-in`,
          children: [r, e],
        }),
      (0, n.jsx)(`h1`, {
        className: t(
          `text-3xl sm:text-5xl font-bold tracking-tight text-balance animate-fade-up`,
          (e || r) && `mt-3`,
        ),
        children: i,
      }),
      a &&
        (0, n.jsx)(`p`, {
          className: `mt-3 max-w-2xl text-sm sm:text-base leading-relaxed text-muted-foreground animate-fade-up`,
          children: a,
        }),
      o,
    ],
  });
}
export { r as t };
