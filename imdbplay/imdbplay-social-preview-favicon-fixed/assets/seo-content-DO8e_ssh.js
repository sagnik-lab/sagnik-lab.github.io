import { c as e, f as t, l as n } from "./useSelector-Arju1Fqk.js";
import { _ as r, r as i } from "./footer-CsWNUCO3.js";
import { t as a } from "./chevron-down-gT35XpU8.js";
import { y as o } from "./index-Bm3Ynoxw.js";
import {
  c as s,
  d as c,
  f as l,
  i as u,
  l as d,
  n as f,
  o as p,
  r as m,
  s as ee,
  t as h,
} from "./dist-CSDDQkmi.js";
var g = t(n(), 1),
  _ = e(),
  v = `Collapsible`,
  [y, b] = l(v),
  [x, S] = y(v),
  C = g.forwardRef((e, t) => {
    let {
        __scopeCollapsible: n,
        open: r,
        defaultOpen: i,
        disabled: a,
        onOpenChange: o,
        ...s
      } = e,
      [c, l] = p({ prop: r, defaultProp: i ?? !1, onChange: o, caller: v });
    return (0, _.jsx)(x, {
      scope: n,
      disabled: a,
      contentId: f(),
      open: c,
      onOpenToggle: g.useCallback(() => l((e) => !e), [l]),
      children: (0, _.jsx)(u.div, {
        "data-state": O(c),
        "data-disabled": a ? `` : void 0,
        ...s,
        ref: t,
      }),
    });
  });
C.displayName = v;
var w = `CollapsibleTrigger`,
  T = g.forwardRef((e, t) => {
    let { __scopeCollapsible: n, ...r } = e,
      i = S(w, n);
    return (0, _.jsx)(u.button, {
      type: `button`,
      "aria-controls": i.contentId,
      "aria-expanded": i.open || !1,
      "data-state": O(i.open),
      "data-disabled": i.disabled ? `` : void 0,
      disabled: i.disabled,
      ...r,
      ref: t,
      onClick: s(e.onClick, i.onOpenToggle),
    });
  });
T.displayName = w;
var E = `CollapsibleContent`,
  D = g.forwardRef((e, t) => {
    let { forceMount: n, ...r } = e,
      i = S(E, e.__scopeCollapsible);
    return (0, _.jsx)(m, {
      present: n || i.open,
      children: ({ present: e }) =>
        (0, _.jsx)(te, { ...r, ref: t, present: e }),
    });
  });
D.displayName = E;
var te = g.forwardRef((e, t) => {
  let { __scopeCollapsible: n, present: r, children: i, ...a } = e,
    o = S(E, n),
    [s, l] = g.useState(r),
    d = g.useRef(null),
    f = c(t, d),
    p = g.useRef(0),
    m = p.current,
    h = g.useRef(0),
    v = h.current,
    y = o.open || s,
    b = g.useRef(y),
    x = g.useRef(void 0);
  return (
    g.useEffect(() => {
      let e = requestAnimationFrame(() => (b.current = !1));
      return () => cancelAnimationFrame(e);
    }, []),
    ee(() => {
      let e = d.current;
      if (e) {
        ((x.current = x.current || {
          transitionDuration: e.style.transitionDuration,
          animationName: e.style.animationName,
        }),
          (e.style.transitionDuration = `0s`),
          (e.style.animationName = `none`));
        let t = e.getBoundingClientRect();
        ((p.current = t.height),
          (h.current = t.width),
          b.current ||
            ((e.style.transitionDuration = x.current.transitionDuration),
            (e.style.animationName = x.current.animationName)),
          l(r));
      }
    }, [o.open, r]),
    (0, _.jsx)(u.div, {
      "data-state": O(o.open),
      "data-disabled": o.disabled ? `` : void 0,
      id: o.contentId,
      hidden: !y,
      ...a,
      ref: f,
      style: {
        "--radix-collapsible-content-height": m ? `${m}px` : void 0,
        "--radix-collapsible-content-width": v ? `${v}px` : void 0,
        ...e.style,
      },
      children: y && i,
    })
  );
});
function O(e) {
  return e ? `open` : `closed`;
}
var ne = C,
  re = T,
  ie = D,
  k = `Accordion`,
  A = [`Home`, `End`, `ArrowDown`, `ArrowUp`, `ArrowLeft`, `ArrowRight`],
  [j, ae, oe] = d(k),
  [M, se] = l(k, [oe, b]),
  N = b(),
  P = g.forwardRef((e, t) => {
    let { type: n, ...r } = e,
      i = r,
      a = r;
    return (0, _.jsx)(j.Provider, {
      scope: e.__scopeAccordion,
      children:
        n === `multiple`
          ? (0, _.jsx)(de, { ...a, ref: t })
          : (0, _.jsx)(ue, { ...i, ref: t }),
    });
  });
P.displayName = k;
var [F, ce] = M(k),
  [I, le] = M(k, { collapsible: !1 }),
  ue = g.forwardRef((e, t) => {
    let {
        value: n,
        defaultValue: r,
        onValueChange: i = () => {},
        collapsible: a = !1,
        ...o
      } = e,
      [s, c] = p({ prop: n, defaultProp: r ?? ``, onChange: i, caller: k });
    return (0, _.jsx)(F, {
      scope: e.__scopeAccordion,
      value: g.useMemo(() => (s ? [s] : []), [s]),
      onItemOpen: c,
      onItemClose: g.useCallback(() => a && c(``), [a, c]),
      children: (0, _.jsx)(I, {
        scope: e.__scopeAccordion,
        collapsible: a,
        children: (0, _.jsx)(R, { ...o, ref: t }),
      }),
    });
  }),
  de = g.forwardRef((e, t) => {
    let { value: n, defaultValue: r, onValueChange: i = () => {}, ...a } = e,
      [o, s] = p({ prop: n, defaultProp: r ?? [], onChange: i, caller: k }),
      c = g.useCallback((e) => s((t = []) => [...t, e]), [s]),
      l = g.useCallback((e) => s((t = []) => t.filter((t) => t !== e)), [s]);
    return (0, _.jsx)(F, {
      scope: e.__scopeAccordion,
      value: o,
      onItemOpen: c,
      onItemClose: l,
      children: (0, _.jsx)(I, {
        scope: e.__scopeAccordion,
        collapsible: !0,
        children: (0, _.jsx)(R, { ...a, ref: t }),
      }),
    });
  }),
  [fe, L] = M(k),
  R = g.forwardRef((e, t) => {
    let {
        __scopeAccordion: n,
        disabled: r,
        dir: i,
        orientation: a = `vertical`,
        ...o
      } = e,
      l = c(g.useRef(null), t),
      d = ae(n),
      f = h(i) === `ltr`,
      p = s(e.onKeyDown, (e) => {
        if (!A.includes(e.key)) return;
        let t = e.target,
          n = d().filter((e) => !e.ref.current?.disabled),
          r = n.findIndex((e) => e.ref.current === t),
          i = n.length;
        if (r === -1) return;
        e.preventDefault();
        let o = r,
          s = i - 1,
          c = () => {
            ((o = r + 1), o > s && (o = 0));
          },
          l = () => {
            ((o = r - 1), o < 0 && (o = s));
          };
        switch (e.key) {
          case `Home`:
            o = 0;
            break;
          case `End`:
            o = s;
            break;
          case `ArrowRight`:
            a === `horizontal` && (f ? c() : l());
            break;
          case `ArrowDown`:
            a === `vertical` && c();
            break;
          case `ArrowLeft`:
            a === `horizontal` && (f ? l() : c());
            break;
          case `ArrowUp`:
            a === `vertical` && l();
            break;
        }
        n[o % i].ref.current?.focus();
      });
    return (0, _.jsx)(fe, {
      scope: n,
      disabled: r,
      direction: i,
      orientation: a,
      children: (0, _.jsx)(j.Slot, {
        scope: n,
        children: (0, _.jsx)(u.div, {
          ...o,
          "data-orientation": a,
          ref: l,
          onKeyDown: r ? void 0 : p,
        }),
      }),
    });
  }),
  z = `AccordionItem`,
  [pe, B] = M(z),
  V = g.forwardRef((e, t) => {
    let { __scopeAccordion: n, value: r, ...i } = e,
      a = L(z, n),
      o = ce(z, n),
      s = N(n),
      c = f(),
      l = (r && o.value.includes(r)) || !1,
      u = a.disabled || e.disabled;
    return (0, _.jsx)(pe, {
      scope: n,
      open: l,
      disabled: u,
      triggerId: c,
      children: (0, _.jsx)(ne, {
        "data-orientation": a.orientation,
        "data-state": J(l),
        ...s,
        ...i,
        ref: t,
        disabled: u,
        open: l,
        onOpenChange: (e) => {
          e ? o.onItemOpen(r) : o.onItemClose(r);
        },
      }),
    });
  });
V.displayName = z;
var H = `AccordionHeader`,
  U = g.forwardRef((e, t) => {
    let { __scopeAccordion: n, ...r } = e,
      i = L(k, n),
      a = B(H, n);
    return (0, _.jsx)(u.h3, {
      "data-orientation": i.orientation,
      "data-state": J(a.open),
      "data-disabled": a.disabled ? `` : void 0,
      ...r,
      ref: t,
    });
  });
U.displayName = H;
var W = `AccordionTrigger`,
  G = g.forwardRef((e, t) => {
    let { __scopeAccordion: n, ...r } = e,
      i = L(k, n),
      a = B(W, n),
      o = le(W, n),
      s = N(n);
    return (0, _.jsx)(j.ItemSlot, {
      scope: n,
      children: (0, _.jsx)(re, {
        "aria-disabled": (a.open && !o.collapsible) || void 0,
        "data-orientation": i.orientation,
        id: a.triggerId,
        ...s,
        ...r,
        ref: t,
      }),
    });
  });
G.displayName = W;
var K = `AccordionContent`,
  q = g.forwardRef((e, t) => {
    let { __scopeAccordion: n, ...r } = e,
      i = L(k, n),
      a = B(K, n),
      o = N(n);
    return (0, _.jsx)(ie, {
      role: `region`,
      "aria-labelledby": a.triggerId,
      "data-orientation": i.orientation,
      ...o,
      ...r,
      ref: t,
      style: {
        "--radix-accordion-content-height": `var(--radix-collapsible-content-height)`,
        "--radix-accordion-content-width": `var(--radix-collapsible-content-width)`,
        ...e.style,
      },
    });
  });
q.displayName = K;
function J(e) {
  return e ? `open` : `closed`;
}
var me = P,
  he = V,
  ge = U,
  Y = G,
  X = q,
  _e = me,
  Z = g.forwardRef(({ className: e, ...t }, n) =>
    (0, _.jsx)(he, {
      ref: n,
      className: i(
        `rounded-2xl glass-chip px-4 transition-colors data-[state=open]:bg-(--chip-bg-hover)`,
        e,
      ),
      ...t,
    }),
  );
Z.displayName = `AccordionItem`;
var Q = g.forwardRef(({ className: e, children: t, ...n }, r) =>
  (0, _.jsx)(ge, {
    className: `flex`,
    children: (0, _.jsxs)(Y, {
      ref: r,
      className: i(
        `flex flex-1 items-center justify-between gap-3 py-3.5 text-sm font-medium cursor-pointer transition-all text-left hover:text-brand [&[data-state=open]>svg]:rotate-180`,
        e,
      ),
      ...n,
      children: [
        t,
        (0, _.jsx)(a, {
          className: `h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200`,
        }),
      ],
    }),
  }),
);
Q.displayName = Y.displayName;
var $ = g.forwardRef(({ className: e, children: t, ...n }, r) =>
  (0, _.jsx)(X, {
    ref: r,
    className: `overflow-hidden text-sm data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down`,
    ...n,
    children: (0, _.jsx)(`div`, { className: i(`pb-4 pt-0`, e), children: t }),
  }),
);
$.displayName = X.displayName;
function ve({ intro: e }) {
  return (0, _.jsx)(`section`, {
    className: `mx-auto max-w-4xl px-4 sm:px-6 pt-6 pb-4`,
    children: (0, _.jsxs)(`div`, {
      className: `rounded-3xl glass-panel p-5 sm:p-7`,
      children: [
        (0, _.jsx)(`h2`, {
          className: `text-lg sm:text-xl font-semibold tracking-tight`,
          children: `About IMDbPlay free streaming`,
        }),
        (0, _.jsx)(`p`, {
          className: `mt-2 text-sm leading-relaxed text-muted-foreground`,
          children:
            e ??
            `IMDbPlay is a free movie and web series streaming site where you can watch the latest Bollywood, Hollywood, Hindi dubbed South Indian films, TV serials and web series in HD. There is no sign up, no subscription and no app install. Every title plays through multiple servers with automatic failover, so if one server is slow you can switch in one tap. People usually land here looking for a free Netflix alternative, a NetMirror alternative, or a simple way to watch a new release without paying for several subscriptions.`,
        }),
        (0, _.jsx)(_e, {
          type: `single`,
          collapsible: !0,
          className: `mt-5 space-y-2`,
          children: o.map((e, t) =>
            (0, _.jsxs)(
              Z,
              {
                value: `faq-${t}`,
                children: [
                  (0, _.jsx)(Q, {
                    className: `text-left text-sm font-medium`,
                    children: e.q,
                  }),
                  (0, _.jsx)($, {
                    className: `text-sm leading-relaxed text-muted-foreground`,
                    children: e.a,
                  }),
                ],
              },
              t,
            ),
          ),
        }),
        (0, _.jsxs)(`div`, {
          className: `mt-5 flex flex-wrap gap-2 text-xs [&>a]:rounded-full [&>a]:glass-chip [&>a]:px-3 [&>a]:py-1.5 [&>a]:font-medium [&>a]:text-muted-foreground`,
          children: [
            (0, _.jsx)(r, {
              to: `/about`,
              className: `hover:text-foreground`,
              children: `About and disclaimer`,
            }),
            (0, _.jsx)(r, {
              to: `/request`,
              className: `hover:text-foreground`,
              children: `Request a movie`,
            }),
            (0, _.jsx)(r, {
              to: `/movies`,
              className: `hover:text-foreground`,
              children: `Movies`,
            }),
            (0, _.jsx)(r, {
              to: `/tv`,
              className: `hover:text-foreground`,
              children: `TV shows`,
            }),
            (0, _.jsx)(r, {
              to: `/bollywood`,
              className: `hover:text-foreground`,
              children: `Bollywood`,
            }),
          ],
        }),
      ],
    }),
  });
}
export { ve as t };
