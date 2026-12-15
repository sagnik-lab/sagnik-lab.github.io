import { c as e, f as t, l as n } from "./useSelector-Arju1Fqk.js";
import { g as r, n as i, r as a, t as o } from "./footer-CsWNUCO3.js";
import { t as s } from "./useQuery-fu1fQfhM.js";
import { a as c, i as l, t as u } from "./tmdb-xYjEm1g-.js";
import {
  _ as d,
  a as f,
  b as p,
  c as m,
  d as h,
  f as g,
  g as _,
  h as v,
  i as y,
  l as b,
  m as x,
  n as S,
  p as C,
  r as ee,
  s as w,
  t as T,
  u as E,
  v as D,
  x as O,
  y as k,
} from "./takedown-notice-BUoL2-0j.js";
import { n as A } from "./server-Dn2eCmBB.js";
import { t as j } from "./chevron-down-gT35XpU8.js";
import { t as M } from "./play-CdyOTbk3.js";
import { t as N } from "./star-MvmHLno1.js";
import { H as te, r as P, t as F } from "./index-Bm3Ynoxw.js";
import {
  c as I,
  d as L,
  f as ne,
  i as R,
  l as z,
  n as B,
  o as re,
  s as V,
  t as ie,
  u as ae,
} from "./dist-CSDDQkmi.js";
import { t as oe } from "./library-DrB0rUkv.js";
var se = r(`chevron-up`, [[`path`, { d: `m18 15-6-6-6 6`, key: `153udz` }]]),
  H = t(n(), 1),
  ce = t(te(), 1);
function le(e, [t, n]) {
  return Math.min(n, Math.max(t, e));
}
var U = e();
function ue(e) {
  let t = de(e),
    n = H.forwardRef((e, n) => {
      let { children: r, ...i } = e,
        a = H.Children.toArray(r),
        o = a.find(pe);
      if (o) {
        let e = o.props.children,
          r = a.map((t) =>
            t === o
              ? H.Children.count(e) > 1
                ? H.Children.only(null)
                : H.isValidElement(e)
                  ? e.props.children
                  : null
              : t,
          );
        return (0, U.jsx)(t, {
          ...i,
          ref: n,
          children: H.isValidElement(e) ? H.cloneElement(e, void 0, r) : null,
        });
      }
      return (0, U.jsx)(t, { ...i, ref: n, children: r });
    });
  return ((n.displayName = `${e}.Slot`), n);
}
function de(e) {
  let t = H.forwardRef((e, t) => {
    let { children: n, ...r } = e;
    if (H.isValidElement(n)) {
      let e = he(n),
        i = me(r, n.props);
      return (
        n.type !== H.Fragment && (i.ref = t ? ae(t, e) : e),
        H.cloneElement(n, i)
      );
    }
    return H.Children.count(n) > 1 ? H.Children.only(null) : null;
  });
  return ((t.displayName = `${e}.SlotClone`), t);
}
var fe = Symbol(`radix.slottable`);
function pe(e) {
  return (
    H.isValidElement(e) &&
    typeof e.type == `function` &&
    `__radixId` in e.type &&
    e.type.__radixId === fe
  );
}
function me(e, t) {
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
function he(e) {
  let t = Object.getOwnPropertyDescriptor(e.props, `ref`)?.get,
    n = t && `isReactWarning` in t && t.isReactWarning;
  return n
    ? e.ref
    : ((t = Object.getOwnPropertyDescriptor(e, `ref`)?.get),
      (n = t && `isReactWarning` in t && t.isReactWarning),
      n ? e.props.ref : e.props.ref || e.ref);
}
function ge(e) {
  let t = H.useRef({ value: e, previous: e });
  return H.useMemo(
    () => (
      t.current.value !== e &&
        ((t.current.previous = t.current.value), (t.current.value = e)),
      t.current.previous
    ),
    [e],
  );
}
var _e = Object.freeze({
    position: `absolute`,
    border: 0,
    width: 1,
    height: 1,
    padding: 0,
    margin: -1,
    overflow: `hidden`,
    clip: `rect(0, 0, 0, 0)`,
    whiteSpace: `nowrap`,
    wordWrap: `normal`,
  }),
  ve = `VisuallyHidden`,
  ye = H.forwardRef((e, t) =>
    (0, U.jsx)(R.span, { ...e, ref: t, style: { ..._e, ...e.style } }),
  );
ye.displayName = ve;
var be = [` `, `Enter`, `ArrowUp`, `ArrowDown`],
  xe = [` `, `Enter`],
  W = `Select`,
  [G, K, Se] = z(W),
  [q, Ce] = ne(W, [Se, v]),
  J = v(),
  [we, Y] = q(W),
  [Te, Ee] = q(W),
  De = (e) => {
    let {
        __scopeSelect: t,
        children: n,
        open: r,
        defaultOpen: i,
        onOpenChange: a,
        value: o,
        defaultValue: s,
        onValueChange: c,
        dir: l,
        name: u,
        autoComplete: d,
        disabled: f,
        required: p,
        form: m,
      } = e,
      h = J(t),
      [g, _] = H.useState(null),
      [v, y] = H.useState(null),
      [b, S] = H.useState(!1),
      C = ie(l),
      [ee, w] = re({ prop: r, defaultProp: i ?? !1, onChange: a, caller: W }),
      [T, E] = re({ prop: o, defaultProp: s, onChange: c, caller: W }),
      D = H.useRef(null),
      O = g ? m || !!g.closest(`form`) : !0,
      [k, A] = H.useState(new Set()),
      j = Array.from(k)
        .map((e) => e.props.value)
        .join(`;`);
    return (0, U.jsx)(x, {
      ...h,
      children: (0, U.jsxs)(we, {
        required: p,
        scope: t,
        trigger: g,
        onTriggerChange: _,
        valueNode: v,
        onValueNodeChange: y,
        valueNodeHasChildren: b,
        onValueNodeHasChildrenChange: S,
        contentId: B(),
        value: T,
        onValueChange: E,
        open: ee,
        onOpenChange: w,
        dir: C,
        triggerPointerDownPosRef: D,
        disabled: f,
        children: [
          (0, U.jsx)(G.Provider, {
            scope: t,
            children: (0, U.jsx)(Te, {
              scope: e.__scopeSelect,
              onNativeOptionAdd: H.useCallback((e) => {
                A((t) => new Set(t).add(e));
              }, []),
              onNativeOptionRemove: H.useCallback((e) => {
                A((t) => {
                  let n = new Set(t);
                  return (n.delete(e), n);
                });
              }, []),
              children: n,
            }),
          }),
          O
            ? (0, U.jsxs)(
                vt,
                {
                  "aria-hidden": !0,
                  required: p,
                  tabIndex: -1,
                  name: u,
                  autoComplete: d,
                  value: T,
                  onChange: (e) => E(e.target.value),
                  disabled: f,
                  form: m,
                  children: [
                    T === void 0 ? (0, U.jsx)(`option`, { value: `` }) : null,
                    Array.from(k),
                  ],
                },
                j,
              )
            : null,
        ],
      }),
    });
  };
De.displayName = W;
var Oe = `SelectTrigger`,
  ke = H.forwardRef((e, t) => {
    let { __scopeSelect: n, disabled: r = !1, ...i } = e,
      a = J(n),
      o = Y(Oe, n),
      s = o.disabled || r,
      c = L(t, o.onTriggerChange),
      l = K(n),
      u = H.useRef(`touch`),
      [d, f, p] = bt((e) => {
        let t = l().filter((e) => !e.disabled),
          n = xt(
            t,
            e,
            t.find((e) => e.value === o.value),
          );
        n !== void 0 && o.onValueChange(n.value);
      }),
      m = (e) => {
        (s || (o.onOpenChange(!0), p()),
          e &&
            (o.triggerPointerDownPosRef.current = {
              x: Math.round(e.pageX),
              y: Math.round(e.pageY),
            }));
      };
    return (0, U.jsx)(h, {
      asChild: !0,
      ...a,
      children: (0, U.jsx)(R.button, {
        type: `button`,
        role: `combobox`,
        "aria-controls": o.contentId,
        "aria-expanded": o.open,
        "aria-required": o.required,
        "aria-autocomplete": `none`,
        dir: o.dir,
        "data-state": o.open ? `open` : `closed`,
        disabled: s,
        "data-disabled": s ? `` : void 0,
        "data-placeholder": yt(o.value) ? `` : void 0,
        ...i,
        ref: c,
        onClick: I(i.onClick, (e) => {
          (e.currentTarget.focus(), u.current !== `mouse` && m(e));
        }),
        onPointerDown: I(i.onPointerDown, (e) => {
          u.current = e.pointerType;
          let t = e.target;
          (t.hasPointerCapture(e.pointerId) &&
            t.releasePointerCapture(e.pointerId),
            e.button === 0 &&
              e.ctrlKey === !1 &&
              e.pointerType === `mouse` &&
              (m(e), e.preventDefault()));
        }),
        onKeyDown: I(i.onKeyDown, (e) => {
          let t = d.current !== ``;
          (!(e.ctrlKey || e.altKey || e.metaKey) &&
            e.key.length === 1 &&
            f(e.key),
            !(t && e.key === ` `) &&
              be.includes(e.key) &&
              (m(), e.preventDefault()));
        }),
      }),
    });
  });
ke.displayName = Oe;
var Ae = `SelectValue`,
  je = H.forwardRef((e, t) => {
    let {
        __scopeSelect: n,
        className: r,
        style: i,
        children: a,
        placeholder: o = ``,
        ...s
      } = e,
      c = Y(Ae, n),
      { onValueNodeHasChildrenChange: l } = c,
      u = a !== void 0,
      d = L(t, c.onValueNodeChange);
    return (
      V(() => {
        l(u);
      }, [l, u]),
      (0, U.jsx)(R.span, {
        ...s,
        ref: d,
        style: { pointerEvents: `none` },
        children: yt(c.value) ? (0, U.jsx)(U.Fragment, { children: o }) : a,
      })
    );
  });
je.displayName = Ae;
var Me = `SelectIcon`,
  Ne = H.forwardRef((e, t) => {
    let { __scopeSelect: n, children: r, ...i } = e;
    return (0, U.jsx)(R.span, {
      "aria-hidden": !0,
      ...i,
      ref: t,
      children: r || `▼`,
    });
  });
Ne.displayName = Me;
var Pe = `SelectPortal`,
  Fe = (e) => (0, U.jsx)(E, { asChild: !0, ...e });
Fe.displayName = Pe;
var X = `SelectContent`,
  Ie = H.forwardRef((e, t) => {
    let n = Y(X, e.__scopeSelect),
      [r, i] = H.useState();
    if (
      (V(() => {
        i(new DocumentFragment());
      }, []),
      !n.open)
    ) {
      let t = r;
      return t
        ? ce.createPortal(
            (0, U.jsx)(Le, {
              scope: e.__scopeSelect,
              children: (0, U.jsx)(G.Slot, {
                scope: e.__scopeSelect,
                children: (0, U.jsx)(`div`, { children: e.children }),
              }),
            }),
            t,
          )
        : null;
    }
    return (0, U.jsx)(Be, { ...e, ref: t });
  });
Ie.displayName = X;
var Z = 10,
  [Le, Q] = q(X),
  Re = `SelectContentImpl`,
  ze = ue(`SelectContent.RemoveScroll`),
  Be = H.forwardRef((e, t) => {
    let {
        __scopeSelect: n,
        position: r = `item-aligned`,
        onCloseAutoFocus: i,
        onEscapeKeyDown: a,
        onPointerDownOutside: o,
        side: s,
        sideOffset: c,
        align: l,
        alignOffset: u,
        arrowPadding: f,
        collisionBoundary: p,
        collisionPadding: h,
        sticky: g,
        hideWhenDetached: v,
        avoidCollisions: y,
        ...x
      } = e,
      S = Y(X, n),
      [C, ee] = H.useState(null),
      [w, T] = H.useState(null),
      E = L(t, (e) => ee(e)),
      [O, k] = H.useState(null),
      [A, j] = H.useState(null),
      M = K(n),
      [N, te] = H.useState(!1),
      P = H.useRef(!1);
    (H.useEffect(() => {
      if (C) return b(C);
    }, [C]),
      d());
    let F = H.useCallback(
        (e) => {
          let [t, ...n] = M().map((e) => e.ref.current),
            [r] = n.slice(-1),
            i = document.activeElement;
          for (let n of e)
            if (
              n === i ||
              (n?.scrollIntoView({ block: `nearest` }),
              n === t && w && (w.scrollTop = 0),
              n === r && w && (w.scrollTop = w.scrollHeight),
              n?.focus(),
              document.activeElement !== i)
            )
              return;
        },
        [M, w],
      ),
      ne = H.useCallback(() => F([O, C]), [F, O, C]);
    H.useEffect(() => {
      N && ne();
    }, [N, ne]);
    let { onOpenChange: R, triggerPointerDownPosRef: z } = S;
    (H.useEffect(() => {
      if (C) {
        let e = { x: 0, y: 0 },
          t = (t) => {
            e = {
              x: Math.abs(Math.round(t.pageX) - (z.current?.x ?? 0)),
              y: Math.abs(Math.round(t.pageY) - (z.current?.y ?? 0)),
            };
          },
          n = (n) => {
            (e.x <= 10 && e.y <= 10
              ? n.preventDefault()
              : C.contains(n.target) || R(!1),
              document.removeEventListener(`pointermove`, t),
              (z.current = null));
          };
        return (
          z.current !== null &&
            (document.addEventListener(`pointermove`, t),
            document.addEventListener(`pointerup`, n, {
              capture: !0,
              once: !0,
            })),
          () => {
            (document.removeEventListener(`pointermove`, t),
              document.removeEventListener(`pointerup`, n, { capture: !0 }));
          }
        );
      }
    }, [C, R, z]),
      H.useEffect(() => {
        let e = () => R(!1);
        return (
          window.addEventListener(`blur`, e),
          window.addEventListener(`resize`, e),
          () => {
            (window.removeEventListener(`blur`, e),
              window.removeEventListener(`resize`, e));
          }
        );
      }, [R]));
    let [B, re] = bt((e) => {
        let t = M().filter((e) => !e.disabled),
          n = xt(
            t,
            e,
            t.find((e) => e.ref.current === document.activeElement),
          );
        n && setTimeout(() => n.ref.current.focus());
      }),
      V = H.useCallback(
        (e, t, n) => {
          let r = !P.current && !n;
          ((S.value !== void 0 && S.value === t) || r) &&
            (k(e), r && (P.current = !0));
        },
        [S.value],
      ),
      ie = H.useCallback(() => C?.focus(), [C]),
      ae = H.useCallback(
        (e, t, n) => {
          let r = !P.current && !n;
          ((S.value !== void 0 && S.value === t) || r) && j(e);
        },
        [S.value],
      ),
      oe = r === `popper` ? We : He,
      se =
        oe === We
          ? {
              side: s,
              sideOffset: c,
              align: l,
              alignOffset: u,
              arrowPadding: f,
              collisionBoundary: p,
              collisionPadding: h,
              sticky: g,
              hideWhenDetached: v,
              avoidCollisions: y,
            }
          : {};
    return (0, U.jsx)(Le, {
      scope: n,
      content: C,
      viewport: w,
      onViewportChange: T,
      itemRefCallback: V,
      selectedItem: O,
      onItemLeave: ie,
      itemTextRefCallback: ae,
      focusSelectedItem: ne,
      selectedItemText: A,
      position: r,
      isPositioned: N,
      searchRef: B,
      children: (0, U.jsx)(m, {
        as: ze,
        allowPinchZoom: !0,
        children: (0, U.jsx)(_, {
          asChild: !0,
          trapped: S.open,
          onMountAutoFocus: (e) => {
            e.preventDefault();
          },
          onUnmountAutoFocus: I(i, (e) => {
            (S.trigger?.focus({ preventScroll: !0 }), e.preventDefault());
          }),
          children: (0, U.jsx)(D, {
            asChild: !0,
            disableOutsidePointerEvents: !0,
            onEscapeKeyDown: a,
            onPointerDownOutside: o,
            onFocusOutside: (e) => e.preventDefault(),
            onDismiss: () => S.onOpenChange(!1),
            children: (0, U.jsx)(oe, {
              role: `listbox`,
              id: S.contentId,
              "data-state": S.open ? `open` : `closed`,
              dir: S.dir,
              onContextMenu: (e) => e.preventDefault(),
              ...x,
              ...se,
              onPlaced: () => te(!0),
              ref: E,
              style: {
                display: `flex`,
                flexDirection: `column`,
                outline: `none`,
                ...x.style,
              },
              onKeyDown: I(x.onKeyDown, (e) => {
                let t = e.ctrlKey || e.altKey || e.metaKey;
                if (
                  (e.key === `Tab` && e.preventDefault(),
                  !t && e.key.length === 1 && re(e.key),
                  [`ArrowUp`, `ArrowDown`, `Home`, `End`].includes(e.key))
                ) {
                  let t = M()
                    .filter((e) => !e.disabled)
                    .map((e) => e.ref.current);
                  if (
                    ([`ArrowUp`, `End`].includes(e.key) &&
                      (t = t.slice().reverse()),
                    [`ArrowUp`, `ArrowDown`].includes(e.key))
                  ) {
                    let n = e.target,
                      r = t.indexOf(n);
                    t = t.slice(r + 1);
                  }
                  (setTimeout(() => F(t)), e.preventDefault());
                }
              }),
            }),
          }),
        }),
      }),
    });
  });
Be.displayName = Re;
var Ve = `SelectItemAlignedPosition`,
  He = H.forwardRef((e, t) => {
    let { __scopeSelect: n, onPlaced: r, ...i } = e,
      a = Y(X, n),
      o = Q(X, n),
      [s, c] = H.useState(null),
      [l, u] = H.useState(null),
      d = L(t, (e) => u(e)),
      f = K(n),
      p = H.useRef(!1),
      m = H.useRef(!0),
      {
        viewport: h,
        selectedItem: g,
        selectedItemText: _,
        focusSelectedItem: v,
      } = o,
      y = H.useCallback(() => {
        if (a.trigger && a.valueNode && s && l && h && g && _) {
          let e = a.trigger.getBoundingClientRect(),
            t = l.getBoundingClientRect(),
            n = a.valueNode.getBoundingClientRect(),
            i = _.getBoundingClientRect();
          if (a.dir !== `rtl`) {
            let r = i.left - t.left,
              a = n.left - r,
              o = e.left - a,
              c = e.width + o,
              l = Math.max(c, t.width),
              u = window.innerWidth - Z,
              d = le(a, [Z, Math.max(Z, u - l)]);
            ((s.style.minWidth = c + `px`), (s.style.left = d + `px`));
          } else {
            let r = t.right - i.right,
              a = window.innerWidth - n.right - r,
              o = window.innerWidth - e.right - a,
              c = e.width + o,
              l = Math.max(c, t.width),
              u = window.innerWidth - Z,
              d = le(a, [Z, Math.max(Z, u - l)]);
            ((s.style.minWidth = c + `px`), (s.style.right = d + `px`));
          }
          let o = f(),
            c = window.innerHeight - Z * 2,
            u = h.scrollHeight,
            d = window.getComputedStyle(l),
            m = parseInt(d.borderTopWidth, 10),
            v = parseInt(d.paddingTop, 10),
            y = parseInt(d.borderBottomWidth, 10),
            b = parseInt(d.paddingBottom, 10),
            x = m + v + u + b + y,
            S = Math.min(g.offsetHeight * 5, x),
            C = window.getComputedStyle(h),
            ee = parseInt(C.paddingTop, 10),
            w = parseInt(C.paddingBottom, 10),
            T = e.top + e.height / 2 - Z,
            E = c - T,
            D = g.offsetHeight / 2,
            O = g.offsetTop + D,
            k = m + v + O,
            A = x - k;
          if (k <= T) {
            let e = o.length > 0 && g === o[o.length - 1].ref.current;
            s.style.bottom = `0px`;
            let t = l.clientHeight - h.offsetTop - h.offsetHeight,
              n = k + Math.max(E, D + (e ? w : 0) + t + y);
            s.style.height = n + `px`;
          } else {
            let e = o.length > 0 && g === o[0].ref.current;
            s.style.top = `0px`;
            let t = Math.max(T, m + h.offsetTop + (e ? ee : 0) + D) + A;
            ((s.style.height = t + `px`), (h.scrollTop = k - T + h.offsetTop));
          }
          ((s.style.margin = `${Z}px 0`),
            (s.style.minHeight = S + `px`),
            (s.style.maxHeight = c + `px`),
            r?.(),
            requestAnimationFrame(() => (p.current = !0)));
        }
      }, [f, a.trigger, a.valueNode, s, l, h, g, _, a.dir, r]);
    V(() => y(), [y]);
    let [b, x] = H.useState();
    return (
      V(() => {
        l && x(window.getComputedStyle(l).zIndex);
      }, [l]),
      (0, U.jsx)(Ge, {
        scope: n,
        contentWrapper: s,
        shouldExpandOnScrollRef: p,
        onScrollButtonChange: H.useCallback(
          (e) => {
            e && m.current === !0 && (y(), v?.(), (m.current = !1));
          },
          [y, v],
        ),
        children: (0, U.jsx)(`div`, {
          ref: c,
          style: {
            display: `flex`,
            flexDirection: `column`,
            position: `fixed`,
            zIndex: b,
          },
          children: (0, U.jsx)(R.div, {
            ...i,
            ref: d,
            style: { boxSizing: `border-box`, maxHeight: `100%`, ...i.style },
          }),
        }),
      })
    );
  });
He.displayName = Ve;
var Ue = `SelectPopperPosition`,
  We = H.forwardRef((e, t) => {
    let {
        __scopeSelect: n,
        align: r = `start`,
        collisionPadding: i = Z,
        ...a
      } = e,
      o = J(n);
    return (0, U.jsx)(C, {
      ...o,
      ...a,
      ref: t,
      align: r,
      collisionPadding: i,
      style: {
        boxSizing: `border-box`,
        ...a.style,
        "--radix-select-content-transform-origin": `var(--radix-popper-transform-origin)`,
        "--radix-select-content-available-width": `var(--radix-popper-available-width)`,
        "--radix-select-content-available-height": `var(--radix-popper-available-height)`,
        "--radix-select-trigger-width": `var(--radix-popper-anchor-width)`,
        "--radix-select-trigger-height": `var(--radix-popper-anchor-height)`,
      },
    });
  });
We.displayName = Ue;
var [Ge, Ke] = q(X, {}),
  qe = `SelectViewport`,
  Je = H.forwardRef((e, t) => {
    let { __scopeSelect: n, nonce: r, ...i } = e,
      a = Q(qe, n),
      o = Ke(qe, n),
      s = L(t, a.onViewportChange),
      c = H.useRef(0);
    return (0, U.jsxs)(U.Fragment, {
      children: [
        (0, U.jsx)(`style`, {
          dangerouslySetInnerHTML: {
            __html: `[data-radix-select-viewport]{scrollbar-width:none;-ms-overflow-style:none;-webkit-overflow-scrolling:touch;}[data-radix-select-viewport]::-webkit-scrollbar{display:none}`,
          },
          nonce: r,
        }),
        (0, U.jsx)(G.Slot, {
          scope: n,
          children: (0, U.jsx)(R.div, {
            "data-radix-select-viewport": ``,
            role: `presentation`,
            ...i,
            ref: s,
            style: {
              position: `relative`,
              flex: 1,
              overflow: `hidden auto`,
              ...i.style,
            },
            onScroll: I(i.onScroll, (e) => {
              let t = e.currentTarget,
                { contentWrapper: n, shouldExpandOnScrollRef: r } = o;
              if (r?.current && n) {
                let e = Math.abs(c.current - t.scrollTop);
                if (e > 0) {
                  let r = window.innerHeight - Z * 2,
                    i = parseFloat(n.style.minHeight),
                    a = parseFloat(n.style.height),
                    o = Math.max(i, a);
                  if (o < r) {
                    let i = o + e,
                      a = Math.min(r, i),
                      s = i - a;
                    ((n.style.height = a + `px`),
                      n.style.bottom === `0px` &&
                        ((t.scrollTop = s > 0 ? s : 0),
                        (n.style.justifyContent = `flex-end`)));
                  }
                }
              }
              c.current = t.scrollTop;
            }),
          }),
        }),
      ],
    });
  });
Je.displayName = qe;
var Ye = `SelectGroup`,
  [Xe, Ze] = q(Ye),
  Qe = H.forwardRef((e, t) => {
    let { __scopeSelect: n, ...r } = e,
      i = B();
    return (0, U.jsx)(Xe, {
      scope: n,
      id: i,
      children: (0, U.jsx)(R.div, {
        role: `group`,
        "aria-labelledby": i,
        ...r,
        ref: t,
      }),
    });
  });
Qe.displayName = Ye;
var $e = `SelectLabel`,
  et = H.forwardRef((e, t) => {
    let { __scopeSelect: n, ...r } = e,
      i = Ze($e, n);
    return (0, U.jsx)(R.div, { id: i.id, ...r, ref: t });
  });
et.displayName = $e;
var tt = `SelectItem`,
  [nt, rt] = q(tt),
  it = H.forwardRef((e, t) => {
    let {
        __scopeSelect: n,
        value: r,
        disabled: i = !1,
        textValue: a,
        ...o
      } = e,
      s = Y(tt, n),
      c = Q(tt, n),
      l = s.value === r,
      [u, d] = H.useState(a ?? ``),
      [f, p] = H.useState(!1),
      m = L(t, (e) => c.itemRefCallback?.(e, r, i)),
      h = B(),
      g = H.useRef(`touch`),
      _ = () => {
        i || (s.onValueChange(r), s.onOpenChange(!1));
      };
    if (r === ``)
      throw Error(
        `A <Select.Item /> must have a value prop that is not an empty string. This is because the Select value can be set to an empty string to clear the selection and show the placeholder.`,
      );
    return (0, U.jsx)(nt, {
      scope: n,
      value: r,
      disabled: i,
      textId: h,
      isSelected: l,
      onItemTextChange: H.useCallback((e) => {
        d((t) => t || (e?.textContent ?? ``).trim());
      }, []),
      children: (0, U.jsx)(G.ItemSlot, {
        scope: n,
        value: r,
        disabled: i,
        textValue: u,
        children: (0, U.jsx)(R.div, {
          role: `option`,
          "aria-labelledby": h,
          "data-highlighted": f ? `` : void 0,
          "aria-selected": l && f,
          "data-state": l ? `checked` : `unchecked`,
          "aria-disabled": i || void 0,
          "data-disabled": i ? `` : void 0,
          tabIndex: i ? void 0 : -1,
          ...o,
          ref: m,
          onFocus: I(o.onFocus, () => p(!0)),
          onBlur: I(o.onBlur, () => p(!1)),
          onClick: I(o.onClick, () => {
            g.current !== `mouse` && _();
          }),
          onPointerUp: I(o.onPointerUp, () => {
            g.current === `mouse` && _();
          }),
          onPointerDown: I(o.onPointerDown, (e) => {
            g.current = e.pointerType;
          }),
          onPointerMove: I(o.onPointerMove, (e) => {
            ((g.current = e.pointerType),
              i
                ? c.onItemLeave?.()
                : g.current === `mouse` &&
                  e.currentTarget.focus({ preventScroll: !0 }));
          }),
          onPointerLeave: I(o.onPointerLeave, (e) => {
            e.currentTarget === document.activeElement && c.onItemLeave?.();
          }),
          onKeyDown: I(o.onKeyDown, (e) => {
            (c.searchRef?.current !== `` && e.key === ` `) ||
              (xe.includes(e.key) && _(), e.key === ` ` && e.preventDefault());
          }),
        }),
      }),
    });
  });
it.displayName = tt;
var $ = `SelectItemText`,
  at = H.forwardRef((e, t) => {
    let { __scopeSelect: n, className: r, style: i, ...a } = e,
      o = Y($, n),
      s = Q($, n),
      c = rt($, n),
      l = Ee($, n),
      [u, d] = H.useState(null),
      f = L(
        t,
        (e) => d(e),
        c.onItemTextChange,
        (e) => s.itemTextRefCallback?.(e, c.value, c.disabled),
      ),
      p = u?.textContent,
      m = H.useMemo(
        () =>
          (0, U.jsx)(
            `option`,
            { value: c.value, disabled: c.disabled, children: p },
            c.value,
          ),
        [c.disabled, c.value, p],
      ),
      { onNativeOptionAdd: h, onNativeOptionRemove: g } = l;
    return (
      V(() => (h(m), () => g(m)), [h, g, m]),
      (0, U.jsxs)(U.Fragment, {
        children: [
          (0, U.jsx)(R.span, { id: c.textId, ...a, ref: f }),
          c.isSelected && o.valueNode && !o.valueNodeHasChildren
            ? ce.createPortal(a.children, o.valueNode)
            : null,
        ],
      })
    );
  });
at.displayName = $;
var ot = `SelectItemIndicator`,
  st = H.forwardRef((e, t) => {
    let { __scopeSelect: n, ...r } = e;
    return rt(ot, n).isSelected
      ? (0, U.jsx)(R.span, { "aria-hidden": !0, ...r, ref: t })
      : null;
  });
st.displayName = ot;
var ct = `SelectScrollUpButton`,
  lt = H.forwardRef((e, t) => {
    let n = Q(ct, e.__scopeSelect),
      r = Ke(ct, e.__scopeSelect),
      [i, a] = H.useState(!1),
      o = L(t, r.onScrollButtonChange);
    return (
      V(() => {
        if (n.viewport && n.isPositioned) {
          let e = function () {
              a(t.scrollTop > 0);
            },
            t = n.viewport;
          return (
            e(),
            t.addEventListener(`scroll`, e),
            () => t.removeEventListener(`scroll`, e)
          );
        }
      }, [n.viewport, n.isPositioned]),
      i
        ? (0, U.jsx)(ft, {
            ...e,
            ref: o,
            onAutoScroll: () => {
              let { viewport: e, selectedItem: t } = n;
              e && t && (e.scrollTop -= t.offsetHeight);
            },
          })
        : null
    );
  });
lt.displayName = ct;
var ut = `SelectScrollDownButton`,
  dt = H.forwardRef((e, t) => {
    let n = Q(ut, e.__scopeSelect),
      r = Ke(ut, e.__scopeSelect),
      [i, a] = H.useState(!1),
      o = L(t, r.onScrollButtonChange);
    return (
      V(() => {
        if (n.viewport && n.isPositioned) {
          let e = function () {
              let e = t.scrollHeight - t.clientHeight;
              a(Math.ceil(t.scrollTop) < e);
            },
            t = n.viewport;
          return (
            e(),
            t.addEventListener(`scroll`, e),
            () => t.removeEventListener(`scroll`, e)
          );
        }
      }, [n.viewport, n.isPositioned]),
      i
        ? (0, U.jsx)(ft, {
            ...e,
            ref: o,
            onAutoScroll: () => {
              let { viewport: e, selectedItem: t } = n;
              e && t && (e.scrollTop += t.offsetHeight);
            },
          })
        : null
    );
  });
dt.displayName = ut;
var ft = H.forwardRef((e, t) => {
    let { __scopeSelect: n, onAutoScroll: r, ...i } = e,
      a = Q(`SelectScrollButton`, n),
      o = H.useRef(null),
      s = K(n),
      c = H.useCallback(() => {
        o.current !== null &&
          (window.clearInterval(o.current), (o.current = null));
      }, []);
    return (
      H.useEffect(() => () => c(), [c]),
      V(() => {
        s()
          .find((e) => e.ref.current === document.activeElement)
          ?.ref.current?.scrollIntoView({ block: `nearest` });
      }, [s]),
      (0, U.jsx)(R.div, {
        "aria-hidden": !0,
        ...i,
        ref: t,
        style: { flexShrink: 0, ...i.style },
        onPointerDown: I(i.onPointerDown, () => {
          o.current === null && (o.current = window.setInterval(r, 50));
        }),
        onPointerMove: I(i.onPointerMove, () => {
          (a.onItemLeave?.(),
            o.current === null && (o.current = window.setInterval(r, 50)));
        }),
        onPointerLeave: I(i.onPointerLeave, () => {
          c();
        }),
      })
    );
  }),
  pt = `SelectSeparator`,
  mt = H.forwardRef((e, t) => {
    let { __scopeSelect: n, ...r } = e;
    return (0, U.jsx)(R.div, { "aria-hidden": !0, ...r, ref: t });
  });
mt.displayName = pt;
var ht = `SelectArrow`,
  gt = H.forwardRef((e, t) => {
    let { __scopeSelect: n, ...r } = e,
      i = J(n),
      a = Y(ht, n),
      o = Q(ht, n);
    return a.open && o.position === `popper`
      ? (0, U.jsx)(g, { ...i, ...r, ref: t })
      : null;
  });
gt.displayName = ht;
var _t = `SelectBubbleInput`,
  vt = H.forwardRef(({ __scopeSelect: e, value: t, ...n }, r) => {
    let i = H.useRef(null),
      a = L(r, i),
      o = ge(t);
    return (
      H.useEffect(() => {
        let e = i.current;
        if (!e) return;
        let n = window.HTMLSelectElement.prototype,
          r = Object.getOwnPropertyDescriptor(n, `value`).set;
        if (o !== t && r) {
          let n = new Event(`change`, { bubbles: !0 });
          (r.call(e, t), e.dispatchEvent(n));
        }
      }, [o, t]),
      (0, U.jsx)(R.select, {
        ...n,
        style: { ..._e, ...n.style },
        ref: a,
        defaultValue: t,
      })
    );
  });
vt.displayName = _t;
function yt(e) {
  return e === `` || e === void 0;
}
function bt(e) {
  let t = k(e),
    n = H.useRef(``),
    r = H.useRef(0),
    i = H.useCallback(
      (e) => {
        let i = n.current + e;
        (t(i),
          (function e(t) {
            ((n.current = t),
              window.clearTimeout(r.current),
              t !== `` && (r.current = window.setTimeout(() => e(``), 1e3)));
          })(i));
      },
      [t],
    ),
    a = H.useCallback(() => {
      ((n.current = ``), window.clearTimeout(r.current));
    }, []);
  return (
    H.useEffect(() => () => window.clearTimeout(r.current), []),
    [n, i, a]
  );
}
function xt(e, t, n) {
  let r = t.length > 1 && Array.from(t).every((e) => e === t[0]) ? t[0] : t,
    i = n ? e.indexOf(n) : -1,
    a = St(e, Math.max(i, 0));
  r.length === 1 && (a = a.filter((e) => e !== n));
  let o = a.find((e) => e.textValue.toLowerCase().startsWith(r.toLowerCase()));
  return o === n ? void 0 : o;
}
function St(e, t) {
  return e.map((n, r) => e[(t + r) % e.length]);
}
var Ct = De,
  wt = ke,
  Tt = je,
  Et = Ne,
  Dt = Fe,
  Ot = Ie,
  kt = Je,
  At = et,
  jt = it,
  Mt = at,
  Nt = st,
  Pt = lt,
  Ft = dt,
  It = mt,
  Lt = Ct,
  Rt = Tt,
  zt = H.forwardRef(({ className: e, children: t, ...n }, r) =>
    (0, U.jsxs)(wt, {
      ref: r,
      className: a(
        `flex h-10 w-full items-center justify-between gap-2 whitespace-nowrap rounded-full glass-chip px-4 py-2 text-sm ring-offset-background cursor-pointer data-[placeholder]:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-brand/30 disabled:cursor-not-allowed disabled:opacity-50 [&>span]:line-clamp-1`,
        e,
      ),
      ...n,
      children: [
        t,
        (0, U.jsx)(Et, {
          asChild: !0,
          children: (0, U.jsx)(j, { className: `h-4 w-4 opacity-50` }),
        }),
      ],
    }),
  );
zt.displayName = wt.displayName;
var Bt = H.forwardRef(({ className: e, ...t }, n) =>
  (0, U.jsx)(Pt, {
    ref: n,
    className: a(`flex cursor-default items-center justify-center py-1`, e),
    ...t,
    children: (0, U.jsx)(se, { className: `h-4 w-4` }),
  }),
);
Bt.displayName = Pt.displayName;
var Vt = H.forwardRef(({ className: e, ...t }, n) =>
  (0, U.jsx)(Ft, {
    ref: n,
    className: a(`flex cursor-default items-center justify-center py-1`, e),
    ...t,
    children: (0, U.jsx)(j, { className: `h-4 w-4` }),
  }),
);
Vt.displayName = Ft.displayName;
var Ht = H.forwardRef(
  ({ className: e, children: t, position: n = `popper`, ...r }, i) =>
    (0, U.jsx)(Dt, {
      children: (0, U.jsxs)(Ot, {
        ref: i,
        className: a(
          `relative z-50 max-h-(--radix-select-content-available-height) min-w-[8rem] overflow-y-auto overflow-x-hidden rounded-2xl glass-sheet text-popover-foreground data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 origin-(--radix-select-content-transform-origin)`,
          n === `popper` &&
            `data-[side=bottom]:translate-y-1 data-[side=left]:-translate-x-1 data-[side=right]:translate-x-1 data-[side=top]:-translate-y-1`,
          e,
        ),
        position: n,
        ...r,
        children: [
          (0, U.jsx)(Bt, {}),
          (0, U.jsx)(kt, {
            className: a(
              `p-1.5`,
              n === `popper` &&
                `h-[var(--radix-select-trigger-height)] w-full min-w-[var(--radix-select-trigger-width)]`,
            ),
            children: t,
          }),
          (0, U.jsx)(Vt, {}),
        ],
      }),
    }),
);
Ht.displayName = Ot.displayName;
var Ut = H.forwardRef(({ className: e, ...t }, n) =>
  (0, U.jsx)(At, {
    ref: n,
    className: a(`px-2 py-1.5 text-sm font-semibold`, e),
    ...t,
  }),
);
Ut.displayName = At.displayName;
var Wt = H.forwardRef(({ className: e, children: t, ...n }, r) =>
  (0, U.jsxs)(jt, {
    ref: r,
    className: a(
      `relative flex w-full cursor-pointer select-none items-center rounded-xl py-2 pl-3 pr-8 text-sm outline-none transition-colors focus:bg-accent/70 focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50`,
      e,
    ),
    ...n,
    children: [
      (0, U.jsx)(`span`, {
        className: `absolute right-2 flex h-3.5 w-3.5 items-center justify-center`,
        children: (0, U.jsx)(Nt, {
          children: (0, U.jsx)(A, { className: `h-4 w-4` }),
        }),
      }),
      (0, U.jsx)(Mt, { children: t }),
    ],
  }),
);
Wt.displayName = jt.displayName;
var Gt = H.forwardRef(({ className: e, ...t }, n) =>
  (0, U.jsx)(It, { ref: n, className: a(`-mx-1 my-1 h-px bg-muted`, e), ...t }),
);
Gt.displayName = It.displayName;
function Kt() {
  let e = F.useLoaderData(),
    { id: t } = F.useParams(),
    { s: n, e: r } = F.useSearch(),
    d = F.useNavigate(),
    { record: m } = oe(),
    h = (e.seasons ?? []).filter((e) => e.season_number > 0),
    g = e.name || e.original_name || `TV Show`,
    { data: _ } = s({
      queryKey: [`tv-season`, t, n],
      queryFn: () => l.seasonEpisodes(t, n),
      enabled: h.length > 0,
    });
  (0, H.useEffect)(() => {
    e.__dmca ||
      m({
        id: e.id,
        type: `tv`,
        title: g,
        poster: u.poster(e.poster_path, `w500`),
        backdrop: u.backdrop(e.backdrop_path, `w780`),
        year: (e.first_air_date || ``).slice(0, 4),
        rating: e.vote_average,
        season: n,
        episode: r,
      });
  }, [e.id, n, r]);
  let v = u.backdrop(e.backdrop_path, `w1280`),
    b = u.poster(e.poster_path, `w500`),
    x = (e.first_air_date || ``).slice(0, 4);
  return e.__dmca
    ? (0, U.jsx)(T, { record: e.__dmca, fallbackTitle: g, type: `tv` })
    : (0, U.jsxs)(`div`, {
        className: `min-h-screen`,
        children: [
          (0, U.jsx)(i, {}),
          (0, U.jsxs)(`main`, {
            children: [
              (0, U.jsxs)(`div`, {
                className: `relative isolate pt-16`,
                children: [
                  (0, U.jsxs)(`div`, {
                    className: `pointer-events-none absolute inset-0 -z-10 h-[64vh] max-h-[720px] overflow-hidden`,
                    children: [
                      v &&
                        (0, U.jsx)(`img`, {
                          src: v,
                          alt: ``,
                          className: `pointer-events-none h-full w-full object-cover`,
                        }),
                      (0, U.jsx)(`div`, {
                        className: `pointer-events-none absolute inset-0 bg-gradient-to-t from-background via-background/70 to-background/30`,
                      }),
                      (0, U.jsx)(`div`, {
                        className: `pointer-events-none absolute inset-0 bg-[radial-gradient(120%_80%_at_50%_100%,transparent_50%,var(--background)_100%)]`,
                      }),
                    ],
                  }),
                  (0, U.jsx)(`div`, {
                    className: `mx-auto max-w-7xl px-4 sm:px-6 pt-14 sm:pt-24 pb-6`,
                    children: (0, U.jsx)(`div`, {
                      className: `rounded-[1.75rem] sm:rounded-[2rem] glass-panel p-5 sm:p-8 animate-fade-up`,
                      children: (0, U.jsxs)(`div`, {
                        className: `grid md:grid-cols-[200px_1fr] gap-6 md:gap-8 items-start`,
                        children: [
                          b &&
                            (0, U.jsx)(`img`, {
                              src: b,
                              alt: g,
                              className: `hidden md:block w-[200px] rounded-3xl shadow-[0_30px_60px_-24px_rgb(0_0_0/0.8)] ring-1 ring-white/15`,
                            }),
                          (0, U.jsxs)(`div`, {
                            className: `min-w-0`,
                            children: [
                              e.tagline &&
                                (0, U.jsx)(`div`, {
                                  className: `mb-2 inline-flex items-center rounded-full bg-brand/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-brand`,
                                  children: e.tagline,
                                }),
                              (0, U.jsx)(`h1`, {
                                className: `text-3xl sm:text-5xl font-bold tracking-tight text-balance`,
                                children: g,
                              }),
                              (0, U.jsxs)(`div`, {
                                className: `mt-4 flex flex-wrap items-center gap-2 text-sm text-muted-foreground`,
                                children: [
                                  typeof e.vote_average == `number` &&
                                    e.vote_average > 0 &&
                                    (0, U.jsxs)(`span`, {
                                      className: `inline-flex items-center gap-1 rounded-full glass-chip px-2.5 py-1 text-xs font-semibold text-foreground`,
                                      children: [
                                        (0, U.jsx)(N, {
                                          className: `h-3.5 w-3.5 fill-brand text-brand`,
                                        }),
                                        e.vote_average.toFixed(1),
                                      ],
                                    }),
                                  x &&
                                    (0, U.jsxs)(`span`, {
                                      className: `inline-flex items-center gap-1.5 rounded-full glass-chip px-2.5 py-1 text-xs font-medium`,
                                      children: [
                                        (0, U.jsx)(O, {
                                          className: `h-3.5 w-3.5`,
                                        }),
                                        ` `,
                                        x,
                                      ],
                                    }),
                                  e.number_of_seasons
                                    ? (0, U.jsxs)(`span`, {
                                        className: `rounded-full glass-chip px-2.5 py-1 text-xs font-medium`,
                                        children: [
                                          e.number_of_seasons,
                                          ` season`,
                                          e.number_of_seasons > 1 ? `s` : ``,
                                        ],
                                      })
                                    : null,
                                  e.genres
                                    ?.slice(0, 3)
                                    .map((e) =>
                                      (0, U.jsx)(
                                        `span`,
                                        {
                                          className: `rounded-full glass-chip px-2.5 py-1 text-xs font-medium`,
                                          children: e.name,
                                        },
                                        e.id,
                                      ),
                                    ),
                                  (0, U.jsx)(S, { type: `tv`, id: e.id }),
                                ],
                              }),
                              e.overview &&
                                (0, U.jsx)(`p`, {
                                  className: `mt-4 max-w-3xl text-sm sm:text-base text-muted-foreground leading-relaxed`,
                                  children: e.overview,
                                }),
                              (0, U.jsx)(f, {
                                library: {
                                  id: e.id,
                                  type: `tv`,
                                  title: g,
                                  poster: u.poster(e.poster_path, `w500`),
                                  backdrop: u.backdrop(e.backdrop_path, `w780`),
                                  year: x,
                                  rating: e.vote_average,
                                },
                                share: {
                                  title: g,
                                  type: `tv`,
                                  year: x,
                                  rating: e.vote_average,
                                  overview: e.overview,
                                  genres: e.genres?.map((e) => e.name),
                                  url: w(e.id, n, r),
                                  season: n,
                                  episode: r,
                                },
                              }),
                            ],
                          }),
                        ],
                      }),
                    }),
                  }),
                ],
              }),
              (0, U.jsxs)(`div`, {
                className: `relative z-10 mx-auto max-w-6xl px-4 sm:px-6 mt-2 sm:mt-4`,
                children: [
                  (0, U.jsxs)(`div`, {
                    className: `mb-3 sm:mb-4 flex items-center justify-between gap-3 flex-wrap`,
                    children: [
                      (0, U.jsxs)(`div`, {
                        className: `inline-flex items-center gap-2 rounded-full glass-chip px-3.5 py-1.5 text-sm text-muted-foreground`,
                        children: [
                          (0, U.jsxs)(`span`, {
                            className: `relative flex h-2 w-2`,
                            children: [
                              (0, U.jsx)(`span`, {
                                className: `absolute inline-flex h-full w-full animate-ping rounded-full bg-brand opacity-60`,
                              }),
                              (0, U.jsx)(`span`, {
                                className: `relative inline-flex h-2 w-2 rounded-full bg-brand`,
                              }),
                            ],
                          }),
                          `Now playing `,
                          (0, U.jsxs)(`span`, {
                            className: `text-foreground font-semibold`,
                            children: [`S`, n, ` · E`, r],
                          }),
                        ],
                      }),
                      h.length > 1 &&
                        (0, U.jsxs)(Lt, {
                          value: String(n),
                          onValueChange: (e) =>
                            d({ search: { s: Number(e), e: 1 } }),
                          children: [
                            (0, U.jsx)(zt, {
                              className: `h-10 w-auto min-w-[200px] text-sm font-medium`,
                              children: (0, U.jsx)(Rt, {
                                placeholder: `Select season`,
                              }),
                            }),
                            (0, U.jsx)(Ht, {
                              children: h.map((e) =>
                                (0, U.jsxs)(
                                  Wt,
                                  {
                                    value: String(e.season_number),
                                    className: `focus:bg-brand/15 focus:text-foreground data-[state=checked]:text-brand data-[state=checked]:font-semibold`,
                                    children: [
                                      e.name || `Season ${e.season_number}`,
                                      (0, U.jsxs)(`span`, {
                                        className: `ml-2 text-xs text-muted-foreground`,
                                        children: [e.episode_count, ` ep`],
                                      }),
                                    ],
                                  },
                                  e.season_number,
                                ),
                              ),
                            }),
                          ],
                        }),
                    ],
                  }),
                  (0, U.jsx)(p, {
                    type: `tv`,
                    tmdbId: e.id,
                    imdbId: e.external_ids?.imdb_id,
                    season: n,
                    episode: r,
                    trailerKey: c(e),
                  }),
                ],
              }),
              _?.episodes &&
                _.episodes.length > 0 &&
                (0, U.jsxs)(`section`, {
                  className: `mx-auto max-w-7xl px-4 sm:px-6 mt-12`,
                  children: [
                    (0, U.jsxs)(`div`, {
                      className: `mb-3 sm:mb-4 flex items-center justify-between`,
                      children: [
                        (0, U.jsx)(`h2`, {
                          className: `text-lg sm:text-xl font-semibold tracking-tight`,
                          children: `Episodes`,
                        }),
                        (0, U.jsxs)(`span`, {
                          className: `rounded-full glass-chip px-2.5 py-1 text-[11px] font-medium text-muted-foreground`,
                          children: [
                            _.episodes.length,
                            ` episode`,
                            _.episodes.length === 1 ? `` : `s`,
                          ],
                        }),
                      ],
                    }),
                    (0, U.jsx)(`div`, {
                      className: `grid gap-3 sm:gap-4 sm:grid-cols-2 lg:grid-cols-3`,
                      children: _.episodes.map((e) => {
                        let t = e.episode_number === r;
                        return (0, U.jsxs)(
                          `button`,
                          {
                            onClick: () =>
                              d({ search: { s: n, e: e.episode_number } }),
                            className: a(
                              `group text-left rounded-3xl overflow-hidden glass-panel p-1.5 hover-lift press`,
                              t
                                ? `border-brand/60 ring-2 ring-brand/40`
                                : `hover:border-brand/30`,
                            ),
                            children: [
                              (0, U.jsxs)(`div`, {
                                className: `relative aspect-video overflow-hidden rounded-[1.25rem] bg-muted`,
                                children: [
                                  e.still_path
                                    ? (0, U.jsx)(`img`, {
                                        src: `https://image.tmdb.org/t/p/w500${e.still_path}`,
                                        alt: ``,
                                        className: `h-full w-full object-cover transition duration-700 ease-out group-hover:scale-105`,
                                        loading: `lazy`,
                                      })
                                    : null,
                                  (0, U.jsx)(`div`, {
                                    className: `absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent`,
                                  }),
                                  (0, U.jsx)(`div`, {
                                    className: `absolute inset-0 grid place-items-center opacity-0 group-hover:opacity-100 transition`,
                                    children: (0, U.jsx)(`span`, {
                                      className: `grid h-12 w-12 place-items-center rounded-full bg-brand text-brand-foreground shadow-[0_12px_30px_-8px] shadow-brand/60 specular`,
                                      children: (0, U.jsx)(M, {
                                        className: `h-5 w-5 fill-current ml-0.5`,
                                      }),
                                    }),
                                  }),
                                  (0, U.jsxs)(`div`, {
                                    className: a(
                                      `absolute top-2 left-2 rounded-full px-2.5 py-1 text-[11px] font-semibold`,
                                      t
                                        ? `bg-brand text-brand-foreground`
                                        : `scrim`,
                                    ),
                                    children: [`E`, e.episode_number],
                                  }),
                                  t &&
                                    (0, U.jsxs)(`div`, {
                                      className: `absolute top-2 right-2 inline-flex items-center gap-1.5 rounded-full scrim px-2.5 py-1 text-[11px] font-semibold`,
                                      children: [
                                        (0, U.jsx)(`span`, {
                                          className: `h-1.5 w-1.5 rounded-full bg-brand`,
                                        }),
                                        ` Playing`,
                                      ],
                                    }),
                                ],
                              }),
                              (0, U.jsxs)(`div`, {
                                className: `px-2.5 pb-2 pt-3`,
                                children: [
                                  (0, U.jsx)(`div`, {
                                    className: `text-sm font-semibold truncate`,
                                    children: e.name,
                                  }),
                                  e.overview &&
                                    (0, U.jsx)(`p`, {
                                      className: `mt-1 text-xs text-muted-foreground line-clamp-2`,
                                      children: e.overview,
                                    }),
                                ],
                              }),
                            ],
                          },
                          e.episode_number,
                        );
                      }),
                    }),
                  ],
                }),
              (0, U.jsx)(ee, { cast: e.credits?.cast }),
              (0, U.jsx)(y, { media: P(e) }),
            ],
          }),
          (0, U.jsx)(o, {}),
        ],
      });
}
export { Kt as component };
