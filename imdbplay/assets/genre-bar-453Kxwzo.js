import { c as e } from "./useSelector-Arju1Fqk.js";
import { _ as t } from "./footer-CsWNUCO3.js";
import { t as n } from "./useQuery-fu1fQfhM.js";
import { i as r } from "./tmdb-xYjEm1g-.js";
import { t as i } from "./genres-D7tl1-dX.js";
var a = e();
function o({ type: e }) {
  let { data: o } = n({
      queryKey: [`genres`, e],
      queryFn: () => (e === `tv` ? r.tvGenres() : r.movieGenres()),
      staleTime: 1 / 0,
    }),
    s = [...(o?.genres ?? []), ...(e === `tv` ? i : [])];
  return s.length === 0
    ? null
    : (0, a.jsx)(`div`, {
        className: `mx-auto max-w-7xl px-4 sm:px-6 mt-5`,
        children: (0, a.jsx)(`div`, {
          className: `hide-scrollbar flex gap-2 overflow-x-auto py-1`,
          children: s.map((n) =>
            (0, a.jsx)(
              t,
              {
                to: `/search`,
                search: { q: ``, type: e, genre: n.id },
                className: `shrink-0 rounded-full glass-chip px-3.5 py-1.5 text-xs sm:text-sm font-medium text-muted-foreground hover:text-foreground hover:border-brand/40 press`,
                children: n.name,
              },
              n.id,
            ),
          ),
        }),
      });
}
export { o as t };
