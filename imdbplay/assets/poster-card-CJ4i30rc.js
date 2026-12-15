import { c as e, f as t, l as n } from "./useSelector-Arju1Fqk.js";
import { _ as r } from "./footer-CsWNUCO3.js";
import { n as i, r as a, t as o } from "./tmdb-xYjEm1g-.js";
import { t as s } from "./play-CdyOTbk3.js";
import { t as c } from "./star-MvmHLno1.js";
var l = t(n(), 1),
  u = e();
function d(e) {
  return e.media_type === `movie` || e.media_type === `tv`
    ? e.media_type
    : e.title || e.release_date
      ? `movie`
      : `tv`;
}
function f({ m: e }) {
  let t = d(e),
    [n, f] = (0, l.useState)(!1),
    p = o.poster(e.poster_path),
    m = o.backdrop(e.backdrop_path, `w780`),
    h = n ? m : p || m;
  return (0, u.jsxs)(r, {
    to: t === `movie` ? `/movie/$id` : `/tv/$id`,
    params: { id: String(e.id) },
    className: `group relative block w-[150px] sm:w-[170px] shrink-0 hover-lift`,
    children: [
      (0, u.jsxs)(`div`, {
        className: `relative aspect-[2/3] overflow-hidden rounded-2xl sm:rounded-3xl bg-muted ring-1 ring-(--glass-border) shadow-[0_12px_30px_-16px_rgb(0_0_0/0.6)] transition-[box-shadow,--tw-ring-color] duration-300 group-hover:ring-brand/60`,
        children: [
          h
            ? (0, u.jsx)(`img`, {
                src: h,
                alt: i(e),
                loading: `lazy`,
                onError: () => f(!0),
                className: `h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110`,
              })
            : (0, u.jsx)(`div`, {
                className: `h-full w-full grid place-items-center text-xs text-muted-foreground`,
                children: `No image`,
              }),
          (0, u.jsx)(`div`, {
            className: `pointer-events-none absolute inset-0 rounded-[inherit] shadow-[inset_0_1px_0_0_rgb(255_255_255/0.12)]`,
          }),
          (0, u.jsx)(`div`, {
            className: `absolute inset-0 bg-gradient-to-t from-background/90 via-background/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300`,
          }),
          (0, u.jsx)(`div`, {
            className: `absolute inset-0 grid place-items-center opacity-0 group-hover:opacity-100 transition-all duration-300`,
            children: (0, u.jsx)(`span`, {
              className: `grid h-14 w-14 scale-90 place-items-center rounded-full bg-brand text-brand-foreground shadow-[0_12px_30px_-8px] shadow-brand/60 specular transition-transform duration-300 group-hover:scale-100`,
              children: (0, u.jsx)(s, {
                className: `h-6 w-6 fill-current ml-0.5`,
              }),
            }),
          }),
          typeof e.vote_average == `number` &&
            e.vote_average > 0 &&
            (0, u.jsxs)(`div`, {
              className: `absolute top-2 left-2 flex items-center gap-1 rounded-full scrim px-2 py-1 text-[11px] font-semibold`,
              children: [
                (0, u.jsx)(c, { className: `h-3 w-3 fill-brand text-brand` }),
                e.vote_average.toFixed(1),
              ],
            }),
          t === `tv` &&
            (0, u.jsx)(`div`, {
              className: `absolute top-2 right-2 rounded-full scrim px-2 py-1 text-[10px] font-semibold uppercase tracking-wider`,
              children: `TV`,
            }),
        ],
      }),
      (0, u.jsxs)(`div`, {
        className: `mt-2.5 px-1`,
        children: [
          (0, u.jsx)(`div`, {
            className: `truncate text-sm font-medium transition-colors group-hover:text-brand`,
            children: i(e),
          }),
          (0, u.jsxs)(`div`, {
            className: `text-xs text-muted-foreground`,
            children: [a(e), ` `, t === `tv` ? `· Series` : ``],
          }),
        ],
      }),
    ],
  });
}
function p() {
  return (0, u.jsxs)(`div`, {
    className: `w-[150px] sm:w-[170px] shrink-0`,
    children: [
      (0, u.jsx)(`div`, {
        className: `aspect-[2/3] rounded-2xl sm:rounded-3xl skeleton`,
      }),
      (0, u.jsx)(`div`, {
        className: `mt-2.5 h-3 w-3/4 rounded-full skeleton`,
      }),
      (0, u.jsx)(`div`, {
        className: `mt-1.5 h-2 w-1/3 rounded-full skeleton`,
      }),
    ],
  });
}
export { p as n, f as t };
