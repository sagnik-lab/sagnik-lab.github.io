import { c as e, f as t, l as n } from "./useSelector-Arju1Fqk.js";
import { t as r } from "./useQuery-fu1fQfhM.js";
import { t as i } from "./media-row-B-p01Bsx.js";
var a = t(n(), 1);
function o(e, t = `600px`) {
  let [n, r] = (0, a.useState)(!1);
  return (
    (0, a.useEffect)(() => {
      if (n) return;
      let i = e.current;
      if (!i) return;
      if (typeof IntersectionObserver > `u`) {
        r(!0);
        return;
      }
      let a = new IntersectionObserver(
        (e) => {
          e.some((e) => e.isIntersecting) && (r(!0), a.disconnect());
        },
        { rootMargin: t },
      );
      return (a.observe(i), () => a.disconnect());
    }, [e, t, n]),
    n
  );
}
var s = e();
function c({ title: e, queryKey: t, queryFn: n, mediaType: c, transform: l }) {
  let u = (0, a.useRef)(null),
    { data: d } = r({ queryKey: t, queryFn: n, enabled: o(u) }),
    f = d?.results;
  return (
    f && c && (f = f.map((e) => ({ ...e, media_type: c }))),
    f && l && (f = l(f)),
    (0, s.jsx)(`div`, {
      ref: u,
      className: `min-h-[200px]`,
      children: (0, s.jsx)(i, { title: e, items: f, loading: !d }),
    })
  );
}
export { o as n, c as t };
