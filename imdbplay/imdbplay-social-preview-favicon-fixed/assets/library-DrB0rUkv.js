import { f as e, l as t } from "./useSelector-Arju1Fqk.js";
var n = e(t(), 1),
  r = `imdbplay-wishlist`,
  i = `imdbplay-continue`,
  a = 20;
function o(e) {
  if (typeof window > `u`) return [];
  try {
    let t = window.localStorage.getItem(e);
    return t ? JSON.parse(t) : [];
  } catch {
    return [];
  }
}
function s(e, t) {
  try {
    (window.localStorage.setItem(e, JSON.stringify(t)),
      window.dispatchEvent(
        new CustomEvent(`imdbplay:library`, { detail: { key: e } }),
      ));
  } catch {}
}
function c(e, t) {
  return `${t}:${e}`;
}
function l(e) {
  let [t, r] = (0, n.useState)([]);
  return (
    (0, n.useEffect)(() => {
      r(o(e));
      let t = (t) => {
        t.detail?.key === e && r(o(e));
      };
      return (
        window.addEventListener(`imdbplay:library`, t),
        window.addEventListener(`storage`, () => r(o(e))),
        () => window.removeEventListener(`imdbplay:library`, t)
      );
    }, [e]),
    [
      t,
      (0, n.useCallback)(
        (t) => {
          (s(e, t), r(t));
        },
        [e],
      ),
    ]
  );
}
function u() {
  let [e, t] = l(r);
  return {
    items: e,
    has: (t, n) => e.some((e) => c(e.id, e.type) === c(t, n)),
    toggle: (n) => {
      let r = c(n.id, n.type);
      e.some((e) => c(e.id, e.type) === r)
        ? t(e.filter((e) => c(e.id, e.type) !== r))
        : t([{ ...n, updatedAt: Date.now() }, ...e]);
    },
  };
}
function d() {
  let [e, t] = l(i);
  return {
    items: e,
    record: (n) => {
      let r = c(n.id, n.type);
      t(
        [
          { ...n, updatedAt: Date.now() },
          ...e.filter((e) => c(e.id, e.type) !== r),
        ].slice(0, a),
      );
    },
    remove: (n, r) => {
      t(e.filter((e) => c(e.id, e.type) !== c(n, r)));
    },
  };
}
export { u as n, d as t };
