import { c as e, f as t, l as n } from "./useSelector-Arju1Fqk.js";
import { H as r } from "./index-Bm3Ynoxw.js";
var i = t(n(), 1),
  a = e();
function o(e, t = []) {
  let n = [];
  function r(t, r) {
    let o = i.createContext(r),
      s = n.length;
    n = [...n, r];
    let c = (t) => {
      let { scope: n, children: r, ...c } = t,
        l = n?.[e]?.[s] || o,
        u = i.useMemo(() => c, Object.values(c));
      return (0, a.jsx)(l.Provider, { value: u, children: r });
    };
    c.displayName = t + `Provider`;
    function l(n, a) {
      let c = a?.[e]?.[s] || o,
        l = i.useContext(c);
      if (l) return l;
      if (r !== void 0) return r;
      throw Error(`\`${n}\` must be used within \`${t}\``);
    }
    return [c, l];
  }
  let o = () => {
    let t = n.map((e) => i.createContext(e));
    return function (n) {
      let r = n?.[e] || t;
      return i.useMemo(() => ({ [`__scope${e}`]: { ...n, [e]: r } }), [n, r]);
    };
  };
  return ((o.scopeName = e), [r, s(o, ...t)]);
}
function s(...e) {
  let t = e[0];
  if (e.length === 1) return t;
  let n = () => {
    let n = e.map((e) => ({ useScope: e(), scopeName: e.scopeName }));
    return function (e) {
      let r = n.reduce((t, { useScope: n, scopeName: r }) => {
        let i = n(e)[`__scope${r}`];
        return { ...t, ...i };
      }, {});
      return i.useMemo(() => ({ [`__scope${t.scopeName}`]: r }), [r]);
    };
  };
  return ((n.scopeName = t.scopeName), n);
}
function c(e, t) {
  if (typeof e == `function`) return e(t);
  e != null && (e.current = t);
}
function l(...e) {
  return (t) => {
    let n = !1,
      r = e.map((e) => {
        let r = c(e, t);
        return (!n && typeof r == `function` && (n = !0), r);
      });
    if (n)
      return () => {
        for (let t = 0; t < r.length; t++) {
          let n = r[t];
          typeof n == `function` ? n() : c(e[t], null);
        }
      };
  };
}
function u(...e) {
  return i.useCallback(l(...e), e);
}
function d(e) {
  let t = f(e),
    n = i.forwardRef((e, n) => {
      let { children: r, ...o } = e,
        s = i.Children.toArray(r),
        c = s.find(m);
      if (c) {
        let e = c.props.children,
          r = s.map((t) =>
            t === c
              ? i.Children.count(e) > 1
                ? i.Children.only(null)
                : i.isValidElement(e)
                  ? e.props.children
                  : null
              : t,
          );
        return (0, a.jsx)(t, {
          ...o,
          ref: n,
          children: i.isValidElement(e) ? i.cloneElement(e, void 0, r) : null,
        });
      }
      return (0, a.jsx)(t, { ...o, ref: n, children: r });
    });
  return ((n.displayName = `${e}.Slot`), n);
}
function f(e) {
  let t = i.forwardRef((e, t) => {
    let { children: n, ...r } = e;
    if (i.isValidElement(n)) {
      let e = g(n),
        a = h(r, n.props);
      return (
        n.type !== i.Fragment && (a.ref = t ? l(t, e) : e),
        i.cloneElement(n, a)
      );
    }
    return i.Children.count(n) > 1 ? i.Children.only(null) : null;
  });
  return ((t.displayName = `${e}.SlotClone`), t);
}
var p = Symbol(`radix.slottable`);
function m(e) {
  return (
    i.isValidElement(e) &&
    typeof e.type == `function` &&
    `__radixId` in e.type &&
    e.type.__radixId === p
  );
}
function h(e, t) {
  let n = { ...t };
  for (let r in t) {
    let i = e[r],
      a = t[r];
    /^on[A-Z]/.test(r)
      ? i && a
        ? (n[r] = (...e) => {
            let t = a(...e);
            return (i(...e), t);
          })
        : i && (n[r] = i)
      : r === `style`
        ? (n[r] = { ...i, ...a })
        : r === `className` && (n[r] = [i, a].filter(Boolean).join(` `));
  }
  return { ...e, ...n };
}
function g(e) {
  let t = Object.getOwnPropertyDescriptor(e.props, `ref`)?.get,
    n = t && `isReactWarning` in t && t.isReactWarning;
  return n
    ? e.ref
    : ((t = Object.getOwnPropertyDescriptor(e, `ref`)?.get),
      (n = t && `isReactWarning` in t && t.isReactWarning),
      n ? e.props.ref : e.props.ref || e.ref);
}
function _(e) {
  let t = e + `CollectionProvider`,
    [n, r] = o(t),
    [s, c] = n(t, { collectionRef: { current: null }, itemMap: new Map() }),
    l = (e) => {
      let { scope: t, children: n } = e,
        r = i.useRef(null),
        o = i.useRef(new Map()).current;
      return (0, a.jsx)(s, {
        scope: t,
        itemMap: o,
        collectionRef: r,
        children: n,
      });
    };
  l.displayName = t;
  let f = e + `CollectionSlot`,
    p = d(f),
    m = i.forwardRef((e, t) => {
      let { scope: n, children: r } = e;
      return (0, a.jsx)(p, { ref: u(t, c(f, n).collectionRef), children: r });
    });
  m.displayName = f;
  let h = e + `CollectionItemSlot`,
    g = `data-radix-collection-item`,
    _ = d(h),
    v = i.forwardRef((e, t) => {
      let { scope: n, children: r, ...o } = e,
        s = i.useRef(null),
        l = u(t, s),
        d = c(h, n);
      return (
        i.useEffect(
          () => (
            d.itemMap.set(s, { ref: s, ...o }),
            () => void d.itemMap.delete(s)
          ),
        ),
        (0, a.jsx)(_, { [g]: ``, ref: l, children: r })
      );
    });
  v.displayName = h;
  function y(t) {
    let n = c(e + `CollectionConsumer`, t);
    return i.useCallback(() => {
      let e = n.collectionRef.current;
      if (!e) return [];
      let t = Array.from(e.querySelectorAll(`[${g}]`));
      return Array.from(n.itemMap.values()).sort(
        (e, n) => t.indexOf(e.ref.current) - t.indexOf(n.ref.current),
      );
    }, [n.collectionRef, n.itemMap]);
  }
  return [{ Provider: l, Slot: m, ItemSlot: v }, y, r];
}
typeof window < `u` && window.document && window.document.createElement;
function v(e, t, { checkForDefaultPrevented: n = !0 } = {}) {
  return function (r) {
    if ((e?.(r), n === !1 || !r.defaultPrevented)) return t?.(r);
  };
}
var y = globalThis?.document ? i.useLayoutEffect : () => {},
  b = i.useInsertionEffect || y;
function x({ prop: e, defaultProp: t, onChange: n = () => {}, caller: r }) {
  let [a, o, s] = S({ defaultProp: t, onChange: n }),
    c = e !== void 0,
    l = c ? e : a;
  {
    let t = i.useRef(e !== void 0);
    i.useEffect(() => {
      let e = t.current;
      (e !== c &&
        console.warn(
          `${r} is changing from ${e ? `controlled` : `uncontrolled`} to ${c ? `controlled` : `uncontrolled`}. Components should not switch from controlled to uncontrolled (or vice versa). Decide between using a controlled or uncontrolled value for the lifetime of the component.`,
        ),
        (t.current = c));
    }, [c, r]);
  }
  return [
    l,
    i.useCallback(
      (t) => {
        if (c) {
          let n = C(t) ? t(e) : t;
          n !== e && s.current?.(n);
        } else o(t);
      },
      [c, e, o, s],
    ),
  ];
}
function S({ defaultProp: e, onChange: t }) {
  let [n, r] = i.useState(e),
    a = i.useRef(n),
    o = i.useRef(t);
  return (
    b(() => {
      o.current = t;
    }, [t]),
    i.useEffect(() => {
      a.current !== n && (o.current?.(n), (a.current = n));
    }, [n, a]),
    [n, r, o]
  );
}
function C(e) {
  return typeof e == `function`;
}
var w = t(r(), 1);
function T(e) {
  let t = E(e),
    n = i.forwardRef((e, n) => {
      let { children: r, ...o } = e,
        s = i.Children.toArray(r),
        c = s.find(O);
      if (c) {
        let e = c.props.children,
          r = s.map((t) =>
            t === c
              ? i.Children.count(e) > 1
                ? i.Children.only(null)
                : i.isValidElement(e)
                  ? e.props.children
                  : null
              : t,
          );
        return (0, a.jsx)(t, {
          ...o,
          ref: n,
          children: i.isValidElement(e) ? i.cloneElement(e, void 0, r) : null,
        });
      }
      return (0, a.jsx)(t, { ...o, ref: n, children: r });
    });
  return ((n.displayName = `${e}.Slot`), n);
}
function E(e) {
  let t = i.forwardRef((e, t) => {
    let { children: n, ...r } = e;
    if (i.isValidElement(n)) {
      let e = A(n),
        a = k(r, n.props);
      return (
        n.type !== i.Fragment && (a.ref = t ? l(t, e) : e),
        i.cloneElement(n, a)
      );
    }
    return i.Children.count(n) > 1 ? i.Children.only(null) : null;
  });
  return ((t.displayName = `${e}.SlotClone`), t);
}
var D = Symbol(`radix.slottable`);
function O(e) {
  return (
    i.isValidElement(e) &&
    typeof e.type == `function` &&
    `__radixId` in e.type &&
    e.type.__radixId === D
  );
}
function k(e, t) {
  let n = { ...t };
  for (let r in t) {
    let i = e[r],
      a = t[r];
    /^on[A-Z]/.test(r)
      ? i && a
        ? (n[r] = (...e) => {
            let t = a(...e);
            return (i(...e), t);
          })
        : i && (n[r] = i)
      : r === `style`
        ? (n[r] = { ...i, ...a })
        : r === `className` && (n[r] = [i, a].filter(Boolean).join(` `));
  }
  return { ...e, ...n };
}
function A(e) {
  let t = Object.getOwnPropertyDescriptor(e.props, `ref`)?.get,
    n = t && `isReactWarning` in t && t.isReactWarning;
  return n
    ? e.ref
    : ((t = Object.getOwnPropertyDescriptor(e, `ref`)?.get),
      (n = t && `isReactWarning` in t && t.isReactWarning),
      n ? e.props.ref : e.props.ref || e.ref);
}
var j = [
  `a`,
  `button`,
  `div`,
  `form`,
  `h2`,
  `h3`,
  `img`,
  `input`,
  `label`,
  `li`,
  `nav`,
  `ol`,
  `p`,
  `select`,
  `span`,
  `svg`,
  `ul`,
].reduce((e, t) => {
  let n = T(`Primitive.${t}`),
    r = i.forwardRef((e, r) => {
      let { asChild: i, ...o } = e,
        s = i ? n : t;
      return (
        typeof window < `u` && (window[Symbol.for(`radix-ui`)] = !0),
        (0, a.jsx)(s, { ...o, ref: r })
      );
    });
  return ((r.displayName = `Primitive.${t}`), { ...e, [t]: r });
}, {});
function M(e, t) {
  e && w.flushSync(() => e.dispatchEvent(t));
}
function N(e, t) {
  return i.useReducer((e, n) => t[e][n] ?? e, e);
}
var P = (e) => {
  let { present: t, children: n } = e,
    r = F(t),
    a =
      typeof n == `function` ? n({ present: r.isPresent }) : i.Children.only(n),
    o = u(r.ref, L(a));
  return typeof n == `function` || r.isPresent
    ? i.cloneElement(a, { ref: o })
    : null;
};
P.displayName = `Presence`;
function F(e) {
  let [t, n] = i.useState(),
    r = i.useRef(null),
    a = i.useRef(e),
    o = i.useRef(`none`),
    [s, c] = N(e ? `mounted` : `unmounted`, {
      mounted: { UNMOUNT: `unmounted`, ANIMATION_OUT: `unmountSuspended` },
      unmountSuspended: { MOUNT: `mounted`, ANIMATION_END: `unmounted` },
      unmounted: { MOUNT: `mounted` },
    });
  return (
    i.useEffect(() => {
      let e = I(r.current);
      o.current = s === `mounted` ? e : `none`;
    }, [s]),
    y(() => {
      let t = r.current,
        n = a.current;
      if (n !== e) {
        let r = o.current,
          i = I(t);
        (e
          ? c(`MOUNT`)
          : i === `none` || t?.display === `none`
            ? c(`UNMOUNT`)
            : c(n && r !== i ? `ANIMATION_OUT` : `UNMOUNT`),
          (a.current = e));
      }
    }, [e, c]),
    y(() => {
      if (t) {
        let e,
          n = t.ownerDocument.defaultView ?? window,
          i = (i) => {
            let o = I(r.current).includes(CSS.escape(i.animationName));
            if (i.target === t && o && (c(`ANIMATION_END`), !a.current)) {
              let r = t.style.animationFillMode;
              ((t.style.animationFillMode = `forwards`),
                (e = n.setTimeout(() => {
                  t.style.animationFillMode === `forwards` &&
                    (t.style.animationFillMode = r);
                })));
            }
          },
          s = (e) => {
            e.target === t && (o.current = I(r.current));
          };
        return (
          t.addEventListener(`animationstart`, s),
          t.addEventListener(`animationcancel`, i),
          t.addEventListener(`animationend`, i),
          () => {
            (n.clearTimeout(e),
              t.removeEventListener(`animationstart`, s),
              t.removeEventListener(`animationcancel`, i),
              t.removeEventListener(`animationend`, i));
          }
        );
      } else c(`ANIMATION_END`);
    }, [t, c]),
    {
      isPresent: [`mounted`, `unmountSuspended`].includes(s),
      ref: i.useCallback((e) => {
        ((r.current = e ? getComputedStyle(e) : null), n(e));
      }, []),
    }
  );
}
function I(e) {
  return e?.animationName || `none`;
}
function L(e) {
  let t = Object.getOwnPropertyDescriptor(e.props, `ref`)?.get,
    n = t && `isReactWarning` in t && t.isReactWarning;
  return n
    ? e.ref
    : ((t = Object.getOwnPropertyDescriptor(e, `ref`)?.get),
      (n = t && `isReactWarning` in t && t.isReactWarning),
      n ? e.props.ref : e.props.ref || e.ref);
}
var R = i.useId || (() => void 0),
  z = 0;
function B(e) {
  let [t, n] = i.useState(R());
  return (
    y(() => {
      e || n((e) => e ?? String(z++));
    }, [e]),
    e || (t ? `radix-${t}` : ``)
  );
}
var V = i.createContext(void 0);
function H(e) {
  let t = i.useContext(V);
  return e || t || `ltr`;
}
export {
  M as a,
  v as c,
  u as d,
  o as f,
  j as i,
  _ as l,
  B as n,
  x as o,
  P as r,
  y as s,
  H as t,
  l as u,
};
