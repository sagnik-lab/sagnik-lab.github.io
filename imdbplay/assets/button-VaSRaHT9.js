import { c as e, f as t, l as n } from "./useSelector-Arju1Fqk.js";
import { g as r, i, r as a } from "./footer-CsWNUCO3.js";
import { u as o } from "./dist-CSDDQkmi.js";
var s = r(`loader-circle`, [
    [`path`, { d: `M21 12a9 9 0 1 1-6.219-8.56`, key: `13zald` }],
  ]),
  c = t(n(), 1),
  l = e(),
  u = Symbol.for(`react.lazy`),
  d = c.use;
function f(e) {
  return typeof e == `object` && !!e && `then` in e;
}
function p(e) {
  return (
    typeof e == `object` &&
    !!e &&
    `$$typeof` in e &&
    e.$$typeof === u &&
    `_payload` in e &&
    f(e._payload)
  );
}
function m(e) {
  let t = g(e),
    n = c.forwardRef((e, n) => {
      let { children: r, ...i } = e;
      p(r) && typeof d == `function` && (r = d(r._payload));
      let a = c.Children.toArray(r),
        o = a.find(v);
      if (o) {
        let e = o.props.children,
          r = a.map((t) =>
            t === o
              ? c.Children.count(e) > 1
                ? c.Children.only(null)
                : c.isValidElement(e)
                  ? e.props.children
                  : null
              : t,
          );
        return (0, l.jsx)(t, {
          ...i,
          ref: n,
          children: c.isValidElement(e) ? c.cloneElement(e, void 0, r) : null,
        });
      }
      return (0, l.jsx)(t, { ...i, ref: n, children: r });
    });
  return ((n.displayName = `${e}.Slot`), n);
}
var h = m(`Slot`);
function g(e) {
  let t = c.forwardRef((e, t) => {
    let { children: n, ...r } = e;
    if (
      (p(n) && typeof d == `function` && (n = d(n._payload)),
      c.isValidElement(n))
    ) {
      let e = b(n),
        i = y(r, n.props);
      return (
        n.type !== c.Fragment && (i.ref = t ? o(t, e) : e),
        c.cloneElement(n, i)
      );
    }
    return c.Children.count(n) > 1 ? c.Children.only(null) : null;
  });
  return ((t.displayName = `${e}.SlotClone`), t);
}
var _ = Symbol(`radix.slottable`);
function v(e) {
  return (
    c.isValidElement(e) &&
    typeof e.type == `function` &&
    `__radixId` in e.type &&
    e.type.__radixId === _
  );
}
function y(e, t) {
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
function b(e) {
  let t = Object.getOwnPropertyDescriptor(e.props, `ref`)?.get,
    n = t && `isReactWarning` in t && t.isReactWarning;
  return n
    ? e.ref
    : ((t = Object.getOwnPropertyDescriptor(e, `ref`)?.get),
      (n = t && `isReactWarning` in t && t.isReactWarning),
      n ? e.props.ref : e.props.ref || e.ref);
}
var x = (e) => (typeof e == `boolean` ? `${e}` : e === 0 ? `0` : e),
  S = i,
  C = ((e, t) => (n) => {
    if (t?.variants == null) return S(e, n?.class, n?.className);
    let { variants: r, defaultVariants: i } = t,
      a = Object.keys(r).map((e) => {
        let t = n?.[e],
          a = i?.[e];
        if (t === null) return null;
        let o = x(t) || x(a);
        return r[e][o];
      }),
      o =
        n &&
        Object.entries(n).reduce((e, t) => {
          let [n, r] = t;
          return (r === void 0 || (e[n] = r), e);
        }, {});
    return S(
      e,
      a,
      t?.compoundVariants?.reduce((e, t) => {
        let { class: n, className: r, ...a } = t;
        return Object.entries(a).every((e) => {
          let [t, n] = e;
          return Array.isArray(n)
            ? n.includes({ ...i, ...o }[t])
            : { ...i, ...o }[t] === n;
        })
          ? [...e, n, r]
          : e;
      }, []),
      n?.class,
      n?.className,
    );
  })(
    `inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-medium cursor-pointer transition-all duration-200 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/60 focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0`,
    {
      variants: {
        variant: {
          default: `bg-primary text-primary-foreground shadow-[0_10px_24px_-10px] shadow-primary/60 specular hover:brightness-110`,
          destructive: `bg-destructive text-destructive-foreground shadow-[0_10px_24px_-10px] shadow-destructive/60 hover:brightness-110`,
          outline: `glass-chip text-foreground`,
          secondary: `glass-chip text-foreground`,
          ghost: `hover:bg-accent/60 hover:text-accent-foreground`,
          link: `text-primary underline-offset-4 hover:underline`,
        },
        size: {
          default: `h-10 px-4.5 py-2`,
          sm: `h-8 px-3.5 text-xs [&_svg]:size-3.5`,
          lg: `h-12 px-7 text-base`,
          icon: `h-10 w-10`,
        },
      },
      defaultVariants: { variant: `default`, size: `default` },
    },
  ),
  w = c.forwardRef(
    ({ className: e, variant: t, size: n, asChild: r = !1, ...i }, o) =>
      (0, l.jsx)(r ? h : `button`, {
        className: a(C({ variant: t, size: n, className: e })),
        ref: o,
        ...i,
      }),
  );
w.displayName = `Button`;
export { s as n, w as t };
