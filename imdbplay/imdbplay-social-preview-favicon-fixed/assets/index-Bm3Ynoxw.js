const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "assets/routes-EvRLmI5T.js",
      "assets/useSelector-Arju1Fqk.js",
      "assets/useQueries-26vsy7vM.js",
      "assets/suspense-BONdI_Ex.js",
      "assets/useQuery-fu1fQfhM.js",
      "assets/footer-CsWNUCO3.js",
      "assets/media-row-B-p01Bsx.js",
      "assets/poster-card-CJ4i30rc.js",
      "assets/play-CdyOTbk3.js",
      "assets/star-MvmHLno1.js",
      "assets/tmdb-xYjEm1g-.js",
      "assets/info-DSle47zb.js",
      "assets/lazy-media-row-CX_zopGE.js",
      "assets/library-row-ktDKaLxK.js",
      "assets/library-DrB0rUkv.js",
      "assets/about-DIUDlnnB.js",
      "assets/seo-content-DO8e_ssh.js",
      "assets/dist-CSDDQkmi.js",
      "assets/chevron-down-gT35XpU8.js",
      "assets/bollywood-DAoDML0O.js",
      "assets/genre-bar-453Kxwzo.js",
      "assets/genres-D7tl1-dX.js",
      "assets/page-header-BLPAznfu.js",
      "assets/dmca-BmJkoIuC.js",
      "assets/index.esm-CcR_rN5G.js",
      "assets/firebase-CLTNYJaH.js",
      "assets/circle-check-Th_gukwW.js",
      "assets/mail-D13YDT9i.js",
      "assets/shield-check-CeZgFhRF.js",
      "assets/free-netflix-alternative-D6U3rFQT.js",
      "assets/seo-landing-BJQQqyEi.js",
      "assets/movies-mKoXShuZ.js",
      "assets/platforms-oTK9zCwu.js",
      "assets/request-B7kto15C.js",
      "assets/button-VaSRaHT9.js",
      "assets/search-BgiC_2_0.js",
      "assets/support-CYTfsdun.js",
      "assets/server-Dn2eCmBB.js",
      "assets/telegram-movies-free-BD0Lv79o.js",
      "assets/tv-BeYpxR7I.js",
      "assets/watch-web-series-online-BTr4TPh6.js",
      "assets/watchlist-DQtnVzTX.js",
      "assets/movie._id-DcLHySsl.js",
      "assets/takedown-notice-BUoL2-0j.js",
      "assets/arrow-left-DEAXVs55.js",
      "assets/movie._id-CNlXjfvK.js",
      "assets/movie._id-Dn2Cg1ow.js",
      "assets/person._id-CGUstTET.js",
      "assets/platform._slug-Cq8_-rtx.js",
      "assets/platform._slug-BD-qmBtQ.js",
      "assets/platform._slug-0VUvRT0D.js",
      "assets/platform._slug-L7Teded2.js",
      "assets/tv.index-BQUNoUmX.js",
      "assets/tv._id-KmAwz8W3.js",
      "assets/tv._id-B73DMs8i.js",
      "assets/tv._id-CJeVsWxM.js",
    ]),
) => i.map((i) => d[i]);
import {
  a as e,
  c as t,
  f as n,
  i as r,
  l as i,
  o as a,
  r as o,
  s,
  t as c,
  u as l,
} from "./useSelector-Arju1Fqk.js";
import { n as u, r as d, t as f } from "./root-CDpNo7ef.js";
import {
  A as p,
  B as m,
  C as h,
  D as g,
  E as _,
  F as v,
  G as y,
  H as b,
  I as x,
  K as S,
  L as C,
  M as ee,
  N as te,
  O as w,
  P as ne,
  R as re,
  S as ie,
  T as ae,
  U as oe,
  V as se,
  W as ce,
  _ as T,
  b as E,
  j as le,
  k as ue,
  n as de,
  t as fe,
  v as pe,
  w as D,
  x as me,
  y as he,
  z as ge,
} from "./footer-CsWNUCO3.js";
import { a as _e, i as ve, t as ye } from "./tmdb-xYjEm1g-.js";
import { a as be } from "./firebase-CLTNYJaH.js";
var xe = l((e) => {
    function t(e, t) {
      var n = e.length;
      e.push(t);
      a: for (; 0 < n;) {
        var r = (n - 1) >>> 1,
          a = e[r];
        if (0 < i(a, t)) ((e[r] = t), (e[n] = a), (n = r));
        else break a;
      }
    }
    function n(e) {
      return e.length === 0 ? null : e[0];
    }
    function r(e) {
      if (e.length === 0) return null;
      var t = e[0],
        n = e.pop();
      if (n !== t) {
        e[0] = n;
        a: for (var r = 0, a = e.length, o = a >>> 1; r < o;) {
          var s = 2 * (r + 1) - 1,
            c = e[s],
            l = s + 1,
            u = e[l];
          if (0 > i(c, n))
            l < a && 0 > i(u, c)
              ? ((e[r] = u), (e[l] = n), (r = l))
              : ((e[r] = c), (e[s] = n), (r = s));
          else if (l < a && 0 > i(u, n)) ((e[r] = u), (e[l] = n), (r = l));
          else break a;
        }
      }
      return t;
    }
    function i(e, t) {
      var n = e.sortIndex - t.sortIndex;
      return n === 0 ? e.id - t.id : n;
    }
    if (
      ((e.unstable_now = void 0),
      typeof performance == `object` && typeof performance.now == `function`)
    ) {
      var a = performance;
      e.unstable_now = function () {
        return a.now();
      };
    } else {
      var o = Date,
        s = o.now();
      e.unstable_now = function () {
        return o.now() - s;
      };
    }
    var c = [],
      l = [],
      u = 1,
      d = null,
      f = 3,
      p = !1,
      m = !1,
      h = !1,
      g = !1,
      _ = typeof setTimeout == `function` ? setTimeout : null,
      v = typeof clearTimeout == `function` ? clearTimeout : null,
      y = typeof setImmediate < `u` ? setImmediate : null;
    function b(e) {
      for (var i = n(l); i !== null;) {
        if (i.callback === null) r(l);
        else if (i.startTime <= e)
          (r(l), (i.sortIndex = i.expirationTime), t(c, i));
        else break;
        i = n(l);
      }
    }
    function x(e) {
      if (((h = !1), b(e), !m))
        if (n(c) !== null) ((m = !0), S || ((S = !0), re()));
        else {
          var t = n(l);
          t !== null && oe(x, t.startTime - e);
        }
    }
    var S = !1,
      C = -1,
      ee = 5,
      te = -1;
    function w() {
      return g ? !0 : !(e.unstable_now() - te < ee);
    }
    function ne() {
      if (((g = !1), S)) {
        var t = e.unstable_now();
        te = t;
        var i = !0;
        try {
          a: {
            ((m = !1), h && ((h = !1), v(C), (C = -1)), (p = !0));
            var a = f;
            try {
              b: {
                for (
                  b(t), d = n(c);
                  d !== null && !(d.expirationTime > t && w());
                ) {
                  var o = d.callback;
                  if (typeof o == `function`) {
                    ((d.callback = null), (f = d.priorityLevel));
                    var s = o(d.expirationTime <= t);
                    if (((t = e.unstable_now()), typeof s == `function`)) {
                      ((d.callback = s), b(t), (i = !0));
                      break b;
                    }
                    (d === n(c) && r(c), b(t));
                  } else r(c);
                  d = n(c);
                }
                if (d !== null) i = !0;
                else {
                  var u = n(l);
                  (u !== null && oe(x, u.startTime - t), (i = !1));
                }
              }
              break a;
            } finally {
              ((d = null), (f = a), (p = !1));
            }
            i = void 0;
          }
        } finally {
          i ? re() : (S = !1);
        }
      }
    }
    var re;
    if (typeof y == `function`)
      re = function () {
        y(ne);
      };
    else if (typeof MessageChannel < `u`) {
      var ie = new MessageChannel(),
        ae = ie.port2;
      ((ie.port1.onmessage = ne),
        (re = function () {
          ae.postMessage(null);
        }));
    } else
      re = function () {
        _(ne, 0);
      };
    function oe(t, n) {
      C = _(function () {
        t(e.unstable_now());
      }, n);
    }
    ((e.unstable_IdlePriority = 5),
      (e.unstable_ImmediatePriority = 1),
      (e.unstable_LowPriority = 4),
      (e.unstable_NormalPriority = 3),
      (e.unstable_Profiling = null),
      (e.unstable_UserBlockingPriority = 2),
      (e.unstable_cancelCallback = function (e) {
        e.callback = null;
      }),
      (e.unstable_forceFrameRate = function (e) {
        0 > e || 125 < e
          ? console.error(
              `forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported`,
            )
          : (ee = 0 < e ? Math.floor(1e3 / e) : 5);
      }),
      (e.unstable_getCurrentPriorityLevel = function () {
        return f;
      }),
      (e.unstable_next = function (e) {
        switch (f) {
          case 1:
          case 2:
          case 3:
            var t = 3;
            break;
          default:
            t = f;
        }
        var n = f;
        f = t;
        try {
          return e();
        } finally {
          f = n;
        }
      }),
      (e.unstable_requestPaint = function () {
        g = !0;
      }),
      (e.unstable_runWithPriority = function (e, t) {
        switch (e) {
          case 1:
          case 2:
          case 3:
          case 4:
          case 5:
            break;
          default:
            e = 3;
        }
        var n = f;
        f = e;
        try {
          return t();
        } finally {
          f = n;
        }
      }),
      (e.unstable_scheduleCallback = function (r, i, a) {
        var o = e.unstable_now();
        switch (
          (typeof a == `object` && a
            ? ((a = a.delay), (a = typeof a == `number` && 0 < a ? o + a : o))
            : (a = o),
          r)
        ) {
          case 1:
            var s = -1;
            break;
          case 2:
            s = 250;
            break;
          case 5:
            s = 1073741823;
            break;
          case 4:
            s = 1e4;
            break;
          default:
            s = 5e3;
        }
        return (
          (s = a + s),
          (r = {
            id: u++,
            callback: i,
            priorityLevel: r,
            startTime: a,
            expirationTime: s,
            sortIndex: -1,
          }),
          a > o
            ? ((r.sortIndex = a),
              t(l, r),
              n(c) === null &&
                r === n(l) &&
                (h ? (v(C), (C = -1)) : (h = !0), oe(x, a - o)))
            : ((r.sortIndex = s),
              t(c, r),
              m || p || ((m = !0), S || ((S = !0), re()))),
          r
        );
      }),
      (e.unstable_shouldYield = w),
      (e.unstable_wrapCallback = function (e) {
        var t = f;
        return function () {
          var n = f;
          f = t;
          try {
            return e.apply(this, arguments);
          } finally {
            f = n;
          }
        };
      }));
  }),
  Se = l((e, t) => {
    t.exports = xe();
  }),
  Ce = l((e) => {
    var t = i();
    function n(e) {
      var t = `https://react.dev/errors/` + e;
      if (1 < arguments.length) {
        t += `?args[]=` + encodeURIComponent(arguments[1]);
        for (var n = 2; n < arguments.length; n++)
          t += `&args[]=` + encodeURIComponent(arguments[n]);
      }
      return (
        `Minified React error #` +
        e +
        `; visit ` +
        t +
        ` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`
      );
    }
    function r() {}
    var a = {
        d: {
          f: r,
          r: function () {
            throw Error(n(522));
          },
          D: r,
          C: r,
          L: r,
          m: r,
          X: r,
          S: r,
          M: r,
        },
        p: 0,
        findDOMNode: null,
      },
      o = Symbol.for(`react.portal`);
    function s(e, t, n) {
      var r =
        3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
      return {
        $$typeof: o,
        key: r == null ? null : `` + r,
        children: e,
        containerInfo: t,
        implementation: n,
      };
    }
    var c = t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
    function l(e, t) {
      if (e === `font`) return ``;
      if (typeof t == `string`) return t === `use-credentials` ? t : ``;
    }
    ((e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = a),
      (e.createPortal = function (e, t) {
        var r =
          2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
        if (!t || (t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11))
          throw Error(n(299));
        return s(e, t, null, r);
      }),
      (e.flushSync = function (e) {
        var t = c.T,
          n = a.p;
        try {
          if (((c.T = null), (a.p = 2), e)) return e();
        } finally {
          ((c.T = t), (a.p = n), a.d.f());
        }
      }),
      (e.preconnect = function (e, t) {
        typeof e == `string` &&
          (t
            ? ((t = t.crossOrigin),
              (t =
                typeof t == `string`
                  ? t === `use-credentials`
                    ? t
                    : ``
                  : void 0))
            : (t = null),
          a.d.C(e, t));
      }),
      (e.prefetchDNS = function (e) {
        typeof e == `string` && a.d.D(e);
      }),
      (e.preinit = function (e, t) {
        if (typeof e == `string` && t && typeof t.as == `string`) {
          var n = t.as,
            r = l(n, t.crossOrigin),
            i = typeof t.integrity == `string` ? t.integrity : void 0,
            o = typeof t.fetchPriority == `string` ? t.fetchPriority : void 0;
          n === `style`
            ? a.d.S(
                e,
                typeof t.precedence == `string` ? t.precedence : void 0,
                { crossOrigin: r, integrity: i, fetchPriority: o },
              )
            : n === `script` &&
              a.d.X(e, {
                crossOrigin: r,
                integrity: i,
                fetchPriority: o,
                nonce: typeof t.nonce == `string` ? t.nonce : void 0,
              });
        }
      }),
      (e.preinitModule = function (e, t) {
        if (typeof e == `string`)
          if (typeof t == `object` && t) {
            if (t.as == null || t.as === `script`) {
              var n = l(t.as, t.crossOrigin);
              a.d.M(e, {
                crossOrigin: n,
                integrity:
                  typeof t.integrity == `string` ? t.integrity : void 0,
                nonce: typeof t.nonce == `string` ? t.nonce : void 0,
              });
            }
          } else t ?? a.d.M(e);
      }),
      (e.preload = function (e, t) {
        if (
          typeof e == `string` &&
          typeof t == `object` &&
          t &&
          typeof t.as == `string`
        ) {
          var n = t.as,
            r = l(n, t.crossOrigin);
          a.d.L(e, n, {
            crossOrigin: r,
            integrity: typeof t.integrity == `string` ? t.integrity : void 0,
            nonce: typeof t.nonce == `string` ? t.nonce : void 0,
            type: typeof t.type == `string` ? t.type : void 0,
            fetchPriority:
              typeof t.fetchPriority == `string` ? t.fetchPriority : void 0,
            referrerPolicy:
              typeof t.referrerPolicy == `string` ? t.referrerPolicy : void 0,
            imageSrcSet:
              typeof t.imageSrcSet == `string` ? t.imageSrcSet : void 0,
            imageSizes: typeof t.imageSizes == `string` ? t.imageSizes : void 0,
            media: typeof t.media == `string` ? t.media : void 0,
          });
        }
      }),
      (e.preloadModule = function (e, t) {
        if (typeof e == `string`)
          if (t) {
            var n = l(t.as, t.crossOrigin);
            a.d.m(e, {
              as: typeof t.as == `string` && t.as !== `script` ? t.as : void 0,
              crossOrigin: n,
              integrity: typeof t.integrity == `string` ? t.integrity : void 0,
            });
          } else a.d.m(e);
      }),
      (e.requestFormReset = function (e) {
        a.d.r(e);
      }),
      (e.unstable_batchedUpdates = function (e, t) {
        return e(t);
      }),
      (e.useFormState = function (e, t, n) {
        return c.H.useFormState(e, t, n);
      }),
      (e.useFormStatus = function () {
        return c.H.useHostTransitionStatus();
      }),
      (e.version = `19.2.5`));
  }),
  we = l((e, t) => {
    function n() {
      if (!(
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > `u` ||
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != `function`
      ))
        try {
          __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
        } catch (e) {
          console.error(e);
        }
    }
    (n(), (t.exports = Ce()));
  }),
  Te = l((e) => {
    var t = Se(),
      n = i(),
      r = we();
    function a(e) {
      var t = `https://react.dev/errors/` + e;
      if (1 < arguments.length) {
        t += `?args[]=` + encodeURIComponent(arguments[1]);
        for (var n = 2; n < arguments.length; n++)
          t += `&args[]=` + encodeURIComponent(arguments[n]);
      }
      return (
        `Minified React error #` +
        e +
        `; visit ` +
        t +
        ` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`
      );
    }
    function o(e) {
      return !(
        !e ||
        (e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11)
      );
    }
    function s(e) {
      var t = e,
        n = e;
      if (e.alternate) for (; t.return;) t = t.return;
      else {
        e = t;
        do ((t = e), t.flags & 4098 && (n = t.return), (e = t.return));
        while (e);
      }
      return t.tag === 3 ? n : null;
    }
    function c(e) {
      if (e.tag === 13) {
        var t = e.memoizedState;
        if (
          (t === null &&
            ((e = e.alternate), e !== null && (t = e.memoizedState)),
          t !== null)
        )
          return t.dehydrated;
      }
      return null;
    }
    function l(e) {
      if (e.tag === 31) {
        var t = e.memoizedState;
        if (
          (t === null &&
            ((e = e.alternate), e !== null && (t = e.memoizedState)),
          t !== null)
        )
          return t.dehydrated;
      }
      return null;
    }
    function u(e) {
      if (s(e) !== e) throw Error(a(188));
    }
    function d(e) {
      var t = e.alternate;
      if (!t) {
        if (((t = s(e)), t === null)) throw Error(a(188));
        return t === e ? e : null;
      }
      for (var n = e, r = t; ;) {
        var i = n.return;
        if (i === null) break;
        var o = i.alternate;
        if (o === null) {
          if (((r = i.return), r !== null)) {
            n = r;
            continue;
          }
          break;
        }
        if (i.child === o.child) {
          for (o = i.child; o;) {
            if (o === n) return (u(i), e);
            if (o === r) return (u(i), t);
            o = o.sibling;
          }
          throw Error(a(188));
        }
        if (n.return !== r.return) ((n = i), (r = o));
        else {
          for (var c = !1, l = i.child; l;) {
            if (l === n) {
              ((c = !0), (n = i), (r = o));
              break;
            }
            if (l === r) {
              ((c = !0), (r = i), (n = o));
              break;
            }
            l = l.sibling;
          }
          if (!c) {
            for (l = o.child; l;) {
              if (l === n) {
                ((c = !0), (n = o), (r = i));
                break;
              }
              if (l === r) {
                ((c = !0), (r = o), (n = i));
                break;
              }
              l = l.sibling;
            }
            if (!c) throw Error(a(189));
          }
        }
        if (n.alternate !== r) throw Error(a(190));
      }
      if (n.tag !== 3) throw Error(a(188));
      return n.stateNode.current === n ? e : t;
    }
    function f(e) {
      var t = e.tag;
      if (t === 5 || t === 26 || t === 27 || t === 6) return e;
      for (e = e.child; e !== null;) {
        if (((t = f(e)), t !== null)) return t;
        e = e.sibling;
      }
      return null;
    }
    var p = Object.assign,
      m = Symbol.for(`react.element`),
      h = Symbol.for(`react.transitional.element`),
      g = Symbol.for(`react.portal`),
      _ = Symbol.for(`react.fragment`),
      v = Symbol.for(`react.strict_mode`),
      y = Symbol.for(`react.profiler`),
      b = Symbol.for(`react.consumer`),
      x = Symbol.for(`react.context`),
      S = Symbol.for(`react.forward_ref`),
      C = Symbol.for(`react.suspense`),
      ee = Symbol.for(`react.suspense_list`),
      te = Symbol.for(`react.memo`),
      w = Symbol.for(`react.lazy`),
      ne = Symbol.for(`react.activity`),
      re = Symbol.for(`react.memo_cache_sentinel`),
      ie = Symbol.iterator;
    function ae(e) {
      return typeof e != `object` || !e
        ? null
        : ((e = (ie && e[ie]) || e[`@@iterator`]),
          typeof e == `function` ? e : null);
    }
    var oe = Symbol.for(`react.client.reference`);
    function se(e) {
      if (e == null) return null;
      if (typeof e == `function`)
        return e.$$typeof === oe ? null : e.displayName || e.name || null;
      if (typeof e == `string`) return e;
      switch (e) {
        case _:
          return `Fragment`;
        case y:
          return `Profiler`;
        case v:
          return `StrictMode`;
        case C:
          return `Suspense`;
        case ee:
          return `SuspenseList`;
        case ne:
          return `Activity`;
      }
      if (typeof e == `object`)
        switch (e.$$typeof) {
          case g:
            return `Portal`;
          case x:
            return e.displayName || `Context`;
          case b:
            return (e._context.displayName || `Context`) + `.Consumer`;
          case S:
            var t = e.render;
            return (
              (e = e.displayName),
              (e ||=
                ((e = t.displayName || t.name || ``),
                e === `` ? `ForwardRef` : `ForwardRef(` + e + `)`)),
              e
            );
          case te:
            return (
              (t = e.displayName || null),
              t === null ? se(e.type) || `Memo` : t
            );
          case w:
            ((t = e._payload), (e = e._init));
            try {
              return se(e(t));
            } catch {}
        }
      return null;
    }
    var ce = Array.isArray,
      T = n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
      E = r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
      le = { pending: !1, data: null, method: null, action: null },
      ue = [],
      de = -1;
    function fe(e) {
      return { current: e };
    }
    function pe(e) {
      0 > de || ((e.current = ue[de]), (ue[de] = null), de--);
    }
    function D(e, t) {
      (de++, (ue[de] = e.current), (e.current = t));
    }
    var me = fe(null),
      he = fe(null),
      ge = fe(null),
      _e = fe(null);
    function ve(e, t) {
      switch ((D(ge, t), D(he, e), D(me, null), t.nodeType)) {
        case 9:
        case 11:
          e = (e = t.documentElement) && (e = e.namespaceURI) ? Hd(e) : 0;
          break;
        default:
          if (((e = t.tagName), (t = t.namespaceURI)))
            ((t = Hd(t)), (e = Ud(t, e)));
          else
            switch (e) {
              case `svg`:
                e = 1;
                break;
              case `math`:
                e = 2;
                break;
              default:
                e = 0;
            }
      }
      (pe(me), D(me, e));
    }
    function ye() {
      (pe(me), pe(he), pe(ge));
    }
    function be(e) {
      e.memoizedState !== null && D(_e, e);
      var t = me.current,
        n = Ud(t, e.type);
      t !== n && (D(he, e), D(me, n));
    }
    function xe(e) {
      (he.current === e && (pe(me), pe(he)),
        _e.current === e && (pe(_e), (Qf._currentValue = le)));
    }
    var Ce, Te;
    function Ee(e) {
      if (Ce === void 0)
        try {
          throw Error();
        } catch (e) {
          var t = e.stack.trim().match(/\n( *(at )?)/);
          ((Ce = (t && t[1]) || ``),
            (Te =
              -1 <
              e.stack.indexOf(`
    at`)
                ? ` (<anonymous>)`
                : -1 < e.stack.indexOf(`@`)
                  ? `@unknown:0:0`
                  : ``));
        }
      return (
        `
` +
        Ce +
        e +
        Te
      );
    }
    var De = !1;
    function Oe(e, t) {
      if (!e || De) return ``;
      De = !0;
      var n = Error.prepareStackTrace;
      Error.prepareStackTrace = void 0;
      try {
        var r = {
          DetermineComponentFrameRoot: function () {
            try {
              if (t) {
                var n = function () {
                  throw Error();
                };
                if (
                  (Object.defineProperty(n.prototype, "props", {
                    set: function () {
                      throw Error();
                    },
                  }),
                  typeof Reflect == `object` && Reflect.construct)
                ) {
                  try {
                    Reflect.construct(n, []);
                  } catch (e) {
                    var r = e;
                  }
                  Reflect.construct(e, [], n);
                } else {
                  try {
                    n.call();
                  } catch (e) {
                    r = e;
                  }
                  e.call(n.prototype);
                }
              } else {
                try {
                  throw Error();
                } catch (e) {
                  r = e;
                }
                (n = e()) &&
                  typeof n.catch == `function` &&
                  n.catch(function () {});
              }
            } catch (e) {
              if (e && r && typeof e.stack == `string`)
                return [e.stack, r.stack];
            }
            return [null, null];
          },
        };
        r.DetermineComponentFrameRoot.displayName = `DetermineComponentFrameRoot`;
        var i = Object.getOwnPropertyDescriptor(
          r.DetermineComponentFrameRoot,
          `name`,
        );
        i &&
          i.configurable &&
          Object.defineProperty(r.DetermineComponentFrameRoot, "name", {
            value: `DetermineComponentFrameRoot`,
          });
        var a = r.DetermineComponentFrameRoot(),
          o = a[0],
          s = a[1];
        if (o && s) {
          var c = o.split(`
`),
            l = s.split(`
`);
          for (
            i = r = 0;
            r < c.length && !c[r].includes(`DetermineComponentFrameRoot`);
          )
            r++;
          for (; i < l.length && !l[i].includes(`DetermineComponentFrameRoot`);)
            i++;
          if (r === c.length || i === l.length)
            for (
              r = c.length - 1, i = l.length - 1;
              1 <= r && 0 <= i && c[r] !== l[i];
            )
              i--;
          for (; 1 <= r && 0 <= i; r--, i--)
            if (c[r] !== l[i]) {
              if (r !== 1 || i !== 1)
                do
                  if ((r--, i--, 0 > i || c[r] !== l[i])) {
                    var u =
                      `
` + c[r].replace(` at new `, ` at `);
                    return (
                      e.displayName &&
                        u.includes(`<anonymous>`) &&
                        (u = u.replace(`<anonymous>`, e.displayName)),
                      u
                    );
                  }
                while (1 <= r && 0 <= i);
              break;
            }
        }
      } finally {
        ((De = !1), (Error.prepareStackTrace = n));
      }
      return (n = e ? e.displayName || e.name : ``) ? Ee(n) : ``;
    }
    function ke(e, t) {
      switch (e.tag) {
        case 26:
        case 27:
        case 5:
          return Ee(e.type);
        case 16:
          return Ee(`Lazy`);
        case 13:
          return e.child !== t && t !== null
            ? Ee(`Suspense Fallback`)
            : Ee(`Suspense`);
        case 19:
          return Ee(`SuspenseList`);
        case 0:
        case 15:
          return Oe(e.type, !1);
        case 11:
          return Oe(e.type.render, !1);
        case 1:
          return Oe(e.type, !0);
        case 31:
          return Ee(`Activity`);
        default:
          return ``;
      }
    }
    function Ae(e) {
      try {
        var t = ``,
          n = null;
        do ((t += ke(e, n)), (n = e), (e = e.return));
        while (e);
        return t;
      } catch (e) {
        return (
          `
Error generating stack: ` +
          e.message +
          `
` +
          e.stack
        );
      }
    }
    var je = Object.prototype.hasOwnProperty,
      Me = t.unstable_scheduleCallback,
      Ne = t.unstable_cancelCallback,
      Pe = t.unstable_shouldYield,
      Fe = t.unstable_requestPaint,
      Ie = t.unstable_now,
      Le = t.unstable_getCurrentPriorityLevel,
      Re = t.unstable_ImmediatePriority,
      ze = t.unstable_UserBlockingPriority,
      Be = t.unstable_NormalPriority,
      Ve = t.unstable_LowPriority,
      He = t.unstable_IdlePriority,
      Ue = t.log,
      We = t.unstable_setDisableYieldValue,
      Ge = null,
      Ke = null;
    function qe(e) {
      if (
        (typeof Ue == `function` && We(e),
        Ke && typeof Ke.setStrictMode == `function`)
      )
        try {
          Ke.setStrictMode(Ge, e);
        } catch {}
    }
    var Je = Math.clz32 ? Math.clz32 : Ze,
      Ye = Math.log,
      Xe = Math.LN2;
    function Ze(e) {
      return ((e >>>= 0), e === 0 ? 32 : (31 - ((Ye(e) / Xe) | 0)) | 0);
    }
    var Qe = 256,
      $e = 262144,
      et = 4194304;
    function tt(e) {
      var t = e & 42;
      if (t !== 0) return t;
      switch (e & -e) {
        case 1:
          return 1;
        case 2:
          return 2;
        case 4:
          return 4;
        case 8:
          return 8;
        case 16:
          return 16;
        case 32:
          return 32;
        case 64:
          return 64;
        case 128:
          return 128;
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
          return e & 261888;
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
          return e & 3932160;
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
          return e & 62914560;
        case 67108864:
          return 67108864;
        case 134217728:
          return 134217728;
        case 268435456:
          return 268435456;
        case 536870912:
          return 536870912;
        case 1073741824:
          return 0;
        default:
          return e;
      }
    }
    function nt(e, t, n) {
      var r = e.pendingLanes;
      if (r === 0) return 0;
      var i = 0,
        a = e.suspendedLanes,
        o = e.pingedLanes;
      e = e.warmLanes;
      var s = r & 134217727;
      return (
        s === 0
          ? ((s = r & ~a),
            s === 0
              ? o === 0
                ? n || ((n = r & ~e), n !== 0 && (i = tt(n)))
                : (i = tt(o))
              : (i = tt(s)))
          : ((r = s & ~a),
            r === 0
              ? ((o &= s),
                o === 0
                  ? n || ((n = s & ~e), n !== 0 && (i = tt(n)))
                  : (i = tt(o)))
              : (i = tt(r))),
        i === 0
          ? 0
          : t !== 0 &&
              t !== i &&
              (t & a) === 0 &&
              ((a = i & -i), (n = t & -t), a >= n || (a === 32 && n & 4194048))
            ? t
            : i
      );
    }
    function rt(e, t) {
      return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
    }
    function it(e, t) {
      switch (e) {
        case 1:
        case 2:
        case 4:
        case 8:
        case 64:
          return t + 250;
        case 16:
        case 32:
        case 128:
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
          return t + 5e3;
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
          return -1;
        case 67108864:
        case 134217728:
        case 268435456:
        case 536870912:
        case 1073741824:
          return -1;
        default:
          return -1;
      }
    }
    function at() {
      var e = et;
      return ((et <<= 1), !(et & 62914560) && (et = 4194304), e);
    }
    function ot(e) {
      for (var t = [], n = 0; 31 > n; n++) t.push(e);
      return t;
    }
    function st(e, t) {
      ((e.pendingLanes |= t),
        t !== 268435456 &&
          ((e.suspendedLanes = 0), (e.pingedLanes = 0), (e.warmLanes = 0)));
    }
    function ct(e, t, n, r, i, a) {
      var o = e.pendingLanes;
      ((e.pendingLanes = n),
        (e.suspendedLanes = 0),
        (e.pingedLanes = 0),
        (e.warmLanes = 0),
        (e.expiredLanes &= n),
        (e.entangledLanes &= n),
        (e.errorRecoveryDisabledLanes &= n),
        (e.shellSuspendCounter = 0));
      var s = e.entanglements,
        c = e.expirationTimes,
        l = e.hiddenUpdates;
      for (n = o & ~n; 0 < n;) {
        var u = 31 - Je(n),
          d = 1 << u;
        ((s[u] = 0), (c[u] = -1));
        var f = l[u];
        if (f !== null)
          for (l[u] = null, u = 0; u < f.length; u++) {
            var p = f[u];
            p !== null && (p.lane &= -536870913);
          }
        n &= ~d;
      }
      (r !== 0 && lt(e, r, 0),
        a !== 0 &&
          i === 0 &&
          e.tag !== 0 &&
          (e.suspendedLanes |= a & ~(o & ~t)));
    }
    function lt(e, t, n) {
      ((e.pendingLanes |= t), (e.suspendedLanes &= ~t));
      var r = 31 - Je(t);
      ((e.entangledLanes |= t),
        (e.entanglements[r] = e.entanglements[r] | 1073741824 | (n & 261930)));
    }
    function ut(e, t) {
      var n = (e.entangledLanes |= t);
      for (e = e.entanglements; n;) {
        var r = 31 - Je(n),
          i = 1 << r;
        ((i & t) | (e[r] & t) && (e[r] |= t), (n &= ~i));
      }
    }
    function dt(e, t) {
      var n = t & -t;
      return (
        (n = n & 42 ? 1 : ft(n)),
        (n & (e.suspendedLanes | t)) === 0 ? n : 0
      );
    }
    function ft(e) {
      switch (e) {
        case 2:
          e = 1;
          break;
        case 8:
          e = 4;
          break;
        case 32:
          e = 16;
          break;
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
          e = 128;
          break;
        case 268435456:
          e = 134217728;
          break;
        default:
          e = 0;
      }
      return e;
    }
    function pt(e) {
      return (
        (e &= -e),
        2 < e ? (8 < e ? (e & 134217727 ? 32 : 268435456) : 8) : 2
      );
    }
    function mt() {
      var e = E.p;
      return e === 0 ? ((e = window.event), e === void 0 ? 32 : mp(e.type)) : e;
    }
    function ht(e, t) {
      var n = E.p;
      try {
        return ((E.p = e), t());
      } finally {
        E.p = n;
      }
    }
    var gt = Math.random().toString(36).slice(2),
      _t = `__reactFiber$` + gt,
      vt = `__reactProps$` + gt,
      yt = `__reactContainer$` + gt,
      bt = `__reactEvents$` + gt,
      xt = `__reactListeners$` + gt,
      St = `__reactHandles$` + gt,
      Ct = `__reactResources$` + gt,
      wt = `__reactMarker$` + gt;
    function Tt(e) {
      (delete e[_t], delete e[vt], delete e[bt], delete e[xt], delete e[St]);
    }
    function Et(e) {
      var t = e[_t];
      if (t) return t;
      for (var n = e.parentNode; n;) {
        if ((t = n[yt] || n[_t])) {
          if (
            ((n = t.alternate),
            t.child !== null || (n !== null && n.child !== null))
          )
            for (e = ff(e); e !== null;) {
              if ((n = e[_t])) return n;
              e = ff(e);
            }
          return t;
        }
        ((e = n), (n = e.parentNode));
      }
      return null;
    }
    function Dt(e) {
      if ((e = e[_t] || e[yt])) {
        var t = e.tag;
        if (
          t === 5 ||
          t === 6 ||
          t === 13 ||
          t === 31 ||
          t === 26 ||
          t === 27 ||
          t === 3
        )
          return e;
      }
      return null;
    }
    function Ot(e) {
      var t = e.tag;
      if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
      throw Error(a(33));
    }
    function kt(e) {
      var t = e[Ct];
      return (
        (t ||= e[Ct] =
          { hoistableStyles: new Map(), hoistableScripts: new Map() }),
        t
      );
    }
    function At(e) {
      e[wt] = !0;
    }
    var jt = new Set(),
      Mt = {};
    function Nt(e, t) {
      (Pt(e, t), Pt(e + `Capture`, t));
    }
    function Pt(e, t) {
      for (Mt[e] = t, e = 0; e < t.length; e++) jt.add(t[e]);
    }
    var Ft = RegExp(
        `^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$`,
      ),
      It = {},
      Lt = {};
    function Rt(e) {
      return je.call(Lt, e)
        ? !0
        : je.call(It, e)
          ? !1
          : Ft.test(e)
            ? (Lt[e] = !0)
            : ((It[e] = !0), !1);
    }
    function zt(e, t, n) {
      if (Rt(t))
        if (n === null) e.removeAttribute(t);
        else {
          switch (typeof n) {
            case `undefined`:
            case `function`:
            case `symbol`:
              e.removeAttribute(t);
              return;
            case `boolean`:
              var r = t.toLowerCase().slice(0, 5);
              if (r !== `data-` && r !== `aria-`) {
                e.removeAttribute(t);
                return;
              }
          }
          e.setAttribute(t, `` + n);
        }
    }
    function Bt(e, t, n) {
      if (n === null) e.removeAttribute(t);
      else {
        switch (typeof n) {
          case `undefined`:
          case `function`:
          case `symbol`:
          case `boolean`:
            e.removeAttribute(t);
            return;
        }
        e.setAttribute(t, `` + n);
      }
    }
    function Vt(e, t, n, r) {
      if (r === null) e.removeAttribute(n);
      else {
        switch (typeof r) {
          case `undefined`:
          case `function`:
          case `symbol`:
          case `boolean`:
            e.removeAttribute(n);
            return;
        }
        e.setAttributeNS(t, n, `` + r);
      }
    }
    function Ht(e) {
      switch (typeof e) {
        case `bigint`:
        case `boolean`:
        case `number`:
        case `string`:
        case `undefined`:
          return e;
        case `object`:
          return e;
        default:
          return ``;
      }
    }
    function Ut(e) {
      var t = e.type;
      return (
        (e = e.nodeName) &&
        e.toLowerCase() === `input` &&
        (t === `checkbox` || t === `radio`)
      );
    }
    function Wt(e, t, n) {
      var r = Object.getOwnPropertyDescriptor(e.constructor.prototype, t);
      if (
        !e.hasOwnProperty(t) &&
        r !== void 0 &&
        typeof r.get == `function` &&
        typeof r.set == `function`
      ) {
        var i = r.get,
          a = r.set;
        return (
          Object.defineProperty(e, t, {
            configurable: !0,
            get: function () {
              return i.call(this);
            },
            set: function (e) {
              ((n = `` + e), a.call(this, e));
            },
          }),
          Object.defineProperty(e, t, { enumerable: r.enumerable }),
          {
            getValue: function () {
              return n;
            },
            setValue: function (e) {
              n = `` + e;
            },
            stopTracking: function () {
              ((e._valueTracker = null), delete e[t]);
            },
          }
        );
      }
    }
    function Gt(e) {
      if (!e._valueTracker) {
        var t = Ut(e) ? `checked` : `value`;
        e._valueTracker = Wt(e, t, `` + e[t]);
      }
    }
    function Kt(e) {
      if (!e) return !1;
      var t = e._valueTracker;
      if (!t) return !0;
      var n = t.getValue(),
        r = ``;
      return (
        e && (r = Ut(e) ? (e.checked ? `true` : `false`) : e.value),
        (e = r),
        e === n ? !1 : (t.setValue(e), !0)
      );
    }
    function qt(e) {
      if (((e ||= typeof document < `u` ? document : void 0), e === void 0))
        return null;
      try {
        return e.activeElement || e.body;
      } catch {
        return e.body;
      }
    }
    var Jt = /[\n"\\]/g;
    function Yt(e) {
      return e.replace(Jt, function (e) {
        return `\\` + e.charCodeAt(0).toString(16) + ` `;
      });
    }
    function Xt(e, t, n, r, i, a, o, s) {
      ((e.name = ``),
        o != null &&
        typeof o != `function` &&
        typeof o != `symbol` &&
        typeof o != `boolean`
          ? (e.type = o)
          : e.removeAttribute(`type`),
        t == null
          ? (o !== `submit` && o !== `reset`) || e.removeAttribute(`value`)
          : o === `number`
            ? ((t === 0 && e.value === ``) || e.value != t) &&
              (e.value = `` + Ht(t))
            : e.value !== `` + Ht(t) && (e.value = `` + Ht(t)),
        t == null
          ? n == null
            ? r != null && e.removeAttribute(`value`)
            : Qt(e, o, Ht(n))
          : Qt(e, o, Ht(t)),
        i == null && a != null && (e.defaultChecked = !!a),
        i != null &&
          (e.checked = i && typeof i != `function` && typeof i != `symbol`),
        s != null &&
        typeof s != `function` &&
        typeof s != `symbol` &&
        typeof s != `boolean`
          ? (e.name = `` + Ht(s))
          : e.removeAttribute(`name`));
    }
    function Zt(e, t, n, r, i, a, o, s) {
      if (
        (a != null &&
          typeof a != `function` &&
          typeof a != `symbol` &&
          typeof a != `boolean` &&
          (e.type = a),
        t != null || n != null)
      ) {
        if (!((a !== `submit` && a !== `reset`) || t != null)) {
          Gt(e);
          return;
        }
        ((n = n == null ? `` : `` + Ht(n)),
          (t = t == null ? n : `` + Ht(t)),
          s || t === e.value || (e.value = t),
          (e.defaultValue = t));
      }
      ((r ??= i),
        (r = typeof r != `function` && typeof r != `symbol` && !!r),
        (e.checked = s ? e.checked : !!r),
        (e.defaultChecked = !!r),
        o != null &&
          typeof o != `function` &&
          typeof o != `symbol` &&
          typeof o != `boolean` &&
          (e.name = o),
        Gt(e));
    }
    function Qt(e, t, n) {
      (t === `number` && qt(e.ownerDocument) === e) ||
        e.defaultValue === `` + n ||
        (e.defaultValue = `` + n);
    }
    function $t(e, t, n, r) {
      if (((e = e.options), t)) {
        t = {};
        for (var i = 0; i < n.length; i++) t[`$` + n[i]] = !0;
        for (n = 0; n < e.length; n++)
          ((i = t.hasOwnProperty(`$` + e[n].value)),
            e[n].selected !== i && (e[n].selected = i),
            i && r && (e[n].defaultSelected = !0));
      } else {
        for (n = `` + Ht(n), t = null, i = 0; i < e.length; i++) {
          if (e[i].value === n) {
            ((e[i].selected = !0), r && (e[i].defaultSelected = !0));
            return;
          }
          t !== null || e[i].disabled || (t = e[i]);
        }
        t !== null && (t.selected = !0);
      }
    }
    function en(e, t, n) {
      if (
        t != null &&
        ((t = `` + Ht(t)), t !== e.value && (e.value = t), n == null)
      ) {
        e.defaultValue !== t && (e.defaultValue = t);
        return;
      }
      e.defaultValue = n == null ? `` : `` + Ht(n);
    }
    function tn(e, t, n, r) {
      if (t == null) {
        if (r != null) {
          if (n != null) throw Error(a(92));
          if (ce(r)) {
            if (1 < r.length) throw Error(a(93));
            r = r[0];
          }
          n = r;
        }
        ((n ??= ``), (t = n));
      }
      ((n = Ht(t)),
        (e.defaultValue = n),
        (r = e.textContent),
        r === n && r !== `` && r !== null && (e.value = r),
        Gt(e));
    }
    function nn(e, t) {
      if (t) {
        var n = e.firstChild;
        if (n && n === e.lastChild && n.nodeType === 3) {
          n.nodeValue = t;
          return;
        }
      }
      e.textContent = t;
    }
    var rn = new Set(
      `animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp`.split(
        ` `,
      ),
    );
    function an(e, t, n) {
      var r = t.indexOf(`--`) === 0;
      n == null || typeof n == `boolean` || n === ``
        ? r
          ? e.setProperty(t, ``)
          : t === `float`
            ? (e.cssFloat = ``)
            : (e[t] = ``)
        : r
          ? e.setProperty(t, n)
          : typeof n != `number` || n === 0 || rn.has(t)
            ? t === `float`
              ? (e.cssFloat = n)
              : (e[t] = (`` + n).trim())
            : (e[t] = n + `px`);
    }
    function on(e, t, n) {
      if (t != null && typeof t != `object`) throw Error(a(62));
      if (((e = e.style), n != null)) {
        for (var r in n)
          !n.hasOwnProperty(r) ||
            (t != null && t.hasOwnProperty(r)) ||
            (r.indexOf(`--`) === 0
              ? e.setProperty(r, ``)
              : r === `float`
                ? (e.cssFloat = ``)
                : (e[r] = ``));
        for (var i in t)
          ((r = t[i]), t.hasOwnProperty(i) && n[i] !== r && an(e, i, r));
      } else for (var o in t) t.hasOwnProperty(o) && an(e, o, t[o]);
    }
    function sn(e) {
      if (e.indexOf(`-`) === -1) return !1;
      switch (e) {
        case `annotation-xml`:
        case `color-profile`:
        case `font-face`:
        case `font-face-src`:
        case `font-face-uri`:
        case `font-face-format`:
        case `font-face-name`:
        case `missing-glyph`:
          return !1;
        default:
          return !0;
      }
    }
    var cn = new Map([
        [`acceptCharset`, `accept-charset`],
        [`htmlFor`, `for`],
        [`httpEquiv`, `http-equiv`],
        [`crossOrigin`, `crossorigin`],
        [`accentHeight`, `accent-height`],
        [`alignmentBaseline`, `alignment-baseline`],
        [`arabicForm`, `arabic-form`],
        [`baselineShift`, `baseline-shift`],
        [`capHeight`, `cap-height`],
        [`clipPath`, `clip-path`],
        [`clipRule`, `clip-rule`],
        [`colorInterpolation`, `color-interpolation`],
        [`colorInterpolationFilters`, `color-interpolation-filters`],
        [`colorProfile`, `color-profile`],
        [`colorRendering`, `color-rendering`],
        [`dominantBaseline`, `dominant-baseline`],
        [`enableBackground`, `enable-background`],
        [`fillOpacity`, `fill-opacity`],
        [`fillRule`, `fill-rule`],
        [`floodColor`, `flood-color`],
        [`floodOpacity`, `flood-opacity`],
        [`fontFamily`, `font-family`],
        [`fontSize`, `font-size`],
        [`fontSizeAdjust`, `font-size-adjust`],
        [`fontStretch`, `font-stretch`],
        [`fontStyle`, `font-style`],
        [`fontVariant`, `font-variant`],
        [`fontWeight`, `font-weight`],
        [`glyphName`, `glyph-name`],
        [`glyphOrientationHorizontal`, `glyph-orientation-horizontal`],
        [`glyphOrientationVertical`, `glyph-orientation-vertical`],
        [`horizAdvX`, `horiz-adv-x`],
        [`horizOriginX`, `horiz-origin-x`],
        [`imageRendering`, `image-rendering`],
        [`letterSpacing`, `letter-spacing`],
        [`lightingColor`, `lighting-color`],
        [`markerEnd`, `marker-end`],
        [`markerMid`, `marker-mid`],
        [`markerStart`, `marker-start`],
        [`overlinePosition`, `overline-position`],
        [`overlineThickness`, `overline-thickness`],
        [`paintOrder`, `paint-order`],
        [`panose-1`, `panose-1`],
        [`pointerEvents`, `pointer-events`],
        [`renderingIntent`, `rendering-intent`],
        [`shapeRendering`, `shape-rendering`],
        [`stopColor`, `stop-color`],
        [`stopOpacity`, `stop-opacity`],
        [`strikethroughPosition`, `strikethrough-position`],
        [`strikethroughThickness`, `strikethrough-thickness`],
        [`strokeDasharray`, `stroke-dasharray`],
        [`strokeDashoffset`, `stroke-dashoffset`],
        [`strokeLinecap`, `stroke-linecap`],
        [`strokeLinejoin`, `stroke-linejoin`],
        [`strokeMiterlimit`, `stroke-miterlimit`],
        [`strokeOpacity`, `stroke-opacity`],
        [`strokeWidth`, `stroke-width`],
        [`textAnchor`, `text-anchor`],
        [`textDecoration`, `text-decoration`],
        [`textRendering`, `text-rendering`],
        [`transformOrigin`, `transform-origin`],
        [`underlinePosition`, `underline-position`],
        [`underlineThickness`, `underline-thickness`],
        [`unicodeBidi`, `unicode-bidi`],
        [`unicodeRange`, `unicode-range`],
        [`unitsPerEm`, `units-per-em`],
        [`vAlphabetic`, `v-alphabetic`],
        [`vHanging`, `v-hanging`],
        [`vIdeographic`, `v-ideographic`],
        [`vMathematical`, `v-mathematical`],
        [`vectorEffect`, `vector-effect`],
        [`vertAdvY`, `vert-adv-y`],
        [`vertOriginX`, `vert-origin-x`],
        [`vertOriginY`, `vert-origin-y`],
        [`wordSpacing`, `word-spacing`],
        [`writingMode`, `writing-mode`],
        [`xmlnsXlink`, `xmlns:xlink`],
        [`xHeight`, `x-height`],
      ]),
      ln =
        /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
    function un(e) {
      return ln.test(`` + e)
        ? `javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')`
        : e;
    }
    function dn() {}
    var fn = null;
    function pn(e) {
      return (
        (e = e.target || e.srcElement || window),
        e.correspondingUseElement && (e = e.correspondingUseElement),
        e.nodeType === 3 ? e.parentNode : e
      );
    }
    var mn = null,
      hn = null;
    function gn(e) {
      var t = Dt(e);
      if (t && (e = t.stateNode)) {
        var n = e[vt] || null;
        a: switch (((e = t.stateNode), t.type)) {
          case `input`:
            if (
              (Xt(
                e,
                n.value,
                n.defaultValue,
                n.defaultValue,
                n.checked,
                n.defaultChecked,
                n.type,
                n.name,
              ),
              (t = n.name),
              n.type === `radio` && t != null)
            ) {
              for (n = e; n.parentNode;) n = n.parentNode;
              for (
                n = n.querySelectorAll(
                  `input[name="` + Yt(`` + t) + `"][type="radio"]`,
                ),
                  t = 0;
                t < n.length;
                t++
              ) {
                var r = n[t];
                if (r !== e && r.form === e.form) {
                  var i = r[vt] || null;
                  if (!i) throw Error(a(90));
                  Xt(
                    r,
                    i.value,
                    i.defaultValue,
                    i.defaultValue,
                    i.checked,
                    i.defaultChecked,
                    i.type,
                    i.name,
                  );
                }
              }
              for (t = 0; t < n.length; t++)
                ((r = n[t]), r.form === e.form && Kt(r));
            }
            break a;
          case `textarea`:
            en(e, n.value, n.defaultValue);
            break a;
          case `select`:
            ((t = n.value), t != null && $t(e, !!n.multiple, t, !1));
        }
      }
    }
    var _n = !1;
    function vn(e, t, n) {
      if (_n) return e(t, n);
      _n = !0;
      try {
        return e(t);
      } finally {
        if (
          ((_n = !1),
          (mn !== null || hn !== null) &&
            (Au(), mn && ((t = mn), (e = hn), (hn = mn = null), gn(t), e)))
        )
          for (t = 0; t < e.length; t++) gn(e[t]);
      }
    }
    function yn(e, t) {
      var n = e.stateNode;
      if (n === null) return null;
      var r = n[vt] || null;
      if (r === null) return null;
      n = r[t];
      a: switch (t) {
        case `onClick`:
        case `onClickCapture`:
        case `onDoubleClick`:
        case `onDoubleClickCapture`:
        case `onMouseDown`:
        case `onMouseDownCapture`:
        case `onMouseMove`:
        case `onMouseMoveCapture`:
        case `onMouseUp`:
        case `onMouseUpCapture`:
        case `onMouseEnter`:
          ((r = !r.disabled) ||
            ((e = e.type),
            (r = !(
              e === `button` ||
              e === `input` ||
              e === `select` ||
              e === `textarea`
            ))),
            (e = !r));
          break a;
        default:
          e = !1;
      }
      if (e) return null;
      if (n && typeof n != `function`) throw Error(a(231, t, typeof n));
      return n;
    }
    var bn = !(
        typeof window > `u` ||
        window.document === void 0 ||
        window.document.createElement === void 0
      ),
      xn = !1;
    if (bn)
      try {
        var Sn = {};
        (Object.defineProperty(Sn, "passive", {
          get: function () {
            xn = !0;
          },
        }),
          window.addEventListener(`test`, Sn, Sn),
          window.removeEventListener(`test`, Sn, Sn));
      } catch {
        xn = !1;
      }
    var Cn = null,
      wn = null,
      Tn = null;
    function En() {
      if (Tn) return Tn;
      var e,
        t = wn,
        n = t.length,
        r,
        i = `value` in Cn ? Cn.value : Cn.textContent,
        a = i.length;
      for (e = 0; e < n && t[e] === i[e]; e++);
      var o = n - e;
      for (r = 1; r <= o && t[n - r] === i[a - r]; r++);
      return (Tn = i.slice(e, 1 < r ? 1 - r : void 0));
    }
    function Dn(e) {
      var t = e.keyCode;
      return (
        `charCode` in e
          ? ((e = e.charCode), e === 0 && t === 13 && (e = 13))
          : (e = t),
        e === 10 && (e = 13),
        32 <= e || e === 13 ? e : 0
      );
    }
    function On() {
      return !0;
    }
    function kn() {
      return !1;
    }
    function An(e) {
      function t(t, n, r, i, a) {
        for (var o in ((this._reactName = t),
        (this._targetInst = r),
        (this.type = n),
        (this.nativeEvent = i),
        (this.target = a),
        (this.currentTarget = null),
        e))
          e.hasOwnProperty(o) && ((t = e[o]), (this[o] = t ? t(i) : i[o]));
        return (
          (this.isDefaultPrevented = (
            i.defaultPrevented == null
              ? !1 === i.returnValue
              : i.defaultPrevented
          )
            ? On
            : kn),
          (this.isPropagationStopped = kn),
          this
        );
      }
      return (
        p(t.prototype, {
          preventDefault: function () {
            this.defaultPrevented = !0;
            var e = this.nativeEvent;
            e &&
              (e.preventDefault
                ? e.preventDefault()
                : typeof e.returnValue != `unknown` && (e.returnValue = !1),
              (this.isDefaultPrevented = On));
          },
          stopPropagation: function () {
            var e = this.nativeEvent;
            e &&
              (e.stopPropagation
                ? e.stopPropagation()
                : typeof e.cancelBubble != `unknown` && (e.cancelBubble = !0),
              (this.isPropagationStopped = On));
          },
          persist: function () {},
          isPersistent: On,
        }),
        t
      );
    }
    var jn = {
        eventPhase: 0,
        bubbles: 0,
        cancelable: 0,
        timeStamp: function (e) {
          return e.timeStamp || Date.now();
        },
        defaultPrevented: 0,
        isTrusted: 0,
      },
      Mn = An(jn),
      Nn = p({}, jn, { view: 0, detail: 0 }),
      Pn = An(Nn),
      Fn,
      In,
      Ln,
      Rn = p({}, Nn, {
        screenX: 0,
        screenY: 0,
        clientX: 0,
        clientY: 0,
        pageX: 0,
        pageY: 0,
        ctrlKey: 0,
        shiftKey: 0,
        altKey: 0,
        metaKey: 0,
        getModifierState: Yn,
        button: 0,
        buttons: 0,
        relatedTarget: function (e) {
          return e.relatedTarget === void 0
            ? e.fromElement === e.srcElement
              ? e.toElement
              : e.fromElement
            : e.relatedTarget;
        },
        movementX: function (e) {
          return `movementX` in e
            ? e.movementX
            : (e !== Ln &&
                (Ln && e.type === `mousemove`
                  ? ((Fn = e.screenX - Ln.screenX),
                    (In = e.screenY - Ln.screenY))
                  : (In = Fn = 0),
                (Ln = e)),
              Fn);
        },
        movementY: function (e) {
          return `movementY` in e ? e.movementY : In;
        },
      }),
      zn = An(Rn),
      Bn = An(p({}, Rn, { dataTransfer: 0 })),
      Vn = An(p({}, Nn, { relatedTarget: 0 })),
      Hn = An(
        p({}, jn, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }),
      ),
      Un = An(
        p({}, jn, {
          clipboardData: function (e) {
            return `clipboardData` in e
              ? e.clipboardData
              : window.clipboardData;
          },
        }),
      ),
      Wn = An(p({}, jn, { data: 0 })),
      Gn = {
        Esc: `Escape`,
        Spacebar: ` `,
        Left: `ArrowLeft`,
        Up: `ArrowUp`,
        Right: `ArrowRight`,
        Down: `ArrowDown`,
        Del: `Delete`,
        Win: `OS`,
        Menu: `ContextMenu`,
        Apps: `ContextMenu`,
        Scroll: `ScrollLock`,
        MozPrintableKey: `Unidentified`,
      },
      Kn = {
        8: `Backspace`,
        9: `Tab`,
        12: `Clear`,
        13: `Enter`,
        16: `Shift`,
        17: `Control`,
        18: `Alt`,
        19: `Pause`,
        20: `CapsLock`,
        27: `Escape`,
        32: ` `,
        33: `PageUp`,
        34: `PageDown`,
        35: `End`,
        36: `Home`,
        37: `ArrowLeft`,
        38: `ArrowUp`,
        39: `ArrowRight`,
        40: `ArrowDown`,
        45: `Insert`,
        46: `Delete`,
        112: `F1`,
        113: `F2`,
        114: `F3`,
        115: `F4`,
        116: `F5`,
        117: `F6`,
        118: `F7`,
        119: `F8`,
        120: `F9`,
        121: `F10`,
        122: `F11`,
        123: `F12`,
        144: `NumLock`,
        145: `ScrollLock`,
        224: `Meta`,
      },
      qn = {
        Alt: `altKey`,
        Control: `ctrlKey`,
        Meta: `metaKey`,
        Shift: `shiftKey`,
      };
    function Jn(e) {
      var t = this.nativeEvent;
      return t.getModifierState
        ? t.getModifierState(e)
        : (e = qn[e])
          ? !!t[e]
          : !1;
    }
    function Yn() {
      return Jn;
    }
    var Xn = An(
        p({}, Nn, {
          key: function (e) {
            if (e.key) {
              var t = Gn[e.key] || e.key;
              if (t !== `Unidentified`) return t;
            }
            return e.type === `keypress`
              ? ((e = Dn(e)), e === 13 ? `Enter` : String.fromCharCode(e))
              : e.type === `keydown` || e.type === `keyup`
                ? Kn[e.keyCode] || `Unidentified`
                : ``;
          },
          code: 0,
          location: 0,
          ctrlKey: 0,
          shiftKey: 0,
          altKey: 0,
          metaKey: 0,
          repeat: 0,
          locale: 0,
          getModifierState: Yn,
          charCode: function (e) {
            return e.type === `keypress` ? Dn(e) : 0;
          },
          keyCode: function (e) {
            return e.type === `keydown` || e.type === `keyup` ? e.keyCode : 0;
          },
          which: function (e) {
            return e.type === `keypress`
              ? Dn(e)
              : e.type === `keydown` || e.type === `keyup`
                ? e.keyCode
                : 0;
          },
        }),
      ),
      Zn = An(
        p({}, Rn, {
          pointerId: 0,
          width: 0,
          height: 0,
          pressure: 0,
          tangentialPressure: 0,
          tiltX: 0,
          tiltY: 0,
          twist: 0,
          pointerType: 0,
          isPrimary: 0,
        }),
      ),
      Qn = An(
        p({}, Nn, {
          touches: 0,
          targetTouches: 0,
          changedTouches: 0,
          altKey: 0,
          metaKey: 0,
          ctrlKey: 0,
          shiftKey: 0,
          getModifierState: Yn,
        }),
      ),
      $n = An(p({}, jn, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 })),
      er = An(
        p({}, Rn, {
          deltaX: function (e) {
            return `deltaX` in e
              ? e.deltaX
              : `wheelDeltaX` in e
                ? -e.wheelDeltaX
                : 0;
          },
          deltaY: function (e) {
            return `deltaY` in e
              ? e.deltaY
              : `wheelDeltaY` in e
                ? -e.wheelDeltaY
                : `wheelDelta` in e
                  ? -e.wheelDelta
                  : 0;
          },
          deltaZ: 0,
          deltaMode: 0,
        }),
      ),
      tr = An(p({}, jn, { newState: 0, oldState: 0 })),
      nr = [9, 13, 27, 32],
      rr = bn && `CompositionEvent` in window,
      ir = null;
    bn && `documentMode` in document && (ir = document.documentMode);
    var ar = bn && `TextEvent` in window && !ir,
      or = bn && (!rr || (ir && 8 < ir && 11 >= ir)),
      sr = ` `,
      cr = !1;
    function lr(e, t) {
      switch (e) {
        case `keyup`:
          return nr.indexOf(t.keyCode) !== -1;
        case `keydown`:
          return t.keyCode !== 229;
        case `keypress`:
        case `mousedown`:
        case `focusout`:
          return !0;
        default:
          return !1;
      }
    }
    function ur(e) {
      return (
        (e = e.detail),
        typeof e == `object` && `data` in e ? e.data : null
      );
    }
    var dr = !1;
    function fr(e, t) {
      switch (e) {
        case `compositionend`:
          return ur(t);
        case `keypress`:
          return t.which === 32 ? ((cr = !0), sr) : null;
        case `textInput`:
          return ((e = t.data), e === sr && cr ? null : e);
        default:
          return null;
      }
    }
    function pr(e, t) {
      if (dr)
        return e === `compositionend` || (!rr && lr(e, t))
          ? ((e = En()), (Tn = wn = Cn = null), (dr = !1), e)
          : null;
      switch (e) {
        case `paste`:
          return null;
        case `keypress`:
          if (
            !(t.ctrlKey || t.altKey || t.metaKey) ||
            (t.ctrlKey && t.altKey)
          ) {
            if (t.char && 1 < t.char.length) return t.char;
            if (t.which) return String.fromCharCode(t.which);
          }
          return null;
        case `compositionend`:
          return or && t.locale !== `ko` ? null : t.data;
        default:
          return null;
      }
    }
    var mr = {
      color: !0,
      date: !0,
      datetime: !0,
      "datetime-local": !0,
      email: !0,
      month: !0,
      number: !0,
      password: !0,
      range: !0,
      search: !0,
      tel: !0,
      text: !0,
      time: !0,
      url: !0,
      week: !0,
    };
    function hr(e) {
      var t = e && e.nodeName && e.nodeName.toLowerCase();
      return t === `input` ? !!mr[e.type] : t === `textarea`;
    }
    function gr(e, t, n, r) {
      (mn ? (hn ? hn.push(r) : (hn = [r])) : (mn = r),
        (t = Y(t, `onChange`)),
        0 < t.length &&
          ((n = new Mn(`onChange`, `change`, null, n, r)),
          e.push({ event: n, listeners: t })));
    }
    var O = null,
      _r = null;
    function vr(e) {
      Cd(e, 0);
    }
    function yr(e) {
      if (Kt(Ot(e))) return e;
    }
    function br(e, t) {
      if (e === `change`) return t;
    }
    var xr = !1;
    if (bn) {
      var Sr;
      if (bn) {
        var Cr = `oninput` in document;
        if (!Cr) {
          var wr = document.createElement(`div`);
          (wr.setAttribute(`oninput`, `return;`),
            (Cr = typeof wr.oninput == `function`));
        }
        Sr = Cr;
      } else Sr = !1;
      xr = Sr && (!document.documentMode || 9 < document.documentMode);
    }
    function Tr() {
      O && (O.detachEvent(`onpropertychange`, Er), (_r = O = null));
    }
    function Er(e) {
      if (e.propertyName === `value` && yr(_r)) {
        var t = [];
        (gr(t, _r, e, pn(e)), vn(vr, t));
      }
    }
    function Dr(e, t, n) {
      e === `focusin`
        ? (Tr(), (O = t), (_r = n), O.attachEvent(`onpropertychange`, Er))
        : e === `focusout` && Tr();
    }
    function Or(e) {
      if (e === `selectionchange` || e === `keyup` || e === `keydown`)
        return yr(_r);
    }
    function kr(e, t) {
      if (e === `click`) return yr(t);
    }
    function Ar(e, t) {
      if (e === `input` || e === `change`) return yr(t);
    }
    function jr(e, t) {
      return (e === t && (e !== 0 || 1 / e == 1 / t)) || (e !== e && t !== t);
    }
    var Mr = typeof Object.is == `function` ? Object.is : jr;
    function Nr(e, t) {
      if (Mr(e, t)) return !0;
      if (typeof e != `object` || !e || typeof t != `object` || !t) return !1;
      var n = Object.keys(e),
        r = Object.keys(t);
      if (n.length !== r.length) return !1;
      for (r = 0; r < n.length; r++) {
        var i = n[r];
        if (!je.call(t, i) || !Mr(e[i], t[i])) return !1;
      }
      return !0;
    }
    function Pr(e) {
      for (; e && e.firstChild;) e = e.firstChild;
      return e;
    }
    function Fr(e, t) {
      var n = Pr(e);
      e = 0;
      for (var r; n;) {
        if (n.nodeType === 3) {
          if (((r = e + n.textContent.length), e <= t && r >= t))
            return { node: n, offset: t - e };
          e = r;
        }
        a: {
          for (; n;) {
            if (n.nextSibling) {
              n = n.nextSibling;
              break a;
            }
            n = n.parentNode;
          }
          n = void 0;
        }
        n = Pr(n);
      }
    }
    function Ir(e, t) {
      return e && t
        ? e === t
          ? !0
          : e && e.nodeType === 3
            ? !1
            : t && t.nodeType === 3
              ? Ir(e, t.parentNode)
              : `contains` in e
                ? e.contains(t)
                : e.compareDocumentPosition
                  ? !!(e.compareDocumentPosition(t) & 16)
                  : !1
        : !1;
    }
    function Lr(e) {
      e =
        e != null &&
        e.ownerDocument != null &&
        e.ownerDocument.defaultView != null
          ? e.ownerDocument.defaultView
          : window;
      for (var t = qt(e.document); t instanceof e.HTMLIFrameElement;) {
        try {
          var n = typeof t.contentWindow.location.href == `string`;
        } catch {
          n = !1;
        }
        if (n) e = t.contentWindow;
        else break;
        t = qt(e.document);
      }
      return t;
    }
    function Rr(e) {
      var t = e && e.nodeName && e.nodeName.toLowerCase();
      return (
        t &&
        ((t === `input` &&
          (e.type === `text` ||
            e.type === `search` ||
            e.type === `tel` ||
            e.type === `url` ||
            e.type === `password`)) ||
          t === `textarea` ||
          e.contentEditable === `true`)
      );
    }
    var zr = bn && `documentMode` in document && 11 >= document.documentMode,
      Br = null,
      Vr = null,
      Hr = null,
      Ur = !1;
    function Wr(e, t, n) {
      var r =
        n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
      Ur ||
        Br == null ||
        Br !== qt(r) ||
        ((r = Br),
        `selectionStart` in r && Rr(r)
          ? (r = { start: r.selectionStart, end: r.selectionEnd })
          : ((r = (
              (r.ownerDocument && r.ownerDocument.defaultView) ||
              window
            ).getSelection()),
            (r = {
              anchorNode: r.anchorNode,
              anchorOffset: r.anchorOffset,
              focusNode: r.focusNode,
              focusOffset: r.focusOffset,
            })),
        (Hr && Nr(Hr, r)) ||
          ((Hr = r),
          (r = Y(Vr, `onSelect`)),
          0 < r.length &&
            ((t = new Mn(`onSelect`, `select`, null, t, n)),
            e.push({ event: t, listeners: r }),
            (t.target = Br))));
    }
    function Gr(e, t) {
      var n = {};
      return (
        (n[e.toLowerCase()] = t.toLowerCase()),
        (n[`Webkit` + e] = `webkit` + t),
        (n[`Moz` + e] = `moz` + t),
        n
      );
    }
    var Kr = {
        animationend: Gr(`Animation`, `AnimationEnd`),
        animationiteration: Gr(`Animation`, `AnimationIteration`),
        animationstart: Gr(`Animation`, `AnimationStart`),
        transitionrun: Gr(`Transition`, `TransitionRun`),
        transitionstart: Gr(`Transition`, `TransitionStart`),
        transitioncancel: Gr(`Transition`, `TransitionCancel`),
        transitionend: Gr(`Transition`, `TransitionEnd`),
      },
      qr = {},
      Jr = {};
    bn &&
      ((Jr = document.createElement(`div`).style),
      `AnimationEvent` in window ||
        (delete Kr.animationend.animation,
        delete Kr.animationiteration.animation,
        delete Kr.animationstart.animation),
      `TransitionEvent` in window || delete Kr.transitionend.transition);
    function Yr(e) {
      if (qr[e]) return qr[e];
      if (!Kr[e]) return e;
      var t = Kr[e],
        n;
      for (n in t) if (t.hasOwnProperty(n) && n in Jr) return (qr[e] = t[n]);
      return e;
    }
    var Xr = Yr(`animationend`),
      Zr = Yr(`animationiteration`),
      Qr = Yr(`animationstart`),
      $r = Yr(`transitionrun`),
      ei = Yr(`transitionstart`),
      ti = Yr(`transitioncancel`),
      ni = Yr(`transitionend`),
      ri = new Map(),
      ii =
        `abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel`.split(
          ` `,
        );
    ii.push(`scrollEnd`);
    function ai(e, t) {
      (ri.set(e, t), Nt(t, [e]));
    }
    var oi =
        typeof reportError == `function`
          ? reportError
          : function (e) {
              if (
                typeof window == `object` &&
                typeof window.ErrorEvent == `function`
              ) {
                var t = new window.ErrorEvent(`error`, {
                  bubbles: !0,
                  cancelable: !0,
                  message:
                    typeof e == `object` && e && typeof e.message == `string`
                      ? String(e.message)
                      : String(e),
                  error: e,
                });
                if (!window.dispatchEvent(t)) return;
              } else if (
                typeof process == `object` &&
                typeof process.emit == `function`
              ) {
                process.emit(`uncaughtException`, e);
                return;
              }
              console.error(e);
            },
      si = [],
      ci = 0,
      li = 0;
    function ui() {
      for (var e = ci, t = (li = ci = 0); t < e;) {
        var n = si[t];
        si[t++] = null;
        var r = si[t];
        si[t++] = null;
        var i = si[t];
        si[t++] = null;
        var a = si[t];
        if (((si[t++] = null), r !== null && i !== null)) {
          var o = r.pending;
          (o === null ? (i.next = i) : ((i.next = o.next), (o.next = i)),
            (r.pending = i));
        }
        a !== 0 && mi(n, i, a);
      }
    }
    function di(e, t, n, r) {
      ((si[ci++] = e),
        (si[ci++] = t),
        (si[ci++] = n),
        (si[ci++] = r),
        (li |= r),
        (e.lanes |= r),
        (e = e.alternate),
        e !== null && (e.lanes |= r));
    }
    function fi(e, t, n, r) {
      return (di(e, t, n, r), hi(e));
    }
    function pi(e, t) {
      return (di(e, null, null, t), hi(e));
    }
    function mi(e, t, n) {
      e.lanes |= n;
      var r = e.alternate;
      r !== null && (r.lanes |= n);
      for (var i = !1, a = e.return; a !== null;)
        ((a.childLanes |= n),
          (r = a.alternate),
          r !== null && (r.childLanes |= n),
          a.tag === 22 &&
            ((e = a.stateNode), e === null || e._visibility & 1 || (i = !0)),
          (e = a),
          (a = a.return));
      return e.tag === 3
        ? ((a = e.stateNode),
          i &&
            t !== null &&
            ((i = 31 - Je(n)),
            (e = a.hiddenUpdates),
            (r = e[i]),
            r === null ? (e[i] = [t]) : r.push(t),
            (t.lane = n | 536870912)),
          a)
        : null;
    }
    function hi(e) {
      if (50 < xu) throw ((xu = 0), (Su = null), Error(a(185)));
      for (var t = e.return; t !== null;) ((e = t), (t = e.return));
      return e.tag === 3 ? e.stateNode : null;
    }
    var gi = {};
    function _i(e, t, n, r) {
      ((this.tag = e),
        (this.key = n),
        (this.sibling =
          this.child =
          this.return =
          this.stateNode =
          this.type =
          this.elementType =
            null),
        (this.index = 0),
        (this.refCleanup = this.ref = null),
        (this.pendingProps = t),
        (this.dependencies =
          this.memoizedState =
          this.updateQueue =
          this.memoizedProps =
            null),
        (this.mode = r),
        (this.subtreeFlags = this.flags = 0),
        (this.deletions = null),
        (this.childLanes = this.lanes = 0),
        (this.alternate = null));
    }
    function vi(e, t, n, r) {
      return new _i(e, t, n, r);
    }
    function yi(e) {
      return ((e = e.prototype), !(!e || !e.isReactComponent));
    }
    function bi(e, t) {
      var n = e.alternate;
      return (
        n === null
          ? ((n = vi(e.tag, t, e.key, e.mode)),
            (n.elementType = e.elementType),
            (n.type = e.type),
            (n.stateNode = e.stateNode),
            (n.alternate = e),
            (e.alternate = n))
          : ((n.pendingProps = t),
            (n.type = e.type),
            (n.flags = 0),
            (n.subtreeFlags = 0),
            (n.deletions = null)),
        (n.flags = e.flags & 65011712),
        (n.childLanes = e.childLanes),
        (n.lanes = e.lanes),
        (n.child = e.child),
        (n.memoizedProps = e.memoizedProps),
        (n.memoizedState = e.memoizedState),
        (n.updateQueue = e.updateQueue),
        (t = e.dependencies),
        (n.dependencies =
          t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }),
        (n.sibling = e.sibling),
        (n.index = e.index),
        (n.ref = e.ref),
        (n.refCleanup = e.refCleanup),
        n
      );
    }
    function xi(e, t) {
      e.flags &= 65011714;
      var n = e.alternate;
      return (
        n === null
          ? ((e.childLanes = 0),
            (e.lanes = t),
            (e.child = null),
            (e.subtreeFlags = 0),
            (e.memoizedProps = null),
            (e.memoizedState = null),
            (e.updateQueue = null),
            (e.dependencies = null),
            (e.stateNode = null))
          : ((e.childLanes = n.childLanes),
            (e.lanes = n.lanes),
            (e.child = n.child),
            (e.subtreeFlags = 0),
            (e.deletions = null),
            (e.memoizedProps = n.memoizedProps),
            (e.memoizedState = n.memoizedState),
            (e.updateQueue = n.updateQueue),
            (e.type = n.type),
            (t = n.dependencies),
            (e.dependencies =
              t === null
                ? null
                : { lanes: t.lanes, firstContext: t.firstContext })),
        e
      );
    }
    function Si(e, t, n, r, i, o) {
      var s = 0;
      if (((r = e), typeof e == `function`)) yi(e) && (s = 1);
      else if (typeof e == `string`)
        s = Uf(e, n, me.current)
          ? 26
          : e === `html` || e === `head` || e === `body`
            ? 27
            : 5;
      else
        a: switch (e) {
          case ne:
            return (
              (e = vi(31, n, t, i)),
              (e.elementType = ne),
              (e.lanes = o),
              e
            );
          case _:
            return Ci(n.children, i, o, t);
          case v:
            ((s = 8), (i |= 24));
            break;
          case y:
            return (
              (e = vi(12, n, t, i | 2)),
              (e.elementType = y),
              (e.lanes = o),
              e
            );
          case C:
            return (
              (e = vi(13, n, t, i)),
              (e.elementType = C),
              (e.lanes = o),
              e
            );
          case ee:
            return (
              (e = vi(19, n, t, i)),
              (e.elementType = ee),
              (e.lanes = o),
              e
            );
          default:
            if (typeof e == `object` && e)
              switch (e.$$typeof) {
                case x:
                  s = 10;
                  break a;
                case b:
                  s = 9;
                  break a;
                case S:
                  s = 11;
                  break a;
                case te:
                  s = 14;
                  break a;
                case w:
                  ((s = 16), (r = null));
                  break a;
              }
            ((s = 29),
              (n = Error(a(130, e === null ? `null` : typeof e, ``))),
              (r = null));
        }
      return (
        (t = vi(s, n, t, i)),
        (t.elementType = e),
        (t.type = r),
        (t.lanes = o),
        t
      );
    }
    function Ci(e, t, n, r) {
      return ((e = vi(7, e, r, t)), (e.lanes = n), e);
    }
    function wi(e, t, n) {
      return ((e = vi(6, e, null, t)), (e.lanes = n), e);
    }
    function Ti(e) {
      var t = vi(18, null, null, 0);
      return ((t.stateNode = e), t);
    }
    function Ei(e, t, n) {
      return (
        (t = vi(4, e.children === null ? [] : e.children, e.key, t)),
        (t.lanes = n),
        (t.stateNode = {
          containerInfo: e.containerInfo,
          pendingChildren: null,
          implementation: e.implementation,
        }),
        t
      );
    }
    var Di = new WeakMap();
    function Oi(e, t) {
      if (typeof e == `object` && e) {
        var n = Di.get(e);
        return n === void 0
          ? ((t = { value: e, source: t, stack: Ae(t) }), Di.set(e, t), t)
          : n;
      }
      return { value: e, source: t, stack: Ae(t) };
    }
    var ki = [],
      Ai = 0,
      ji = null,
      Mi = 0,
      Ni = [],
      Pi = 0,
      Fi = null,
      Ii = 1,
      Li = ``;
    function Ri(e, t) {
      ((ki[Ai++] = Mi), (ki[Ai++] = ji), (ji = e), (Mi = t));
    }
    function zi(e, t, n) {
      ((Ni[Pi++] = Ii), (Ni[Pi++] = Li), (Ni[Pi++] = Fi), (Fi = e));
      var r = Ii;
      e = Li;
      var i = 32 - Je(r) - 1;
      ((r &= ~(1 << i)), (n += 1));
      var a = 32 - Je(t) + i;
      if (30 < a) {
        var o = i - (i % 5);
        ((a = (r & ((1 << o) - 1)).toString(32)),
          (r >>= o),
          (i -= o),
          (Ii = (1 << (32 - Je(t) + i)) | (n << i) | r),
          (Li = a + e));
      } else ((Ii = (1 << a) | (n << i) | r), (Li = e));
    }
    function Bi(e) {
      e.return !== null && (Ri(e, 1), zi(e, 1, 0));
    }
    function Vi(e) {
      for (; e === ji;)
        ((ji = ki[--Ai]), (ki[Ai] = null), (Mi = ki[--Ai]), (ki[Ai] = null));
      for (; e === Fi;)
        ((Fi = Ni[--Pi]),
          (Ni[Pi] = null),
          (Li = Ni[--Pi]),
          (Ni[Pi] = null),
          (Ii = Ni[--Pi]),
          (Ni[Pi] = null));
    }
    function Hi(e, t) {
      ((Ni[Pi++] = Ii),
        (Ni[Pi++] = Li),
        (Ni[Pi++] = Fi),
        (Ii = t.id),
        (Li = t.overflow),
        (Fi = e));
    }
    var Ui = null,
      Wi = null,
      k = !1,
      Gi = null,
      Ki = !1,
      qi = Error(a(519));
    function Ji(e) {
      throw (
        $i(
          Oi(
            Error(
              a(
                418,
                1 < arguments.length && arguments[1] !== void 0 && arguments[1]
                  ? `text`
                  : `HTML`,
                ``,
              ),
            ),
            e,
          ),
        ),
        qi
      );
    }
    function A(e) {
      var t = e.stateNode,
        n = e.type,
        r = e.memoizedProps;
      switch (((t[_t] = e), (t[vt] = r), n)) {
        case `dialog`:
          (J(`cancel`, t), J(`close`, t));
          break;
        case `iframe`:
        case `object`:
        case `embed`:
          J(`load`, t);
          break;
        case `video`:
        case `audio`:
          for (n = 0; n < Sd.length; n++) J(Sd[n], t);
          break;
        case `source`:
          J(`error`, t);
          break;
        case `img`:
        case `image`:
        case `link`:
          (J(`error`, t), J(`load`, t));
          break;
        case `details`:
          J(`toggle`, t);
          break;
        case `input`:
          (J(`invalid`, t),
            Zt(
              t,
              r.value,
              r.defaultValue,
              r.checked,
              r.defaultChecked,
              r.type,
              r.name,
              !0,
            ));
          break;
        case `select`:
          J(`invalid`, t);
          break;
        case `textarea`:
          (J(`invalid`, t), tn(t, r.value, r.defaultValue, r.children));
      }
      ((n = r.children),
        (typeof n != `string` &&
          typeof n != `number` &&
          typeof n != `bigint`) ||
        t.textContent === `` + n ||
        !0 === r.suppressHydrationWarning ||
        Nd(t.textContent, n)
          ? (r.popover != null && (J(`beforetoggle`, t), J(`toggle`, t)),
            r.onScroll != null && J(`scroll`, t),
            r.onScrollEnd != null && J(`scrollend`, t),
            r.onClick != null && (t.onclick = dn),
            (t = !0))
          : (t = !1),
        t || Ji(e, !0));
    }
    function Yi(e) {
      for (Ui = e.return; Ui;)
        switch (Ui.tag) {
          case 5:
          case 31:
          case 13:
            Ki = !1;
            return;
          case 27:
          case 3:
            Ki = !0;
            return;
          default:
            Ui = Ui.return;
        }
    }
    function Xi(e) {
      if (e !== Ui) return !1;
      if (!k) return (Yi(e), (k = !0), !1);
      var t = e.tag,
        n;
      if (
        ((n = t !== 3 && t !== 27) &&
          ((n = t === 5) &&
            ((n = e.type),
            (n =
              !(n !== `form` && n !== `button`) ||
              Wd(e.type, e.memoizedProps))),
          (n = !n)),
        n && Wi && Ji(e),
        Yi(e),
        t === 13)
      ) {
        if (((e = e.memoizedState), (e = e === null ? null : e.dehydrated), !e))
          throw Error(a(317));
        Wi = df(e);
      } else if (t === 31) {
        if (((e = e.memoizedState), (e = e === null ? null : e.dehydrated), !e))
          throw Error(a(317));
        Wi = df(e);
      } else
        t === 27
          ? ((t = Wi),
            Qd(e.type) ? ((e = uf), (uf = null), (Wi = e)) : (Wi = t))
          : (Wi = Ui ? lf(e.stateNode.nextSibling) : null);
      return !0;
    }
    function Zi() {
      ((Wi = Ui = null), (k = !1));
    }
    function Qi() {
      var e = Gi;
      return (
        e !== null &&
          (su === null ? (su = e) : su.push.apply(su, e), (Gi = null)),
        e
      );
    }
    function $i(e) {
      Gi === null ? (Gi = [e]) : Gi.push(e);
    }
    var ea = fe(null),
      ta = null,
      na = null;
    function ra(e, t, n) {
      (D(ea, t._currentValue), (t._currentValue = n));
    }
    function ia(e) {
      ((e._currentValue = ea.current), pe(ea));
    }
    function aa(e, t, n) {
      for (; e !== null;) {
        var r = e.alternate;
        if (
          ((e.childLanes & t) === t
            ? r !== null && (r.childLanes & t) !== t && (r.childLanes |= t)
            : ((e.childLanes |= t), r !== null && (r.childLanes |= t)),
          e === n)
        )
          break;
        e = e.return;
      }
    }
    function oa(e, t, n, r) {
      var i = e.child;
      for (i !== null && (i.return = e); i !== null;) {
        var o = i.dependencies;
        if (o !== null) {
          var s = i.child;
          o = o.firstContext;
          a: for (; o !== null;) {
            var c = o;
            o = i;
            for (var l = 0; l < t.length; l++)
              if (c.context === t[l]) {
                ((o.lanes |= n),
                  (c = o.alternate),
                  c !== null && (c.lanes |= n),
                  aa(o.return, n, e),
                  r || (s = null));
                break a;
              }
            o = c.next;
          }
        } else if (i.tag === 18) {
          if (((s = i.return), s === null)) throw Error(a(341));
          ((s.lanes |= n),
            (o = s.alternate),
            o !== null && (o.lanes |= n),
            aa(s, n, e),
            (s = null));
        } else s = i.child;
        if (s !== null) s.return = i;
        else
          for (s = i; s !== null;) {
            if (s === e) {
              s = null;
              break;
            }
            if (((i = s.sibling), i !== null)) {
              ((i.return = s.return), (s = i));
              break;
            }
            s = s.return;
          }
        i = s;
      }
    }
    function sa(e, t, n, r) {
      e = null;
      for (var i = t, o = !1; i !== null;) {
        if (!o) {
          if (i.flags & 524288) o = !0;
          else if (i.flags & 262144) break;
        }
        if (i.tag === 10) {
          var s = i.alternate;
          if (s === null) throw Error(a(387));
          if (((s = s.memoizedProps), s !== null)) {
            var c = i.type;
            Mr(i.pendingProps.value, s.value) ||
              (e === null ? (e = [c]) : e.push(c));
          }
        } else if (i === _e.current) {
          if (((s = i.alternate), s === null)) throw Error(a(387));
          s.memoizedState.memoizedState !== i.memoizedState.memoizedState &&
            (e === null ? (e = [Qf]) : e.push(Qf));
        }
        i = i.return;
      }
      (e !== null && oa(t, e, n, r), (t.flags |= 262144));
    }
    function ca(e) {
      for (e = e.firstContext; e !== null;) {
        if (!Mr(e.context._currentValue, e.memoizedValue)) return !0;
        e = e.next;
      }
      return !1;
    }
    function la(e) {
      ((ta = e),
        (na = null),
        (e = e.dependencies),
        e !== null && (e.firstContext = null));
    }
    function ua(e) {
      return fa(ta, e);
    }
    function da(e, t) {
      return (ta === null && la(e), fa(e, t));
    }
    function fa(e, t) {
      var n = t._currentValue;
      if (((t = { context: t, memoizedValue: n, next: null }), na === null)) {
        if (e === null) throw Error(a(308));
        ((na = t),
          (e.dependencies = { lanes: 0, firstContext: t }),
          (e.flags |= 524288));
      } else na = na.next = t;
      return n;
    }
    var pa =
        typeof AbortController < `u`
          ? AbortController
          : function () {
              var e = [],
                t = (this.signal = {
                  aborted: !1,
                  addEventListener: function (t, n) {
                    e.push(n);
                  },
                });
              this.abort = function () {
                ((t.aborted = !0),
                  e.forEach(function (e) {
                    return e();
                  }));
              };
            },
      ma = t.unstable_scheduleCallback,
      ha = t.unstable_NormalPriority,
      ga = {
        $$typeof: x,
        Consumer: null,
        Provider: null,
        _currentValue: null,
        _currentValue2: null,
        _threadCount: 0,
      };
    function _a() {
      return { controller: new pa(), data: new Map(), refCount: 0 };
    }
    function va(e) {
      (e.refCount--,
        e.refCount === 0 &&
          ma(ha, function () {
            e.controller.abort();
          }));
    }
    var ya = null,
      ba = 0,
      xa = 0,
      Sa = null;
    function Ca(e, t) {
      if (ya === null) {
        var n = (ya = []);
        ((ba = 0),
          (xa = _d()),
          (Sa = {
            status: `pending`,
            value: void 0,
            then: function (e) {
              n.push(e);
            },
          }));
      }
      return (ba++, t.then(wa, wa), t);
    }
    function wa() {
      if (--ba === 0 && ya !== null) {
        Sa !== null && (Sa.status = `fulfilled`);
        var e = ya;
        ((ya = null), (xa = 0), (Sa = null));
        for (var t = 0; t < e.length; t++) (0, e[t])();
      }
    }
    function Ta(e, t) {
      var n = [],
        r = {
          status: `pending`,
          value: null,
          reason: null,
          then: function (e) {
            n.push(e);
          },
        };
      return (
        e.then(
          function () {
            ((r.status = `fulfilled`), (r.value = t));
            for (var e = 0; e < n.length; e++) (0, n[e])(t);
          },
          function (e) {
            for (r.status = `rejected`, r.reason = e, e = 0; e < n.length; e++)
              (0, n[e])(void 0);
          },
        ),
        r
      );
    }
    var Ea = T.S;
    T.S = function (e, t) {
      ((uu = Ie()),
        typeof t == `object` && t && typeof t.then == `function` && Ca(e, t),
        Ea !== null && Ea(e, t));
    };
    var Da = fe(null);
    function Oa() {
      var e = Da.current;
      return e === null ? Jl.pooledCache : e;
    }
    function ka(e, t) {
      t === null ? D(Da, Da.current) : D(Da, t.pool);
    }
    function Aa() {
      var e = Oa();
      return e === null ? null : { parent: ga._currentValue, pool: e };
    }
    var ja = Error(a(460)),
      Ma = Error(a(474)),
      Na = Error(a(542)),
      Pa = { then: function () {} };
    function Fa(e) {
      return ((e = e.status), e === `fulfilled` || e === `rejected`);
    }
    function Ia(e, t, n) {
      switch (
        ((n = e[n]),
        n === void 0 ? e.push(t) : n !== t && (t.then(dn, dn), (t = n)),
        t.status)
      ) {
        case `fulfilled`:
          return t.value;
        case `rejected`:
          throw ((e = t.reason), Ba(e), e);
        default:
          if (typeof t.status == `string`) t.then(dn, dn);
          else {
            if (((e = Jl), e !== null && 100 < e.shellSuspendCounter))
              throw Error(a(482));
            ((e = t),
              (e.status = `pending`),
              e.then(
                function (e) {
                  if (t.status === `pending`) {
                    var n = t;
                    ((n.status = `fulfilled`), (n.value = e));
                  }
                },
                function (e) {
                  if (t.status === `pending`) {
                    var n = t;
                    ((n.status = `rejected`), (n.reason = e));
                  }
                },
              ));
          }
          switch (t.status) {
            case `fulfilled`:
              return t.value;
            case `rejected`:
              throw ((e = t.reason), Ba(e), e);
          }
          throw ((Ra = t), ja);
      }
    }
    function La(e) {
      try {
        var t = e._init;
        return t(e._payload);
      } catch (e) {
        throw typeof e == `object` && e && typeof e.then == `function`
          ? ((Ra = e), ja)
          : e;
      }
    }
    var Ra = null;
    function za() {
      if (Ra === null) throw Error(a(459));
      var e = Ra;
      return ((Ra = null), e);
    }
    function Ba(e) {
      if (e === ja || e === Na) throw Error(a(483));
    }
    var Va = null,
      Ha = 0;
    function Ua(e) {
      var t = Ha;
      return ((Ha += 1), Va === null && (Va = []), Ia(Va, e, t));
    }
    function Wa(e, t) {
      ((t = t.props.ref), (e.ref = t === void 0 ? null : t));
    }
    function Ga(e, t) {
      throw t.$$typeof === m
        ? Error(a(525))
        : ((e = Object.prototype.toString.call(t)),
          Error(
            a(
              31,
              e === `[object Object]`
                ? `object with keys {` + Object.keys(t).join(`, `) + `}`
                : e,
            ),
          ));
    }
    function Ka(e) {
      function t(t, n) {
        if (e) {
          var r = t.deletions;
          r === null ? ((t.deletions = [n]), (t.flags |= 16)) : r.push(n);
        }
      }
      function n(n, r) {
        if (!e) return null;
        for (; r !== null;) (t(n, r), (r = r.sibling));
        return null;
      }
      function r(e) {
        for (var t = new Map(); e !== null;)
          (e.key === null ? t.set(e.index, e) : t.set(e.key, e),
            (e = e.sibling));
        return t;
      }
      function i(e, t) {
        return ((e = bi(e, t)), (e.index = 0), (e.sibling = null), e);
      }
      function o(t, n, r) {
        return (
          (t.index = r),
          e
            ? ((r = t.alternate),
              r === null
                ? ((t.flags |= 67108866), n)
                : ((r = r.index), r < n ? ((t.flags |= 67108866), n) : r))
            : ((t.flags |= 1048576), n)
        );
      }
      function s(t) {
        return (e && t.alternate === null && (t.flags |= 67108866), t);
      }
      function c(e, t, n, r) {
        return t === null || t.tag !== 6
          ? ((t = wi(n, e.mode, r)), (t.return = e), t)
          : ((t = i(t, n)), (t.return = e), t);
      }
      function l(e, t, n, r) {
        var a = n.type;
        return a === _
          ? d(e, t, n.props.children, r, n.key)
          : t !== null &&
              (t.elementType === a ||
                (typeof a == `object` &&
                  a &&
                  a.$$typeof === w &&
                  La(a) === t.type))
            ? ((t = i(t, n.props)), Wa(t, n), (t.return = e), t)
            : ((t = Si(n.type, n.key, n.props, null, e.mode, r)),
              Wa(t, n),
              (t.return = e),
              t);
      }
      function u(e, t, n, r) {
        return t === null ||
          t.tag !== 4 ||
          t.stateNode.containerInfo !== n.containerInfo ||
          t.stateNode.implementation !== n.implementation
          ? ((t = Ei(n, e.mode, r)), (t.return = e), t)
          : ((t = i(t, n.children || [])), (t.return = e), t);
      }
      function d(e, t, n, r, a) {
        return t === null || t.tag !== 7
          ? ((t = Ci(n, e.mode, r, a)), (t.return = e), t)
          : ((t = i(t, n)), (t.return = e), t);
      }
      function f(e, t, n) {
        if (
          (typeof t == `string` && t !== ``) ||
          typeof t == `number` ||
          typeof t == `bigint`
        )
          return ((t = wi(`` + t, e.mode, n)), (t.return = e), t);
        if (typeof t == `object` && t) {
          switch (t.$$typeof) {
            case h:
              return (
                (n = Si(t.type, t.key, t.props, null, e.mode, n)),
                Wa(n, t),
                (n.return = e),
                n
              );
            case g:
              return ((t = Ei(t, e.mode, n)), (t.return = e), t);
            case w:
              return ((t = La(t)), f(e, t, n));
          }
          if (ce(t) || ae(t))
            return ((t = Ci(t, e.mode, n, null)), (t.return = e), t);
          if (typeof t.then == `function`) return f(e, Ua(t), n);
          if (t.$$typeof === x) return f(e, da(e, t), n);
          Ga(e, t);
        }
        return null;
      }
      function p(e, t, n, r) {
        var i = t === null ? null : t.key;
        if (
          (typeof n == `string` && n !== ``) ||
          typeof n == `number` ||
          typeof n == `bigint`
        )
          return i === null ? c(e, t, `` + n, r) : null;
        if (typeof n == `object` && n) {
          switch (n.$$typeof) {
            case h:
              return n.key === i ? l(e, t, n, r) : null;
            case g:
              return n.key === i ? u(e, t, n, r) : null;
            case w:
              return ((n = La(n)), p(e, t, n, r));
          }
          if (ce(n) || ae(n)) return i === null ? d(e, t, n, r, null) : null;
          if (typeof n.then == `function`) return p(e, t, Ua(n), r);
          if (n.$$typeof === x) return p(e, t, da(e, n), r);
          Ga(e, n);
        }
        return null;
      }
      function m(e, t, n, r, i) {
        if (
          (typeof r == `string` && r !== ``) ||
          typeof r == `number` ||
          typeof r == `bigint`
        )
          return ((e = e.get(n) || null), c(t, e, `` + r, i));
        if (typeof r == `object` && r) {
          switch (r.$$typeof) {
            case h:
              return (
                (e = e.get(r.key === null ? n : r.key) || null),
                l(t, e, r, i)
              );
            case g:
              return (
                (e = e.get(r.key === null ? n : r.key) || null),
                u(t, e, r, i)
              );
            case w:
              return ((r = La(r)), m(e, t, n, r, i));
          }
          if (ce(r) || ae(r))
            return ((e = e.get(n) || null), d(t, e, r, i, null));
          if (typeof r.then == `function`) return m(e, t, n, Ua(r), i);
          if (r.$$typeof === x) return m(e, t, n, da(t, r), i);
          Ga(t, r);
        }
        return null;
      }
      function v(i, a, s, c) {
        for (
          var l = null, u = null, d = a, h = (a = 0), g = null;
          d !== null && h < s.length;
          h++
        ) {
          d.index > h ? ((g = d), (d = null)) : (g = d.sibling);
          var _ = p(i, d, s[h], c);
          if (_ === null) {
            d === null && (d = g);
            break;
          }
          (e && d && _.alternate === null && t(i, d),
            (a = o(_, a, h)),
            u === null ? (l = _) : (u.sibling = _),
            (u = _),
            (d = g));
        }
        if (h === s.length) return (n(i, d), k && Ri(i, h), l);
        if (d === null) {
          for (; h < s.length; h++)
            ((d = f(i, s[h], c)),
              d !== null &&
                ((a = o(d, a, h)),
                u === null ? (l = d) : (u.sibling = d),
                (u = d)));
          return (k && Ri(i, h), l);
        }
        for (d = r(d); h < s.length; h++)
          ((g = m(d, i, h, s[h], c)),
            g !== null &&
              (e &&
                g.alternate !== null &&
                d.delete(g.key === null ? h : g.key),
              (a = o(g, a, h)),
              u === null ? (l = g) : (u.sibling = g),
              (u = g)));
        return (
          e &&
            d.forEach(function (e) {
              return t(i, e);
            }),
          k && Ri(i, h),
          l
        );
      }
      function y(i, s, c, l) {
        if (c == null) throw Error(a(151));
        for (
          var u = null, d = null, h = s, g = (s = 0), _ = null, v = c.next();
          h !== null && !v.done;
          g++, v = c.next()
        ) {
          h.index > g ? ((_ = h), (h = null)) : (_ = h.sibling);
          var y = p(i, h, v.value, l);
          if (y === null) {
            h === null && (h = _);
            break;
          }
          (e && h && y.alternate === null && t(i, h),
            (s = o(y, s, g)),
            d === null ? (u = y) : (d.sibling = y),
            (d = y),
            (h = _));
        }
        if (v.done) return (n(i, h), k && Ri(i, g), u);
        if (h === null) {
          for (; !v.done; g++, v = c.next())
            ((v = f(i, v.value, l)),
              v !== null &&
                ((s = o(v, s, g)),
                d === null ? (u = v) : (d.sibling = v),
                (d = v)));
          return (k && Ri(i, g), u);
        }
        for (h = r(h); !v.done; g++, v = c.next())
          ((v = m(h, i, g, v.value, l)),
            v !== null &&
              (e &&
                v.alternate !== null &&
                h.delete(v.key === null ? g : v.key),
              (s = o(v, s, g)),
              d === null ? (u = v) : (d.sibling = v),
              (d = v)));
        return (
          e &&
            h.forEach(function (e) {
              return t(i, e);
            }),
          k && Ri(i, g),
          u
        );
      }
      function b(e, r, o, c) {
        if (
          (typeof o == `object` &&
            o &&
            o.type === _ &&
            o.key === null &&
            (o = o.props.children),
          typeof o == `object` && o)
        ) {
          switch (o.$$typeof) {
            case h:
              a: {
                for (var l = o.key; r !== null;) {
                  if (r.key === l) {
                    if (((l = o.type), l === _)) {
                      if (r.tag === 7) {
                        (n(e, r.sibling),
                          (c = i(r, o.props.children)),
                          (c.return = e),
                          (e = c));
                        break a;
                      }
                    } else if (
                      r.elementType === l ||
                      (typeof l == `object` &&
                        l &&
                        l.$$typeof === w &&
                        La(l) === r.type)
                    ) {
                      (n(e, r.sibling),
                        (c = i(r, o.props)),
                        Wa(c, o),
                        (c.return = e),
                        (e = c));
                      break a;
                    }
                    n(e, r);
                    break;
                  } else t(e, r);
                  r = r.sibling;
                }
                o.type === _
                  ? ((c = Ci(o.props.children, e.mode, c, o.key)),
                    (c.return = e),
                    (e = c))
                  : ((c = Si(o.type, o.key, o.props, null, e.mode, c)),
                    Wa(c, o),
                    (c.return = e),
                    (e = c));
              }
              return s(e);
            case g:
              a: {
                for (l = o.key; r !== null;) {
                  if (r.key === l)
                    if (
                      r.tag === 4 &&
                      r.stateNode.containerInfo === o.containerInfo &&
                      r.stateNode.implementation === o.implementation
                    ) {
                      (n(e, r.sibling),
                        (c = i(r, o.children || [])),
                        (c.return = e),
                        (e = c));
                      break a;
                    } else {
                      n(e, r);
                      break;
                    }
                  else t(e, r);
                  r = r.sibling;
                }
                ((c = Ei(o, e.mode, c)), (c.return = e), (e = c));
              }
              return s(e);
            case w:
              return ((o = La(o)), b(e, r, o, c));
          }
          if (ce(o)) return v(e, r, o, c);
          if (ae(o)) {
            if (((l = ae(o)), typeof l != `function`)) throw Error(a(150));
            return ((o = l.call(o)), y(e, r, o, c));
          }
          if (typeof o.then == `function`) return b(e, r, Ua(o), c);
          if (o.$$typeof === x) return b(e, r, da(e, o), c);
          Ga(e, o);
        }
        return (typeof o == `string` && o !== ``) ||
          typeof o == `number` ||
          typeof o == `bigint`
          ? ((o = `` + o),
            r !== null && r.tag === 6
              ? (n(e, r.sibling), (c = i(r, o)), (c.return = e), (e = c))
              : (n(e, r), (c = wi(o, e.mode, c)), (c.return = e), (e = c)),
            s(e))
          : n(e, r);
      }
      return function (e, t, n, r) {
        try {
          Ha = 0;
          var i = b(e, t, n, r);
          return ((Va = null), i);
        } catch (t) {
          if (t === ja || t === Na) throw t;
          var a = vi(29, t, null, e.mode);
          return ((a.lanes = r), (a.return = e), a);
        }
      };
    }
    var qa = Ka(!0),
      Ja = Ka(!1),
      Ya = !1;
    function Xa(e) {
      e.updateQueue = {
        baseState: e.memoizedState,
        firstBaseUpdate: null,
        lastBaseUpdate: null,
        shared: { pending: null, lanes: 0, hiddenCallbacks: null },
        callbacks: null,
      };
    }
    function Za(e, t) {
      ((e = e.updateQueue),
        t.updateQueue === e &&
          (t.updateQueue = {
            baseState: e.baseState,
            firstBaseUpdate: e.firstBaseUpdate,
            lastBaseUpdate: e.lastBaseUpdate,
            shared: e.shared,
            callbacks: null,
          }));
    }
    function Qa(e) {
      return { lane: e, tag: 0, payload: null, callback: null, next: null };
    }
    function $a(e, t, n) {
      var r = e.updateQueue;
      if (r === null) return null;
      if (((r = r.shared), L & 2)) {
        var i = r.pending;
        return (
          i === null ? (t.next = t) : ((t.next = i.next), (i.next = t)),
          (r.pending = t),
          (t = hi(e)),
          mi(e, null, n),
          t
        );
      }
      return (di(e, r, t, n), hi(e));
    }
    function eo(e, t, n) {
      if (((t = t.updateQueue), t !== null && ((t = t.shared), n & 4194048))) {
        var r = t.lanes;
        ((r &= e.pendingLanes), (n |= r), (t.lanes = n), ut(e, n));
      }
    }
    function to(e, t) {
      var n = e.updateQueue,
        r = e.alternate;
      if (r !== null && ((r = r.updateQueue), n === r)) {
        var i = null,
          a = null;
        if (((n = n.firstBaseUpdate), n !== null)) {
          do {
            var o = {
              lane: n.lane,
              tag: n.tag,
              payload: n.payload,
              callback: null,
              next: null,
            };
            (a === null ? (i = a = o) : (a = a.next = o), (n = n.next));
          } while (n !== null);
          a === null ? (i = a = t) : (a = a.next = t);
        } else i = a = t;
        ((n = {
          baseState: r.baseState,
          firstBaseUpdate: i,
          lastBaseUpdate: a,
          shared: r.shared,
          callbacks: r.callbacks,
        }),
          (e.updateQueue = n));
        return;
      }
      ((e = n.lastBaseUpdate),
        e === null ? (n.firstBaseUpdate = t) : (e.next = t),
        (n.lastBaseUpdate = t));
    }
    var no = !1;
    function ro() {
      if (no) {
        var e = Sa;
        if (e !== null) throw e;
      }
    }
    function io(e, t, n, r) {
      no = !1;
      var i = e.updateQueue;
      Ya = !1;
      var a = i.firstBaseUpdate,
        o = i.lastBaseUpdate,
        s = i.shared.pending;
      if (s !== null) {
        i.shared.pending = null;
        var c = s,
          l = c.next;
        ((c.next = null), o === null ? (a = l) : (o.next = l), (o = c));
        var u = e.alternate;
        u !== null &&
          ((u = u.updateQueue),
          (s = u.lastBaseUpdate),
          s !== o &&
            (s === null ? (u.firstBaseUpdate = l) : (s.next = l),
            (u.lastBaseUpdate = c)));
      }
      if (a !== null) {
        var d = i.baseState;
        ((o = 0), (u = l = c = null), (s = a));
        do {
          var f = s.lane & -536870913,
            m = f !== s.lane;
          if (m ? (z & f) === f : (r & f) === f) {
            (f !== 0 && f === xa && (no = !0),
              u !== null &&
                (u = u.next =
                  {
                    lane: 0,
                    tag: s.tag,
                    payload: s.payload,
                    callback: null,
                    next: null,
                  }));
            a: {
              var h = e,
                g = s;
              f = t;
              var _ = n;
              switch (g.tag) {
                case 1:
                  if (((h = g.payload), typeof h == `function`)) {
                    d = h.call(_, d, f);
                    break a;
                  }
                  d = h;
                  break a;
                case 3:
                  h.flags = (h.flags & -65537) | 128;
                case 0:
                  if (
                    ((h = g.payload),
                    (f = typeof h == `function` ? h.call(_, d, f) : h),
                    f == null)
                  )
                    break a;
                  d = p({}, d, f);
                  break a;
                case 2:
                  Ya = !0;
              }
            }
            ((f = s.callback),
              f !== null &&
                ((e.flags |= 64),
                m && (e.flags |= 8192),
                (m = i.callbacks),
                m === null ? (i.callbacks = [f]) : m.push(f)));
          } else
            ((m = {
              lane: f,
              tag: s.tag,
              payload: s.payload,
              callback: s.callback,
              next: null,
            }),
              u === null ? ((l = u = m), (c = d)) : (u = u.next = m),
              (o |= f));
          if (((s = s.next), s === null)) {
            if (((s = i.shared.pending), s === null)) break;
            ((m = s),
              (s = m.next),
              (m.next = null),
              (i.lastBaseUpdate = m),
              (i.shared.pending = null));
          }
        } while (1);
        (u === null && (c = d),
          (i.baseState = c),
          (i.firstBaseUpdate = l),
          (i.lastBaseUpdate = u),
          a === null && (i.shared.lanes = 0),
          (tu |= o),
          (e.lanes = o),
          (e.memoizedState = d));
      }
    }
    function ao(e, t) {
      if (typeof e != `function`) throw Error(a(191, e));
      e.call(t);
    }
    function oo(e, t) {
      var n = e.callbacks;
      if (n !== null)
        for (e.callbacks = null, e = 0; e < n.length; e++) ao(n[e], t);
    }
    var so = fe(null),
      co = fe(0);
    function lo(e, t) {
      ((e = $l), D(co, e), D(so, t), ($l = e | t.baseLanes));
    }
    function uo() {
      (D(co, $l), D(so, so.current));
    }
    function fo() {
      (($l = co.current), pe(so), pe(co));
    }
    var po = fe(null),
      j = null;
    function mo(e) {
      var t = e.alternate;
      (D(yo, yo.current & 1),
        D(po, e),
        j === null &&
          (t === null || so.current !== null || t.memoizedState !== null) &&
          (j = e));
    }
    function ho(e) {
      (D(yo, yo.current), D(po, e), j === null && (j = e));
    }
    function go(e) {
      e.tag === 22
        ? (D(yo, yo.current), D(po, e), j === null && (j = e))
        : _o(e);
    }
    function _o() {
      (D(yo, yo.current), D(po, po.current));
    }
    function vo(e) {
      (pe(po), j === e && (j = null), pe(yo));
    }
    var yo = fe(0);
    function bo(e) {
      for (var t = e; t !== null;) {
        if (t.tag === 13) {
          var n = t.memoizedState;
          if (n !== null && ((n = n.dehydrated), n === null || of(n) || sf(n)))
            return t;
        } else if (
          t.tag === 19 &&
          (t.memoizedProps.revealOrder === `forwards` ||
            t.memoizedProps.revealOrder === `backwards` ||
            t.memoizedProps.revealOrder === `unstable_legacy-backwards` ||
            t.memoizedProps.revealOrder === `together`)
        ) {
          if (t.flags & 128) return t;
        } else if (t.child !== null) {
          ((t.child.return = t), (t = t.child));
          continue;
        }
        if (t === e) break;
        for (; t.sibling === null;) {
          if (t.return === null || t.return === e) return null;
          t = t.return;
        }
        ((t.sibling.return = t.return), (t = t.sibling));
      }
      return null;
    }
    var xo = 0,
      M = null,
      N = null,
      So = null,
      Co = !1,
      wo = !1,
      To = !1,
      Eo = 0,
      Do = 0,
      Oo = null,
      ko = 0;
    function Ao() {
      throw Error(a(321));
    }
    function jo(e, t) {
      if (t === null) return !1;
      for (var n = 0; n < t.length && n < e.length; n++)
        if (!Mr(e[n], t[n])) return !1;
      return !0;
    }
    function Mo(e, t, n, r, i, a) {
      return (
        (xo = a),
        (M = t),
        (t.memoizedState = null),
        (t.updateQueue = null),
        (t.lanes = 0),
        (T.H = e === null || e.memoizedState === null ? P : F),
        (To = !1),
        (a = n(r, i)),
        (To = !1),
        wo && (a = Po(t, n, r, i)),
        No(e),
        a
      );
    }
    function No(e) {
      T.H = Js;
      var t = N !== null && N.next !== null;
      if (((xo = 0), (So = N = M = null), (Co = !1), (Do = 0), (Oo = null), t))
        throw Error(a(300));
      e === null ||
        I ||
        ((e = e.dependencies), e !== null && ca(e) && (I = !0));
    }
    function Po(e, t, n, r) {
      M = e;
      var i = 0;
      do {
        if ((wo && (Oo = null), (Do = 0), (wo = !1), 25 <= i))
          throw Error(a(301));
        if (((i += 1), (So = N = null), e.updateQueue != null)) {
          var o = e.updateQueue;
          ((o.lastEffect = null),
            (o.events = null),
            (o.stores = null),
            o.memoCache != null && (o.memoCache.index = 0));
        }
        ((T.H = Ys), (o = t(n, r)));
      } while (wo);
      return o;
    }
    function Fo() {
      var e = T.H,
        t = e.useState()[0];
      return (
        (t = typeof t.then == `function` ? Ho(t) : t),
        (e = e.useState()[0]),
        (N === null ? null : N.memoizedState) !== e && (M.flags |= 1024),
        t
      );
    }
    function Io() {
      var e = Eo !== 0;
      return ((Eo = 0), e);
    }
    function Lo(e, t, n) {
      ((t.updateQueue = e.updateQueue), (t.flags &= -2053), (e.lanes &= ~n));
    }
    function Ro(e) {
      if (Co) {
        for (e = e.memoizedState; e !== null;) {
          var t = e.queue;
          (t !== null && (t.pending = null), (e = e.next));
        }
        Co = !1;
      }
      ((xo = 0), (So = N = M = null), (wo = !1), (Do = Eo = 0), (Oo = null));
    }
    function zo() {
      var e = {
        memoizedState: null,
        baseState: null,
        baseQueue: null,
        queue: null,
        next: null,
      };
      return (
        So === null ? (M.memoizedState = So = e) : (So = So.next = e),
        So
      );
    }
    function Bo() {
      if (N === null) {
        var e = M.alternate;
        e = e === null ? null : e.memoizedState;
      } else e = N.next;
      var t = So === null ? M.memoizedState : So.next;
      if (t !== null) ((So = t), (N = e));
      else {
        if (e === null)
          throw M.alternate === null ? Error(a(467)) : Error(a(310));
        ((N = e),
          (e = {
            memoizedState: N.memoizedState,
            baseState: N.baseState,
            baseQueue: N.baseQueue,
            queue: N.queue,
            next: null,
          }),
          So === null ? (M.memoizedState = So = e) : (So = So.next = e));
      }
      return So;
    }
    function Vo() {
      return { lastEffect: null, events: null, stores: null, memoCache: null };
    }
    function Ho(e) {
      var t = Do;
      return (
        (Do += 1),
        Oo === null && (Oo = []),
        (e = Ia(Oo, e, t)),
        (t = M),
        (So === null ? t.memoizedState : So.next) === null &&
          ((t = t.alternate),
          (T.H = t === null || t.memoizedState === null ? P : F)),
        e
      );
    }
    function Uo(e) {
      if (typeof e == `object` && e) {
        if (typeof e.then == `function`) return Ho(e);
        if (e.$$typeof === x) return ua(e);
      }
      throw Error(a(438, String(e)));
    }
    function Wo(e) {
      var t = null,
        n = M.updateQueue;
      if ((n !== null && (t = n.memoCache), t == null)) {
        var r = M.alternate;
        r !== null &&
          ((r = r.updateQueue),
          r !== null &&
            ((r = r.memoCache),
            r != null &&
              (t = {
                data: r.data.map(function (e) {
                  return e.slice();
                }),
                index: 0,
              })));
      }
      if (
        ((t ??= { data: [], index: 0 }),
        n === null && ((n = Vo()), (M.updateQueue = n)),
        (n.memoCache = t),
        (n = t.data[t.index]),
        n === void 0)
      )
        for (n = t.data[t.index] = Array(e), r = 0; r < e; r++) n[r] = re;
      return (t.index++, n);
    }
    function Go(e, t) {
      return typeof t == `function` ? t(e) : t;
    }
    function Ko(e) {
      return qo(Bo(), N, e);
    }
    function qo(e, t, n) {
      var r = e.queue;
      if (r === null) throw Error(a(311));
      r.lastRenderedReducer = n;
      var i = e.baseQueue,
        o = r.pending;
      if (o !== null) {
        if (i !== null) {
          var s = i.next;
          ((i.next = o.next), (o.next = s));
        }
        ((t.baseQueue = i = o), (r.pending = null));
      }
      if (((o = e.baseState), i === null)) e.memoizedState = o;
      else {
        t = i.next;
        var c = (s = null),
          l = null,
          u = t,
          d = !1;
        do {
          var f = u.lane & -536870913;
          if (f === u.lane ? (xo & f) === f : (z & f) === f) {
            var p = u.revertLane;
            if (p === 0)
              (l !== null &&
                (l = l.next =
                  {
                    lane: 0,
                    revertLane: 0,
                    gesture: null,
                    action: u.action,
                    hasEagerState: u.hasEagerState,
                    eagerState: u.eagerState,
                    next: null,
                  }),
                f === xa && (d = !0));
            else if ((xo & p) === p) {
              ((u = u.next), p === xa && (d = !0));
              continue;
            } else
              ((f = {
                lane: 0,
                revertLane: u.revertLane,
                gesture: null,
                action: u.action,
                hasEagerState: u.hasEagerState,
                eagerState: u.eagerState,
                next: null,
              }),
                l === null ? ((c = l = f), (s = o)) : (l = l.next = f),
                (M.lanes |= p),
                (tu |= p));
            ((f = u.action),
              To && n(o, f),
              (o = u.hasEagerState ? u.eagerState : n(o, f)));
          } else
            ((p = {
              lane: f,
              revertLane: u.revertLane,
              gesture: u.gesture,
              action: u.action,
              hasEagerState: u.hasEagerState,
              eagerState: u.eagerState,
              next: null,
            }),
              l === null ? ((c = l = p), (s = o)) : (l = l.next = p),
              (M.lanes |= f),
              (tu |= f));
          u = u.next;
        } while (u !== null && u !== t);
        if (
          (l === null ? (s = o) : (l.next = c),
          !Mr(o, e.memoizedState) && ((I = !0), d && ((n = Sa), n !== null)))
        )
          throw n;
        ((e.memoizedState = o),
          (e.baseState = s),
          (e.baseQueue = l),
          (r.lastRenderedState = o));
      }
      return (i === null && (r.lanes = 0), [e.memoizedState, r.dispatch]);
    }
    function Jo(e) {
      var t = Bo(),
        n = t.queue;
      if (n === null) throw Error(a(311));
      n.lastRenderedReducer = e;
      var r = n.dispatch,
        i = n.pending,
        o = t.memoizedState;
      if (i !== null) {
        n.pending = null;
        var s = (i = i.next);
        do ((o = e(o, s.action)), (s = s.next));
        while (s !== i);
        (Mr(o, t.memoizedState) || (I = !0),
          (t.memoizedState = o),
          t.baseQueue === null && (t.baseState = o),
          (n.lastRenderedState = o));
      }
      return [o, r];
    }
    function Yo(e, t, n) {
      var r = M,
        i = Bo(),
        o = k;
      if (o) {
        if (n === void 0) throw Error(a(407));
        n = n();
      } else n = t();
      var s = !Mr((N || i).memoizedState, n);
      if (
        (s && ((i.memoizedState = n), (I = !0)),
        (i = i.queue),
        bs(Qo.bind(null, r, i, e), [e]),
        i.getSnapshot !== t || s || (So !== null && So.memoizedState.tag & 1))
      ) {
        if (
          ((r.flags |= 2048),
          hs(9, { destroy: void 0 }, Zo.bind(null, r, i, n, t), null),
          Jl === null)
        )
          throw Error(a(349));
        o || xo & 127 || Xo(r, t, n);
      }
      return n;
    }
    function Xo(e, t, n) {
      ((e.flags |= 16384),
        (e = { getSnapshot: t, value: n }),
        (t = M.updateQueue),
        t === null
          ? ((t = Vo()), (M.updateQueue = t), (t.stores = [e]))
          : ((n = t.stores), n === null ? (t.stores = [e]) : n.push(e)));
    }
    function Zo(e, t, n, r) {
      ((t.value = n), (t.getSnapshot = r), $o(t) && es(e));
    }
    function Qo(e, t, n) {
      return n(function () {
        $o(t) && es(e);
      });
    }
    function $o(e) {
      var t = e.getSnapshot;
      e = e.value;
      try {
        var n = t();
        return !Mr(e, n);
      } catch {
        return !0;
      }
    }
    function es(e) {
      var t = pi(e, 2);
      t !== null && Tu(t, e, 2);
    }
    function ts(e) {
      var t = zo();
      if (typeof e == `function`) {
        var n = e;
        if (((e = n()), To)) {
          qe(!0);
          try {
            n();
          } finally {
            qe(!1);
          }
        }
      }
      return (
        (t.memoizedState = t.baseState = e),
        (t.queue = {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: Go,
          lastRenderedState: e,
        }),
        t
      );
    }
    function ns(e, t, n, r) {
      return ((e.baseState = n), qo(e, N, typeof r == `function` ? r : Go));
    }
    function rs(e, t, n, r, i) {
      if (Gs(e)) throw Error(a(485));
      if (((e = t.action), e !== null)) {
        var o = {
          payload: i,
          action: e,
          next: null,
          isTransition: !0,
          status: `pending`,
          value: null,
          reason: null,
          listeners: [],
          then: function (e) {
            o.listeners.push(e);
          },
        };
        (T.T === null ? (o.isTransition = !1) : n(!0),
          r(o),
          (n = t.pending),
          n === null
            ? ((o.next = t.pending = o), is(t, o))
            : ((o.next = n.next), (t.pending = n.next = o)));
      }
    }
    function is(e, t) {
      var n = t.action,
        r = t.payload,
        i = e.state;
      if (t.isTransition) {
        var a = T.T,
          o = {};
        T.T = o;
        try {
          var s = n(i, r),
            c = T.S;
          (c !== null && c(o, s), as(e, t, s));
        } catch (n) {
          ss(e, t, n);
        } finally {
          (a !== null && o.types !== null && (a.types = o.types), (T.T = a));
        }
      } else
        try {
          ((a = n(i, r)), as(e, t, a));
        } catch (n) {
          ss(e, t, n);
        }
    }
    function as(e, t, n) {
      typeof n == `object` && n && typeof n.then == `function`
        ? n.then(
            function (n) {
              os(e, t, n);
            },
            function (n) {
              return ss(e, t, n);
            },
          )
        : os(e, t, n);
    }
    function os(e, t, n) {
      ((t.status = `fulfilled`),
        (t.value = n),
        cs(t),
        (e.state = n),
        (t = e.pending),
        t !== null &&
          ((n = t.next),
          n === t
            ? (e.pending = null)
            : ((n = n.next), (t.next = n), is(e, n))));
    }
    function ss(e, t, n) {
      var r = e.pending;
      if (((e.pending = null), r !== null)) {
        r = r.next;
        do ((t.status = `rejected`), (t.reason = n), cs(t), (t = t.next));
        while (t !== r);
      }
      e.action = null;
    }
    function cs(e) {
      e = e.listeners;
      for (var t = 0; t < e.length; t++) (0, e[t])();
    }
    function ls(e, t) {
      return t;
    }
    function us(e, t) {
      if (k) {
        var n = Jl.formState;
        if (n !== null) {
          a: {
            var r = M;
            if (k) {
              if (Wi) {
                b: {
                  for (var i = Wi, a = Ki; i.nodeType !== 8;) {
                    if (!a) {
                      i = null;
                      break b;
                    }
                    if (((i = lf(i.nextSibling)), i === null)) {
                      i = null;
                      break b;
                    }
                  }
                  ((a = i.data), (i = a === `F!` || a === `F` ? i : null));
                }
                if (i) {
                  ((Wi = lf(i.nextSibling)), (r = i.data === `F!`));
                  break a;
                }
              }
              Ji(r);
            }
            r = !1;
          }
          r && (t = n[0]);
        }
      }
      return (
        (n = zo()),
        (n.memoizedState = n.baseState = t),
        (r = {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: ls,
          lastRenderedState: t,
        }),
        (n.queue = r),
        (n = Hs.bind(null, M, r)),
        (r.dispatch = n),
        (r = ts(!1)),
        (a = Ws.bind(null, M, !1, r.queue)),
        (r = zo()),
        (i = { state: t, dispatch: null, action: e, pending: null }),
        (r.queue = i),
        (n = rs.bind(null, M, i, a, n)),
        (i.dispatch = n),
        (r.memoizedState = e),
        [t, n, !1]
      );
    }
    function ds(e) {
      return fs(Bo(), N, e);
    }
    function fs(e, t, n) {
      if (
        ((t = qo(e, t, ls)[0]),
        (e = Ko(Go)[0]),
        typeof t == `object` && t && typeof t.then == `function`)
      )
        try {
          var r = Ho(t);
        } catch (e) {
          throw e === ja ? Na : e;
        }
      else r = t;
      t = Bo();
      var i = t.queue,
        a = i.dispatch;
      return (
        n !== t.memoizedState &&
          ((M.flags |= 2048),
          hs(9, { destroy: void 0 }, ps.bind(null, i, n), null)),
        [r, a, e]
      );
    }
    function ps(e, t) {
      e.action = t;
    }
    function ms(e) {
      var t = Bo(),
        n = N;
      if (n !== null) return fs(t, n, e);
      (Bo(), (t = t.memoizedState), (n = Bo()));
      var r = n.queue.dispatch;
      return ((n.memoizedState = e), [t, r, !1]);
    }
    function hs(e, t, n, r) {
      return (
        (e = { tag: e, create: n, deps: r, inst: t, next: null }),
        (t = M.updateQueue),
        t === null && ((t = Vo()), (M.updateQueue = t)),
        (n = t.lastEffect),
        n === null
          ? (t.lastEffect = e.next = e)
          : ((r = n.next), (n.next = e), (e.next = r), (t.lastEffect = e)),
        e
      );
    }
    function gs() {
      return Bo().memoizedState;
    }
    function _s(e, t, n, r) {
      var i = zo();
      ((M.flags |= e),
        (i.memoizedState = hs(
          1 | t,
          { destroy: void 0 },
          n,
          r === void 0 ? null : r,
        )));
    }
    function vs(e, t, n, r) {
      var i = Bo();
      r = r === void 0 ? null : r;
      var a = i.memoizedState.inst;
      N !== null && r !== null && jo(r, N.memoizedState.deps)
        ? (i.memoizedState = hs(t, a, n, r))
        : ((M.flags |= e), (i.memoizedState = hs(1 | t, a, n, r)));
    }
    function ys(e, t) {
      _s(8390656, 8, e, t);
    }
    function bs(e, t) {
      vs(2048, 8, e, t);
    }
    function xs(e) {
      M.flags |= 4;
      var t = M.updateQueue;
      if (t === null) ((t = Vo()), (M.updateQueue = t), (t.events = [e]));
      else {
        var n = t.events;
        n === null ? (t.events = [e]) : n.push(e);
      }
    }
    function Ss(e) {
      var t = Bo().memoizedState;
      return (
        xs({ ref: t, nextImpl: e }),
        function () {
          if (L & 2) throw Error(a(440));
          return t.impl.apply(void 0, arguments);
        }
      );
    }
    function Cs(e, t) {
      return vs(4, 2, e, t);
    }
    function ws(e, t) {
      return vs(4, 4, e, t);
    }
    function Ts(e, t) {
      if (typeof t == `function`) {
        e = e();
        var n = t(e);
        return function () {
          typeof n == `function` ? n() : t(null);
        };
      }
      if (t != null)
        return (
          (e = e()),
          (t.current = e),
          function () {
            t.current = null;
          }
        );
    }
    function Es(e, t, n) {
      ((n = n == null ? null : n.concat([e])),
        vs(4, 4, Ts.bind(null, t, e), n));
    }
    function Ds() {}
    function Os(e, t) {
      var n = Bo();
      t = t === void 0 ? null : t;
      var r = n.memoizedState;
      return t !== null && jo(t, r[1]) ? r[0] : ((n.memoizedState = [e, t]), e);
    }
    function ks(e, t) {
      var n = Bo();
      t = t === void 0 ? null : t;
      var r = n.memoizedState;
      if (t !== null && jo(t, r[1])) return r[0];
      if (((r = e()), To)) {
        qe(!0);
        try {
          e();
        } finally {
          qe(!1);
        }
      }
      return ((n.memoizedState = [r, t]), r);
    }
    function As(e, t, n) {
      return n === void 0 || (xo & 1073741824 && !(z & 261930))
        ? (e.memoizedState = t)
        : ((e.memoizedState = n), (e = wu()), (M.lanes |= e), (tu |= e), n);
    }
    function js(e, t, n, r) {
      return Mr(n, t)
        ? n
        : so.current === null
          ? !(xo & 42) || (xo & 1073741824 && !(z & 261930))
            ? ((I = !0), (e.memoizedState = n))
            : ((e = wu()), (M.lanes |= e), (tu |= e), t)
          : ((e = As(e, n, r)), Mr(e, t) || (I = !0), e);
    }
    function Ms(e, t, n, r, i) {
      var a = E.p;
      E.p = a !== 0 && 8 > a ? a : 8;
      var o = T.T,
        s = {};
      ((T.T = s), Ws(e, !1, t, n));
      try {
        var c = i(),
          l = T.S;
        (l !== null && l(s, c),
          typeof c == `object` && c && typeof c.then == `function`
            ? Us(e, t, Ta(c, r), Cu(e))
            : Us(e, t, r, Cu(e)));
      } catch (n) {
        Us(e, t, { then: function () {}, status: `rejected`, reason: n }, Cu());
      } finally {
        ((E.p = a),
          o !== null && s.types !== null && (o.types = s.types),
          (T.T = o));
      }
    }
    function Ns() {}
    function Ps(e, t, n, r) {
      if (e.tag !== 5) throw Error(a(476));
      var i = Fs(e).queue;
      Ms(
        e,
        i,
        t,
        le,
        n === null
          ? Ns
          : function () {
              return (Is(e), n(r));
            },
      );
    }
    function Fs(e) {
      var t = e.memoizedState;
      if (t !== null) return t;
      t = {
        memoizedState: le,
        baseState: le,
        baseQueue: null,
        queue: {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: Go,
          lastRenderedState: le,
        },
        next: null,
      };
      var n = {};
      return (
        (t.next = {
          memoizedState: n,
          baseState: n,
          baseQueue: null,
          queue: {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: Go,
            lastRenderedState: n,
          },
          next: null,
        }),
        (e.memoizedState = t),
        (e = e.alternate),
        e !== null && (e.memoizedState = t),
        t
      );
    }
    function Is(e) {
      var t = Fs(e);
      (t.next === null && (t = e.alternate.memoizedState),
        Us(e, t.next.queue, {}, Cu()));
    }
    function Ls() {
      return ua(Qf);
    }
    function Rs() {
      return Bo().memoizedState;
    }
    function zs() {
      return Bo().memoizedState;
    }
    function Bs(e) {
      for (var t = e.return; t !== null;) {
        switch (t.tag) {
          case 24:
          case 3:
            var n = Cu();
            e = Qa(n);
            var r = $a(t, e, n);
            (r !== null && (Tu(r, t, n), eo(r, t, n)),
              (t = { cache: _a() }),
              (e.payload = t));
            return;
        }
        t = t.return;
      }
    }
    function Vs(e, t, n) {
      var r = Cu();
      ((n = {
        lane: r,
        revertLane: 0,
        gesture: null,
        action: n,
        hasEagerState: !1,
        eagerState: null,
        next: null,
      }),
        Gs(e)
          ? Ks(t, n)
          : ((n = fi(e, t, n, r)), n !== null && (Tu(n, e, r), qs(n, t, r))));
    }
    function Hs(e, t, n) {
      Us(e, t, n, Cu());
    }
    function Us(e, t, n, r) {
      var i = {
        lane: r,
        revertLane: 0,
        gesture: null,
        action: n,
        hasEagerState: !1,
        eagerState: null,
        next: null,
      };
      if (Gs(e)) Ks(t, i);
      else {
        var a = e.alternate;
        if (
          e.lanes === 0 &&
          (a === null || a.lanes === 0) &&
          ((a = t.lastRenderedReducer), a !== null)
        )
          try {
            var o = t.lastRenderedState,
              s = a(o, n);
            if (((i.hasEagerState = !0), (i.eagerState = s), Mr(s, o)))
              return (di(e, t, i, 0), Jl === null && ui(), !1);
          } catch {}
        if (((n = fi(e, t, i, r)), n !== null))
          return (Tu(n, e, r), qs(n, t, r), !0);
      }
      return !1;
    }
    function Ws(e, t, n, r) {
      if (
        ((r = {
          lane: 2,
          revertLane: _d(),
          gesture: null,
          action: r,
          hasEagerState: !1,
          eagerState: null,
          next: null,
        }),
        Gs(e))
      ) {
        if (t) throw Error(a(479));
      } else ((t = fi(e, n, r, 2)), t !== null && Tu(t, e, 2));
    }
    function Gs(e) {
      var t = e.alternate;
      return e === M || (t !== null && t === M);
    }
    function Ks(e, t) {
      wo = Co = !0;
      var n = e.pending;
      (n === null ? (t.next = t) : ((t.next = n.next), (n.next = t)),
        (e.pending = t));
    }
    function qs(e, t, n) {
      if (n & 4194048) {
        var r = t.lanes;
        ((r &= e.pendingLanes), (n |= r), (t.lanes = n), ut(e, n));
      }
    }
    var Js = {
      readContext: ua,
      use: Uo,
      useCallback: Ao,
      useContext: Ao,
      useEffect: Ao,
      useImperativeHandle: Ao,
      useLayoutEffect: Ao,
      useInsertionEffect: Ao,
      useMemo: Ao,
      useReducer: Ao,
      useRef: Ao,
      useState: Ao,
      useDebugValue: Ao,
      useDeferredValue: Ao,
      useTransition: Ao,
      useSyncExternalStore: Ao,
      useId: Ao,
      useHostTransitionStatus: Ao,
      useFormState: Ao,
      useActionState: Ao,
      useOptimistic: Ao,
      useMemoCache: Ao,
      useCacheRefresh: Ao,
    };
    Js.useEffectEvent = Ao;
    var P = {
        readContext: ua,
        use: Uo,
        useCallback: function (e, t) {
          return ((zo().memoizedState = [e, t === void 0 ? null : t]), e);
        },
        useContext: ua,
        useEffect: ys,
        useImperativeHandle: function (e, t, n) {
          ((n = n == null ? null : n.concat([e])),
            _s(4194308, 4, Ts.bind(null, t, e), n));
        },
        useLayoutEffect: function (e, t) {
          return _s(4194308, 4, e, t);
        },
        useInsertionEffect: function (e, t) {
          _s(4, 2, e, t);
        },
        useMemo: function (e, t) {
          var n = zo();
          t = t === void 0 ? null : t;
          var r = e();
          if (To) {
            qe(!0);
            try {
              e();
            } finally {
              qe(!1);
            }
          }
          return ((n.memoizedState = [r, t]), r);
        },
        useReducer: function (e, t, n) {
          var r = zo();
          if (n !== void 0) {
            var i = n(t);
            if (To) {
              qe(!0);
              try {
                n(t);
              } finally {
                qe(!1);
              }
            }
          } else i = t;
          return (
            (r.memoizedState = r.baseState = i),
            (e = {
              pending: null,
              lanes: 0,
              dispatch: null,
              lastRenderedReducer: e,
              lastRenderedState: i,
            }),
            (r.queue = e),
            (e = e.dispatch = Vs.bind(null, M, e)),
            [r.memoizedState, e]
          );
        },
        useRef: function (e) {
          var t = zo();
          return ((e = { current: e }), (t.memoizedState = e));
        },
        useState: function (e) {
          e = ts(e);
          var t = e.queue,
            n = Hs.bind(null, M, t);
          return ((t.dispatch = n), [e.memoizedState, n]);
        },
        useDebugValue: Ds,
        useDeferredValue: function (e, t) {
          return As(zo(), e, t);
        },
        useTransition: function () {
          var e = ts(!1);
          return (
            (e = Ms.bind(null, M, e.queue, !0, !1)),
            (zo().memoizedState = e),
            [!1, e]
          );
        },
        useSyncExternalStore: function (e, t, n) {
          var r = M,
            i = zo();
          if (k) {
            if (n === void 0) throw Error(a(407));
            n = n();
          } else {
            if (((n = t()), Jl === null)) throw Error(a(349));
            z & 127 || Xo(r, t, n);
          }
          i.memoizedState = n;
          var o = { value: n, getSnapshot: t };
          return (
            (i.queue = o),
            ys(Qo.bind(null, r, o, e), [e]),
            (r.flags |= 2048),
            hs(9, { destroy: void 0 }, Zo.bind(null, r, o, n, t), null),
            n
          );
        },
        useId: function () {
          var e = zo(),
            t = Jl.identifierPrefix;
          if (k) {
            var n = Li,
              r = Ii;
            ((n = (r & ~(1 << (32 - Je(r) - 1))).toString(32) + n),
              (t = `_` + t + `R_` + n),
              (n = Eo++),
              0 < n && (t += `H` + n.toString(32)),
              (t += `_`));
          } else ((n = ko++), (t = `_` + t + `r_` + n.toString(32) + `_`));
          return (e.memoizedState = t);
        },
        useHostTransitionStatus: Ls,
        useFormState: us,
        useActionState: us,
        useOptimistic: function (e) {
          var t = zo();
          t.memoizedState = t.baseState = e;
          var n = {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: null,
            lastRenderedState: null,
          };
          return (
            (t.queue = n),
            (t = Ws.bind(null, M, !0, n)),
            (n.dispatch = t),
            [e, t]
          );
        },
        useMemoCache: Wo,
        useCacheRefresh: function () {
          return (zo().memoizedState = Bs.bind(null, M));
        },
        useEffectEvent: function (e) {
          var t = zo(),
            n = { impl: e };
          return (
            (t.memoizedState = n),
            function () {
              if (L & 2) throw Error(a(440));
              return n.impl.apply(void 0, arguments);
            }
          );
        },
      },
      F = {
        readContext: ua,
        use: Uo,
        useCallback: Os,
        useContext: ua,
        useEffect: bs,
        useImperativeHandle: Es,
        useInsertionEffect: Cs,
        useLayoutEffect: ws,
        useMemo: ks,
        useReducer: Ko,
        useRef: gs,
        useState: function () {
          return Ko(Go);
        },
        useDebugValue: Ds,
        useDeferredValue: function (e, t) {
          return js(Bo(), N.memoizedState, e, t);
        },
        useTransition: function () {
          var e = Ko(Go)[0],
            t = Bo().memoizedState;
          return [typeof e == `boolean` ? e : Ho(e), t];
        },
        useSyncExternalStore: Yo,
        useId: Rs,
        useHostTransitionStatus: Ls,
        useFormState: ds,
        useActionState: ds,
        useOptimistic: function (e, t) {
          return ns(Bo(), N, e, t);
        },
        useMemoCache: Wo,
        useCacheRefresh: zs,
      };
    F.useEffectEvent = Ss;
    var Ys = {
      readContext: ua,
      use: Uo,
      useCallback: Os,
      useContext: ua,
      useEffect: bs,
      useImperativeHandle: Es,
      useInsertionEffect: Cs,
      useLayoutEffect: ws,
      useMemo: ks,
      useReducer: Jo,
      useRef: gs,
      useState: function () {
        return Jo(Go);
      },
      useDebugValue: Ds,
      useDeferredValue: function (e, t) {
        var n = Bo();
        return N === null ? As(n, e, t) : js(n, N.memoizedState, e, t);
      },
      useTransition: function () {
        var e = Jo(Go)[0],
          t = Bo().memoizedState;
        return [typeof e == `boolean` ? e : Ho(e), t];
      },
      useSyncExternalStore: Yo,
      useId: Rs,
      useHostTransitionStatus: Ls,
      useFormState: ms,
      useActionState: ms,
      useOptimistic: function (e, t) {
        var n = Bo();
        return N === null
          ? ((n.baseState = e), [e, n.queue.dispatch])
          : ns(n, N, e, t);
      },
      useMemoCache: Wo,
      useCacheRefresh: zs,
    };
    Ys.useEffectEvent = Ss;
    function Xs(e, t, n, r) {
      ((t = e.memoizedState),
        (n = n(r, t)),
        (n = n == null ? t : p({}, t, n)),
        (e.memoizedState = n),
        e.lanes === 0 && (e.updateQueue.baseState = n));
    }
    var Zs = {
      enqueueSetState: function (e, t, n) {
        e = e._reactInternals;
        var r = Cu(),
          i = Qa(r);
        ((i.payload = t),
          n != null && (i.callback = n),
          (t = $a(e, i, r)),
          t !== null && (Tu(t, e, r), eo(t, e, r)));
      },
      enqueueReplaceState: function (e, t, n) {
        e = e._reactInternals;
        var r = Cu(),
          i = Qa(r);
        ((i.tag = 1),
          (i.payload = t),
          n != null && (i.callback = n),
          (t = $a(e, i, r)),
          t !== null && (Tu(t, e, r), eo(t, e, r)));
      },
      enqueueForceUpdate: function (e, t) {
        e = e._reactInternals;
        var n = Cu(),
          r = Qa(n);
        ((r.tag = 2),
          t != null && (r.callback = t),
          (t = $a(e, r, n)),
          t !== null && (Tu(t, e, n), eo(t, e, n)));
      },
    };
    function Qs(e, t, n, r, i, a, o) {
      return (
        (e = e.stateNode),
        typeof e.shouldComponentUpdate == `function`
          ? e.shouldComponentUpdate(r, a, o)
          : t.prototype && t.prototype.isPureReactComponent
            ? !Nr(n, r) || !Nr(i, a)
            : !0
      );
    }
    function $s(e, t, n, r) {
      ((e = t.state),
        typeof t.componentWillReceiveProps == `function` &&
          t.componentWillReceiveProps(n, r),
        typeof t.UNSAFE_componentWillReceiveProps == `function` &&
          t.UNSAFE_componentWillReceiveProps(n, r),
        t.state !== e && Zs.enqueueReplaceState(t, t.state, null));
    }
    function ec(e, t) {
      var n = t;
      if (`ref` in t) for (var r in ((n = {}), t)) r !== `ref` && (n[r] = t[r]);
      if ((e = e.defaultProps))
        for (var i in (n === t && (n = p({}, n)), e))
          n[i] === void 0 && (n[i] = e[i]);
      return n;
    }
    function tc(e) {
      oi(e);
    }
    function nc(e) {
      console.error(e);
    }
    function rc(e) {
      oi(e);
    }
    function ic(e, t) {
      try {
        var n = e.onUncaughtError;
        n(t.value, { componentStack: t.stack });
      } catch (e) {
        setTimeout(function () {
          throw e;
        });
      }
    }
    function ac(e, t, n) {
      try {
        var r = e.onCaughtError;
        r(n.value, {
          componentStack: n.stack,
          errorBoundary: t.tag === 1 ? t.stateNode : null,
        });
      } catch (e) {
        setTimeout(function () {
          throw e;
        });
      }
    }
    function oc(e, t, n) {
      return (
        (n = Qa(n)),
        (n.tag = 3),
        (n.payload = { element: null }),
        (n.callback = function () {
          ic(e, t);
        }),
        n
      );
    }
    function sc(e) {
      return ((e = Qa(e)), (e.tag = 3), e);
    }
    function cc(e, t, n, r) {
      var i = n.type.getDerivedStateFromError;
      if (typeof i == `function`) {
        var a = r.value;
        ((e.payload = function () {
          return i(a);
        }),
          (e.callback = function () {
            ac(t, n, r);
          }));
      }
      var o = n.stateNode;
      o !== null &&
        typeof o.componentDidCatch == `function` &&
        (e.callback = function () {
          (ac(t, n, r),
            typeof i != `function` &&
              (pu === null ? (pu = new Set([this])) : pu.add(this)));
          var e = r.stack;
          this.componentDidCatch(r.value, {
            componentStack: e === null ? `` : e,
          });
        });
    }
    function lc(e, t, n, r, i) {
      if (
        ((n.flags |= 32768),
        typeof r == `object` && r && typeof r.then == `function`)
      ) {
        if (
          ((t = n.alternate),
          t !== null && sa(t, n, i, !0),
          (n = po.current),
          n !== null)
        ) {
          switch (n.tag) {
            case 31:
            case 13:
              return (
                j === null
                  ? Lu()
                  : n.alternate === null && eu === 0 && (eu = 3),
                (n.flags &= -257),
                (n.flags |= 65536),
                (n.lanes = i),
                r === Pa
                  ? (n.flags |= 16384)
                  : ((t = n.updateQueue),
                    t === null ? (n.updateQueue = new Set([r])) : t.add(r),
                    ed(e, r, i)),
                !1
              );
            case 22:
              return (
                (n.flags |= 65536),
                r === Pa
                  ? (n.flags |= 16384)
                  : ((t = n.updateQueue),
                    t === null
                      ? ((t = {
                          transitions: null,
                          markerInstances: null,
                          retryQueue: new Set([r]),
                        }),
                        (n.updateQueue = t))
                      : ((n = t.retryQueue),
                        n === null ? (t.retryQueue = new Set([r])) : n.add(r)),
                    ed(e, r, i)),
                !1
              );
          }
          throw Error(a(435, n.tag));
        }
        return (ed(e, r, i), Lu(), !1);
      }
      if (k)
        return (
          (t = po.current),
          t === null
            ? (r !== qi && ((t = Error(a(423), { cause: r })), $i(Oi(t, n))),
              (e = e.current.alternate),
              (e.flags |= 65536),
              (i &= -i),
              (e.lanes |= i),
              (r = Oi(r, n)),
              (i = oc(e.stateNode, r, i)),
              to(e, i),
              eu !== 4 && (eu = 2))
            : (!(t.flags & 65536) && (t.flags |= 256),
              (t.flags |= 65536),
              (t.lanes = i),
              r !== qi && ((e = Error(a(422), { cause: r })), $i(Oi(e, n)))),
          !1
        );
      var o = Error(a(520), { cause: r });
      if (
        ((o = Oi(o, n)),
        ou === null ? (ou = [o]) : ou.push(o),
        eu !== 4 && (eu = 2),
        t === null)
      )
        return !0;
      ((r = Oi(r, n)), (n = t));
      do {
        switch (n.tag) {
          case 3:
            return (
              (n.flags |= 65536),
              (e = i & -i),
              (n.lanes |= e),
              (e = oc(n.stateNode, r, e)),
              to(n, e),
              !1
            );
          case 1:
            if (
              ((t = n.type),
              (o = n.stateNode),
              !(n.flags & 128) &&
                (typeof t.getDerivedStateFromError == `function` ||
                  (o !== null &&
                    typeof o.componentDidCatch == `function` &&
                    (pu === null || !pu.has(o)))))
            )
              return (
                (n.flags |= 65536),
                (i &= -i),
                (n.lanes |= i),
                (i = sc(i)),
                cc(i, e, n, r),
                to(n, i),
                !1
              );
        }
        n = n.return;
      } while (n !== null);
      return !1;
    }
    var uc = Error(a(461)),
      I = !1;
    function dc(e, t, n, r) {
      t.child = e === null ? Ja(t, null, n, r) : qa(t, e.child, n, r);
    }
    function fc(e, t, n, r, i) {
      n = n.render;
      var a = t.ref;
      if (`ref` in r) {
        var o = {};
        for (var s in r) s !== `ref` && (o[s] = r[s]);
      } else o = r;
      return (
        la(t),
        (r = Mo(e, t, n, o, a, i)),
        (s = Io()),
        e !== null && !I
          ? (Lo(e, t, i), Ic(e, t, i))
          : (k && s && Bi(t), (t.flags |= 1), dc(e, t, r, i), t.child)
      );
    }
    function pc(e, t, n, r, i) {
      if (e === null) {
        var a = n.type;
        return typeof a == `function` &&
          !yi(a) &&
          a.defaultProps === void 0 &&
          n.compare === null
          ? ((t.tag = 15), (t.type = a), mc(e, t, a, r, i))
          : ((e = Si(n.type, null, r, t, t.mode, i)),
            (e.ref = t.ref),
            (e.return = t),
            (t.child = e));
      }
      if (((a = e.child), !Lc(e, i))) {
        var o = a.memoizedProps;
        if (
          ((n = n.compare),
          (n = n === null ? Nr : n),
          n(o, r) && e.ref === t.ref)
        )
          return Ic(e, t, i);
      }
      return (
        (t.flags |= 1),
        (e = bi(a, r)),
        (e.ref = t.ref),
        (e.return = t),
        (t.child = e)
      );
    }
    function mc(e, t, n, r, i) {
      if (e !== null) {
        var a = e.memoizedProps;
        if (Nr(a, r) && e.ref === t.ref)
          if (((I = !1), (t.pendingProps = r = a), Lc(e, i)))
            e.flags & 131072 && (I = !0);
          else return ((t.lanes = e.lanes), Ic(e, t, i));
      }
      return Sc(e, t, n, r, i);
    }
    function hc(e, t, n, r) {
      var i = r.children,
        a = e === null ? null : e.memoizedState;
      if (
        (e === null &&
          t.stateNode === null &&
          (t.stateNode = {
            _visibility: 1,
            _pendingMarkers: null,
            _retryCache: null,
            _transitions: null,
          }),
        r.mode === `hidden`)
      ) {
        if (t.flags & 128) {
          if (((a = a === null ? n : a.baseLanes | n), e !== null)) {
            for (r = t.child = e.child, i = 0; r !== null;)
              ((i = i | r.lanes | r.childLanes), (r = r.sibling));
            r = i & ~a;
          } else ((r = 0), (t.child = null));
          return _c(e, t, a, n, r);
        }
        if (n & 536870912)
          ((t.memoizedState = { baseLanes: 0, cachePool: null }),
            e !== null && ka(t, a === null ? null : a.cachePool),
            a === null ? uo() : lo(t, a),
            go(t));
        else
          return (
            (r = t.lanes = 536870912),
            _c(e, t, a === null ? n : a.baseLanes | n, n, r)
          );
      } else
        a === null
          ? (e !== null && ka(t, null), uo(), _o(t))
          : (ka(t, a.cachePool), lo(t, a), _o(t), (t.memoizedState = null));
      return (dc(e, t, i, n), t.child);
    }
    function gc(e, t) {
      return (
        (e !== null && e.tag === 22) ||
          t.stateNode !== null ||
          (t.stateNode = {
            _visibility: 1,
            _pendingMarkers: null,
            _retryCache: null,
            _transitions: null,
          }),
        t.sibling
      );
    }
    function _c(e, t, n, r, i) {
      var a = Oa();
      return (
        (a = a === null ? null : { parent: ga._currentValue, pool: a }),
        (t.memoizedState = { baseLanes: n, cachePool: a }),
        e !== null && ka(t, null),
        uo(),
        go(t),
        e !== null && sa(e, t, r, !0),
        (t.childLanes = i),
        null
      );
    }
    function vc(e, t) {
      return (
        (t = jc({ mode: t.mode, children: t.children }, e.mode)),
        (t.ref = e.ref),
        (e.child = t),
        (t.return = e),
        t
      );
    }
    function yc(e, t, n) {
      return (
        qa(t, e.child, null, n),
        (e = vc(t, t.pendingProps)),
        (e.flags |= 2),
        vo(t),
        (t.memoizedState = null),
        e
      );
    }
    function bc(e, t, n) {
      var r = t.pendingProps,
        i = (t.flags & 128) != 0;
      if (((t.flags &= -129), e === null)) {
        if (k) {
          if (r.mode === `hidden`)
            return ((e = vc(t, r)), (t.lanes = 536870912), gc(null, e));
          if (
            (ho(t),
            (e = Wi)
              ? ((e = af(e, Ki)),
                (e = e !== null && e.data === `&` ? e : null),
                e !== null &&
                  ((t.memoizedState = {
                    dehydrated: e,
                    treeContext: Fi === null ? null : { id: Ii, overflow: Li },
                    retryLane: 536870912,
                    hydrationErrors: null,
                  }),
                  (n = Ti(e)),
                  (n.return = t),
                  (t.child = n),
                  (Ui = t),
                  (Wi = null)))
              : (e = null),
            e === null)
          )
            throw Ji(t);
          return ((t.lanes = 536870912), null);
        }
        return vc(t, r);
      }
      var o = e.memoizedState;
      if (o !== null) {
        var s = o.dehydrated;
        if ((ho(t), i))
          if (t.flags & 256) ((t.flags &= -257), (t = yc(e, t, n)));
          else if (t.memoizedState !== null)
            ((t.child = e.child), (t.flags |= 128), (t = null));
          else throw Error(a(558));
        else if (
          (I || sa(e, t, n, !1), (i = (n & e.childLanes) !== 0), I || i)
        ) {
          if (
            ((r = Jl),
            r !== null && ((s = dt(r, n)), s !== 0 && s !== o.retryLane))
          )
            throw ((o.retryLane = s), pi(e, s), Tu(r, e, s), uc);
          (Lu(), (t = yc(e, t, n)));
        } else
          ((e = o.treeContext),
            (Wi = lf(s.nextSibling)),
            (Ui = t),
            (k = !0),
            (Gi = null),
            (Ki = !1),
            e !== null && Hi(t, e),
            (t = vc(t, r)),
            (t.flags |= 4096));
        return t;
      }
      return (
        (e = bi(e.child, { mode: r.mode, children: r.children })),
        (e.ref = t.ref),
        (t.child = e),
        (e.return = t),
        e
      );
    }
    function xc(e, t) {
      var n = t.ref;
      if (n === null) e !== null && e.ref !== null && (t.flags |= 4194816);
      else {
        if (typeof n != `function` && typeof n != `object`) throw Error(a(284));
        (e === null || e.ref !== n) && (t.flags |= 4194816);
      }
    }
    function Sc(e, t, n, r, i) {
      return (
        la(t),
        (n = Mo(e, t, n, r, void 0, i)),
        (r = Io()),
        e !== null && !I
          ? (Lo(e, t, i), Ic(e, t, i))
          : (k && r && Bi(t), (t.flags |= 1), dc(e, t, n, i), t.child)
      );
    }
    function Cc(e, t, n, r, i, a) {
      return (
        la(t),
        (t.updateQueue = null),
        (n = Po(t, r, n, i)),
        No(e),
        (r = Io()),
        e !== null && !I
          ? (Lo(e, t, a), Ic(e, t, a))
          : (k && r && Bi(t), (t.flags |= 1), dc(e, t, n, a), t.child)
      );
    }
    function wc(e, t, n, r, i) {
      if ((la(t), t.stateNode === null)) {
        var a = gi,
          o = n.contextType;
        (typeof o == `object` && o && (a = ua(o)),
          (a = new n(r, a)),
          (t.memoizedState =
            a.state !== null && a.state !== void 0 ? a.state : null),
          (a.updater = Zs),
          (t.stateNode = a),
          (a._reactInternals = t),
          (a = t.stateNode),
          (a.props = r),
          (a.state = t.memoizedState),
          (a.refs = {}),
          Xa(t),
          (o = n.contextType),
          (a.context = typeof o == `object` && o ? ua(o) : gi),
          (a.state = t.memoizedState),
          (o = n.getDerivedStateFromProps),
          typeof o == `function` &&
            (Xs(t, n, o, r), (a.state = t.memoizedState)),
          typeof n.getDerivedStateFromProps == `function` ||
            typeof a.getSnapshotBeforeUpdate == `function` ||
            (typeof a.UNSAFE_componentWillMount != `function` &&
              typeof a.componentWillMount != `function`) ||
            ((o = a.state),
            typeof a.componentWillMount == `function` && a.componentWillMount(),
            typeof a.UNSAFE_componentWillMount == `function` &&
              a.UNSAFE_componentWillMount(),
            o !== a.state && Zs.enqueueReplaceState(a, a.state, null),
            io(t, r, a, i),
            ro(),
            (a.state = t.memoizedState)),
          typeof a.componentDidMount == `function` && (t.flags |= 4194308),
          (r = !0));
      } else if (e === null) {
        a = t.stateNode;
        var s = t.memoizedProps,
          c = ec(n, s);
        a.props = c;
        var l = a.context,
          u = n.contextType;
        ((o = gi), typeof u == `object` && u && (o = ua(u)));
        var d = n.getDerivedStateFromProps;
        ((u =
          typeof d == `function` ||
          typeof a.getSnapshotBeforeUpdate == `function`),
          (s = t.pendingProps !== s),
          u ||
            (typeof a.UNSAFE_componentWillReceiveProps != `function` &&
              typeof a.componentWillReceiveProps != `function`) ||
            ((s || l !== o) && $s(t, a, r, o)),
          (Ya = !1));
        var f = t.memoizedState;
        ((a.state = f),
          io(t, r, a, i),
          ro(),
          (l = t.memoizedState),
          s || f !== l || Ya
            ? (typeof d == `function` &&
                (Xs(t, n, d, r), (l = t.memoizedState)),
              (c = Ya || Qs(t, n, c, r, f, l, o))
                ? (u ||
                    (typeof a.UNSAFE_componentWillMount != `function` &&
                      typeof a.componentWillMount != `function`) ||
                    (typeof a.componentWillMount == `function` &&
                      a.componentWillMount(),
                    typeof a.UNSAFE_componentWillMount == `function` &&
                      a.UNSAFE_componentWillMount()),
                  typeof a.componentDidMount == `function` &&
                    (t.flags |= 4194308))
                : (typeof a.componentDidMount == `function` &&
                    (t.flags |= 4194308),
                  (t.memoizedProps = r),
                  (t.memoizedState = l)),
              (a.props = r),
              (a.state = l),
              (a.context = o),
              (r = c))
            : (typeof a.componentDidMount == `function` && (t.flags |= 4194308),
              (r = !1)));
      } else {
        ((a = t.stateNode),
          Za(e, t),
          (o = t.memoizedProps),
          (u = ec(n, o)),
          (a.props = u),
          (d = t.pendingProps),
          (f = a.context),
          (l = n.contextType),
          (c = gi),
          typeof l == `object` && l && (c = ua(l)),
          (s = n.getDerivedStateFromProps),
          (l =
            typeof s == `function` ||
            typeof a.getSnapshotBeforeUpdate == `function`) ||
            (typeof a.UNSAFE_componentWillReceiveProps != `function` &&
              typeof a.componentWillReceiveProps != `function`) ||
            ((o !== d || f !== c) && $s(t, a, r, c)),
          (Ya = !1),
          (f = t.memoizedState),
          (a.state = f),
          io(t, r, a, i),
          ro());
        var p = t.memoizedState;
        o !== d ||
        f !== p ||
        Ya ||
        (e !== null && e.dependencies !== null && ca(e.dependencies))
          ? (typeof s == `function` && (Xs(t, n, s, r), (p = t.memoizedState)),
            (u =
              Ya ||
              Qs(t, n, u, r, f, p, c) ||
              (e !== null && e.dependencies !== null && ca(e.dependencies)))
              ? (l ||
                  (typeof a.UNSAFE_componentWillUpdate != `function` &&
                    typeof a.componentWillUpdate != `function`) ||
                  (typeof a.componentWillUpdate == `function` &&
                    a.componentWillUpdate(r, p, c),
                  typeof a.UNSAFE_componentWillUpdate == `function` &&
                    a.UNSAFE_componentWillUpdate(r, p, c)),
                typeof a.componentDidUpdate == `function` && (t.flags |= 4),
                typeof a.getSnapshotBeforeUpdate == `function` &&
                  (t.flags |= 1024))
              : (typeof a.componentDidUpdate != `function` ||
                  (o === e.memoizedProps && f === e.memoizedState) ||
                  (t.flags |= 4),
                typeof a.getSnapshotBeforeUpdate != `function` ||
                  (o === e.memoizedProps && f === e.memoizedState) ||
                  (t.flags |= 1024),
                (t.memoizedProps = r),
                (t.memoizedState = p)),
            (a.props = r),
            (a.state = p),
            (a.context = c),
            (r = u))
          : (typeof a.componentDidUpdate != `function` ||
              (o === e.memoizedProps && f === e.memoizedState) ||
              (t.flags |= 4),
            typeof a.getSnapshotBeforeUpdate != `function` ||
              (o === e.memoizedProps && f === e.memoizedState) ||
              (t.flags |= 1024),
            (r = !1));
      }
      return (
        (a = r),
        xc(e, t),
        (r = (t.flags & 128) != 0),
        a || r
          ? ((a = t.stateNode),
            (n =
              r && typeof n.getDerivedStateFromError != `function`
                ? null
                : a.render()),
            (t.flags |= 1),
            e !== null && r
              ? ((t.child = qa(t, e.child, null, i)),
                (t.child = qa(t, null, n, i)))
              : dc(e, t, n, i),
            (t.memoizedState = a.state),
            (e = t.child))
          : (e = Ic(e, t, i)),
        e
      );
    }
    function Tc(e, t, n, r) {
      return (Zi(), (t.flags |= 256), dc(e, t, n, r), t.child);
    }
    var Ec = {
      dehydrated: null,
      treeContext: null,
      retryLane: 0,
      hydrationErrors: null,
    };
    function Dc(e) {
      return { baseLanes: e, cachePool: Aa() };
    }
    function Oc(e, t, n) {
      return ((e = e === null ? 0 : e.childLanes & ~n), t && (e |= iu), e);
    }
    function kc(e, t, n) {
      var r = t.pendingProps,
        i = !1,
        o = (t.flags & 128) != 0,
        s;
      if (
        ((s = o) ||
          (s =
            e !== null && e.memoizedState === null
              ? !1
              : (yo.current & 2) != 0),
        s && ((i = !0), (t.flags &= -129)),
        (s = (t.flags & 32) != 0),
        (t.flags &= -33),
        e === null)
      ) {
        if (k) {
          if (
            (i ? mo(t) : _o(t),
            (e = Wi)
              ? ((e = af(e, Ki)),
                (e = e !== null && e.data !== `&` ? e : null),
                e !== null &&
                  ((t.memoizedState = {
                    dehydrated: e,
                    treeContext: Fi === null ? null : { id: Ii, overflow: Li },
                    retryLane: 536870912,
                    hydrationErrors: null,
                  }),
                  (n = Ti(e)),
                  (n.return = t),
                  (t.child = n),
                  (Ui = t),
                  (Wi = null)))
              : (e = null),
            e === null)
          )
            throw Ji(t);
          return (sf(e) ? (t.lanes = 32) : (t.lanes = 536870912), null);
        }
        var c = r.children;
        return (
          (r = r.fallback),
          i
            ? (_o(t),
              (i = t.mode),
              (c = jc({ mode: `hidden`, children: c }, i)),
              (r = Ci(r, i, n, null)),
              (c.return = t),
              (r.return = t),
              (c.sibling = r),
              (t.child = c),
              (r = t.child),
              (r.memoizedState = Dc(n)),
              (r.childLanes = Oc(e, s, n)),
              (t.memoizedState = Ec),
              gc(null, r))
            : (mo(t), Ac(t, c))
        );
      }
      var l = e.memoizedState;
      if (l !== null && ((c = l.dehydrated), c !== null)) {
        if (o)
          t.flags & 256
            ? (mo(t), (t.flags &= -257), (t = Mc(e, t, n)))
            : t.memoizedState === null
              ? (_o(t),
                (c = r.fallback),
                (i = t.mode),
                (r = jc({ mode: `visible`, children: r.children }, i)),
                (c = Ci(c, i, n, null)),
                (c.flags |= 2),
                (r.return = t),
                (c.return = t),
                (r.sibling = c),
                (t.child = r),
                qa(t, e.child, null, n),
                (r = t.child),
                (r.memoizedState = Dc(n)),
                (r.childLanes = Oc(e, s, n)),
                (t.memoizedState = Ec),
                (t = gc(null, r)))
              : (_o(t), (t.child = e.child), (t.flags |= 128), (t = null));
        else if ((mo(t), sf(c))) {
          if (((s = c.nextSibling && c.nextSibling.dataset), s)) var u = s.dgst;
          ((s = u),
            (r = Error(a(419))),
            (r.stack = ``),
            (r.digest = s),
            $i({ value: r, source: null, stack: null }),
            (t = Mc(e, t, n)));
        } else if (
          (I || sa(e, t, n, !1), (s = (n & e.childLanes) !== 0), I || s)
        ) {
          if (
            ((s = Jl),
            s !== null && ((r = dt(s, n)), r !== 0 && r !== l.retryLane))
          )
            throw ((l.retryLane = r), pi(e, r), Tu(s, e, r), uc);
          (of(c) || Lu(), (t = Mc(e, t, n)));
        } else
          of(c)
            ? ((t.flags |= 192), (t.child = e.child), (t = null))
            : ((e = l.treeContext),
              (Wi = lf(c.nextSibling)),
              (Ui = t),
              (k = !0),
              (Gi = null),
              (Ki = !1),
              e !== null && Hi(t, e),
              (t = Ac(t, r.children)),
              (t.flags |= 4096));
        return t;
      }
      return i
        ? (_o(t),
          (c = r.fallback),
          (i = t.mode),
          (l = e.child),
          (u = l.sibling),
          (r = bi(l, { mode: `hidden`, children: r.children })),
          (r.subtreeFlags = l.subtreeFlags & 65011712),
          u === null
            ? ((c = Ci(c, i, n, null)), (c.flags |= 2))
            : (c = bi(u, c)),
          (c.return = t),
          (r.return = t),
          (r.sibling = c),
          (t.child = r),
          gc(null, r),
          (r = t.child),
          (c = e.child.memoizedState),
          c === null
            ? (c = Dc(n))
            : ((i = c.cachePool),
              i === null
                ? (i = Aa())
                : ((l = ga._currentValue),
                  (i = i.parent === l ? i : { parent: l, pool: l })),
              (c = { baseLanes: c.baseLanes | n, cachePool: i })),
          (r.memoizedState = c),
          (r.childLanes = Oc(e, s, n)),
          (t.memoizedState = Ec),
          gc(e.child, r))
        : (mo(t),
          (n = e.child),
          (e = n.sibling),
          (n = bi(n, { mode: `visible`, children: r.children })),
          (n.return = t),
          (n.sibling = null),
          e !== null &&
            ((s = t.deletions),
            s === null ? ((t.deletions = [e]), (t.flags |= 16)) : s.push(e)),
          (t.child = n),
          (t.memoizedState = null),
          n);
    }
    function Ac(e, t) {
      return (
        (t = jc({ mode: `visible`, children: t }, e.mode)),
        (t.return = e),
        (e.child = t)
      );
    }
    function jc(e, t) {
      return ((e = vi(22, e, null, t)), (e.lanes = 0), e);
    }
    function Mc(e, t, n) {
      return (
        qa(t, e.child, null, n),
        (e = Ac(t, t.pendingProps.children)),
        (e.flags |= 2),
        (t.memoizedState = null),
        e
      );
    }
    function Nc(e, t, n) {
      e.lanes |= t;
      var r = e.alternate;
      (r !== null && (r.lanes |= t), aa(e.return, t, n));
    }
    function Pc(e, t, n, r, i, a) {
      var o = e.memoizedState;
      o === null
        ? (e.memoizedState = {
            isBackwards: t,
            rendering: null,
            renderingStartTime: 0,
            last: r,
            tail: n,
            tailMode: i,
            treeForkCount: a,
          })
        : ((o.isBackwards = t),
          (o.rendering = null),
          (o.renderingStartTime = 0),
          (o.last = r),
          (o.tail = n),
          (o.tailMode = i),
          (o.treeForkCount = a));
    }
    function Fc(e, t, n) {
      var r = t.pendingProps,
        i = r.revealOrder,
        a = r.tail;
      r = r.children;
      var o = yo.current,
        s = (o & 2) != 0;
      if (
        (s ? ((o = (o & 1) | 2), (t.flags |= 128)) : (o &= 1),
        D(yo, o),
        dc(e, t, r, n),
        (r = k ? Mi : 0),
        !s && e !== null && e.flags & 128)
      )
        a: for (e = t.child; e !== null;) {
          if (e.tag === 13) e.memoizedState !== null && Nc(e, n, t);
          else if (e.tag === 19) Nc(e, n, t);
          else if (e.child !== null) {
            ((e.child.return = e), (e = e.child));
            continue;
          }
          if (e === t) break a;
          for (; e.sibling === null;) {
            if (e.return === null || e.return === t) break a;
            e = e.return;
          }
          ((e.sibling.return = e.return), (e = e.sibling));
        }
      switch (i) {
        case `forwards`:
          for (n = t.child, i = null; n !== null;)
            ((e = n.alternate),
              e !== null && bo(e) === null && (i = n),
              (n = n.sibling));
          ((n = i),
            n === null
              ? ((i = t.child), (t.child = null))
              : ((i = n.sibling), (n.sibling = null)),
            Pc(t, !1, i, n, a, r));
          break;
        case `backwards`:
        case `unstable_legacy-backwards`:
          for (n = null, i = t.child, t.child = null; i !== null;) {
            if (((e = i.alternate), e !== null && bo(e) === null)) {
              t.child = i;
              break;
            }
            ((e = i.sibling), (i.sibling = n), (n = i), (i = e));
          }
          Pc(t, !0, n, null, a, r);
          break;
        case `together`:
          Pc(t, !1, null, null, void 0, r);
          break;
        default:
          t.memoizedState = null;
      }
      return t.child;
    }
    function Ic(e, t, n) {
      if (
        (e !== null && (t.dependencies = e.dependencies),
        (tu |= t.lanes),
        (n & t.childLanes) === 0)
      )
        if (e !== null) {
          if ((sa(e, t, n, !1), (n & t.childLanes) === 0)) return null;
        } else return null;
      if (e !== null && t.child !== e.child) throw Error(a(153));
      if (t.child !== null) {
        for (
          e = t.child, n = bi(e, e.pendingProps), t.child = n, n.return = t;
          e.sibling !== null;
        )
          ((e = e.sibling),
            (n = n.sibling = bi(e, e.pendingProps)),
            (n.return = t));
        n.sibling = null;
      }
      return t.child;
    }
    function Lc(e, t) {
      return (e.lanes & t) === 0
        ? ((e = e.dependencies), !!(e !== null && ca(e)))
        : !0;
    }
    function Rc(e, t, n) {
      switch (t.tag) {
        case 3:
          (ve(t, t.stateNode.containerInfo),
            ra(t, ga, e.memoizedState.cache),
            Zi());
          break;
        case 27:
        case 5:
          be(t);
          break;
        case 4:
          ve(t, t.stateNode.containerInfo);
          break;
        case 10:
          ra(t, t.type, t.memoizedProps.value);
          break;
        case 31:
          if (t.memoizedState !== null) return ((t.flags |= 128), ho(t), null);
          break;
        case 13:
          var r = t.memoizedState;
          if (r !== null)
            return r.dehydrated === null
              ? (n & t.child.childLanes) === 0
                ? (mo(t), (e = Ic(e, t, n)), e === null ? null : e.sibling)
                : kc(e, t, n)
              : (mo(t), (t.flags |= 128), null);
          mo(t);
          break;
        case 19:
          var i = (e.flags & 128) != 0;
          if (
            ((r = (n & t.childLanes) !== 0),
            (r ||= (sa(e, t, n, !1), (n & t.childLanes) !== 0)),
            i)
          ) {
            if (r) return Fc(e, t, n);
            t.flags |= 128;
          }
          if (
            ((i = t.memoizedState),
            i !== null &&
              ((i.rendering = null), (i.tail = null), (i.lastEffect = null)),
            D(yo, yo.current),
            r)
          )
            break;
          return null;
        case 22:
          return ((t.lanes = 0), hc(e, t, n, t.pendingProps));
        case 24:
          ra(t, ga, e.memoizedState.cache);
      }
      return Ic(e, t, n);
    }
    function zc(e, t, n) {
      if (e !== null)
        if (e.memoizedProps !== t.pendingProps) I = !0;
        else {
          if (!Lc(e, n) && !(t.flags & 128)) return ((I = !1), Rc(e, t, n));
          I = !!(e.flags & 131072);
        }
      else ((I = !1), k && t.flags & 1048576 && zi(t, Mi, t.index));
      switch (((t.lanes = 0), t.tag)) {
        case 16:
          a: {
            var r = t.pendingProps;
            if (((e = La(t.elementType)), (t.type = e), typeof e == `function`))
              yi(e)
                ? ((r = ec(e, r)), (t.tag = 1), (t = wc(null, t, e, r, n)))
                : ((t.tag = 0), (t = Sc(null, t, e, r, n)));
            else {
              if (e != null) {
                var i = e.$$typeof;
                if (i === S) {
                  ((t.tag = 11), (t = fc(null, t, e, r, n)));
                  break a;
                } else if (i === te) {
                  ((t.tag = 14), (t = pc(null, t, e, r, n)));
                  break a;
                }
              }
              throw ((t = se(e) || e), Error(a(306, t, ``)));
            }
          }
          return t;
        case 0:
          return Sc(e, t, t.type, t.pendingProps, n);
        case 1:
          return ((r = t.type), (i = ec(r, t.pendingProps)), wc(e, t, r, i, n));
        case 3:
          a: {
            if ((ve(t, t.stateNode.containerInfo), e === null))
              throw Error(a(387));
            r = t.pendingProps;
            var o = t.memoizedState;
            ((i = o.element), Za(e, t), io(t, r, null, n));
            var s = t.memoizedState;
            if (
              ((r = s.cache),
              ra(t, ga, r),
              r !== o.cache && oa(t, [ga], n, !0),
              ro(),
              (r = s.element),
              o.isDehydrated)
            )
              if (
                ((o = { element: r, isDehydrated: !1, cache: s.cache }),
                (t.updateQueue.baseState = o),
                (t.memoizedState = o),
                t.flags & 256)
              ) {
                t = Tc(e, t, r, n);
                break a;
              } else if (r !== i) {
                ((i = Oi(Error(a(424)), t)), $i(i), (t = Tc(e, t, r, n)));
                break a;
              } else {
                switch (((e = t.stateNode.containerInfo), e.nodeType)) {
                  case 9:
                    e = e.body;
                    break;
                  default:
                    e = e.nodeName === `HTML` ? e.ownerDocument.body : e;
                }
                for (
                  Wi = lf(e.firstChild),
                    Ui = t,
                    k = !0,
                    Gi = null,
                    Ki = !0,
                    n = Ja(t, null, r, n),
                    t.child = n;
                  n;
                )
                  ((n.flags = (n.flags & -3) | 4096), (n = n.sibling));
              }
            else {
              if ((Zi(), r === i)) {
                t = Ic(e, t, n);
                break a;
              }
              dc(e, t, r, n);
            }
            t = t.child;
          }
          return t;
        case 26:
          return (
            xc(e, t),
            e === null
              ? (n = Af(t.type, null, t.pendingProps, null))
                ? (t.memoizedState = n)
                : k ||
                  ((n = t.type),
                  (e = t.pendingProps),
                  (r = Vd(ge.current).createElement(n)),
                  (r[_t] = t),
                  (r[vt] = e),
                  Fd(r, n, e),
                  At(r),
                  (t.stateNode = r))
              : (t.memoizedState = Af(
                  t.type,
                  e.memoizedProps,
                  t.pendingProps,
                  e.memoizedState,
                )),
            null
          );
        case 27:
          return (
            be(t),
            e === null &&
              k &&
              ((r = t.stateNode = pf(t.type, t.pendingProps, ge.current)),
              (Ui = t),
              (Ki = !0),
              (i = Wi),
              Qd(t.type) ? ((uf = i), (Wi = lf(r.firstChild))) : (Wi = i)),
            dc(e, t, t.pendingProps.children, n),
            xc(e, t),
            e === null && (t.flags |= 4194304),
            t.child
          );
        case 5:
          return (
            e === null &&
              k &&
              ((i = r = Wi) &&
                ((r = nf(r, t.type, t.pendingProps, Ki)),
                r === null
                  ? (i = !1)
                  : ((t.stateNode = r),
                    (Ui = t),
                    (Wi = lf(r.firstChild)),
                    (Ki = !1),
                    (i = !0))),
              i || Ji(t)),
            be(t),
            (i = t.type),
            (o = t.pendingProps),
            (s = e === null ? null : e.memoizedProps),
            (r = o.children),
            Wd(i, o) ? (r = null) : s !== null && Wd(i, s) && (t.flags |= 32),
            t.memoizedState !== null &&
              ((i = Mo(e, t, Fo, null, null, n)), (Qf._currentValue = i)),
            xc(e, t),
            dc(e, t, r, n),
            t.child
          );
        case 6:
          return (
            e === null &&
              k &&
              ((e = n = Wi) &&
                ((n = rf(n, t.pendingProps, Ki)),
                n === null
                  ? (e = !1)
                  : ((t.stateNode = n), (Ui = t), (Wi = null), (e = !0))),
              e || Ji(t)),
            null
          );
        case 13:
          return kc(e, t, n);
        case 4:
          return (
            ve(t, t.stateNode.containerInfo),
            (r = t.pendingProps),
            e === null ? (t.child = qa(t, null, r, n)) : dc(e, t, r, n),
            t.child
          );
        case 11:
          return fc(e, t, t.type, t.pendingProps, n);
        case 7:
          return (dc(e, t, t.pendingProps, n), t.child);
        case 8:
          return (dc(e, t, t.pendingProps.children, n), t.child);
        case 12:
          return (dc(e, t, t.pendingProps.children, n), t.child);
        case 10:
          return (
            (r = t.pendingProps),
            ra(t, t.type, r.value),
            dc(e, t, r.children, n),
            t.child
          );
        case 9:
          return (
            (i = t.type._context),
            (r = t.pendingProps.children),
            la(t),
            (i = ua(i)),
            (r = r(i)),
            (t.flags |= 1),
            dc(e, t, r, n),
            t.child
          );
        case 14:
          return pc(e, t, t.type, t.pendingProps, n);
        case 15:
          return mc(e, t, t.type, t.pendingProps, n);
        case 19:
          return Fc(e, t, n);
        case 31:
          return bc(e, t, n);
        case 22:
          return hc(e, t, n, t.pendingProps);
        case 24:
          return (
            la(t),
            (r = ua(ga)),
            e === null
              ? ((i = Oa()),
                i === null &&
                  ((i = Jl),
                  (o = _a()),
                  (i.pooledCache = o),
                  o.refCount++,
                  o !== null && (i.pooledCacheLanes |= n),
                  (i = o)),
                (t.memoizedState = { parent: r, cache: i }),
                Xa(t),
                ra(t, ga, i))
              : ((e.lanes & n) !== 0 && (Za(e, t), io(t, null, null, n), ro()),
                (i = e.memoizedState),
                (o = t.memoizedState),
                i.parent === r
                  ? ((r = o.cache),
                    ra(t, ga, r),
                    r !== i.cache && oa(t, [ga], n, !0))
                  : ((i = { parent: r, cache: r }),
                    (t.memoizedState = i),
                    t.lanes === 0 &&
                      (t.memoizedState = t.updateQueue.baseState = i),
                    ra(t, ga, r))),
            dc(e, t, t.pendingProps.children, n),
            t.child
          );
        case 29:
          throw t.pendingProps;
      }
      throw Error(a(156, t.tag));
    }
    function Bc(e) {
      e.flags |= 4;
    }
    function Vc(e, t, n, r, i) {
      if (((t = (e.mode & 32) != 0) && (t = !1), t)) {
        if (((e.flags |= 16777216), (i & 335544128) === i))
          if (e.stateNode.complete) e.flags |= 8192;
          else if (Pu()) e.flags |= 8192;
          else throw ((Ra = Pa), Ma);
      } else e.flags &= -16777217;
    }
    function Hc(e, t) {
      if (t.type !== `stylesheet` || t.state.loading & 4) e.flags &= -16777217;
      else if (((e.flags |= 16777216), !Wf(t)))
        if (Pu()) e.flags |= 8192;
        else throw ((Ra = Pa), Ma);
    }
    function Uc(e, t) {
      (t !== null && (e.flags |= 4),
        e.flags & 16384 &&
          ((t = e.tag === 22 ? 536870912 : at()), (e.lanes |= t), (au |= t)));
    }
    function Wc(e, t) {
      if (!k)
        switch (e.tailMode) {
          case `hidden`:
            t = e.tail;
            for (var n = null; t !== null;)
              (t.alternate !== null && (n = t), (t = t.sibling));
            n === null ? (e.tail = null) : (n.sibling = null);
            break;
          case `collapsed`:
            n = e.tail;
            for (var r = null; n !== null;)
              (n.alternate !== null && (r = n), (n = n.sibling));
            r === null
              ? t || e.tail === null
                ? (e.tail = null)
                : (e.tail.sibling = null)
              : (r.sibling = null);
        }
    }
    function Gc(e) {
      var t = e.alternate !== null && e.alternate.child === e.child,
        n = 0,
        r = 0;
      if (t)
        for (var i = e.child; i !== null;)
          ((n |= i.lanes | i.childLanes),
            (r |= i.subtreeFlags & 65011712),
            (r |= i.flags & 65011712),
            (i.return = e),
            (i = i.sibling));
      else
        for (i = e.child; i !== null;)
          ((n |= i.lanes | i.childLanes),
            (r |= i.subtreeFlags),
            (r |= i.flags),
            (i.return = e),
            (i = i.sibling));
      return ((e.subtreeFlags |= r), (e.childLanes = n), t);
    }
    function Kc(e, t, n) {
      var r = t.pendingProps;
      switch ((Vi(t), t.tag)) {
        case 16:
        case 15:
        case 0:
        case 11:
        case 7:
        case 8:
        case 12:
        case 9:
        case 14:
          return (Gc(t), null);
        case 1:
          return (Gc(t), null);
        case 3:
          return (
            (n = t.stateNode),
            (r = null),
            e !== null && (r = e.memoizedState.cache),
            t.memoizedState.cache !== r && (t.flags |= 2048),
            ia(ga),
            ye(),
            n.pendingContext &&
              ((n.context = n.pendingContext), (n.pendingContext = null)),
            (e === null || e.child === null) &&
              (Xi(t)
                ? Bc(t)
                : e === null ||
                  (e.memoizedState.isDehydrated && !(t.flags & 256)) ||
                  ((t.flags |= 1024), Qi())),
            Gc(t),
            null
          );
        case 26:
          var i = t.type,
            o = t.memoizedState;
          return (
            e === null
              ? (Bc(t),
                o === null ? (Gc(t), Vc(t, i, null, r, n)) : (Gc(t), Hc(t, o)))
              : o
                ? o === e.memoizedState
                  ? (Gc(t), (t.flags &= -16777217))
                  : (Bc(t), Gc(t), Hc(t, o))
                : ((e = e.memoizedProps),
                  e !== r && Bc(t),
                  Gc(t),
                  Vc(t, i, e, r, n)),
            null
          );
        case 27:
          if (
            (xe(t),
            (n = ge.current),
            (i = t.type),
            e !== null && t.stateNode != null)
          )
            e.memoizedProps !== r && Bc(t);
          else {
            if (!r) {
              if (t.stateNode === null) throw Error(a(166));
              return (Gc(t), null);
            }
            ((e = me.current),
              Xi(t) ? A(t, e) : ((e = pf(i, r, n)), (t.stateNode = e), Bc(t)));
          }
          return (Gc(t), null);
        case 5:
          if ((xe(t), (i = t.type), e !== null && t.stateNode != null))
            e.memoizedProps !== r && Bc(t);
          else {
            if (!r) {
              if (t.stateNode === null) throw Error(a(166));
              return (Gc(t), null);
            }
            if (((o = me.current), Xi(t))) A(t, o);
            else {
              var s = Vd(ge.current);
              switch (o) {
                case 1:
                  o = s.createElementNS(`http://www.w3.org/2000/svg`, i);
                  break;
                case 2:
                  o = s.createElementNS(
                    `http://www.w3.org/1998/Math/MathML`,
                    i,
                  );
                  break;
                default:
                  switch (i) {
                    case `svg`:
                      o = s.createElementNS(`http://www.w3.org/2000/svg`, i);
                      break;
                    case `math`:
                      o = s.createElementNS(
                        `http://www.w3.org/1998/Math/MathML`,
                        i,
                      );
                      break;
                    case `script`:
                      ((o = s.createElement(`div`)),
                        (o.innerHTML = `<script><\/script>`),
                        (o = o.removeChild(o.firstChild)));
                      break;
                    case `select`:
                      ((o =
                        typeof r.is == `string`
                          ? s.createElement(`select`, { is: r.is })
                          : s.createElement(`select`)),
                        r.multiple
                          ? (o.multiple = !0)
                          : r.size && (o.size = r.size));
                      break;
                    default:
                      o =
                        typeof r.is == `string`
                          ? s.createElement(i, { is: r.is })
                          : s.createElement(i);
                  }
              }
              ((o[_t] = t), (o[vt] = r));
              a: for (s = t.child; s !== null;) {
                if (s.tag === 5 || s.tag === 6) o.appendChild(s.stateNode);
                else if (s.tag !== 4 && s.tag !== 27 && s.child !== null) {
                  ((s.child.return = s), (s = s.child));
                  continue;
                }
                if (s === t) break a;
                for (; s.sibling === null;) {
                  if (s.return === null || s.return === t) break a;
                  s = s.return;
                }
                ((s.sibling.return = s.return), (s = s.sibling));
              }
              t.stateNode = o;
              a: switch ((Fd(o, i, r), i)) {
                case `button`:
                case `input`:
                case `select`:
                case `textarea`:
                  r = !!r.autoFocus;
                  break a;
                case `img`:
                  r = !0;
                  break a;
                default:
                  r = !1;
              }
              r && Bc(t);
            }
          }
          return (
            Gc(t),
            Vc(
              t,
              t.type,
              e === null ? null : e.memoizedProps,
              t.pendingProps,
              n,
            ),
            null
          );
        case 6:
          if (e && t.stateNode != null) e.memoizedProps !== r && Bc(t);
          else {
            if (typeof r != `string` && t.stateNode === null)
              throw Error(a(166));
            if (((e = ge.current), Xi(t))) {
              if (
                ((e = t.stateNode),
                (n = t.memoizedProps),
                (r = null),
                (i = Ui),
                i !== null)
              )
                switch (i.tag) {
                  case 27:
                  case 5:
                    r = i.memoizedProps;
                }
              ((e[_t] = t),
                (e = !!(
                  e.nodeValue === n ||
                  (r !== null && !0 === r.suppressHydrationWarning) ||
                  Nd(e.nodeValue, n)
                )),
                e || Ji(t, !0));
            } else
              ((e = Vd(e).createTextNode(r)), (e[_t] = t), (t.stateNode = e));
          }
          return (Gc(t), null);
        case 31:
          if (((n = t.memoizedState), e === null || e.memoizedState !== null)) {
            if (((r = Xi(t)), n !== null)) {
              if (e === null) {
                if (!r) throw Error(a(318));
                if (
                  ((e = t.memoizedState),
                  (e = e === null ? null : e.dehydrated),
                  !e)
                )
                  throw Error(a(557));
                e[_t] = t;
              } else
                (Zi(),
                  !(t.flags & 128) && (t.memoizedState = null),
                  (t.flags |= 4));
              (Gc(t), (e = !1));
            } else
              ((n = Qi()),
                e !== null &&
                  e.memoizedState !== null &&
                  (e.memoizedState.hydrationErrors = n),
                (e = !0));
            if (!e) return t.flags & 256 ? (vo(t), t) : (vo(t), null);
            if (t.flags & 128) throw Error(a(558));
          }
          return (Gc(t), null);
        case 13:
          if (
            ((r = t.memoizedState),
            e === null ||
              (e.memoizedState !== null && e.memoizedState.dehydrated !== null))
          ) {
            if (((i = Xi(t)), r !== null && r.dehydrated !== null)) {
              if (e === null) {
                if (!i) throw Error(a(318));
                if (
                  ((i = t.memoizedState),
                  (i = i === null ? null : i.dehydrated),
                  !i)
                )
                  throw Error(a(317));
                i[_t] = t;
              } else
                (Zi(),
                  !(t.flags & 128) && (t.memoizedState = null),
                  (t.flags |= 4));
              (Gc(t), (i = !1));
            } else
              ((i = Qi()),
                e !== null &&
                  e.memoizedState !== null &&
                  (e.memoizedState.hydrationErrors = i),
                (i = !0));
            if (!i) return t.flags & 256 ? (vo(t), t) : (vo(t), null);
          }
          return (
            vo(t),
            t.flags & 128
              ? ((t.lanes = n), t)
              : ((n = r !== null),
                (e = e !== null && e.memoizedState !== null),
                n &&
                  ((r = t.child),
                  (i = null),
                  r.alternate !== null &&
                    r.alternate.memoizedState !== null &&
                    r.alternate.memoizedState.cachePool !== null &&
                    (i = r.alternate.memoizedState.cachePool.pool),
                  (o = null),
                  r.memoizedState !== null &&
                    r.memoizedState.cachePool !== null &&
                    (o = r.memoizedState.cachePool.pool),
                  o !== i && (r.flags |= 2048)),
                n !== e && n && (t.child.flags |= 8192),
                Uc(t, t.updateQueue),
                Gc(t),
                null)
          );
        case 4:
          return (
            ye(),
            e === null && Ed(t.stateNode.containerInfo),
            Gc(t),
            null
          );
        case 10:
          return (ia(t.type), Gc(t), null);
        case 19:
          if ((pe(yo), (r = t.memoizedState), r === null)) return (Gc(t), null);
          if (((i = (t.flags & 128) != 0), (o = r.rendering), o === null))
            if (i) Wc(r, !1);
            else {
              if (eu !== 0 || (e !== null && e.flags & 128))
                for (e = t.child; e !== null;) {
                  if (((o = bo(e)), o !== null)) {
                    for (
                      t.flags |= 128,
                        Wc(r, !1),
                        e = o.updateQueue,
                        t.updateQueue = e,
                        Uc(t, e),
                        t.subtreeFlags = 0,
                        e = n,
                        n = t.child;
                      n !== null;
                    )
                      (xi(n, e), (n = n.sibling));
                    return (
                      D(yo, (yo.current & 1) | 2),
                      k && Ri(t, r.treeForkCount),
                      t.child
                    );
                  }
                  e = e.sibling;
                }
              r.tail !== null &&
                Ie() > du &&
                ((t.flags |= 128), (i = !0), Wc(r, !1), (t.lanes = 4194304));
            }
          else {
            if (!i)
              if (((e = bo(o)), e !== null)) {
                if (
                  ((t.flags |= 128),
                  (i = !0),
                  (e = e.updateQueue),
                  (t.updateQueue = e),
                  Uc(t, e),
                  Wc(r, !0),
                  r.tail === null &&
                    r.tailMode === `hidden` &&
                    !o.alternate &&
                    !k)
                )
                  return (Gc(t), null);
              } else
                2 * Ie() - r.renderingStartTime > du &&
                  n !== 536870912 &&
                  ((t.flags |= 128), (i = !0), Wc(r, !1), (t.lanes = 4194304));
            r.isBackwards
              ? ((o.sibling = t.child), (t.child = o))
              : ((e = r.last),
                e === null ? (t.child = o) : (e.sibling = o),
                (r.last = o));
          }
          return r.tail === null
            ? (Gc(t), null)
            : ((e = r.tail),
              (r.rendering = e),
              (r.tail = e.sibling),
              (r.renderingStartTime = Ie()),
              (e.sibling = null),
              (n = yo.current),
              D(yo, i ? (n & 1) | 2 : n & 1),
              k && Ri(t, r.treeForkCount),
              e);
        case 22:
        case 23:
          return (
            vo(t),
            fo(),
            (r = t.memoizedState !== null),
            e === null
              ? r && (t.flags |= 8192)
              : (e.memoizedState !== null) !== r && (t.flags |= 8192),
            r
              ? n & 536870912 &&
                !(t.flags & 128) &&
                (Gc(t), t.subtreeFlags & 6 && (t.flags |= 8192))
              : Gc(t),
            (n = t.updateQueue),
            n !== null && Uc(t, n.retryQueue),
            (n = null),
            e !== null &&
              e.memoizedState !== null &&
              e.memoizedState.cachePool !== null &&
              (n = e.memoizedState.cachePool.pool),
            (r = null),
            t.memoizedState !== null &&
              t.memoizedState.cachePool !== null &&
              (r = t.memoizedState.cachePool.pool),
            r !== n && (t.flags |= 2048),
            e !== null && pe(Da),
            null
          );
        case 24:
          return (
            (n = null),
            e !== null && (n = e.memoizedState.cache),
            t.memoizedState.cache !== n && (t.flags |= 2048),
            ia(ga),
            Gc(t),
            null
          );
        case 25:
          return null;
        case 30:
          return null;
      }
      throw Error(a(156, t.tag));
    }
    function qc(e, t) {
      switch ((Vi(t), t.tag)) {
        case 1:
          return (
            (e = t.flags),
            e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
          );
        case 3:
          return (
            ia(ga),
            ye(),
            (e = t.flags),
            e & 65536 && !(e & 128) ? ((t.flags = (e & -65537) | 128), t) : null
          );
        case 26:
        case 27:
        case 5:
          return (xe(t), null);
        case 31:
          if (t.memoizedState !== null) {
            if ((vo(t), t.alternate === null)) throw Error(a(340));
            Zi();
          }
          return (
            (e = t.flags),
            e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
          );
        case 13:
          if (
            (vo(t), (e = t.memoizedState), e !== null && e.dehydrated !== null)
          ) {
            if (t.alternate === null) throw Error(a(340));
            Zi();
          }
          return (
            (e = t.flags),
            e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
          );
        case 19:
          return (pe(yo), null);
        case 4:
          return (ye(), null);
        case 10:
          return (ia(t.type), null);
        case 22:
        case 23:
          return (
            vo(t),
            fo(),
            e !== null && pe(Da),
            (e = t.flags),
            e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
          );
        case 24:
          return (ia(ga), null);
        case 25:
          return null;
        default:
          return null;
      }
    }
    function Jc(e, t) {
      switch ((Vi(t), t.tag)) {
        case 3:
          (ia(ga), ye());
          break;
        case 26:
        case 27:
        case 5:
          xe(t);
          break;
        case 4:
          ye();
          break;
        case 31:
          t.memoizedState !== null && vo(t);
          break;
        case 13:
          vo(t);
          break;
        case 19:
          pe(yo);
          break;
        case 10:
          ia(t.type);
          break;
        case 22:
        case 23:
          (vo(t), fo(), e !== null && pe(Da));
          break;
        case 24:
          ia(ga);
      }
    }
    function Yc(e, t) {
      try {
        var n = t.updateQueue,
          r = n === null ? null : n.lastEffect;
        if (r !== null) {
          var i = r.next;
          n = i;
          do {
            if ((n.tag & e) === e) {
              r = void 0;
              var a = n.create,
                o = n.inst;
              ((r = a()), (o.destroy = r));
            }
            n = n.next;
          } while (n !== i);
        }
      } catch (e) {
        H(t, t.return, e);
      }
    }
    function Xc(e, t, n) {
      try {
        var r = t.updateQueue,
          i = r === null ? null : r.lastEffect;
        if (i !== null) {
          var a = i.next;
          r = a;
          do {
            if ((r.tag & e) === e) {
              var o = r.inst,
                s = o.destroy;
              if (s !== void 0) {
                ((o.destroy = void 0), (i = t));
                var c = n,
                  l = s;
                try {
                  l();
                } catch (e) {
                  H(i, c, e);
                }
              }
            }
            r = r.next;
          } while (r !== a);
        }
      } catch (e) {
        H(t, t.return, e);
      }
    }
    function Zc(e) {
      var t = e.updateQueue;
      if (t !== null) {
        var n = e.stateNode;
        try {
          oo(t, n);
        } catch (t) {
          H(e, e.return, t);
        }
      }
    }
    function Qc(e, t, n) {
      ((n.props = ec(e.type, e.memoizedProps)), (n.state = e.memoizedState));
      try {
        n.componentWillUnmount();
      } catch (n) {
        H(e, t, n);
      }
    }
    function $c(e, t) {
      try {
        var n = e.ref;
        if (n !== null) {
          switch (e.tag) {
            case 26:
            case 27:
            case 5:
              var r = e.stateNode;
              break;
            case 30:
              r = e.stateNode;
              break;
            default:
              r = e.stateNode;
          }
          typeof n == `function` ? (e.refCleanup = n(r)) : (n.current = r);
        }
      } catch (n) {
        H(e, t, n);
      }
    }
    function el(e, t) {
      var n = e.ref,
        r = e.refCleanup;
      if (n !== null)
        if (typeof r == `function`)
          try {
            r();
          } catch (n) {
            H(e, t, n);
          } finally {
            ((e.refCleanup = null),
              (e = e.alternate),
              e != null && (e.refCleanup = null));
          }
        else if (typeof n == `function`)
          try {
            n(null);
          } catch (n) {
            H(e, t, n);
          }
        else n.current = null;
    }
    function tl(e) {
      var t = e.type,
        n = e.memoizedProps,
        r = e.stateNode;
      try {
        a: switch (t) {
          case `button`:
          case `input`:
          case `select`:
          case `textarea`:
            n.autoFocus && r.focus();
            break a;
          case `img`:
            n.src ? (r.src = n.src) : n.srcSet && (r.srcset = n.srcSet);
        }
      } catch (t) {
        H(e, e.return, t);
      }
    }
    function nl(e, t, n) {
      try {
        var r = e.stateNode;
        (Id(r, e.type, n, t), (r[vt] = t));
      } catch (t) {
        H(e, e.return, t);
      }
    }
    function rl(e) {
      return (
        e.tag === 5 ||
        e.tag === 3 ||
        e.tag === 26 ||
        (e.tag === 27 && Qd(e.type)) ||
        e.tag === 4
      );
    }
    function il(e) {
      a: for (;;) {
        for (; e.sibling === null;) {
          if (e.return === null || rl(e.return)) return null;
          e = e.return;
        }
        for (
          e.sibling.return = e.return, e = e.sibling;
          e.tag !== 5 && e.tag !== 6 && e.tag !== 18;
        ) {
          if (
            (e.tag === 27 && Qd(e.type)) ||
            e.flags & 2 ||
            e.child === null ||
            e.tag === 4
          )
            continue a;
          ((e.child.return = e), (e = e.child));
        }
        if (!(e.flags & 2)) return e.stateNode;
      }
    }
    function al(e, t, n) {
      var r = e.tag;
      if (r === 5 || r === 6)
        ((e = e.stateNode),
          t
            ? (n.nodeType === 9
                ? n.body
                : n.nodeName === `HTML`
                  ? n.ownerDocument.body
                  : n
              ).insertBefore(e, t)
            : ((t =
                n.nodeType === 9
                  ? n.body
                  : n.nodeName === `HTML`
                    ? n.ownerDocument.body
                    : n),
              t.appendChild(e),
              (n = n._reactRootContainer),
              n != null || t.onclick !== null || (t.onclick = dn)));
      else if (
        r !== 4 &&
        (r === 27 && Qd(e.type) && ((n = e.stateNode), (t = null)),
        (e = e.child),
        e !== null)
      )
        for (al(e, t, n), e = e.sibling; e !== null;)
          (al(e, t, n), (e = e.sibling));
    }
    function ol(e, t, n) {
      var r = e.tag;
      if (r === 5 || r === 6)
        ((e = e.stateNode), t ? n.insertBefore(e, t) : n.appendChild(e));
      else if (
        r !== 4 &&
        (r === 27 && Qd(e.type) && (n = e.stateNode), (e = e.child), e !== null)
      )
        for (ol(e, t, n), e = e.sibling; e !== null;)
          (ol(e, t, n), (e = e.sibling));
    }
    function sl(e) {
      var t = e.stateNode,
        n = e.memoizedProps;
      try {
        for (var r = e.type, i = t.attributes; i.length;)
          t.removeAttributeNode(i[0]);
        (Fd(t, r, n), (t[_t] = e), (t[vt] = n));
      } catch (t) {
        H(e, e.return, t);
      }
    }
    var cl = !1,
      ll = !1,
      ul = !1,
      dl = typeof WeakSet == `function` ? WeakSet : Set,
      fl = null;
    function pl(e, t) {
      if (((e = e.containerInfo), (zd = sp), (e = Lr(e)), Rr(e))) {
        if (`selectionStart` in e)
          var n = { start: e.selectionStart, end: e.selectionEnd };
        else
          a: {
            n = ((n = e.ownerDocument) && n.defaultView) || window;
            var r = n.getSelection && n.getSelection();
            if (r && r.rangeCount !== 0) {
              n = r.anchorNode;
              var i = r.anchorOffset,
                o = r.focusNode;
              r = r.focusOffset;
              try {
                (n.nodeType, o.nodeType);
              } catch {
                n = null;
                break a;
              }
              var s = 0,
                c = -1,
                l = -1,
                u = 0,
                d = 0,
                f = e,
                p = null;
              b: for (;;) {
                for (
                  var m;
                  f !== n || (i !== 0 && f.nodeType !== 3) || (c = s + i),
                    f !== o || (r !== 0 && f.nodeType !== 3) || (l = s + r),
                    f.nodeType === 3 && (s += f.nodeValue.length),
                    (m = f.firstChild) !== null;
                )
                  ((p = f), (f = m));
                for (;;) {
                  if (f === e) break b;
                  if (
                    (p === n && ++u === i && (c = s),
                    p === o && ++d === r && (l = s),
                    (m = f.nextSibling) !== null)
                  )
                    break;
                  ((f = p), (p = f.parentNode));
                }
                f = m;
              }
              n = c === -1 || l === -1 ? null : { start: c, end: l };
            } else n = null;
          }
        n ||= { start: 0, end: 0 };
      } else n = null;
      for (
        Bd = { focusedElem: e, selectionRange: n }, sp = !1, fl = t;
        fl !== null;
      )
        if (((t = fl), (e = t.child), t.subtreeFlags & 1028 && e !== null))
          ((e.return = t), (fl = e));
        else
          for (; fl !== null;) {
            switch (((t = fl), (o = t.alternate), (e = t.flags), t.tag)) {
              case 0:
                if (
                  e & 4 &&
                  ((e = t.updateQueue),
                  (e = e === null ? null : e.events),
                  e !== null)
                )
                  for (n = 0; n < e.length; n++)
                    ((i = e[n]), (i.ref.impl = i.nextImpl));
                break;
              case 11:
              case 15:
                break;
              case 1:
                if (e & 1024 && o !== null) {
                  ((e = void 0),
                    (n = t),
                    (i = o.memoizedProps),
                    (o = o.memoizedState),
                    (r = n.stateNode));
                  try {
                    var h = ec(n.type, i);
                    ((e = r.getSnapshotBeforeUpdate(h, o)),
                      (r.__reactInternalSnapshotBeforeUpdate = e));
                  } catch (e) {
                    H(n, n.return, e);
                  }
                }
                break;
              case 3:
                if (e & 1024) {
                  if (
                    ((e = t.stateNode.containerInfo), (n = e.nodeType), n === 9)
                  )
                    tf(e);
                  else if (n === 1)
                    switch (e.nodeName) {
                      case `HEAD`:
                      case `HTML`:
                      case `BODY`:
                        tf(e);
                        break;
                      default:
                        e.textContent = ``;
                    }
                }
                break;
              case 5:
              case 26:
              case 27:
              case 6:
              case 4:
              case 17:
                break;
              default:
                if (e & 1024) throw Error(a(163));
            }
            if (((e = t.sibling), e !== null)) {
              ((e.return = t.return), (fl = e));
              break;
            }
            fl = t.return;
          }
    }
    function ml(e, t, n) {
      var r = n.flags;
      switch (n.tag) {
        case 0:
        case 11:
        case 15:
          (kl(e, n), r & 4 && Yc(5, n));
          break;
        case 1:
          if ((kl(e, n), r & 4))
            if (((e = n.stateNode), t === null))
              try {
                e.componentDidMount();
              } catch (e) {
                H(n, n.return, e);
              }
            else {
              var i = ec(n.type, t.memoizedProps);
              t = t.memoizedState;
              try {
                e.componentDidUpdate(
                  i,
                  t,
                  e.__reactInternalSnapshotBeforeUpdate,
                );
              } catch (e) {
                H(n, n.return, e);
              }
            }
          (r & 64 && Zc(n), r & 512 && $c(n, n.return));
          break;
        case 3:
          if ((kl(e, n), r & 64 && ((e = n.updateQueue), e !== null))) {
            if (((t = null), n.child !== null))
              switch (n.child.tag) {
                case 27:
                case 5:
                  t = n.child.stateNode;
                  break;
                case 1:
                  t = n.child.stateNode;
              }
            try {
              oo(e, t);
            } catch (e) {
              H(n, n.return, e);
            }
          }
          break;
        case 27:
          t === null && r & 4 && sl(n);
        case 26:
        case 5:
          (kl(e, n), t === null && r & 4 && tl(n), r & 512 && $c(n, n.return));
          break;
        case 12:
          kl(e, n);
          break;
        case 31:
          (kl(e, n), r & 4 && bl(e, n));
          break;
        case 13:
          (kl(e, n),
            r & 4 && xl(e, n),
            r & 64 &&
              ((e = n.memoizedState),
              e !== null &&
                ((e = e.dehydrated),
                e !== null && ((n = rd.bind(null, n)), cf(e, n)))));
          break;
        case 22:
          if (((r = n.memoizedState !== null || cl), !r)) {
            ((t = (t !== null && t.memoizedState !== null) || ll), (i = cl));
            var a = ll;
            ((cl = r),
              (ll = t) && !a
                ? jl(e, n, (n.subtreeFlags & 8772) != 0)
                : kl(e, n),
              (cl = i),
              (ll = a));
          }
          break;
        case 30:
          break;
        default:
          kl(e, n);
      }
    }
    function hl(e) {
      var t = e.alternate;
      (t !== null && ((e.alternate = null), hl(t)),
        (e.child = null),
        (e.deletions = null),
        (e.sibling = null),
        e.tag === 5 && ((t = e.stateNode), t !== null && Tt(t)),
        (e.stateNode = null),
        (e.return = null),
        (e.dependencies = null),
        (e.memoizedProps = null),
        (e.memoizedState = null),
        (e.pendingProps = null),
        (e.stateNode = null),
        (e.updateQueue = null));
    }
    var gl = null,
      _l = !1;
    function vl(e, t, n) {
      for (n = n.child; n !== null;) (yl(e, t, n), (n = n.sibling));
    }
    function yl(e, t, n) {
      if (Ke && typeof Ke.onCommitFiberUnmount == `function`)
        try {
          Ke.onCommitFiberUnmount(Ge, n);
        } catch {}
      switch (n.tag) {
        case 26:
          (ll || el(n, t),
            vl(e, t, n),
            n.memoizedState
              ? n.memoizedState.count--
              : n.stateNode &&
                ((n = n.stateNode), n.parentNode.removeChild(n)));
          break;
        case 27:
          ll || el(n, t);
          var r = gl,
            i = _l;
          (Qd(n.type) && ((gl = n.stateNode), (_l = !1)),
            vl(e, t, n),
            mf(n.stateNode),
            (gl = r),
            (_l = i));
          break;
        case 5:
          ll || el(n, t);
        case 6:
          if (
            ((r = gl),
            (i = _l),
            (gl = null),
            vl(e, t, n),
            (gl = r),
            (_l = i),
            gl !== null)
          )
            if (_l)
              try {
                (gl.nodeType === 9
                  ? gl.body
                  : gl.nodeName === `HTML`
                    ? gl.ownerDocument.body
                    : gl
                ).removeChild(n.stateNode);
              } catch (e) {
                H(n, t, e);
              }
            else
              try {
                gl.removeChild(n.stateNode);
              } catch (e) {
                H(n, t, e);
              }
          break;
        case 18:
          gl !== null &&
            (_l
              ? ((e = gl),
                $d(
                  e.nodeType === 9
                    ? e.body
                    : e.nodeName === `HTML`
                      ? e.ownerDocument.body
                      : e,
                  n.stateNode,
                ),
                Np(e))
              : $d(gl, n.stateNode));
          break;
        case 4:
          ((r = gl),
            (i = _l),
            (gl = n.stateNode.containerInfo),
            (_l = !0),
            vl(e, t, n),
            (gl = r),
            (_l = i));
          break;
        case 0:
        case 11:
        case 14:
        case 15:
          (Xc(2, n, t), ll || Xc(4, n, t), vl(e, t, n));
          break;
        case 1:
          (ll ||
            (el(n, t),
            (r = n.stateNode),
            typeof r.componentWillUnmount == `function` && Qc(n, t, r)),
            vl(e, t, n));
          break;
        case 21:
          vl(e, t, n);
          break;
        case 22:
          ((ll = (r = ll) || n.memoizedState !== null), vl(e, t, n), (ll = r));
          break;
        default:
          vl(e, t, n);
      }
    }
    function bl(e, t) {
      if (
        t.memoizedState === null &&
        ((e = t.alternate), e !== null && ((e = e.memoizedState), e !== null))
      ) {
        e = e.dehydrated;
        try {
          Np(e);
        } catch (e) {
          H(t, t.return, e);
        }
      }
    }
    function xl(e, t) {
      if (
        t.memoizedState === null &&
        ((e = t.alternate),
        e !== null &&
          ((e = e.memoizedState),
          e !== null && ((e = e.dehydrated), e !== null)))
      )
        try {
          Np(e);
        } catch (e) {
          H(t, t.return, e);
        }
    }
    function Sl(e) {
      switch (e.tag) {
        case 31:
        case 13:
        case 19:
          var t = e.stateNode;
          return (t === null && (t = e.stateNode = new dl()), t);
        case 22:
          return (
            (e = e.stateNode),
            (t = e._retryCache),
            t === null && (t = e._retryCache = new dl()),
            t
          );
        default:
          throw Error(a(435, e.tag));
      }
    }
    function Cl(e, t) {
      var n = Sl(e);
      t.forEach(function (t) {
        if (!n.has(t)) {
          n.add(t);
          var r = id.bind(null, e, t);
          t.then(r, r);
        }
      });
    }
    function wl(e, t) {
      var n = t.deletions;
      if (n !== null)
        for (var r = 0; r < n.length; r++) {
          var i = n[r],
            o = e,
            s = t,
            c = s;
          a: for (; c !== null;) {
            switch (c.tag) {
              case 27:
                if (Qd(c.type)) {
                  ((gl = c.stateNode), (_l = !1));
                  break a;
                }
                break;
              case 5:
                ((gl = c.stateNode), (_l = !1));
                break a;
              case 3:
              case 4:
                ((gl = c.stateNode.containerInfo), (_l = !0));
                break a;
            }
            c = c.return;
          }
          if (gl === null) throw Error(a(160));
          (yl(o, s, i),
            (gl = null),
            (_l = !1),
            (o = i.alternate),
            o !== null && (o.return = null),
            (i.return = null));
        }
      if (t.subtreeFlags & 13886)
        for (t = t.child; t !== null;) (El(t, e), (t = t.sibling));
    }
    var Tl = null;
    function El(e, t) {
      var n = e.alternate,
        r = e.flags;
      switch (e.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          (wl(t, e),
            Dl(e),
            r & 4 && (Xc(3, e, e.return), Yc(3, e), Xc(5, e, e.return)));
          break;
        case 1:
          (wl(t, e),
            Dl(e),
            r & 512 && (ll || n === null || el(n, n.return)),
            r & 64 &&
              cl &&
              ((e = e.updateQueue),
              e !== null &&
                ((r = e.callbacks),
                r !== null &&
                  ((n = e.shared.hiddenCallbacks),
                  (e.shared.hiddenCallbacks = n === null ? r : n.concat(r))))));
          break;
        case 26:
          var i = Tl;
          if (
            (wl(t, e),
            Dl(e),
            r & 512 && (ll || n === null || el(n, n.return)),
            r & 4)
          ) {
            var o = n === null ? null : n.memoizedState;
            if (((r = e.memoizedState), n === null))
              if (r === null)
                if (e.stateNode === null) {
                  a: {
                    ((r = e.type),
                      (n = e.memoizedProps),
                      (i = i.ownerDocument || i));
                    b: switch (r) {
                      case `title`:
                        ((o = i.getElementsByTagName(`title`)[0]),
                          (!o ||
                            o[wt] ||
                            o[_t] ||
                            o.namespaceURI === `http://www.w3.org/2000/svg` ||
                            o.hasAttribute(`itemprop`)) &&
                            ((o = i.createElement(r)),
                            i.head.insertBefore(
                              o,
                              i.querySelector(`head > title`),
                            )),
                          Fd(o, r, n),
                          (o[_t] = e),
                          At(o),
                          (r = o));
                        break a;
                      case `link`:
                        var s = Hf(`link`, `href`, i).get(r + (n.href || ``));
                        if (s) {
                          for (var c = 0; c < s.length; c++)
                            if (
                              ((o = s[c]),
                              o.getAttribute(`href`) ===
                                (n.href == null || n.href === ``
                                  ? null
                                  : n.href) &&
                                o.getAttribute(`rel`) ===
                                  (n.rel == null ? null : n.rel) &&
                                o.getAttribute(`title`) ===
                                  (n.title == null ? null : n.title) &&
                                o.getAttribute(`crossorigin`) ===
                                  (n.crossOrigin == null
                                    ? null
                                    : n.crossOrigin))
                            ) {
                              s.splice(c, 1);
                              break b;
                            }
                        }
                        ((o = i.createElement(r)),
                          Fd(o, r, n),
                          i.head.appendChild(o));
                        break;
                      case `meta`:
                        if (
                          (s = Hf(`meta`, `content`, i).get(
                            r + (n.content || ``),
                          ))
                        ) {
                          for (c = 0; c < s.length; c++)
                            if (
                              ((o = s[c]),
                              o.getAttribute(`content`) ===
                                (n.content == null ? null : `` + n.content) &&
                                o.getAttribute(`name`) ===
                                  (n.name == null ? null : n.name) &&
                                o.getAttribute(`property`) ===
                                  (n.property == null ? null : n.property) &&
                                o.getAttribute(`http-equiv`) ===
                                  (n.httpEquiv == null ? null : n.httpEquiv) &&
                                o.getAttribute(`charset`) ===
                                  (n.charSet == null ? null : n.charSet))
                            ) {
                              s.splice(c, 1);
                              break b;
                            }
                        }
                        ((o = i.createElement(r)),
                          Fd(o, r, n),
                          i.head.appendChild(o));
                        break;
                      default:
                        throw Error(a(468, r));
                    }
                    ((o[_t] = e), At(o), (r = o));
                  }
                  e.stateNode = r;
                } else $(i, e.type, e.stateNode);
              else e.stateNode = Lf(i, r, e.memoizedProps);
            else
              o === r
                ? r === null &&
                  e.stateNode !== null &&
                  nl(e, e.memoizedProps, n.memoizedProps)
                : (o === null
                    ? n.stateNode !== null &&
                      ((n = n.stateNode), n.parentNode.removeChild(n))
                    : o.count--,
                  r === null
                    ? $(i, e.type, e.stateNode)
                    : Lf(i, r, e.memoizedProps));
          }
          break;
        case 27:
          (wl(t, e),
            Dl(e),
            r & 512 && (ll || n === null || el(n, n.return)),
            n !== null && r & 4 && nl(e, e.memoizedProps, n.memoizedProps));
          break;
        case 5:
          if (
            (wl(t, e),
            Dl(e),
            r & 512 && (ll || n === null || el(n, n.return)),
            e.flags & 32)
          ) {
            i = e.stateNode;
            try {
              nn(i, ``);
            } catch (t) {
              H(e, e.return, t);
            }
          }
          (r & 4 &&
            e.stateNode != null &&
            ((i = e.memoizedProps), nl(e, i, n === null ? i : n.memoizedProps)),
            r & 1024 && (ul = !0));
          break;
        case 6:
          if ((wl(t, e), Dl(e), r & 4)) {
            if (e.stateNode === null) throw Error(a(162));
            ((r = e.memoizedProps), (n = e.stateNode));
            try {
              n.nodeValue = r;
            } catch (t) {
              H(e, e.return, t);
            }
          }
          break;
        case 3:
          if (
            ((Vf = null),
            (i = Tl),
            (Tl = _f(t.containerInfo)),
            wl(t, e),
            (Tl = i),
            Dl(e),
            r & 4 && n !== null && n.memoizedState.isDehydrated)
          )
            try {
              Np(t.containerInfo);
            } catch (t) {
              H(e, e.return, t);
            }
          ul && ((ul = !1), Ol(e));
          break;
        case 4:
          ((r = Tl),
            (Tl = _f(e.stateNode.containerInfo)),
            wl(t, e),
            Dl(e),
            (Tl = r));
          break;
        case 12:
          (wl(t, e), Dl(e));
          break;
        case 31:
          (wl(t, e),
            Dl(e),
            r & 4 &&
              ((r = e.updateQueue),
              r !== null && ((e.updateQueue = null), Cl(e, r))));
          break;
        case 13:
          (wl(t, e),
            Dl(e),
            e.child.flags & 8192 &&
              (e.memoizedState !== null) !=
                (n !== null && n.memoizedState !== null) &&
              (lu = Ie()),
            r & 4 &&
              ((r = e.updateQueue),
              r !== null && ((e.updateQueue = null), Cl(e, r))));
          break;
        case 22:
          i = e.memoizedState !== null;
          var l = n !== null && n.memoizedState !== null,
            u = cl,
            d = ll;
          if (
            ((cl = u || i),
            (ll = d || l),
            wl(t, e),
            (ll = d),
            (cl = u),
            Dl(e),
            r & 8192)
          )
            a: for (
              t = e.stateNode,
                t._visibility = i ? t._visibility & -2 : t._visibility | 1,
                i && (n === null || l || cl || ll || Al(e)),
                n = null,
                t = e;
              ;
            ) {
              if (t.tag === 5 || t.tag === 26) {
                if (n === null) {
                  l = n = t;
                  try {
                    if (((o = l.stateNode), i))
                      ((s = o.style),
                        typeof s.setProperty == `function`
                          ? s.setProperty(`display`, `none`, `important`)
                          : (s.display = `none`));
                    else {
                      c = l.stateNode;
                      var f = l.memoizedProps.style,
                        p =
                          f != null && f.hasOwnProperty(`display`)
                            ? f.display
                            : null;
                      c.style.display =
                        p == null || typeof p == `boolean`
                          ? ``
                          : (`` + p).trim();
                    }
                  } catch (e) {
                    H(l, l.return, e);
                  }
                }
              } else if (t.tag === 6) {
                if (n === null) {
                  l = t;
                  try {
                    l.stateNode.nodeValue = i ? `` : l.memoizedProps;
                  } catch (e) {
                    H(l, l.return, e);
                  }
                }
              } else if (t.tag === 18) {
                if (n === null) {
                  l = t;
                  try {
                    var m = l.stateNode;
                    i ? ef(m, !0) : ef(l.stateNode, !1);
                  } catch (e) {
                    H(l, l.return, e);
                  }
                }
              } else if (
                ((t.tag !== 22 && t.tag !== 23) ||
                  t.memoizedState === null ||
                  t === e) &&
                t.child !== null
              ) {
                ((t.child.return = t), (t = t.child));
                continue;
              }
              if (t === e) break a;
              for (; t.sibling === null;) {
                if (t.return === null || t.return === e) break a;
                (n === t && (n = null), (t = t.return));
              }
              (n === t && (n = null),
                (t.sibling.return = t.return),
                (t = t.sibling));
            }
          r & 4 &&
            ((r = e.updateQueue),
            r !== null &&
              ((n = r.retryQueue),
              n !== null && ((r.retryQueue = null), Cl(e, n))));
          break;
        case 19:
          (wl(t, e),
            Dl(e),
            r & 4 &&
              ((r = e.updateQueue),
              r !== null && ((e.updateQueue = null), Cl(e, r))));
          break;
        case 30:
          break;
        case 21:
          break;
        default:
          (wl(t, e), Dl(e));
      }
    }
    function Dl(e) {
      var t = e.flags;
      if (t & 2) {
        try {
          for (var n, r = e.return; r !== null;) {
            if (rl(r)) {
              n = r;
              break;
            }
            r = r.return;
          }
          if (n == null) throw Error(a(160));
          switch (n.tag) {
            case 27:
              var i = n.stateNode;
              ol(e, il(e), i);
              break;
            case 5:
              var o = n.stateNode;
              (n.flags & 32 && (nn(o, ``), (n.flags &= -33)), ol(e, il(e), o));
              break;
            case 3:
            case 4:
              var s = n.stateNode.containerInfo;
              al(e, il(e), s);
              break;
            default:
              throw Error(a(161));
          }
        } catch (t) {
          H(e, e.return, t);
        }
        e.flags &= -3;
      }
      t & 4096 && (e.flags &= -4097);
    }
    function Ol(e) {
      if (e.subtreeFlags & 1024)
        for (e = e.child; e !== null;) {
          var t = e;
          (Ol(t),
            t.tag === 5 && t.flags & 1024 && t.stateNode.reset(),
            (e = e.sibling));
        }
    }
    function kl(e, t) {
      if (t.subtreeFlags & 8772)
        for (t = t.child; t !== null;) (ml(e, t.alternate, t), (t = t.sibling));
    }
    function Al(e) {
      for (e = e.child; e !== null;) {
        var t = e;
        switch (t.tag) {
          case 0:
          case 11:
          case 14:
          case 15:
            (Xc(4, t, t.return), Al(t));
            break;
          case 1:
            el(t, t.return);
            var n = t.stateNode;
            (typeof n.componentWillUnmount == `function` && Qc(t, t.return, n),
              Al(t));
            break;
          case 27:
            mf(t.stateNode);
          case 26:
          case 5:
            (el(t, t.return), Al(t));
            break;
          case 22:
            t.memoizedState === null && Al(t);
            break;
          case 30:
            Al(t);
            break;
          default:
            Al(t);
        }
        e = e.sibling;
      }
    }
    function jl(e, t, n) {
      for (n &&= (t.subtreeFlags & 8772) != 0, t = t.child; t !== null;) {
        var r = t.alternate,
          i = e,
          a = t,
          o = a.flags;
        switch (a.tag) {
          case 0:
          case 11:
          case 15:
            (jl(i, a, n), Yc(4, a));
            break;
          case 1:
            if (
              (jl(i, a, n),
              (r = a),
              (i = r.stateNode),
              typeof i.componentDidMount == `function`)
            )
              try {
                i.componentDidMount();
              } catch (e) {
                H(r, r.return, e);
              }
            if (((r = a), (i = r.updateQueue), i !== null)) {
              var s = r.stateNode;
              try {
                var c = i.shared.hiddenCallbacks;
                if (c !== null)
                  for (
                    i.shared.hiddenCallbacks = null, i = 0;
                    i < c.length;
                    i++
                  )
                    ao(c[i], s);
              } catch (e) {
                H(r, r.return, e);
              }
            }
            (n && o & 64 && Zc(a), $c(a, a.return));
            break;
          case 27:
            sl(a);
          case 26:
          case 5:
            (jl(i, a, n), n && r === null && o & 4 && tl(a), $c(a, a.return));
            break;
          case 12:
            jl(i, a, n);
            break;
          case 31:
            (jl(i, a, n), n && o & 4 && bl(i, a));
            break;
          case 13:
            (jl(i, a, n), n && o & 4 && xl(i, a));
            break;
          case 22:
            (a.memoizedState === null && jl(i, a, n), $c(a, a.return));
            break;
          case 30:
            break;
          default:
            jl(i, a, n);
        }
        t = t.sibling;
      }
    }
    function Ml(e, t) {
      var n = null;
      (e !== null &&
        e.memoizedState !== null &&
        e.memoizedState.cachePool !== null &&
        (n = e.memoizedState.cachePool.pool),
        (e = null),
        t.memoizedState !== null &&
          t.memoizedState.cachePool !== null &&
          (e = t.memoizedState.cachePool.pool),
        e !== n && (e != null && e.refCount++, n != null && va(n)));
    }
    function Nl(e, t) {
      ((e = null),
        t.alternate !== null && (e = t.alternate.memoizedState.cache),
        (t = t.memoizedState.cache),
        t !== e && (t.refCount++, e != null && va(e)));
    }
    function Pl(e, t, n, r) {
      if (t.subtreeFlags & 10256)
        for (t = t.child; t !== null;) (Fl(e, t, n, r), (t = t.sibling));
    }
    function Fl(e, t, n, r) {
      var i = t.flags;
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          (Pl(e, t, n, r), i & 2048 && Yc(9, t));
          break;
        case 1:
          Pl(e, t, n, r);
          break;
        case 3:
          (Pl(e, t, n, r),
            i & 2048 &&
              ((e = null),
              t.alternate !== null && (e = t.alternate.memoizedState.cache),
              (t = t.memoizedState.cache),
              t !== e && (t.refCount++, e != null && va(e))));
          break;
        case 12:
          if (i & 2048) {
            (Pl(e, t, n, r), (e = t.stateNode));
            try {
              var a = t.memoizedProps,
                o = a.id,
                s = a.onPostCommit;
              typeof s == `function` &&
                s(
                  o,
                  t.alternate === null ? `mount` : `update`,
                  e.passiveEffectDuration,
                  -0,
                );
            } catch (e) {
              H(t, t.return, e);
            }
          } else Pl(e, t, n, r);
          break;
        case 31:
          Pl(e, t, n, r);
          break;
        case 13:
          Pl(e, t, n, r);
          break;
        case 23:
          break;
        case 22:
          ((a = t.stateNode),
            (o = t.alternate),
            t.memoizedState === null
              ? a._visibility & 2
                ? Pl(e, t, n, r)
                : ((a._visibility |= 2),
                  Il(e, t, n, r, (t.subtreeFlags & 10256) != 0 || !1))
              : a._visibility & 2
                ? Pl(e, t, n, r)
                : Ll(e, t),
            i & 2048 && Ml(o, t));
          break;
        case 24:
          (Pl(e, t, n, r), i & 2048 && Nl(t.alternate, t));
          break;
        default:
          Pl(e, t, n, r);
      }
    }
    function Il(e, t, n, r, i) {
      for (
        i &&= (t.subtreeFlags & 10256) != 0 || !1, t = t.child;
        t !== null;
      ) {
        var a = e,
          o = t,
          s = n,
          c = r,
          l = o.flags;
        switch (o.tag) {
          case 0:
          case 11:
          case 15:
            (Il(a, o, s, c, i), Yc(8, o));
            break;
          case 23:
            break;
          case 22:
            var u = o.stateNode;
            (o.memoizedState === null
              ? ((u._visibility |= 2), Il(a, o, s, c, i))
              : u._visibility & 2
                ? Il(a, o, s, c, i)
                : Ll(a, o),
              i && l & 2048 && Ml(o.alternate, o));
            break;
          case 24:
            (Il(a, o, s, c, i), i && l & 2048 && Nl(o.alternate, o));
            break;
          default:
            Il(a, o, s, c, i);
        }
        t = t.sibling;
      }
    }
    function Ll(e, t) {
      if (t.subtreeFlags & 10256)
        for (t = t.child; t !== null;) {
          var n = e,
            r = t,
            i = r.flags;
          switch (r.tag) {
            case 22:
              (Ll(n, r), i & 2048 && Ml(r.alternate, r));
              break;
            case 24:
              (Ll(n, r), i & 2048 && Nl(r.alternate, r));
              break;
            default:
              Ll(n, r);
          }
          t = t.sibling;
        }
    }
    var Rl = 8192;
    function zl(e, t, n) {
      if (e.subtreeFlags & Rl)
        for (e = e.child; e !== null;) (Bl(e, t, n), (e = e.sibling));
    }
    function Bl(e, t, n) {
      switch (e.tag) {
        case 26:
          (zl(e, t, n),
            e.flags & Rl &&
              e.memoizedState !== null &&
              Gf(n, Tl, e.memoizedState, e.memoizedProps));
          break;
        case 5:
          zl(e, t, n);
          break;
        case 3:
        case 4:
          var r = Tl;
          ((Tl = _f(e.stateNode.containerInfo)), zl(e, t, n), (Tl = r));
          break;
        case 22:
          e.memoizedState === null &&
            ((r = e.alternate),
            r !== null && r.memoizedState !== null
              ? ((r = Rl), (Rl = 16777216), zl(e, t, n), (Rl = r))
              : zl(e, t, n));
          break;
        default:
          zl(e, t, n);
      }
    }
    function Vl(e) {
      var t = e.alternate;
      if (t !== null && ((e = t.child), e !== null)) {
        t.child = null;
        do ((t = e.sibling), (e.sibling = null), (e = t));
        while (e !== null);
      }
    }
    function Hl(e) {
      var t = e.deletions;
      if (e.flags & 16) {
        if (t !== null)
          for (var n = 0; n < t.length; n++) {
            var r = t[n];
            ((fl = r), Gl(r, e));
          }
        Vl(e);
      }
      if (e.subtreeFlags & 10256)
        for (e = e.child; e !== null;) (Ul(e), (e = e.sibling));
    }
    function Ul(e) {
      switch (e.tag) {
        case 0:
        case 11:
        case 15:
          (Hl(e), e.flags & 2048 && Xc(9, e, e.return));
          break;
        case 3:
          Hl(e);
          break;
        case 12:
          Hl(e);
          break;
        case 22:
          var t = e.stateNode;
          e.memoizedState !== null &&
          t._visibility & 2 &&
          (e.return === null || e.return.tag !== 13)
            ? ((t._visibility &= -3), Wl(e))
            : Hl(e);
          break;
        default:
          Hl(e);
      }
    }
    function Wl(e) {
      var t = e.deletions;
      if (e.flags & 16) {
        if (t !== null)
          for (var n = 0; n < t.length; n++) {
            var r = t[n];
            ((fl = r), Gl(r, e));
          }
        Vl(e);
      }
      for (e = e.child; e !== null;) {
        switch (((t = e), t.tag)) {
          case 0:
          case 11:
          case 15:
            (Xc(8, t, t.return), Wl(t));
            break;
          case 22:
            ((n = t.stateNode),
              n._visibility & 2 && ((n._visibility &= -3), Wl(t)));
            break;
          default:
            Wl(t);
        }
        e = e.sibling;
      }
    }
    function Gl(e, t) {
      for (; fl !== null;) {
        var n = fl;
        switch (n.tag) {
          case 0:
          case 11:
          case 15:
            Xc(8, n, t);
            break;
          case 23:
          case 22:
            if (
              n.memoizedState !== null &&
              n.memoizedState.cachePool !== null
            ) {
              var r = n.memoizedState.cachePool.pool;
              r != null && r.refCount++;
            }
            break;
          case 24:
            va(n.memoizedState.cache);
        }
        if (((r = n.child), r !== null)) ((r.return = n), (fl = r));
        else
          a: for (n = e; fl !== null;) {
            r = fl;
            var i = r.sibling,
              a = r.return;
            if ((hl(r), r === n)) {
              fl = null;
              break a;
            }
            if (i !== null) {
              ((i.return = a), (fl = i));
              break a;
            }
            fl = a;
          }
      }
    }
    var Kl = {
        getCacheForType: function (e) {
          var t = ua(ga),
            n = t.data.get(e);
          return (n === void 0 && ((n = e()), t.data.set(e, n)), n);
        },
        cacheSignal: function () {
          return ua(ga).controller.signal;
        },
      },
      ql = typeof WeakMap == `function` ? WeakMap : Map,
      L = 0,
      Jl = null,
      R = null,
      z = 0,
      B = 0,
      Yl = null,
      Xl = !1,
      Zl = !1,
      Ql = !1,
      $l = 0,
      eu = 0,
      tu = 0,
      nu = 0,
      ru = 0,
      iu = 0,
      au = 0,
      ou = null,
      su = null,
      cu = !1,
      lu = 0,
      uu = 0,
      du = 1 / 0,
      fu = null,
      pu = null,
      mu = 0,
      hu = null,
      gu = null,
      _u = 0,
      vu = 0,
      yu = null,
      bu = null,
      xu = 0,
      Su = null;
    function Cu() {
      return L & 2 && z !== 0 ? z & -z : T.T === null ? mt() : _d();
    }
    function wu() {
      if (iu === 0)
        if (!(z & 536870912) || k) {
          var e = $e;
          (($e <<= 1), !($e & 3932160) && ($e = 262144), (iu = e));
        } else iu = 536870912;
      return ((e = po.current), e !== null && (e.flags |= 32), iu);
    }
    function Tu(e, t, n) {
      (((e === Jl && (B === 2 || B === 9)) || e.cancelPendingCommit !== null) &&
        (Mu(e, 0), ku(e, z, iu, !1)),
        st(e, n),
        (!(L & 2) || e !== Jl) &&
          (e === Jl && (!(L & 2) && (nu |= n), eu === 4 && ku(e, z, iu, !1)),
          fd(e)));
    }
    function Eu(e, t, n) {
      if (L & 6) throw Error(a(327));
      var r = (!n && (t & 127) == 0 && (t & e.expiredLanes) === 0) || rt(e, t),
        i = r ? Bu(e, t) : Ru(e, t, !0),
        o = r;
      do {
        if (i === 0) {
          Zl && !r && ku(e, t, 0, !1);
          break;
        } else {
          if (((n = e.current.alternate), o && !Ou(n))) {
            ((i = Ru(e, t, !1)), (o = !1));
            continue;
          }
          if (i === 2) {
            if (((o = t), e.errorRecoveryDisabledLanes & o)) var s = 0;
            else
              ((s = e.pendingLanes & -536870913),
                (s = s === 0 ? (s & 536870912 ? 536870912 : 0) : s));
            if (s !== 0) {
              t = s;
              a: {
                var c = e;
                i = ou;
                var l = c.current.memoizedState.isDehydrated;
                if (
                  (l && (Mu(c, s).flags |= 256), (s = Ru(c, s, !1)), s !== 2)
                ) {
                  if (Ql && !l) {
                    ((c.errorRecoveryDisabledLanes |= o), (nu |= o), (i = 4));
                    break a;
                  }
                  ((o = su),
                    (su = i),
                    o !== null &&
                      (su === null ? (su = o) : su.push.apply(su, o)));
                }
                i = s;
              }
              if (((o = !1), i !== 2)) continue;
            }
          }
          if (i === 1) {
            (Mu(e, 0), ku(e, t, 0, !0));
            break;
          }
          a: {
            switch (((r = e), (o = i), o)) {
              case 0:
              case 1:
                throw Error(a(345));
              case 4:
                if ((t & 4194048) !== t) break;
              case 6:
                ku(r, t, iu, !Xl);
                break a;
              case 2:
                su = null;
                break;
              case 3:
              case 5:
                break;
              default:
                throw Error(a(329));
            }
            if ((t & 62914560) === t && ((i = lu + 300 - Ie()), 10 < i)) {
              if ((ku(r, t, iu, !Xl), nt(r, 0, !0) !== 0)) break a;
              ((_u = t),
                (r.timeoutHandle = qd(
                  Du.bind(
                    null,
                    r,
                    n,
                    su,
                    fu,
                    cu,
                    t,
                    iu,
                    nu,
                    au,
                    Xl,
                    o,
                    `Throttled`,
                    -0,
                    0,
                  ),
                  i,
                )));
              break a;
            }
            Du(r, n, su, fu, cu, t, iu, nu, au, Xl, o, null, -0, 0);
          }
        }
        break;
      } while (1);
      fd(e);
    }
    function Du(e, t, n, r, i, a, o, s, c, l, u, d, f, p) {
      if (
        ((e.timeoutHandle = -1),
        (d = t.subtreeFlags),
        d & 8192 || (d & 16785408) == 16785408)
      ) {
        ((d = {
          stylesheets: null,
          count: 0,
          imgCount: 0,
          imgBytes: 0,
          suspenseyImages: [],
          waitingForImages: !0,
          waitingForViewTransition: !1,
          unsuspend: dn,
        }),
          Bl(t, a, d));
        var m =
          (a & 62914560) === a
            ? lu - Ie()
            : (a & 4194048) === a
              ? uu - Ie()
              : 0;
        if (((m = qf(d, m)), m !== null)) {
          ((_u = a),
            (e.cancelPendingCommit = m(
              qu.bind(null, e, t, a, n, r, i, o, s, c, u, d, null, f, p),
            )),
            ku(e, a, o, !l));
          return;
        }
      }
      qu(e, t, a, n, r, i, o, s, c);
    }
    function Ou(e) {
      for (var t = e; ;) {
        var n = t.tag;
        if (
          (n === 0 || n === 11 || n === 15) &&
          t.flags & 16384 &&
          ((n = t.updateQueue), n !== null && ((n = n.stores), n !== null))
        )
          for (var r = 0; r < n.length; r++) {
            var i = n[r],
              a = i.getSnapshot;
            i = i.value;
            try {
              if (!Mr(a(), i)) return !1;
            } catch {
              return !1;
            }
          }
        if (((n = t.child), t.subtreeFlags & 16384 && n !== null))
          ((n.return = t), (t = n));
        else {
          if (t === e) break;
          for (; t.sibling === null;) {
            if (t.return === null || t.return === e) return !0;
            t = t.return;
          }
          ((t.sibling.return = t.return), (t = t.sibling));
        }
      }
      return !0;
    }
    function ku(e, t, n, r) {
      ((t &= ~ru),
        (t &= ~nu),
        (e.suspendedLanes |= t),
        (e.pingedLanes &= ~t),
        r && (e.warmLanes |= t),
        (r = e.expirationTimes));
      for (var i = t; 0 < i;) {
        var a = 31 - Je(i),
          o = 1 << a;
        ((r[a] = -1), (i &= ~o));
      }
      n !== 0 && lt(e, n, t);
    }
    function Au() {
      return L & 6 ? !0 : (U(0, !1), !1);
    }
    function ju() {
      if (R !== null) {
        if (B === 0) var e = R.return;
        else ((e = R), (na = ta = null), Ro(e), (Va = null), (Ha = 0), (e = R));
        for (; e !== null;) (Jc(e.alternate, e), (e = e.return));
        R = null;
      }
    }
    function Mu(e, t) {
      var n = e.timeoutHandle;
      (n !== -1 && ((e.timeoutHandle = -1), Jd(n)),
        (n = e.cancelPendingCommit),
        n !== null && ((e.cancelPendingCommit = null), n()),
        (_u = 0),
        ju(),
        (Jl = e),
        (R = n = bi(e.current, null)),
        (z = t),
        (B = 0),
        (Yl = null),
        (Xl = !1),
        (Zl = rt(e, t)),
        (Ql = !1),
        (au = iu = ru = nu = tu = eu = 0),
        (su = ou = null),
        (cu = !1),
        t & 8 && (t |= t & 32));
      var r = e.entangledLanes;
      if (r !== 0)
        for (e = e.entanglements, r &= t; 0 < r;) {
          var i = 31 - Je(r),
            a = 1 << i;
          ((t |= e[i]), (r &= ~a));
        }
      return (($l = t), ui(), n);
    }
    function Nu(e, t) {
      ((M = null),
        (T.H = Js),
        t === ja || t === Na
          ? ((t = za()), (B = 3))
          : t === Ma
            ? ((t = za()), (B = 4))
            : (B =
                t === uc
                  ? 8
                  : typeof t == `object` && t && typeof t.then == `function`
                    ? 6
                    : 1),
        (Yl = t),
        R === null && ((eu = 1), ic(e, Oi(t, e.current))));
    }
    function Pu() {
      var e = po.current;
      return e === null
        ? !0
        : (z & 4194048) === z
          ? j === null
          : (z & 62914560) === z || z & 536870912
            ? e === j
            : !1;
    }
    function Fu() {
      var e = T.H;
      return ((T.H = Js), e === null ? Js : e);
    }
    function Iu() {
      var e = T.A;
      return ((T.A = Kl), e);
    }
    function Lu() {
      ((eu = 4),
        Xl || ((z & 4194048) !== z && po.current !== null) || (Zl = !0),
        (!(tu & 134217727) && !(nu & 134217727)) ||
          Jl === null ||
          ku(Jl, z, iu, !1));
    }
    function Ru(e, t, n) {
      var r = L;
      L |= 2;
      var i = Fu(),
        a = Iu();
      ((Jl !== e || z !== t) && ((fu = null), Mu(e, t)), (t = !1));
      var o = eu;
      a: do
        try {
          if (B !== 0 && R !== null) {
            var s = R,
              c = Yl;
            switch (B) {
              case 8:
                (ju(), (o = 6));
                break a;
              case 3:
              case 2:
              case 9:
              case 6:
                po.current === null && (t = !0);
                var l = B;
                if (((B = 0), (Yl = null), Wu(e, s, c, l), n && Zl)) {
                  o = 0;
                  break a;
                }
                break;
              default:
                ((l = B), (B = 0), (Yl = null), Wu(e, s, c, l));
            }
          }
          (zu(), (o = eu));
          break;
        } catch (t) {
          Nu(e, t);
        }
      while (1);
      return (
        t && e.shellSuspendCounter++,
        (na = ta = null),
        (L = r),
        (T.H = i),
        (T.A = a),
        R === null && ((Jl = null), (z = 0), ui()),
        o
      );
    }
    function zu() {
      for (; R !== null;) Hu(R);
    }
    function Bu(e, t) {
      var n = L;
      L |= 2;
      var r = Fu(),
        i = Iu();
      Jl !== e || z !== t
        ? ((fu = null), (du = Ie() + 500), Mu(e, t))
        : (Zl = rt(e, t));
      a: do
        try {
          if (B !== 0 && R !== null) {
            t = R;
            var o = Yl;
            b: switch (B) {
              case 1:
                ((B = 0), (Yl = null), Wu(e, t, o, 1));
                break;
              case 2:
              case 9:
                if (Fa(o)) {
                  ((B = 0), (Yl = null), Uu(t));
                  break;
                }
                ((t = function () {
                  ((B !== 2 && B !== 9) || Jl !== e || (B = 7), fd(e));
                }),
                  o.then(t, t));
                break a;
              case 3:
                B = 7;
                break a;
              case 4:
                B = 5;
                break a;
              case 7:
                Fa(o)
                  ? ((B = 0), (Yl = null), Uu(t))
                  : ((B = 0), (Yl = null), Wu(e, t, o, 7));
                break;
              case 5:
                var s = null;
                switch (R.tag) {
                  case 26:
                    s = R.memoizedState;
                  case 5:
                  case 27:
                    var c = R;
                    if (s ? Wf(s) : c.stateNode.complete) {
                      ((B = 0), (Yl = null));
                      var l = c.sibling;
                      if (l !== null) R = l;
                      else {
                        var u = c.return;
                        u === null ? (R = null) : ((R = u), Gu(u));
                      }
                      break b;
                    }
                }
                ((B = 0), (Yl = null), Wu(e, t, o, 5));
                break;
              case 6:
                ((B = 0), (Yl = null), Wu(e, t, o, 6));
                break;
              case 8:
                (ju(), (eu = 6));
                break a;
              default:
                throw Error(a(462));
            }
          }
          Vu();
          break;
        } catch (t) {
          Nu(e, t);
        }
      while (1);
      return (
        (na = ta = null),
        (T.H = r),
        (T.A = i),
        (L = n),
        R === null ? ((Jl = null), (z = 0), ui(), eu) : 0
      );
    }
    function Vu() {
      for (; R !== null && !Pe();) Hu(R);
    }
    function Hu(e) {
      var t = zc(e.alternate, e, $l);
      ((e.memoizedProps = e.pendingProps), t === null ? Gu(e) : (R = t));
    }
    function Uu(e) {
      var t = e,
        n = t.alternate;
      switch (t.tag) {
        case 15:
        case 0:
          t = Cc(n, t, t.pendingProps, t.type, void 0, z);
          break;
        case 11:
          t = Cc(n, t, t.pendingProps, t.type.render, t.ref, z);
          break;
        case 5:
          Ro(t);
        default:
          (Jc(n, t), (t = R = xi(t, $l)), (t = zc(n, t, $l)));
      }
      ((e.memoizedProps = e.pendingProps), t === null ? Gu(e) : (R = t));
    }
    function Wu(e, t, n, r) {
      ((na = ta = null), Ro(t), (Va = null), (Ha = 0));
      var i = t.return;
      try {
        if (lc(e, i, t, n, z)) {
          ((eu = 1), ic(e, Oi(n, e.current)), (R = null));
          return;
        }
      } catch (t) {
        if (i !== null) throw ((R = i), t);
        ((eu = 1), ic(e, Oi(n, e.current)), (R = null));
        return;
      }
      t.flags & 32768
        ? (k || r === 1
            ? (e = !0)
            : Zl || z & 536870912
              ? (e = !1)
              : ((Xl = e = !0),
                (r === 2 || r === 9 || r === 3 || r === 6) &&
                  ((r = po.current),
                  r !== null && r.tag === 13 && (r.flags |= 16384))),
          Ku(t, e))
        : Gu(t);
    }
    function Gu(e) {
      var t = e;
      do {
        if (t.flags & 32768) {
          Ku(t, Xl);
          return;
        }
        e = t.return;
        var n = Kc(t.alternate, t, $l);
        if (n !== null) {
          R = n;
          return;
        }
        if (((t = t.sibling), t !== null)) {
          R = t;
          return;
        }
        R = t = e;
      } while (t !== null);
      eu === 0 && (eu = 5);
    }
    function Ku(e, t) {
      do {
        var n = qc(e.alternate, e);
        if (n !== null) {
          ((n.flags &= 32767), (R = n));
          return;
        }
        if (
          ((n = e.return),
          n !== null &&
            ((n.flags |= 32768), (n.subtreeFlags = 0), (n.deletions = null)),
          !t && ((e = e.sibling), e !== null))
        ) {
          R = e;
          return;
        }
        R = e = n;
      } while (e !== null);
      ((eu = 6), (R = null));
    }
    function qu(e, t, n, r, i, o, s, c, l) {
      e.cancelPendingCommit = null;
      do Zu();
      while (mu !== 0);
      if (L & 6) throw Error(a(327));
      if (t !== null) {
        if (t === e.current) throw Error(a(177));
        if (
          ((o = t.lanes | t.childLanes),
          (o |= li),
          ct(e, n, o, s, c, l),
          e === Jl && ((R = Jl = null), (z = 0)),
          (gu = t),
          (hu = e),
          (_u = n),
          (vu = o),
          (yu = i),
          (bu = r),
          t.subtreeFlags & 10256 || t.flags & 10256
            ? ((e.callbackNode = null),
              (e.callbackPriority = 0),
              ad(Be, function () {
                return (Qu(), null);
              }))
            : ((e.callbackNode = null), (e.callbackPriority = 0)),
          (r = (t.flags & 13878) != 0),
          t.subtreeFlags & 13878 || r)
        ) {
          ((r = T.T), (T.T = null), (i = E.p), (E.p = 2), (s = L), (L |= 4));
          try {
            pl(e, t, n);
          } finally {
            ((L = s), (E.p = i), (T.T = r));
          }
        }
        ((mu = 1), Ju(), Yu(), Xu());
      }
    }
    function Ju() {
      if (mu === 1) {
        mu = 0;
        var e = hu,
          t = gu,
          n = (t.flags & 13878) != 0;
        if (t.subtreeFlags & 13878 || n) {
          ((n = T.T), (T.T = null));
          var r = E.p;
          E.p = 2;
          var i = L;
          L |= 4;
          try {
            El(t, e);
            var a = Bd,
              o = Lr(e.containerInfo),
              s = a.focusedElem,
              c = a.selectionRange;
            if (
              o !== s &&
              s &&
              s.ownerDocument &&
              Ir(s.ownerDocument.documentElement, s)
            ) {
              if (c !== null && Rr(s)) {
                var l = c.start,
                  u = c.end;
                if ((u === void 0 && (u = l), `selectionStart` in s))
                  ((s.selectionStart = l),
                    (s.selectionEnd = Math.min(u, s.value.length)));
                else {
                  var d = s.ownerDocument || document,
                    f = (d && d.defaultView) || window;
                  if (f.getSelection) {
                    var p = f.getSelection(),
                      m = s.textContent.length,
                      h = Math.min(c.start, m),
                      g = c.end === void 0 ? h : Math.min(c.end, m);
                    !p.extend && h > g && ((o = g), (g = h), (h = o));
                    var _ = Fr(s, h),
                      v = Fr(s, g);
                    if (
                      _ &&
                      v &&
                      (p.rangeCount !== 1 ||
                        p.anchorNode !== _.node ||
                        p.anchorOffset !== _.offset ||
                        p.focusNode !== v.node ||
                        p.focusOffset !== v.offset)
                    ) {
                      var y = d.createRange();
                      (y.setStart(_.node, _.offset),
                        p.removeAllRanges(),
                        h > g
                          ? (p.addRange(y), p.extend(v.node, v.offset))
                          : (y.setEnd(v.node, v.offset), p.addRange(y)));
                    }
                  }
                }
              }
              for (d = [], p = s; (p = p.parentNode);)
                p.nodeType === 1 &&
                  d.push({ element: p, left: p.scrollLeft, top: p.scrollTop });
              for (
                typeof s.focus == `function` && s.focus(), s = 0;
                s < d.length;
                s++
              ) {
                var b = d[s];
                ((b.element.scrollLeft = b.left),
                  (b.element.scrollTop = b.top));
              }
            }
            ((sp = !!zd), (Bd = zd = null));
          } finally {
            ((L = i), (E.p = r), (T.T = n));
          }
        }
        ((e.current = t), (mu = 2));
      }
    }
    function Yu() {
      if (mu === 2) {
        mu = 0;
        var e = hu,
          t = gu,
          n = (t.flags & 8772) != 0;
        if (t.subtreeFlags & 8772 || n) {
          ((n = T.T), (T.T = null));
          var r = E.p;
          E.p = 2;
          var i = L;
          L |= 4;
          try {
            ml(e, t.alternate, t);
          } finally {
            ((L = i), (E.p = r), (T.T = n));
          }
        }
        mu = 3;
      }
    }
    function Xu() {
      if (mu === 4 || mu === 3) {
        ((mu = 0), Fe());
        var e = hu,
          t = gu,
          n = _u,
          r = bu;
        t.subtreeFlags & 10256 || t.flags & 10256
          ? (mu = 5)
          : ((mu = 0), (gu = hu = null), V(e, e.pendingLanes));
        var i = e.pendingLanes;
        if (
          (i === 0 && (pu = null),
          pt(n),
          (t = t.stateNode),
          Ke && typeof Ke.onCommitFiberRoot == `function`)
        )
          try {
            Ke.onCommitFiberRoot(Ge, t, void 0, (t.current.flags & 128) == 128);
          } catch {}
        if (r !== null) {
          ((t = T.T), (i = E.p), (E.p = 2), (T.T = null));
          try {
            for (var a = e.onRecoverableError, o = 0; o < r.length; o++) {
              var s = r[o];
              a(s.value, { componentStack: s.stack });
            }
          } finally {
            ((T.T = t), (E.p = i));
          }
        }
        (_u & 3 && Zu(),
          fd(e),
          (i = e.pendingLanes),
          n & 261930 && i & 42
            ? e === Su
              ? xu++
              : ((xu = 0), (Su = e))
            : (xu = 0),
          U(0, !1));
      }
    }
    function V(e, t) {
      (e.pooledCacheLanes &= t) === 0 &&
        ((t = e.pooledCache), t != null && ((e.pooledCache = null), va(t)));
    }
    function Zu() {
      return (Ju(), Yu(), Xu(), Qu());
    }
    function Qu() {
      if (mu !== 5) return !1;
      var e = hu,
        t = vu;
      vu = 0;
      var n = pt(_u),
        r = T.T,
        i = E.p;
      try {
        ((E.p = 32 > n ? 32 : n), (T.T = null), (n = yu), (yu = null));
        var o = hu,
          s = _u;
        if (((mu = 0), (gu = hu = null), (_u = 0), L & 6)) throw Error(a(331));
        var c = L;
        if (
          ((L |= 4),
          Ul(o.current),
          Fl(o, o.current, s, n),
          (L = c),
          U(0, !1),
          Ke && typeof Ke.onPostCommitFiberRoot == `function`)
        )
          try {
            Ke.onPostCommitFiberRoot(Ge, o);
          } catch {}
        return !0;
      } finally {
        ((E.p = i), (T.T = r), V(e, t));
      }
    }
    function $u(e, t, n) {
      ((t = Oi(n, t)),
        (t = oc(e.stateNode, t, 2)),
        (e = $a(e, t, 2)),
        e !== null && (st(e, 2), fd(e)));
    }
    function H(e, t, n) {
      if (e.tag === 3) $u(e, e, n);
      else
        for (; t !== null;) {
          if (t.tag === 3) {
            $u(t, e, n);
            break;
          } else if (t.tag === 1) {
            var r = t.stateNode;
            if (
              typeof t.type.getDerivedStateFromError == `function` ||
              (typeof r.componentDidCatch == `function` &&
                (pu === null || !pu.has(r)))
            ) {
              ((e = Oi(n, e)),
                (n = sc(2)),
                (r = $a(t, n, 2)),
                r !== null && (cc(n, r, t, e), st(r, 2), fd(r)));
              break;
            }
          }
          t = t.return;
        }
    }
    function ed(e, t, n) {
      var r = e.pingCache;
      if (r === null) {
        r = e.pingCache = new ql();
        var i = new Set();
        r.set(t, i);
      } else ((i = r.get(t)), i === void 0 && ((i = new Set()), r.set(t, i)));
      i.has(n) ||
        ((Ql = !0), i.add(n), (e = td.bind(null, e, t, n)), t.then(e, e));
    }
    function td(e, t, n) {
      var r = e.pingCache;
      (r !== null && r.delete(t),
        (e.pingedLanes |= e.suspendedLanes & n),
        (e.warmLanes &= ~n),
        Jl === e &&
          (z & n) === n &&
          (eu === 4 || (eu === 3 && (z & 62914560) === z && 300 > Ie() - lu)
            ? !(L & 2) && Mu(e, 0)
            : (ru |= n),
          au === z && (au = 0)),
        fd(e));
    }
    function nd(e, t) {
      (t === 0 && (t = at()), (e = pi(e, t)), e !== null && (st(e, t), fd(e)));
    }
    function rd(e) {
      var t = e.memoizedState,
        n = 0;
      (t !== null && (n = t.retryLane), nd(e, n));
    }
    function id(e, t) {
      var n = 0;
      switch (e.tag) {
        case 31:
        case 13:
          var r = e.stateNode,
            i = e.memoizedState;
          i !== null && (n = i.retryLane);
          break;
        case 19:
          r = e.stateNode;
          break;
        case 22:
          r = e.stateNode._retryCache;
          break;
        default:
          throw Error(a(314));
      }
      (r !== null && r.delete(t), nd(e, n));
    }
    function ad(e, t) {
      return Me(e, t);
    }
    var od = null,
      sd = null,
      cd = !1,
      ld = !1,
      ud = !1,
      dd = 0;
    function fd(e) {
      (e !== sd &&
        e.next === null &&
        (sd === null ? (od = sd = e) : (sd = sd.next = e)),
        (ld = !0),
        cd || ((cd = !0), G()));
    }
    function U(e, t) {
      if (!ud && ld) {
        ud = !0;
        do
          for (var n = !1, r = od; r !== null;) {
            if (!t)
              if (e !== 0) {
                var i = r.pendingLanes;
                if (i === 0) var a = 0;
                else {
                  var o = r.suspendedLanes,
                    s = r.pingedLanes;
                  ((a = (1 << (31 - Je(42 | e) + 1)) - 1),
                    (a &= i & ~(o & ~s)),
                    (a = a & 201326741 ? (a & 201326741) | 1 : a ? a | 2 : 0));
                }
                a !== 0 && ((n = !0), gd(r, a));
              } else
                ((a = z),
                  (a = nt(
                    r,
                    r === Jl ? a : 0,
                    r.cancelPendingCommit !== null || r.timeoutHandle !== -1,
                  )),
                  !(a & 3) || rt(r, a) || ((n = !0), gd(r, a)));
            r = r.next;
          }
        while (n);
        ud = !1;
      }
    }
    function pd() {
      md();
    }
    function md() {
      ld = cd = !1;
      var e = 0;
      dd !== 0 && Kd() && (e = dd);
      for (var t = Ie(), n = null, r = od; r !== null;) {
        var i = r.next,
          a = hd(r, t);
        (a === 0
          ? ((r.next = null),
            n === null ? (od = i) : (n.next = i),
            i === null && (sd = n))
          : ((n = r), (e !== 0 || a & 3) && (ld = !0)),
          (r = i));
      }
      ((mu !== 0 && mu !== 5) || U(e, !1), dd !== 0 && (dd = 0));
    }
    function hd(e, t) {
      for (
        var n = e.suspendedLanes,
          r = e.pingedLanes,
          i = e.expirationTimes,
          a = e.pendingLanes & -62914561;
        0 < a;
      ) {
        var o = 31 - Je(a),
          s = 1 << o,
          c = i[o];
        (c === -1
          ? ((s & n) === 0 || (s & r) !== 0) && (i[o] = it(s, t))
          : c <= t && (e.expiredLanes |= s),
          (a &= ~s));
      }
      if (
        ((t = Jl),
        (n = z),
        (n = nt(
          e,
          e === t ? n : 0,
          e.cancelPendingCommit !== null || e.timeoutHandle !== -1,
        )),
        (r = e.callbackNode),
        n === 0 ||
          (e === t && (B === 2 || B === 9)) ||
          e.cancelPendingCommit !== null)
      )
        return (
          r !== null && r !== null && Ne(r),
          (e.callbackNode = null),
          (e.callbackPriority = 0)
        );
      if (!(n & 3) || rt(e, n)) {
        if (((t = n & -n), t === e.callbackPriority)) return t;
        switch ((r !== null && Ne(r), pt(n))) {
          case 2:
          case 8:
            n = ze;
            break;
          case 32:
            n = Be;
            break;
          case 268435456:
            n = He;
            break;
          default:
            n = Be;
        }
        return (
          (r = W.bind(null, e)),
          (n = Me(n, r)),
          (e.callbackPriority = t),
          (e.callbackNode = n),
          t
        );
      }
      return (
        r !== null && r !== null && Ne(r),
        (e.callbackPriority = 2),
        (e.callbackNode = null),
        2
      );
    }
    function W(e, t) {
      if (mu !== 0 && mu !== 5)
        return ((e.callbackNode = null), (e.callbackPriority = 0), null);
      var n = e.callbackNode;
      if (Zu() && e.callbackNode !== n) return null;
      var r = z;
      return (
        (r = nt(
          e,
          e === Jl ? r : 0,
          e.cancelPendingCommit !== null || e.timeoutHandle !== -1,
        )),
        r === 0
          ? null
          : (Eu(e, r, t),
            hd(e, Ie()),
            e.callbackNode != null && e.callbackNode === n
              ? W.bind(null, e)
              : null)
      );
    }
    function gd(e, t) {
      if (Zu()) return null;
      Eu(e, t, !0);
    }
    function G() {
      Xd(function () {
        L & 6 ? Me(Re, pd) : md();
      });
    }
    function _d() {
      if (dd === 0) {
        var e = xa;
        (e === 0 && ((e = Qe), (Qe <<= 1), !(Qe & 261888) && (Qe = 256)),
          (dd = e));
      }
      return dd;
    }
    function K(e) {
      return e == null || typeof e == `symbol` || typeof e == `boolean`
        ? null
        : typeof e == `function`
          ? e
          : un(`` + e);
    }
    function vd(e, t) {
      var n = t.ownerDocument.createElement(`input`);
      return (
        (n.name = t.name),
        (n.value = t.value),
        e.id && n.setAttribute(`form`, e.id),
        t.parentNode.insertBefore(n, t),
        (e = new FormData(e)),
        n.parentNode.removeChild(n),
        e
      );
    }
    function yd(e, t, n, r, i) {
      if (t === `submit` && n && n.stateNode === i) {
        var a = K((i[vt] || null).action),
          o = r.submitter;
        o &&
          ((t = (t = o[vt] || null)
            ? K(t.formAction)
            : o.getAttribute(`formAction`)),
          t !== null && ((a = t), (o = null)));
        var s = new Mn(`action`, `action`, null, r, i);
        e.push({
          event: s,
          listeners: [
            {
              instance: null,
              listener: function () {
                if (r.defaultPrevented) {
                  if (dd !== 0) {
                    var e = o ? vd(i, o) : new FormData(i);
                    Ps(
                      n,
                      { pending: !0, data: e, method: i.method, action: a },
                      null,
                      e,
                    );
                  }
                } else
                  typeof a == `function` &&
                    (s.preventDefault(),
                    (e = o ? vd(i, o) : new FormData(i)),
                    Ps(
                      n,
                      { pending: !0, data: e, method: i.method, action: a },
                      a,
                      e,
                    ));
              },
              currentTarget: i,
            },
          ],
        });
      }
    }
    for (var bd = 0; bd < ii.length; bd++) {
      var xd = ii[bd];
      ai(xd.toLowerCase(), `on` + (xd[0].toUpperCase() + xd.slice(1)));
    }
    (ai(Xr, `onAnimationEnd`),
      ai(Zr, `onAnimationIteration`),
      ai(Qr, `onAnimationStart`),
      ai(`dblclick`, `onDoubleClick`),
      ai(`focusin`, `onFocus`),
      ai(`focusout`, `onBlur`),
      ai($r, `onTransitionRun`),
      ai(ei, `onTransitionStart`),
      ai(ti, `onTransitionCancel`),
      ai(ni, `onTransitionEnd`),
      Pt(`onMouseEnter`, [`mouseout`, `mouseover`]),
      Pt(`onMouseLeave`, [`mouseout`, `mouseover`]),
      Pt(`onPointerEnter`, [`pointerout`, `pointerover`]),
      Pt(`onPointerLeave`, [`pointerout`, `pointerover`]),
      Nt(
        `onChange`,
        `change click focusin focusout input keydown keyup selectionchange`.split(
          ` `,
        ),
      ),
      Nt(
        `onSelect`,
        `focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange`.split(
          ` `,
        ),
      ),
      Nt(`onBeforeInput`, [`compositionend`, `keypress`, `textInput`, `paste`]),
      Nt(
        `onCompositionEnd`,
        `compositionend focusout keydown keypress keyup mousedown`.split(` `),
      ),
      Nt(
        `onCompositionStart`,
        `compositionstart focusout keydown keypress keyup mousedown`.split(` `),
      ),
      Nt(
        `onCompositionUpdate`,
        `compositionupdate focusout keydown keypress keyup mousedown`.split(
          ` `,
        ),
      ));
    var Sd =
        `abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting`.split(
          ` `,
        ),
      q = new Set(
        `beforetoggle cancel close invalid load scroll scrollend toggle`
          .split(` `)
          .concat(Sd),
      );
    function Cd(e, t) {
      t = (t & 4) != 0;
      for (var n = 0; n < e.length; n++) {
        var r = e[n],
          i = r.event;
        r = r.listeners;
        a: {
          var a = void 0;
          if (t)
            for (var o = r.length - 1; 0 <= o; o--) {
              var s = r[o],
                c = s.instance,
                l = s.currentTarget;
              if (((s = s.listener), c !== a && i.isPropagationStopped()))
                break a;
              ((a = s), (i.currentTarget = l));
              try {
                a(i);
              } catch (e) {
                oi(e);
              }
              ((i.currentTarget = null), (a = c));
            }
          else
            for (o = 0; o < r.length; o++) {
              if (
                ((s = r[o]),
                (c = s.instance),
                (l = s.currentTarget),
                (s = s.listener),
                c !== a && i.isPropagationStopped())
              )
                break a;
              ((a = s), (i.currentTarget = l));
              try {
                a(i);
              } catch (e) {
                oi(e);
              }
              ((i.currentTarget = null), (a = c));
            }
        }
      }
    }
    function J(e, t) {
      var n = t[bt];
      n === void 0 && (n = t[bt] = new Set());
      var r = e + `__bubble`;
      n.has(r) || (Dd(t, e, 2, !1), n.add(r));
    }
    function wd(e, t, n) {
      var r = 0;
      (t && (r |= 4), Dd(n, e, r, t));
    }
    var Td = `_reactListening` + Math.random().toString(36).slice(2);
    function Ed(e) {
      if (!e[Td]) {
        ((e[Td] = !0),
          jt.forEach(function (t) {
            t !== `selectionchange` && (q.has(t) || wd(t, !1, e), wd(t, !0, e));
          }));
        var t = e.nodeType === 9 ? e : e.ownerDocument;
        t === null || t[Td] || ((t[Td] = !0), wd(`selectionchange`, !1, t));
      }
    }
    function Dd(e, t, n, r) {
      switch (mp(t)) {
        case 2:
          var i = cp;
          break;
        case 8:
          i = lp;
          break;
        default:
          i = up;
      }
      ((n = i.bind(null, t, n, e)),
        (i = void 0),
        !xn ||
          (t !== `touchstart` && t !== `touchmove` && t !== `wheel`) ||
          (i = !0),
        r
          ? i === void 0
            ? e.addEventListener(t, n, !0)
            : e.addEventListener(t, n, { capture: !0, passive: i })
          : i === void 0
            ? e.addEventListener(t, n, !1)
            : e.addEventListener(t, n, { passive: i }));
    }
    function Od(e, t, n, r, i) {
      var a = r;
      if (!(t & 1) && !(t & 2) && r !== null)
        a: for (;;) {
          if (r === null) return;
          var o = r.tag;
          if (o === 3 || o === 4) {
            var c = r.stateNode.containerInfo;
            if (c === i) break;
            if (o === 4)
              for (o = r.return; o !== null;) {
                var l = o.tag;
                if ((l === 3 || l === 4) && o.stateNode.containerInfo === i)
                  return;
                o = o.return;
              }
            for (; c !== null;) {
              if (((o = Et(c)), o === null)) return;
              if (((l = o.tag), l === 5 || l === 6 || l === 26 || l === 27)) {
                r = a = o;
                continue a;
              }
              c = c.parentNode;
            }
          }
          r = r.return;
        }
      vn(function () {
        var r = a,
          i = pn(n),
          o = [];
        a: {
          var c = ri.get(e);
          if (c !== void 0) {
            var l = Mn,
              u = e;
            switch (e) {
              case `keypress`:
                if (Dn(n) === 0) break a;
              case `keydown`:
              case `keyup`:
                l = Xn;
                break;
              case `focusin`:
                ((u = `focus`), (l = Vn));
                break;
              case `focusout`:
                ((u = `blur`), (l = Vn));
                break;
              case `beforeblur`:
              case `afterblur`:
                l = Vn;
                break;
              case `click`:
                if (n.button === 2) break a;
              case `auxclick`:
              case `dblclick`:
              case `mousedown`:
              case `mousemove`:
              case `mouseup`:
              case `mouseout`:
              case `mouseover`:
              case `contextmenu`:
                l = zn;
                break;
              case `drag`:
              case `dragend`:
              case `dragenter`:
              case `dragexit`:
              case `dragleave`:
              case `dragover`:
              case `dragstart`:
              case `drop`:
                l = Bn;
                break;
              case `touchcancel`:
              case `touchend`:
              case `touchmove`:
              case `touchstart`:
                l = Qn;
                break;
              case Xr:
              case Zr:
              case Qr:
                l = Hn;
                break;
              case ni:
                l = $n;
                break;
              case `scroll`:
              case `scrollend`:
                l = Pn;
                break;
              case `wheel`:
                l = er;
                break;
              case `copy`:
              case `cut`:
              case `paste`:
                l = Un;
                break;
              case `gotpointercapture`:
              case `lostpointercapture`:
              case `pointercancel`:
              case `pointerdown`:
              case `pointermove`:
              case `pointerout`:
              case `pointerover`:
              case `pointerup`:
                l = Zn;
                break;
              case `toggle`:
              case `beforetoggle`:
                l = tr;
            }
            var d = (t & 4) != 0,
              f = !d && (e === `scroll` || e === `scrollend`),
              p = d ? (c === null ? null : c + `Capture`) : c;
            d = [];
            for (var m = r, h; m !== null;) {
              var g = m;
              if (
                ((h = g.stateNode),
                (g = g.tag),
                (g !== 5 && g !== 26 && g !== 27) ||
                  h === null ||
                  p === null ||
                  ((g = yn(m, p)), g != null && d.push(kd(m, g, h))),
                f)
              )
                break;
              m = m.return;
            }
            0 < d.length &&
              ((c = new l(c, u, null, n, i)),
              o.push({ event: c, listeners: d }));
          }
        }
        if (!(t & 7)) {
          a: {
            if (
              ((c = e === `mouseover` || e === `pointerover`),
              (l = e === `mouseout` || e === `pointerout`),
              c &&
                n !== fn &&
                (u = n.relatedTarget || n.fromElement) &&
                (Et(u) || u[yt]))
            )
              break a;
            if (
              (l || c) &&
              ((c =
                i.window === i
                  ? i
                  : (c = i.ownerDocument)
                    ? c.defaultView || c.parentWindow
                    : window),
              l
                ? ((u = n.relatedTarget || n.toElement),
                  (l = r),
                  (u = u ? Et(u) : null),
                  u !== null &&
                    ((f = s(u)),
                    (d = u.tag),
                    u !== f || (d !== 5 && d !== 27 && d !== 6)) &&
                    (u = null))
                : ((l = null), (u = r)),
              l !== u)
            ) {
              if (
                ((d = zn),
                (g = `onMouseLeave`),
                (p = `onMouseEnter`),
                (m = `mouse`),
                (e === `pointerout` || e === `pointerover`) &&
                  ((d = Zn),
                  (g = `onPointerLeave`),
                  (p = `onPointerEnter`),
                  (m = `pointer`)),
                (f = l == null ? c : Ot(l)),
                (h = u == null ? c : Ot(u)),
                (c = new d(g, m + `leave`, l, n, i)),
                (c.target = f),
                (c.relatedTarget = h),
                (g = null),
                Et(i) === r &&
                  ((d = new d(p, m + `enter`, u, n, i)),
                  (d.target = h),
                  (d.relatedTarget = f),
                  (g = d)),
                (f = g),
                l && u)
              )
                b: {
                  for (d = Ad, p = l, m = u, h = 0, g = p; g; g = d(g)) h++;
                  g = 0;
                  for (var _ = m; _; _ = d(_)) g++;
                  for (; 0 < h - g;) ((p = d(p)), h--);
                  for (; 0 < g - h;) ((m = d(m)), g--);
                  for (; h--;) {
                    if (p === m || (m !== null && p === m.alternate)) {
                      d = p;
                      break b;
                    }
                    ((p = d(p)), (m = d(m)));
                  }
                  d = null;
                }
              else d = null;
              (l !== null && jd(o, c, l, d, !1),
                u !== null && f !== null && jd(o, f, u, d, !0));
            }
          }
          a: {
            if (
              ((c = r ? Ot(r) : window),
              (l = c.nodeName && c.nodeName.toLowerCase()),
              l === `select` || (l === `input` && c.type === `file`))
            )
              var v = br;
            else if (hr(c))
              if (xr) v = Ar;
              else {
                v = Or;
                var y = Dr;
              }
            else
              ((l = c.nodeName),
                !l ||
                l.toLowerCase() !== `input` ||
                (c.type !== `checkbox` && c.type !== `radio`)
                  ? r && sn(r.elementType) && (v = br)
                  : (v = kr));
            if ((v &&= v(e, r))) {
              gr(o, v, n, i);
              break a;
            }
            (y && y(e, c, r),
              e === `focusout` &&
                r &&
                c.type === `number` &&
                r.memoizedProps.value != null &&
                Qt(c, `number`, c.value));
          }
          switch (((y = r ? Ot(r) : window), e)) {
            case `focusin`:
              (hr(y) || y.contentEditable === `true`) &&
                ((Br = y), (Vr = r), (Hr = null));
              break;
            case `focusout`:
              Hr = Vr = Br = null;
              break;
            case `mousedown`:
              Ur = !0;
              break;
            case `contextmenu`:
            case `mouseup`:
            case `dragend`:
              ((Ur = !1), Wr(o, n, i));
              break;
            case `selectionchange`:
              if (zr) break;
            case `keydown`:
            case `keyup`:
              Wr(o, n, i);
          }
          var b;
          if (rr)
            b: {
              switch (e) {
                case `compositionstart`:
                  var x = `onCompositionStart`;
                  break b;
                case `compositionend`:
                  x = `onCompositionEnd`;
                  break b;
                case `compositionupdate`:
                  x = `onCompositionUpdate`;
                  break b;
              }
              x = void 0;
            }
          else
            dr
              ? lr(e, n) && (x = `onCompositionEnd`)
              : e === `keydown` &&
                n.keyCode === 229 &&
                (x = `onCompositionStart`);
          (x &&
            (or &&
              n.locale !== `ko` &&
              (dr || x !== `onCompositionStart`
                ? x === `onCompositionEnd` && dr && (b = En())
                : ((Cn = i),
                  (wn = `value` in Cn ? Cn.value : Cn.textContent),
                  (dr = !0))),
            (y = Y(r, x)),
            0 < y.length &&
              ((x = new Wn(x, e, null, n, i)),
              o.push({ event: x, listeners: y }),
              b ? (x.data = b) : ((b = ur(n)), b !== null && (x.data = b)))),
            (b = ar ? fr(e, n) : pr(e, n)) &&
              ((x = Y(r, `onBeforeInput`)),
              0 < x.length &&
                ((y = new Wn(`onBeforeInput`, `beforeinput`, null, n, i)),
                o.push({ event: y, listeners: x }),
                (y.data = b))),
            yd(o, e, r, n, i));
        }
        Cd(o, t);
      });
    }
    function kd(e, t, n) {
      return { instance: e, listener: t, currentTarget: n };
    }
    function Y(e, t) {
      for (var n = t + `Capture`, r = []; e !== null;) {
        var i = e,
          a = i.stateNode;
        if (
          ((i = i.tag),
          (i !== 5 && i !== 26 && i !== 27) ||
            a === null ||
            ((i = yn(e, n)),
            i != null && r.unshift(kd(e, i, a)),
            (i = yn(e, t)),
            i != null && r.push(kd(e, i, a))),
          e.tag === 3)
        )
          return r;
        e = e.return;
      }
      return [];
    }
    function Ad(e) {
      if (e === null) return null;
      do e = e.return;
      while (e && e.tag !== 5 && e.tag !== 27);
      return e || null;
    }
    function jd(e, t, n, r, i) {
      for (var a = t._reactName, o = []; n !== null && n !== r;) {
        var s = n,
          c = s.alternate,
          l = s.stateNode;
        if (((s = s.tag), c !== null && c === r)) break;
        ((s !== 5 && s !== 26 && s !== 27) ||
          l === null ||
          ((c = l),
          i
            ? ((l = yn(n, a)), l != null && o.unshift(kd(n, l, c)))
            : i || ((l = yn(n, a)), l != null && o.push(kd(n, l, c)))),
          (n = n.return));
      }
      o.length !== 0 && e.push({ event: t, listeners: o });
    }
    var X = /\r\n?/g,
      Z = /\u0000|\uFFFD/g;
    function Md(e) {
      return (typeof e == `string` ? e : `` + e)
        .replace(
          X,
          `
`,
        )
        .replace(Z, ``);
    }
    function Nd(e, t) {
      return ((t = Md(t)), Md(e) === t);
    }
    function Q(e, t, n, r, i, o) {
      switch (n) {
        case `children`:
          typeof r == `string`
            ? t === `body` || (t === `textarea` && r === ``) || nn(e, r)
            : (typeof r == `number` || typeof r == `bigint`) &&
              t !== `body` &&
              nn(e, `` + r);
          break;
        case `className`:
          Bt(e, `class`, r);
          break;
        case `tabIndex`:
          Bt(e, `tabindex`, r);
          break;
        case `dir`:
        case `role`:
        case `viewBox`:
        case `width`:
        case `height`:
          Bt(e, n, r);
          break;
        case `style`:
          on(e, r, o);
          break;
        case `data`:
          if (t !== `object`) {
            Bt(e, `data`, r);
            break;
          }
        case `src`:
        case `href`:
          if (r === `` && (t !== `a` || n !== `href`)) {
            e.removeAttribute(n);
            break;
          }
          if (
            r == null ||
            typeof r == `function` ||
            typeof r == `symbol` ||
            typeof r == `boolean`
          ) {
            e.removeAttribute(n);
            break;
          }
          ((r = un(`` + r)), e.setAttribute(n, r));
          break;
        case `action`:
        case `formAction`:
          if (typeof r == `function`) {
            e.setAttribute(
              n,
              `javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')`,
            );
            break;
          } else
            typeof o == `function` &&
              (n === `formAction`
                ? (t !== `input` && Q(e, t, `name`, i.name, i, null),
                  Q(e, t, `formEncType`, i.formEncType, i, null),
                  Q(e, t, `formMethod`, i.formMethod, i, null),
                  Q(e, t, `formTarget`, i.formTarget, i, null))
                : (Q(e, t, `encType`, i.encType, i, null),
                  Q(e, t, `method`, i.method, i, null),
                  Q(e, t, `target`, i.target, i, null)));
          if (r == null || typeof r == `symbol` || typeof r == `boolean`) {
            e.removeAttribute(n);
            break;
          }
          ((r = un(`` + r)), e.setAttribute(n, r));
          break;
        case `onClick`:
          r != null && (e.onclick = dn);
          break;
        case `onScroll`:
          r != null && J(`scroll`, e);
          break;
        case `onScrollEnd`:
          r != null && J(`scrollend`, e);
          break;
        case `dangerouslySetInnerHTML`:
          if (r != null) {
            if (typeof r != `object` || !(`__html` in r)) throw Error(a(61));
            if (((n = r.__html), n != null)) {
              if (i.children != null) throw Error(a(60));
              e.innerHTML = n;
            }
          }
          break;
        case `multiple`:
          e.multiple = r && typeof r != `function` && typeof r != `symbol`;
          break;
        case `muted`:
          e.muted = r && typeof r != `function` && typeof r != `symbol`;
          break;
        case `suppressContentEditableWarning`:
        case `suppressHydrationWarning`:
        case `defaultValue`:
        case `defaultChecked`:
        case `innerHTML`:
        case `ref`:
          break;
        case `autoFocus`:
          break;
        case `xlinkHref`:
          if (
            r == null ||
            typeof r == `function` ||
            typeof r == `boolean` ||
            typeof r == `symbol`
          ) {
            e.removeAttribute(`xlink:href`);
            break;
          }
          ((n = un(`` + r)),
            e.setAttributeNS(`http://www.w3.org/1999/xlink`, `xlink:href`, n));
          break;
        case `contentEditable`:
        case `spellCheck`:
        case `draggable`:
        case `value`:
        case `autoReverse`:
        case `externalResourcesRequired`:
        case `focusable`:
        case `preserveAlpha`:
          r != null && typeof r != `function` && typeof r != `symbol`
            ? e.setAttribute(n, `` + r)
            : e.removeAttribute(n);
          break;
        case `inert`:
        case `allowFullScreen`:
        case `async`:
        case `autoPlay`:
        case `controls`:
        case `default`:
        case `defer`:
        case `disabled`:
        case `disablePictureInPicture`:
        case `disableRemotePlayback`:
        case `formNoValidate`:
        case `hidden`:
        case `loop`:
        case `noModule`:
        case `noValidate`:
        case `open`:
        case `playsInline`:
        case `readOnly`:
        case `required`:
        case `reversed`:
        case `scoped`:
        case `seamless`:
        case `itemScope`:
          r && typeof r != `function` && typeof r != `symbol`
            ? e.setAttribute(n, ``)
            : e.removeAttribute(n);
          break;
        case `capture`:
        case `download`:
          !0 === r
            ? e.setAttribute(n, ``)
            : !1 !== r &&
                r != null &&
                typeof r != `function` &&
                typeof r != `symbol`
              ? e.setAttribute(n, r)
              : e.removeAttribute(n);
          break;
        case `cols`:
        case `rows`:
        case `size`:
        case `span`:
          r != null &&
          typeof r != `function` &&
          typeof r != `symbol` &&
          !isNaN(r) &&
          1 <= r
            ? e.setAttribute(n, r)
            : e.removeAttribute(n);
          break;
        case `rowSpan`:
        case `start`:
          r == null ||
          typeof r == `function` ||
          typeof r == `symbol` ||
          isNaN(r)
            ? e.removeAttribute(n)
            : e.setAttribute(n, r);
          break;
        case `popover`:
          (J(`beforetoggle`, e), J(`toggle`, e), zt(e, `popover`, r));
          break;
        case `xlinkActuate`:
          Vt(e, `http://www.w3.org/1999/xlink`, `xlink:actuate`, r);
          break;
        case `xlinkArcrole`:
          Vt(e, `http://www.w3.org/1999/xlink`, `xlink:arcrole`, r);
          break;
        case `xlinkRole`:
          Vt(e, `http://www.w3.org/1999/xlink`, `xlink:role`, r);
          break;
        case `xlinkShow`:
          Vt(e, `http://www.w3.org/1999/xlink`, `xlink:show`, r);
          break;
        case `xlinkTitle`:
          Vt(e, `http://www.w3.org/1999/xlink`, `xlink:title`, r);
          break;
        case `xlinkType`:
          Vt(e, `http://www.w3.org/1999/xlink`, `xlink:type`, r);
          break;
        case `xmlBase`:
          Vt(e, `http://www.w3.org/XML/1998/namespace`, `xml:base`, r);
          break;
        case `xmlLang`:
          Vt(e, `http://www.w3.org/XML/1998/namespace`, `xml:lang`, r);
          break;
        case `xmlSpace`:
          Vt(e, `http://www.w3.org/XML/1998/namespace`, `xml:space`, r);
          break;
        case `is`:
          zt(e, `is`, r);
          break;
        case `innerText`:
        case `textContent`:
          break;
        default:
          (!(2 < n.length) ||
            (n[0] !== `o` && n[0] !== `O`) ||
            (n[1] !== `n` && n[1] !== `N`)) &&
            ((n = cn.get(n) || n), zt(e, n, r));
      }
    }
    function Pd(e, t, n, r, i, o) {
      switch (n) {
        case `style`:
          on(e, r, o);
          break;
        case `dangerouslySetInnerHTML`:
          if (r != null) {
            if (typeof r != `object` || !(`__html` in r)) throw Error(a(61));
            if (((n = r.__html), n != null)) {
              if (i.children != null) throw Error(a(60));
              e.innerHTML = n;
            }
          }
          break;
        case `children`:
          typeof r == `string`
            ? nn(e, r)
            : (typeof r == `number` || typeof r == `bigint`) && nn(e, `` + r);
          break;
        case `onScroll`:
          r != null && J(`scroll`, e);
          break;
        case `onScrollEnd`:
          r != null && J(`scrollend`, e);
          break;
        case `onClick`:
          r != null && (e.onclick = dn);
          break;
        case `suppressContentEditableWarning`:
        case `suppressHydrationWarning`:
        case `innerHTML`:
        case `ref`:
          break;
        case `innerText`:
        case `textContent`:
          break;
        default:
          if (!Mt.hasOwnProperty(n))
            a: {
              if (
                n[0] === `o` &&
                n[1] === `n` &&
                ((i = n.endsWith(`Capture`)),
                (t = n.slice(2, i ? n.length - 7 : void 0)),
                (o = e[vt] || null),
                (o = o == null ? null : o[n]),
                typeof o == `function` && e.removeEventListener(t, o, i),
                typeof r == `function`)
              ) {
                (typeof o != `function` &&
                  o !== null &&
                  (n in e
                    ? (e[n] = null)
                    : e.hasAttribute(n) && e.removeAttribute(n)),
                  e.addEventListener(t, r, i));
                break a;
              }
              n in e
                ? (e[n] = r)
                : !0 === r
                  ? e.setAttribute(n, ``)
                  : zt(e, n, r);
            }
      }
    }
    function Fd(e, t, n) {
      switch (t) {
        case `div`:
        case `span`:
        case `svg`:
        case `path`:
        case `a`:
        case `g`:
        case `p`:
        case `li`:
          break;
        case `img`:
          (J(`error`, e), J(`load`, e));
          var r = !1,
            i = !1,
            o;
          for (o in n)
            if (n.hasOwnProperty(o)) {
              var s = n[o];
              if (s != null)
                switch (o) {
                  case `src`:
                    r = !0;
                    break;
                  case `srcSet`:
                    i = !0;
                    break;
                  case `children`:
                  case `dangerouslySetInnerHTML`:
                    throw Error(a(137, t));
                  default:
                    Q(e, t, o, s, n, null);
                }
            }
          (i && Q(e, t, `srcSet`, n.srcSet, n, null),
            r && Q(e, t, `src`, n.src, n, null));
          return;
        case `input`:
          J(`invalid`, e);
          var c = (o = s = i = null),
            l = null,
            u = null;
          for (r in n)
            if (n.hasOwnProperty(r)) {
              var d = n[r];
              if (d != null)
                switch (r) {
                  case `name`:
                    i = d;
                    break;
                  case `type`:
                    s = d;
                    break;
                  case `checked`:
                    l = d;
                    break;
                  case `defaultChecked`:
                    u = d;
                    break;
                  case `value`:
                    o = d;
                    break;
                  case `defaultValue`:
                    c = d;
                    break;
                  case `children`:
                  case `dangerouslySetInnerHTML`:
                    if (d != null) throw Error(a(137, t));
                    break;
                  default:
                    Q(e, t, r, d, n, null);
                }
            }
          Zt(e, o, c, l, u, s, i, !1);
          return;
        case `select`:
          for (i in (J(`invalid`, e), (r = s = o = null), n))
            if (n.hasOwnProperty(i) && ((c = n[i]), c != null))
              switch (i) {
                case `value`:
                  o = c;
                  break;
                case `defaultValue`:
                  s = c;
                  break;
                case `multiple`:
                  r = c;
                default:
                  Q(e, t, i, c, n, null);
              }
          ((t = o),
            (n = s),
            (e.multiple = !!r),
            t == null ? n != null && $t(e, !!r, n, !0) : $t(e, !!r, t, !1));
          return;
        case `textarea`:
          for (s in (J(`invalid`, e), (o = i = r = null), n))
            if (n.hasOwnProperty(s) && ((c = n[s]), c != null))
              switch (s) {
                case `value`:
                  r = c;
                  break;
                case `defaultValue`:
                  i = c;
                  break;
                case `children`:
                  o = c;
                  break;
                case `dangerouslySetInnerHTML`:
                  if (c != null) throw Error(a(91));
                  break;
                default:
                  Q(e, t, s, c, n, null);
              }
          tn(e, r, i, o);
          return;
        case `option`:
          for (l in n)
            if (n.hasOwnProperty(l) && ((r = n[l]), r != null))
              switch (l) {
                case `selected`:
                  e.selected =
                    r && typeof r != `function` && typeof r != `symbol`;
                  break;
                default:
                  Q(e, t, l, r, n, null);
              }
          return;
        case `dialog`:
          (J(`beforetoggle`, e), J(`toggle`, e), J(`cancel`, e), J(`close`, e));
          break;
        case `iframe`:
        case `object`:
          J(`load`, e);
          break;
        case `video`:
        case `audio`:
          for (r = 0; r < Sd.length; r++) J(Sd[r], e);
          break;
        case `image`:
          (J(`error`, e), J(`load`, e));
          break;
        case `details`:
          J(`toggle`, e);
          break;
        case `embed`:
        case `source`:
        case `link`:
          (J(`error`, e), J(`load`, e));
        case `area`:
        case `base`:
        case `br`:
        case `col`:
        case `hr`:
        case `keygen`:
        case `meta`:
        case `param`:
        case `track`:
        case `wbr`:
        case `menuitem`:
          for (u in n)
            if (n.hasOwnProperty(u) && ((r = n[u]), r != null))
              switch (u) {
                case `children`:
                case `dangerouslySetInnerHTML`:
                  throw Error(a(137, t));
                default:
                  Q(e, t, u, r, n, null);
              }
          return;
        default:
          if (sn(t)) {
            for (d in n)
              n.hasOwnProperty(d) &&
                ((r = n[d]), r !== void 0 && Pd(e, t, d, r, n, void 0));
            return;
          }
      }
      for (c in n)
        n.hasOwnProperty(c) &&
          ((r = n[c]), r != null && Q(e, t, c, r, n, null));
    }
    function Id(e, t, n, r) {
      switch (t) {
        case `div`:
        case `span`:
        case `svg`:
        case `path`:
        case `a`:
        case `g`:
        case `p`:
        case `li`:
          break;
        case `input`:
          var i = null,
            o = null,
            s = null,
            c = null,
            l = null,
            u = null,
            d = null;
          for (m in n) {
            var f = n[m];
            if (n.hasOwnProperty(m) && f != null)
              switch (m) {
                case `checked`:
                  break;
                case `value`:
                  break;
                case `defaultValue`:
                  l = f;
                default:
                  r.hasOwnProperty(m) || Q(e, t, m, null, r, f);
              }
          }
          for (var p in r) {
            var m = r[p];
            if (((f = n[p]), r.hasOwnProperty(p) && (m != null || f != null)))
              switch (p) {
                case `type`:
                  o = m;
                  break;
                case `name`:
                  i = m;
                  break;
                case `checked`:
                  u = m;
                  break;
                case `defaultChecked`:
                  d = m;
                  break;
                case `value`:
                  s = m;
                  break;
                case `defaultValue`:
                  c = m;
                  break;
                case `children`:
                case `dangerouslySetInnerHTML`:
                  if (m != null) throw Error(a(137, t));
                  break;
                default:
                  m !== f && Q(e, t, p, m, r, f);
              }
          }
          Xt(e, s, c, l, u, d, o, i);
          return;
        case `select`:
          for (o in ((m = s = c = p = null), n))
            if (((l = n[o]), n.hasOwnProperty(o) && l != null))
              switch (o) {
                case `value`:
                  break;
                case `multiple`:
                  m = l;
                default:
                  r.hasOwnProperty(o) || Q(e, t, o, null, r, l);
              }
          for (i in r)
            if (
              ((o = r[i]),
              (l = n[i]),
              r.hasOwnProperty(i) && (o != null || l != null))
            )
              switch (i) {
                case `value`:
                  p = o;
                  break;
                case `defaultValue`:
                  c = o;
                  break;
                case `multiple`:
                  s = o;
                default:
                  o !== l && Q(e, t, i, o, r, l);
              }
          ((t = c),
            (n = s),
            (r = m),
            p == null
              ? !!r != !!n &&
                (t == null ? $t(e, !!n, n ? [] : ``, !1) : $t(e, !!n, t, !0))
              : $t(e, !!n, p, !1));
          return;
        case `textarea`:
          for (c in ((m = p = null), n))
            if (
              ((i = n[c]),
              n.hasOwnProperty(c) && i != null && !r.hasOwnProperty(c))
            )
              switch (c) {
                case `value`:
                  break;
                case `children`:
                  break;
                default:
                  Q(e, t, c, null, r, i);
              }
          for (s in r)
            if (
              ((i = r[s]),
              (o = n[s]),
              r.hasOwnProperty(s) && (i != null || o != null))
            )
              switch (s) {
                case `value`:
                  p = i;
                  break;
                case `defaultValue`:
                  m = i;
                  break;
                case `children`:
                  break;
                case `dangerouslySetInnerHTML`:
                  if (i != null) throw Error(a(91));
                  break;
                default:
                  i !== o && Q(e, t, s, i, r, o);
              }
          en(e, p, m);
          return;
        case `option`:
          for (var h in n)
            if (
              ((p = n[h]),
              n.hasOwnProperty(h) && p != null && !r.hasOwnProperty(h))
            )
              switch (h) {
                case `selected`:
                  e.selected = !1;
                  break;
                default:
                  Q(e, t, h, null, r, p);
              }
          for (l in r)
            if (
              ((p = r[l]),
              (m = n[l]),
              r.hasOwnProperty(l) && p !== m && (p != null || m != null))
            )
              switch (l) {
                case `selected`:
                  e.selected =
                    p && typeof p != `function` && typeof p != `symbol`;
                  break;
                default:
                  Q(e, t, l, p, r, m);
              }
          return;
        case `img`:
        case `link`:
        case `area`:
        case `base`:
        case `br`:
        case `col`:
        case `embed`:
        case `hr`:
        case `keygen`:
        case `meta`:
        case `param`:
        case `source`:
        case `track`:
        case `wbr`:
        case `menuitem`:
          for (var g in n)
            ((p = n[g]),
              n.hasOwnProperty(g) &&
                p != null &&
                !r.hasOwnProperty(g) &&
                Q(e, t, g, null, r, p));
          for (u in r)
            if (
              ((p = r[u]),
              (m = n[u]),
              r.hasOwnProperty(u) && p !== m && (p != null || m != null))
            )
              switch (u) {
                case `children`:
                case `dangerouslySetInnerHTML`:
                  if (p != null) throw Error(a(137, t));
                  break;
                default:
                  Q(e, t, u, p, r, m);
              }
          return;
        default:
          if (sn(t)) {
            for (var _ in n)
              ((p = n[_]),
                n.hasOwnProperty(_) &&
                  p !== void 0 &&
                  !r.hasOwnProperty(_) &&
                  Pd(e, t, _, void 0, r, p));
            for (d in r)
              ((p = r[d]),
                (m = n[d]),
                !r.hasOwnProperty(d) ||
                  p === m ||
                  (p === void 0 && m === void 0) ||
                  Pd(e, t, d, p, r, m));
            return;
          }
      }
      for (var v in n)
        ((p = n[v]),
          n.hasOwnProperty(v) &&
            p != null &&
            !r.hasOwnProperty(v) &&
            Q(e, t, v, null, r, p));
      for (f in r)
        ((p = r[f]),
          (m = n[f]),
          !r.hasOwnProperty(f) ||
            p === m ||
            (p == null && m == null) ||
            Q(e, t, f, p, r, m));
    }
    function Ld(e) {
      switch (e) {
        case `css`:
        case `script`:
        case `font`:
        case `img`:
        case `image`:
        case `input`:
        case `link`:
          return !0;
        default:
          return !1;
      }
    }
    function Rd() {
      if (typeof performance.getEntriesByType == `function`) {
        for (
          var e = 0, t = 0, n = performance.getEntriesByType(`resource`), r = 0;
          r < n.length;
          r++
        ) {
          var i = n[r],
            a = i.transferSize,
            o = i.initiatorType,
            s = i.duration;
          if (a && s && Ld(o)) {
            for (o = 0, s = i.responseEnd, r += 1; r < n.length; r++) {
              var c = n[r],
                l = c.startTime;
              if (l > s) break;
              var u = c.transferSize,
                d = c.initiatorType;
              u &&
                Ld(d) &&
                ((c = c.responseEnd),
                (o += u * (c < s ? 1 : (s - l) / (c - l))));
            }
            if ((--r, (t += (8 * (a + o)) / (i.duration / 1e3)), e++, 10 < e))
              break;
          }
        }
        if (0 < e) return t / e / 1e6;
      }
      return navigator.connection &&
        ((e = navigator.connection.downlink), typeof e == `number`)
        ? e
        : 5;
    }
    var zd = null,
      Bd = null;
    function Vd(e) {
      return e.nodeType === 9 ? e : e.ownerDocument;
    }
    function Hd(e) {
      switch (e) {
        case `http://www.w3.org/2000/svg`:
          return 1;
        case `http://www.w3.org/1998/Math/MathML`:
          return 2;
        default:
          return 0;
      }
    }
    function Ud(e, t) {
      if (e === 0)
        switch (t) {
          case `svg`:
            return 1;
          case `math`:
            return 2;
          default:
            return 0;
        }
      return e === 1 && t === `foreignObject` ? 0 : e;
    }
    function Wd(e, t) {
      return (
        e === `textarea` ||
        e === `noscript` ||
        typeof t.children == `string` ||
        typeof t.children == `number` ||
        typeof t.children == `bigint` ||
        (typeof t.dangerouslySetInnerHTML == `object` &&
          t.dangerouslySetInnerHTML !== null &&
          t.dangerouslySetInnerHTML.__html != null)
      );
    }
    var Gd = null;
    function Kd() {
      var e = window.event;
      return e && e.type === `popstate`
        ? e === Gd
          ? !1
          : ((Gd = e), !0)
        : ((Gd = null), !1);
    }
    var qd = typeof setTimeout == `function` ? setTimeout : void 0,
      Jd = typeof clearTimeout == `function` ? clearTimeout : void 0,
      Yd = typeof Promise == `function` ? Promise : void 0,
      Xd =
        typeof queueMicrotask == `function`
          ? queueMicrotask
          : Yd === void 0
            ? qd
            : function (e) {
                return Yd.resolve(null).then(e).catch(Zd);
              };
    function Zd(e) {
      setTimeout(function () {
        throw e;
      });
    }
    function Qd(e) {
      return e === `head`;
    }
    function $d(e, t) {
      var n = t,
        r = 0;
      do {
        var i = n.nextSibling;
        if ((e.removeChild(n), i && i.nodeType === 8))
          if (((n = i.data), n === `/$` || n === `/&`)) {
            if (r === 0) {
              (e.removeChild(i), Np(t));
              return;
            }
            r--;
          } else if (
            n === `$` ||
            n === `$?` ||
            n === `$~` ||
            n === `$!` ||
            n === `&`
          )
            r++;
          else if (n === `html`) mf(e.ownerDocument.documentElement);
          else if (n === `head`) {
            ((n = e.ownerDocument.head), mf(n));
            for (var a = n.firstChild; a;) {
              var o = a.nextSibling,
                s = a.nodeName;
              (a[wt] ||
                s === `SCRIPT` ||
                s === `STYLE` ||
                (s === `LINK` && a.rel.toLowerCase() === `stylesheet`) ||
                n.removeChild(a),
                (a = o));
            }
          } else n === `body` && mf(e.ownerDocument.body);
        n = i;
      } while (n);
      Np(t);
    }
    function ef(e, t) {
      var n = e;
      e = 0;
      do {
        var r = n.nextSibling;
        if (
          (n.nodeType === 1
            ? t
              ? ((n._stashedDisplay = n.style.display),
                (n.style.display = `none`))
              : ((n.style.display = n._stashedDisplay || ``),
                n.getAttribute(`style`) === `` && n.removeAttribute(`style`))
            : n.nodeType === 3 &&
              (t
                ? ((n._stashedText = n.nodeValue), (n.nodeValue = ``))
                : (n.nodeValue = n._stashedText || ``)),
          r && r.nodeType === 8)
        )
          if (((n = r.data), n === `/$`)) {
            if (e === 0) break;
            e--;
          } else (n !== `$` && n !== `$?` && n !== `$~` && n !== `$!`) || e++;
        n = r;
      } while (n);
    }
    function tf(e) {
      var t = e.firstChild;
      for (t && t.nodeType === 10 && (t = t.nextSibling); t;) {
        var n = t;
        switch (((t = t.nextSibling), n.nodeName)) {
          case `HTML`:
          case `HEAD`:
          case `BODY`:
            (tf(n), Tt(n));
            continue;
          case `SCRIPT`:
          case `STYLE`:
            continue;
          case `LINK`:
            if (n.rel.toLowerCase() === `stylesheet`) continue;
        }
        e.removeChild(n);
      }
    }
    function nf(e, t, n, r) {
      for (; e.nodeType === 1;) {
        var i = n;
        if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
          if (!r && (e.nodeName !== `INPUT` || e.type !== `hidden`)) break;
        } else if (!r)
          if (t === `input` && e.type === `hidden`) {
            var a = i.name == null ? null : `` + i.name;
            if (i.type === `hidden` && e.getAttribute(`name`) === a) return e;
          } else return e;
        else if (!e[wt])
          switch (t) {
            case `meta`:
              if (!e.hasAttribute(`itemprop`)) break;
              return e;
            case `link`:
              if (
                ((a = e.getAttribute(`rel`)),
                (a === `stylesheet` && e.hasAttribute(`data-precedence`)) ||
                  a !== i.rel ||
                  e.getAttribute(`href`) !==
                    (i.href == null || i.href === `` ? null : i.href) ||
                  e.getAttribute(`crossorigin`) !==
                    (i.crossOrigin == null ? null : i.crossOrigin) ||
                  e.getAttribute(`title`) !==
                    (i.title == null ? null : i.title))
              )
                break;
              return e;
            case `style`:
              if (e.hasAttribute(`data-precedence`)) break;
              return e;
            case `script`:
              if (
                ((a = e.getAttribute(`src`)),
                (a !== (i.src == null ? null : i.src) ||
                  e.getAttribute(`type`) !== (i.type == null ? null : i.type) ||
                  e.getAttribute(`crossorigin`) !==
                    (i.crossOrigin == null ? null : i.crossOrigin)) &&
                  a &&
                  e.hasAttribute(`async`) &&
                  !e.hasAttribute(`itemprop`))
              )
                break;
              return e;
            default:
              return e;
          }
        if (((e = lf(e.nextSibling)), e === null)) break;
      }
      return null;
    }
    function rf(e, t, n) {
      if (t === ``) return null;
      for (; e.nodeType !== 3;)
        if (
          ((e.nodeType !== 1 ||
            e.nodeName !== `INPUT` ||
            e.type !== `hidden`) &&
            !n) ||
          ((e = lf(e.nextSibling)), e === null)
        )
          return null;
      return e;
    }
    function af(e, t) {
      for (; e.nodeType !== 8;)
        if (
          ((e.nodeType !== 1 ||
            e.nodeName !== `INPUT` ||
            e.type !== `hidden`) &&
            !t) ||
          ((e = lf(e.nextSibling)), e === null)
        )
          return null;
      return e;
    }
    function of(e) {
      return e.data === `$?` || e.data === `$~`;
    }
    function sf(e) {
      return (
        e.data === `$!` ||
        (e.data === `$?` && e.ownerDocument.readyState !== `loading`)
      );
    }
    function cf(e, t) {
      var n = e.ownerDocument;
      if (e.data === `$~`) e._reactRetry = t;
      else if (e.data !== `$?` || n.readyState !== `loading`) t();
      else {
        var r = function () {
          (t(), n.removeEventListener(`DOMContentLoaded`, r));
        };
        (n.addEventListener(`DOMContentLoaded`, r), (e._reactRetry = r));
      }
    }
    function lf(e) {
      for (; e != null; e = e.nextSibling) {
        var t = e.nodeType;
        if (t === 1 || t === 3) break;
        if (t === 8) {
          if (
            ((t = e.data),
            t === `$` ||
              t === `$!` ||
              t === `$?` ||
              t === `$~` ||
              t === `&` ||
              t === `F!` ||
              t === `F`)
          )
            break;
          if (t === `/$` || t === `/&`) return null;
        }
      }
      return e;
    }
    var uf = null;
    function df(e) {
      e = e.nextSibling;
      for (var t = 0; e;) {
        if (e.nodeType === 8) {
          var n = e.data;
          if (n === `/$` || n === `/&`) {
            if (t === 0) return lf(e.nextSibling);
            t--;
          } else
            (n !== `$` &&
              n !== `$!` &&
              n !== `$?` &&
              n !== `$~` &&
              n !== `&`) ||
              t++;
        }
        e = e.nextSibling;
      }
      return null;
    }
    function ff(e) {
      e = e.previousSibling;
      for (var t = 0; e;) {
        if (e.nodeType === 8) {
          var n = e.data;
          if (
            n === `$` ||
            n === `$!` ||
            n === `$?` ||
            n === `$~` ||
            n === `&`
          ) {
            if (t === 0) return e;
            t--;
          } else (n !== `/$` && n !== `/&`) || t++;
        }
        e = e.previousSibling;
      }
      return null;
    }
    function pf(e, t, n) {
      switch (((t = Vd(n)), e)) {
        case `html`:
          if (((e = t.documentElement), !e)) throw Error(a(452));
          return e;
        case `head`:
          if (((e = t.head), !e)) throw Error(a(453));
          return e;
        case `body`:
          if (((e = t.body), !e)) throw Error(a(454));
          return e;
        default:
          throw Error(a(451));
      }
    }
    function mf(e) {
      for (var t = e.attributes; t.length;) e.removeAttributeNode(t[0]);
      Tt(e);
    }
    var hf = new Map(),
      gf = new Set();
    function _f(e) {
      return typeof e.getRootNode == `function`
        ? e.getRootNode()
        : e.nodeType === 9
          ? e
          : e.ownerDocument;
    }
    var vf = E.d;
    E.d = { f: yf, r: bf, D: Cf, C: wf, L: Tf, m: Ef, X: Of, S: Df, M: kf };
    function yf() {
      var e = vf.f(),
        t = Au();
      return e || t;
    }
    function bf(e) {
      var t = Dt(e);
      t !== null && t.tag === 5 && t.type === `form` ? Is(t) : vf.r(e);
    }
    var xf = typeof document > `u` ? null : document;
    function Sf(e, t, n) {
      var r = xf;
      if (r && typeof t == `string` && t) {
        var i = Yt(t);
        ((i = `link[rel="` + e + `"][href="` + i + `"]`),
          typeof n == `string` && (i += `[crossorigin="` + n + `"]`),
          gf.has(i) ||
            (gf.add(i),
            (e = { rel: e, crossOrigin: n, href: t }),
            r.querySelector(i) === null &&
              ((t = r.createElement(`link`)),
              Fd(t, `link`, e),
              At(t),
              r.head.appendChild(t))));
      }
    }
    function Cf(e) {
      (vf.D(e), Sf(`dns-prefetch`, e, null));
    }
    function wf(e, t) {
      (vf.C(e, t), Sf(`preconnect`, e, t));
    }
    function Tf(e, t, n) {
      vf.L(e, t, n);
      var r = xf;
      if (r && e && t) {
        var i = `link[rel="preload"][as="` + Yt(t) + `"]`;
        t === `image` && n && n.imageSrcSet
          ? ((i += `[imagesrcset="` + Yt(n.imageSrcSet) + `"]`),
            typeof n.imageSizes == `string` &&
              (i += `[imagesizes="` + Yt(n.imageSizes) + `"]`))
          : (i += `[href="` + Yt(e) + `"]`);
        var a = i;
        switch (t) {
          case `style`:
            a = jf(e);
            break;
          case `script`:
            a = Ff(e);
        }
        hf.has(a) ||
          ((e = p(
            {
              rel: `preload`,
              href: t === `image` && n && n.imageSrcSet ? void 0 : e,
              as: t,
            },
            n,
          )),
          hf.set(a, e),
          r.querySelector(i) !== null ||
            (t === `style` && r.querySelector(Mf(a))) ||
            (t === `script` && r.querySelector(If(a))) ||
            ((t = r.createElement(`link`)),
            Fd(t, `link`, e),
            At(t),
            r.head.appendChild(t)));
      }
    }
    function Ef(e, t) {
      vf.m(e, t);
      var n = xf;
      if (n && e) {
        var r = t && typeof t.as == `string` ? t.as : `script`,
          i =
            `link[rel="modulepreload"][as="` +
            Yt(r) +
            `"][href="` +
            Yt(e) +
            `"]`,
          a = i;
        switch (r) {
          case `audioworklet`:
          case `paintworklet`:
          case `serviceworker`:
          case `sharedworker`:
          case `worker`:
          case `script`:
            a = Ff(e);
        }
        if (
          !hf.has(a) &&
          ((e = p({ rel: `modulepreload`, href: e }, t)),
          hf.set(a, e),
          n.querySelector(i) === null)
        ) {
          switch (r) {
            case `audioworklet`:
            case `paintworklet`:
            case `serviceworker`:
            case `sharedworker`:
            case `worker`:
            case `script`:
              if (n.querySelector(If(a))) return;
          }
          ((r = n.createElement(`link`)),
            Fd(r, `link`, e),
            At(r),
            n.head.appendChild(r));
        }
      }
    }
    function Df(e, t, n) {
      vf.S(e, t, n);
      var r = xf;
      if (r && e) {
        var i = kt(r).hoistableStyles,
          a = jf(e);
        t ||= `default`;
        var o = i.get(a);
        if (!o) {
          var s = { loading: 0, preload: null };
          if ((o = r.querySelector(Mf(a)))) s.loading = 5;
          else {
            ((e = p({ rel: `stylesheet`, href: e, "data-precedence": t }, n)),
              (n = hf.get(a)) && zf(e, n));
            var c = (o = r.createElement(`link`));
            (At(c),
              Fd(c, `link`, e),
              (c._p = new Promise(function (e, t) {
                ((c.onload = e), (c.onerror = t));
              })),
              c.addEventListener(`load`, function () {
                s.loading |= 1;
              }),
              c.addEventListener(`error`, function () {
                s.loading |= 2;
              }),
              (s.loading |= 4),
              Rf(o, t, r));
          }
          ((o = { type: `stylesheet`, instance: o, count: 1, state: s }),
            i.set(a, o));
        }
      }
    }
    function Of(e, t) {
      vf.X(e, t);
      var n = xf;
      if (n && e) {
        var r = kt(n).hoistableScripts,
          i = Ff(e),
          a = r.get(i);
        a ||
          ((a = n.querySelector(If(i))),
          a ||
            ((e = p({ src: e, async: !0 }, t)),
            (t = hf.get(i)) && Bf(e, t),
            (a = n.createElement(`script`)),
            At(a),
            Fd(a, `link`, e),
            n.head.appendChild(a)),
          (a = { type: `script`, instance: a, count: 1, state: null }),
          r.set(i, a));
      }
    }
    function kf(e, t) {
      vf.M(e, t);
      var n = xf;
      if (n && e) {
        var r = kt(n).hoistableScripts,
          i = Ff(e),
          a = r.get(i);
        a ||
          ((a = n.querySelector(If(i))),
          a ||
            ((e = p({ src: e, async: !0, type: `module` }, t)),
            (t = hf.get(i)) && Bf(e, t),
            (a = n.createElement(`script`)),
            At(a),
            Fd(a, `link`, e),
            n.head.appendChild(a)),
          (a = { type: `script`, instance: a, count: 1, state: null }),
          r.set(i, a));
      }
    }
    function Af(e, t, n, r) {
      var i = (i = ge.current) ? _f(i) : null;
      if (!i) throw Error(a(446));
      switch (e) {
        case `meta`:
        case `title`:
          return null;
        case `style`:
          return typeof n.precedence == `string` && typeof n.href == `string`
            ? ((t = jf(n.href)),
              (n = kt(i).hoistableStyles),
              (r = n.get(t)),
              r ||
                ((r = { type: `style`, instance: null, count: 0, state: null }),
                n.set(t, r)),
              r)
            : { type: `void`, instance: null, count: 0, state: null };
        case `link`:
          if (
            n.rel === `stylesheet` &&
            typeof n.href == `string` &&
            typeof n.precedence == `string`
          ) {
            e = jf(n.href);
            var o = kt(i).hoistableStyles,
              s = o.get(e);
            if (
              (s ||
                ((i = i.ownerDocument || i),
                (s = {
                  type: `stylesheet`,
                  instance: null,
                  count: 0,
                  state: { loading: 0, preload: null },
                }),
                o.set(e, s),
                (o = i.querySelector(Mf(e))) &&
                  !o._p &&
                  ((s.instance = o), (s.state.loading = 5)),
                hf.has(e) ||
                  ((n = {
                    rel: `preload`,
                    as: `style`,
                    href: n.href,
                    crossOrigin: n.crossOrigin,
                    integrity: n.integrity,
                    media: n.media,
                    hrefLang: n.hrefLang,
                    referrerPolicy: n.referrerPolicy,
                  }),
                  hf.set(e, n),
                  o || Pf(i, e, n, s.state))),
              t && r === null)
            )
              throw Error(a(528, ``));
            return s;
          }
          if (t && r !== null) throw Error(a(529, ``));
          return null;
        case `script`:
          return (
            (t = n.async),
            (n = n.src),
            typeof n == `string` &&
            t &&
            typeof t != `function` &&
            typeof t != `symbol`
              ? ((t = Ff(n)),
                (n = kt(i).hoistableScripts),
                (r = n.get(t)),
                r ||
                  ((r = {
                    type: `script`,
                    instance: null,
                    count: 0,
                    state: null,
                  }),
                  n.set(t, r)),
                r)
              : { type: `void`, instance: null, count: 0, state: null }
          );
        default:
          throw Error(a(444, e));
      }
    }
    function jf(e) {
      return `href="` + Yt(e) + `"`;
    }
    function Mf(e) {
      return `link[rel="stylesheet"][` + e + `]`;
    }
    function Nf(e) {
      return p({}, e, { "data-precedence": e.precedence, precedence: null });
    }
    function Pf(e, t, n, r) {
      e.querySelector(`link[rel="preload"][as="style"][` + t + `]`)
        ? (r.loading = 1)
        : ((t = e.createElement(`link`)),
          (r.preload = t),
          t.addEventListener(`load`, function () {
            return (r.loading |= 1);
          }),
          t.addEventListener(`error`, function () {
            return (r.loading |= 2);
          }),
          Fd(t, `link`, n),
          At(t),
          e.head.appendChild(t));
    }
    function Ff(e) {
      return `[src="` + Yt(e) + `"]`;
    }
    function If(e) {
      return `script[async]` + e;
    }
    function Lf(e, t, n) {
      if ((t.count++, t.instance === null))
        switch (t.type) {
          case `style`:
            var r = e.querySelector(`style[data-href~="` + Yt(n.href) + `"]`);
            if (r) return ((t.instance = r), At(r), r);
            var i = p({}, n, {
              "data-href": n.href,
              "data-precedence": n.precedence,
              href: null,
              precedence: null,
            });
            return (
              (r = (e.ownerDocument || e).createElement(`style`)),
              At(r),
              Fd(r, `style`, i),
              Rf(r, n.precedence, e),
              (t.instance = r)
            );
          case `stylesheet`:
            i = jf(n.href);
            var o = e.querySelector(Mf(i));
            if (o) return ((t.state.loading |= 4), (t.instance = o), At(o), o);
            ((r = Nf(n)),
              (i = hf.get(i)) && zf(r, i),
              (o = (e.ownerDocument || e).createElement(`link`)),
              At(o));
            var s = o;
            return (
              (s._p = new Promise(function (e, t) {
                ((s.onload = e), (s.onerror = t));
              })),
              Fd(o, `link`, r),
              (t.state.loading |= 4),
              Rf(o, n.precedence, e),
              (t.instance = o)
            );
          case `script`:
            return (
              (o = Ff(n.src)),
              (i = e.querySelector(If(o)))
                ? ((t.instance = i), At(i), i)
                : ((r = n),
                  (i = hf.get(o)) && ((r = p({}, n)), Bf(r, i)),
                  (e = e.ownerDocument || e),
                  (i = e.createElement(`script`)),
                  At(i),
                  Fd(i, `link`, r),
                  e.head.appendChild(i),
                  (t.instance = i))
            );
          case `void`:
            return null;
          default:
            throw Error(a(443, t.type));
        }
      else
        t.type === `stylesheet` &&
          !(t.state.loading & 4) &&
          ((r = t.instance), (t.state.loading |= 4), Rf(r, n.precedence, e));
      return t.instance;
    }
    function Rf(e, t, n) {
      for (
        var r = n.querySelectorAll(
            `link[rel="stylesheet"][data-precedence],style[data-precedence]`,
          ),
          i = r.length ? r[r.length - 1] : null,
          a = i,
          o = 0;
        o < r.length;
        o++
      ) {
        var s = r[o];
        if (s.dataset.precedence === t) a = s;
        else if (a !== i) break;
      }
      a
        ? a.parentNode.insertBefore(e, a.nextSibling)
        : ((t = n.nodeType === 9 ? n.head : n),
          t.insertBefore(e, t.firstChild));
    }
    function zf(e, t) {
      ((e.crossOrigin ??= t.crossOrigin),
        (e.referrerPolicy ??= t.referrerPolicy),
        (e.title ??= t.title));
    }
    function Bf(e, t) {
      ((e.crossOrigin ??= t.crossOrigin),
        (e.referrerPolicy ??= t.referrerPolicy),
        (e.integrity ??= t.integrity));
    }
    var Vf = null;
    function Hf(e, t, n) {
      if (Vf === null) {
        var r = new Map(),
          i = (Vf = new Map());
        i.set(n, r);
      } else ((i = Vf), (r = i.get(n)), r || ((r = new Map()), i.set(n, r)));
      if (r.has(e)) return r;
      for (
        r.set(e, null), n = n.getElementsByTagName(e), i = 0;
        i < n.length;
        i++
      ) {
        var a = n[i];
        if (
          !(
            a[wt] ||
            a[_t] ||
            (e === `link` && a.getAttribute(`rel`) === `stylesheet`)
          ) &&
          a.namespaceURI !== `http://www.w3.org/2000/svg`
        ) {
          var o = a.getAttribute(t) || ``;
          o = e + o;
          var s = r.get(o);
          s ? s.push(a) : r.set(o, [a]);
        }
      }
      return r;
    }
    function $(e, t, n) {
      ((e = e.ownerDocument || e),
        e.head.insertBefore(
          n,
          t === `title` ? e.querySelector(`head > title`) : null,
        ));
    }
    function Uf(e, t, n) {
      if (n === 1 || t.itemProp != null) return !1;
      switch (e) {
        case `meta`:
        case `title`:
          return !0;
        case `style`:
          if (
            typeof t.precedence != `string` ||
            typeof t.href != `string` ||
            t.href === ``
          )
            break;
          return !0;
        case `link`:
          if (
            typeof t.rel != `string` ||
            typeof t.href != `string` ||
            t.href === `` ||
            t.onLoad ||
            t.onError
          )
            break;
          switch (t.rel) {
            case `stylesheet`:
              return (
                (e = t.disabled),
                typeof t.precedence == `string` && e == null
              );
            default:
              return !0;
          }
        case `script`:
          if (
            t.async &&
            typeof t.async != `function` &&
            typeof t.async != `symbol` &&
            !t.onLoad &&
            !t.onError &&
            t.src &&
            typeof t.src == `string`
          )
            return !0;
      }
      return !1;
    }
    function Wf(e) {
      return !(e.type === `stylesheet` && !(e.state.loading & 3));
    }
    function Gf(e, t, n, r) {
      if (
        n.type === `stylesheet` &&
        (typeof r.media != `string` || !1 !== matchMedia(r.media).matches) &&
        !(n.state.loading & 4)
      ) {
        if (n.instance === null) {
          var i = jf(r.href),
            a = t.querySelector(Mf(i));
          if (a) {
            ((t = a._p),
              typeof t == `object` &&
                t &&
                typeof t.then == `function` &&
                (e.count++, (e = Jf.bind(e)), t.then(e, e)),
              (n.state.loading |= 4),
              (n.instance = a),
              At(a));
            return;
          }
          ((a = t.ownerDocument || t),
            (r = Nf(r)),
            (i = hf.get(i)) && zf(r, i),
            (a = a.createElement(`link`)),
            At(a));
          var o = a;
          ((o._p = new Promise(function (e, t) {
            ((o.onload = e), (o.onerror = t));
          })),
            Fd(a, `link`, r),
            (n.instance = a));
        }
        (e.stylesheets === null && (e.stylesheets = new Map()),
          e.stylesheets.set(n, t),
          (t = n.state.preload) &&
            !(n.state.loading & 3) &&
            (e.count++,
            (n = Jf.bind(e)),
            t.addEventListener(`load`, n),
            t.addEventListener(`error`, n)));
      }
    }
    var Kf = 0;
    function qf(e, t) {
      return (
        e.stylesheets && e.count === 0 && Xf(e, e.stylesheets),
        0 < e.count || 0 < e.imgCount
          ? function (n) {
              var r = setTimeout(function () {
                if ((e.stylesheets && Xf(e, e.stylesheets), e.unsuspend)) {
                  var t = e.unsuspend;
                  ((e.unsuspend = null), t());
                }
              }, 6e4 + t);
              0 < e.imgBytes && Kf === 0 && (Kf = 62500 * Rd());
              var i = setTimeout(
                function () {
                  if (
                    ((e.waitingForImages = !1),
                    e.count === 0 &&
                      (e.stylesheets && Xf(e, e.stylesheets), e.unsuspend))
                  ) {
                    var t = e.unsuspend;
                    ((e.unsuspend = null), t());
                  }
                },
                (e.imgBytes > Kf ? 50 : 800) + t,
              );
              return (
                (e.unsuspend = n),
                function () {
                  ((e.unsuspend = null), clearTimeout(r), clearTimeout(i));
                }
              );
            }
          : null
      );
    }
    function Jf() {
      if (
        (this.count--,
        this.count === 0 && (this.imgCount === 0 || !this.waitingForImages))
      ) {
        if (this.stylesheets) Xf(this, this.stylesheets);
        else if (this.unsuspend) {
          var e = this.unsuspend;
          ((this.unsuspend = null), e());
        }
      }
    }
    var Yf = null;
    function Xf(e, t) {
      ((e.stylesheets = null),
        e.unsuspend !== null &&
          (e.count++,
          (Yf = new Map()),
          t.forEach(Zf, e),
          (Yf = null),
          Jf.call(e)));
    }
    function Zf(e, t) {
      if (!(t.state.loading & 4)) {
        var n = Yf.get(e);
        if (n) var r = n.get(null);
        else {
          ((n = new Map()), Yf.set(e, n));
          for (
            var i = e.querySelectorAll(
                `link[data-precedence],style[data-precedence]`,
              ),
              a = 0;
            a < i.length;
            a++
          ) {
            var o = i[a];
            (o.nodeName === `LINK` || o.getAttribute(`media`) !== `not all`) &&
              (n.set(o.dataset.precedence, o), (r = o));
          }
          r && n.set(null, r);
        }
        ((i = t.instance),
          (o = i.getAttribute(`data-precedence`)),
          (a = n.get(o) || r),
          a === r && n.set(null, i),
          n.set(o, i),
          this.count++,
          (r = Jf.bind(this)),
          i.addEventListener(`load`, r),
          i.addEventListener(`error`, r),
          a
            ? a.parentNode.insertBefore(i, a.nextSibling)
            : ((e = e.nodeType === 9 ? e.head : e),
              e.insertBefore(i, e.firstChild)),
          (t.state.loading |= 4));
      }
    }
    var Qf = {
      $$typeof: x,
      Provider: null,
      Consumer: null,
      _currentValue: le,
      _currentValue2: le,
      _threadCount: 0,
    };
    function $f(e, t, n, r, i, a, o, s, c) {
      ((this.tag = 1),
        (this.containerInfo = e),
        (this.pingCache = this.current = this.pendingChildren = null),
        (this.timeoutHandle = -1),
        (this.callbackNode =
          this.next =
          this.pendingContext =
          this.context =
          this.cancelPendingCommit =
            null),
        (this.callbackPriority = 0),
        (this.expirationTimes = ot(-1)),
        (this.entangledLanes =
          this.shellSuspendCounter =
          this.errorRecoveryDisabledLanes =
          this.expiredLanes =
          this.warmLanes =
          this.pingedLanes =
          this.suspendedLanes =
          this.pendingLanes =
            0),
        (this.entanglements = ot(0)),
        (this.hiddenUpdates = ot(null)),
        (this.identifierPrefix = r),
        (this.onUncaughtError = i),
        (this.onCaughtError = a),
        (this.onRecoverableError = o),
        (this.pooledCache = null),
        (this.pooledCacheLanes = 0),
        (this.formState = c),
        (this.incompleteTransitions = new Map()));
    }
    function ep(e, t, n, r, i, a, o, s, c, l, u, d) {
      return (
        (e = new $f(e, t, n, o, c, l, u, d, s)),
        (t = 1),
        !0 === a && (t |= 24),
        (a = vi(3, null, null, t)),
        (e.current = a),
        (a.stateNode = e),
        (t = _a()),
        t.refCount++,
        (e.pooledCache = t),
        t.refCount++,
        (a.memoizedState = { element: r, isDehydrated: n, cache: t }),
        Xa(a),
        e
      );
    }
    function tp(e) {
      return e ? ((e = gi), e) : gi;
    }
    function np(e, t, n, r, i, a) {
      ((i = tp(i)),
        r.context === null ? (r.context = i) : (r.pendingContext = i),
        (r = Qa(t)),
        (r.payload = { element: n }),
        (a = a === void 0 ? null : a),
        a !== null && (r.callback = a),
        (n = $a(e, r, t)),
        n !== null && (Tu(n, e, t), eo(n, e, t)));
    }
    function rp(e, t) {
      if (((e = e.memoizedState), e !== null && e.dehydrated !== null)) {
        var n = e.retryLane;
        e.retryLane = n !== 0 && n < t ? n : t;
      }
    }
    function ip(e, t) {
      (rp(e, t), (e = e.alternate) && rp(e, t));
    }
    function ap(e) {
      if (e.tag === 13 || e.tag === 31) {
        var t = pi(e, 67108864);
        (t !== null && Tu(t, e, 67108864), ip(e, 67108864));
      }
    }
    function op(e) {
      if (e.tag === 13 || e.tag === 31) {
        var t = Cu();
        t = ft(t);
        var n = pi(e, t);
        (n !== null && Tu(n, e, t), ip(e, t));
      }
    }
    var sp = !0;
    function cp(e, t, n, r) {
      var i = T.T;
      T.T = null;
      var a = E.p;
      try {
        ((E.p = 2), up(e, t, n, r));
      } finally {
        ((E.p = a), (T.T = i));
      }
    }
    function lp(e, t, n, r) {
      var i = T.T;
      T.T = null;
      var a = E.p;
      try {
        ((E.p = 8), up(e, t, n, r));
      } finally {
        ((E.p = a), (T.T = i));
      }
    }
    function up(e, t, n, r) {
      if (sp) {
        var i = dp(r);
        if (i === null) (Od(e, t, r, fp, n), Cp(e, r));
        else if (Tp(i, e, t, n, r)) r.stopPropagation();
        else if ((Cp(e, r), t & 4 && -1 < Sp.indexOf(e))) {
          for (; i !== null;) {
            var a = Dt(i);
            if (a !== null)
              switch (a.tag) {
                case 3:
                  if (
                    ((a = a.stateNode), a.current.memoizedState.isDehydrated)
                  ) {
                    var o = tt(a.pendingLanes);
                    if (o !== 0) {
                      var s = a;
                      for (s.pendingLanes |= 2, s.entangledLanes |= 2; o;) {
                        var c = 1 << (31 - Je(o));
                        ((s.entanglements[1] |= c), (o &= ~c));
                      }
                      (fd(a), !(L & 6) && ((du = Ie() + 500), U(0, !1)));
                    }
                  }
                  break;
                case 31:
                case 13:
                  ((s = pi(a, 2)), s !== null && Tu(s, a, 2), Au(), ip(a, 2));
              }
            if (((a = dp(r)), a === null && Od(e, t, r, fp, n), a === i)) break;
            i = a;
          }
          i !== null && r.stopPropagation();
        } else Od(e, t, r, null, n);
      }
    }
    function dp(e) {
      return ((e = pn(e)), pp(e));
    }
    var fp = null;
    function pp(e) {
      if (((fp = null), (e = Et(e)), e !== null)) {
        var t = s(e);
        if (t === null) e = null;
        else {
          var n = t.tag;
          if (n === 13) {
            if (((e = c(t)), e !== null)) return e;
            e = null;
          } else if (n === 31) {
            if (((e = l(t)), e !== null)) return e;
            e = null;
          } else if (n === 3) {
            if (t.stateNode.current.memoizedState.isDehydrated)
              return t.tag === 3 ? t.stateNode.containerInfo : null;
            e = null;
          } else t !== e && (e = null);
        }
      }
      return ((fp = e), null);
    }
    function mp(e) {
      switch (e) {
        case `beforetoggle`:
        case `cancel`:
        case `click`:
        case `close`:
        case `contextmenu`:
        case `copy`:
        case `cut`:
        case `auxclick`:
        case `dblclick`:
        case `dragend`:
        case `dragstart`:
        case `drop`:
        case `focusin`:
        case `focusout`:
        case `input`:
        case `invalid`:
        case `keydown`:
        case `keypress`:
        case `keyup`:
        case `mousedown`:
        case `mouseup`:
        case `paste`:
        case `pause`:
        case `play`:
        case `pointercancel`:
        case `pointerdown`:
        case `pointerup`:
        case `ratechange`:
        case `reset`:
        case `resize`:
        case `seeked`:
        case `submit`:
        case `toggle`:
        case `touchcancel`:
        case `touchend`:
        case `touchstart`:
        case `volumechange`:
        case `change`:
        case `selectionchange`:
        case `textInput`:
        case `compositionstart`:
        case `compositionend`:
        case `compositionupdate`:
        case `beforeblur`:
        case `afterblur`:
        case `beforeinput`:
        case `blur`:
        case `fullscreenchange`:
        case `focus`:
        case `hashchange`:
        case `popstate`:
        case `select`:
        case `selectstart`:
          return 2;
        case `drag`:
        case `dragenter`:
        case `dragexit`:
        case `dragleave`:
        case `dragover`:
        case `mousemove`:
        case `mouseout`:
        case `mouseover`:
        case `pointermove`:
        case `pointerout`:
        case `pointerover`:
        case `scroll`:
        case `touchmove`:
        case `wheel`:
        case `mouseenter`:
        case `mouseleave`:
        case `pointerenter`:
        case `pointerleave`:
          return 8;
        case `message`:
          switch (Le()) {
            case Re:
              return 2;
            case ze:
              return 8;
            case Be:
            case Ve:
              return 32;
            case He:
              return 268435456;
            default:
              return 32;
          }
        default:
          return 32;
      }
    }
    var hp = !1,
      gp = null,
      _p = null,
      vp = null,
      yp = new Map(),
      bp = new Map(),
      xp = [],
      Sp =
        `mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset`.split(
          ` `,
        );
    function Cp(e, t) {
      switch (e) {
        case `focusin`:
        case `focusout`:
          gp = null;
          break;
        case `dragenter`:
        case `dragleave`:
          _p = null;
          break;
        case `mouseover`:
        case `mouseout`:
          vp = null;
          break;
        case `pointerover`:
        case `pointerout`:
          yp.delete(t.pointerId);
          break;
        case `gotpointercapture`:
        case `lostpointercapture`:
          bp.delete(t.pointerId);
      }
    }
    function wp(e, t, n, r, i, a) {
      return e === null || e.nativeEvent !== a
        ? ((e = {
            blockedOn: t,
            domEventName: n,
            eventSystemFlags: r,
            nativeEvent: a,
            targetContainers: [i],
          }),
          t !== null && ((t = Dt(t)), t !== null && ap(t)),
          e)
        : ((e.eventSystemFlags |= r),
          (t = e.targetContainers),
          i !== null && t.indexOf(i) === -1 && t.push(i),
          e);
    }
    function Tp(e, t, n, r, i) {
      switch (t) {
        case `focusin`:
          return ((gp = wp(gp, e, t, n, r, i)), !0);
        case `dragenter`:
          return ((_p = wp(_p, e, t, n, r, i)), !0);
        case `mouseover`:
          return ((vp = wp(vp, e, t, n, r, i)), !0);
        case `pointerover`:
          var a = i.pointerId;
          return (yp.set(a, wp(yp.get(a) || null, e, t, n, r, i)), !0);
        case `gotpointercapture`:
          return (
            (a = i.pointerId),
            bp.set(a, wp(bp.get(a) || null, e, t, n, r, i)),
            !0
          );
      }
      return !1;
    }
    function Ep(e) {
      var t = Et(e.target);
      if (t !== null) {
        var n = s(t);
        if (n !== null) {
          if (((t = n.tag), t === 13)) {
            if (((t = c(n)), t !== null)) {
              ((e.blockedOn = t),
                ht(e.priority, function () {
                  op(n);
                }));
              return;
            }
          } else if (t === 31) {
            if (((t = l(n)), t !== null)) {
              ((e.blockedOn = t),
                ht(e.priority, function () {
                  op(n);
                }));
              return;
            }
          } else if (
            t === 3 &&
            n.stateNode.current.memoizedState.isDehydrated
          ) {
            e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
            return;
          }
        }
      }
      e.blockedOn = null;
    }
    function Dp(e) {
      if (e.blockedOn !== null) return !1;
      for (var t = e.targetContainers; 0 < t.length;) {
        var n = dp(e.nativeEvent);
        if (n === null) {
          n = e.nativeEvent;
          var r = new n.constructor(n.type, n);
          ((fn = r), n.target.dispatchEvent(r), (fn = null));
        } else return ((t = Dt(n)), t !== null && ap(t), (e.blockedOn = n), !1);
        t.shift();
      }
      return !0;
    }
    function Op(e, t, n) {
      Dp(e) && n.delete(t);
    }
    function kp() {
      ((hp = !1),
        gp !== null && Dp(gp) && (gp = null),
        _p !== null && Dp(_p) && (_p = null),
        vp !== null && Dp(vp) && (vp = null),
        yp.forEach(Op),
        bp.forEach(Op));
    }
    function Ap(e, n) {
      e.blockedOn === n &&
        ((e.blockedOn = null),
        hp ||
          ((hp = !0),
          t.unstable_scheduleCallback(t.unstable_NormalPriority, kp)));
    }
    var jp = null;
    function Mp(e) {
      jp !== e &&
        ((jp = e),
        t.unstable_scheduleCallback(t.unstable_NormalPriority, function () {
          jp === e && (jp = null);
          for (var t = 0; t < e.length; t += 3) {
            var n = e[t],
              r = e[t + 1],
              i = e[t + 2];
            if (typeof r != `function`) {
              if (pp(r || n) === null) continue;
              break;
            }
            var a = Dt(n);
            a !== null &&
              (e.splice(t, 3),
              (t -= 3),
              Ps(
                a,
                { pending: !0, data: i, method: n.method, action: r },
                r,
                i,
              ));
          }
        }));
    }
    function Np(e) {
      function t(t) {
        return Ap(t, e);
      }
      (gp !== null && Ap(gp, e),
        _p !== null && Ap(_p, e),
        vp !== null && Ap(vp, e),
        yp.forEach(t),
        bp.forEach(t));
      for (var n = 0; n < xp.length; n++) {
        var r = xp[n];
        r.blockedOn === e && (r.blockedOn = null);
      }
      for (; 0 < xp.length && ((n = xp[0]), n.blockedOn === null);)
        (Ep(n), n.blockedOn === null && xp.shift());
      if (((n = (e.ownerDocument || e).$$reactFormReplay), n != null))
        for (r = 0; r < n.length; r += 3) {
          var i = n[r],
            a = n[r + 1],
            o = i[vt] || null;
          if (typeof a == `function`) o || Mp(n);
          else if (o) {
            var s = null;
            if (a && a.hasAttribute(`formAction`)) {
              if (((i = a), (o = a[vt] || null))) s = o.formAction;
              else if (pp(i) !== null) continue;
            } else s = o.action;
            (typeof s == `function`
              ? (n[r + 1] = s)
              : (n.splice(r, 3), (r -= 3)),
              Mp(n));
          }
        }
    }
    function Pp() {
      function e(e) {
        e.canIntercept &&
          e.info === `react-transition` &&
          e.intercept({
            handler: function () {
              return new Promise(function (e) {
                return (i = e);
              });
            },
            focusReset: `manual`,
            scroll: `manual`,
          });
      }
      function t() {
        (i !== null && (i(), (i = null)), r || setTimeout(n, 20));
      }
      function n() {
        if (!r && !navigation.transition) {
          var e = navigation.currentEntry;
          e &&
            e.url != null &&
            navigation.navigate(e.url, {
              state: e.getState(),
              info: `react-transition`,
              history: `replace`,
            });
        }
      }
      if (typeof navigation == `object`) {
        var r = !1,
          i = null;
        return (
          navigation.addEventListener(`navigate`, e),
          navigation.addEventListener(`navigatesuccess`, t),
          navigation.addEventListener(`navigateerror`, t),
          setTimeout(n, 100),
          function () {
            ((r = !0),
              navigation.removeEventListener(`navigate`, e),
              navigation.removeEventListener(`navigatesuccess`, t),
              navigation.removeEventListener(`navigateerror`, t),
              i !== null && (i(), (i = null)));
          }
        );
      }
    }
    function Fp(e) {
      this._internalRoot = e;
    }
    ((Ip.prototype.render = Fp.prototype.render =
      function (e) {
        var t = this._internalRoot;
        if (t === null) throw Error(a(409));
        var n = t.current;
        np(n, Cu(), e, t, null, null);
      }),
      (Ip.prototype.unmount = Fp.prototype.unmount =
        function () {
          var e = this._internalRoot;
          if (e !== null) {
            this._internalRoot = null;
            var t = e.containerInfo;
            (np(e.current, 2, null, e, null, null), Au(), (t[yt] = null));
          }
        }));
    function Ip(e) {
      this._internalRoot = e;
    }
    Ip.prototype.unstable_scheduleHydration = function (e) {
      if (e) {
        var t = mt();
        e = { blockedOn: null, target: e, priority: t };
        for (var n = 0; n < xp.length && t !== 0 && t < xp[n].priority; n++);
        (xp.splice(n, 0, e), n === 0 && Ep(e));
      }
    };
    var Lp = n.version;
    if (Lp !== `19.2.5`) throw Error(a(527, Lp, `19.2.5`));
    E.findDOMNode = function (e) {
      var t = e._reactInternals;
      if (t === void 0)
        throw typeof e.render == `function`
          ? Error(a(188))
          : ((e = Object.keys(e).join(`,`)), Error(a(268, e)));
      return (
        (e = d(t)),
        (e = e === null ? null : f(e)),
        (e = e === null ? null : e.stateNode),
        e
      );
    };
    var Rp = {
      bundleType: 0,
      version: `19.2.5`,
      rendererPackageName: `react-dom`,
      currentDispatcherRef: T,
      reconcilerVersion: `19.2.5`,
    };
    if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < `u`) {
      var zp = __REACT_DEVTOOLS_GLOBAL_HOOK__;
      if (!zp.isDisabled && zp.supportsFiber)
        try {
          ((Ge = zp.inject(Rp)), (Ke = zp));
        } catch {}
    }
    e.hydrateRoot = function (e, t, n) {
      if (!o(e)) throw Error(a(299));
      var r = !1,
        i = ``,
        s = tc,
        c = nc,
        l = rc,
        u = null;
      return (
        n != null &&
          (!0 === n.unstable_strictMode && (r = !0),
          n.identifierPrefix !== void 0 && (i = n.identifierPrefix),
          n.onUncaughtError !== void 0 && (s = n.onUncaughtError),
          n.onCaughtError !== void 0 && (c = n.onCaughtError),
          n.onRecoverableError !== void 0 && (l = n.onRecoverableError),
          n.formState !== void 0 && (u = n.formState)),
        (t = ep(e, 1, !0, t, n ?? null, r, i, u, s, c, l, Pp)),
        (t.context = tp(null)),
        (n = t.current),
        (r = Cu()),
        (r = ft(r)),
        (i = Qa(r)),
        (i.callback = null),
        $a(n, i, r),
        (n = r),
        (t.current.lanes = n),
        st(t, n),
        fd(t),
        (e[yt] = t.current),
        Ed(e),
        new Ip(t)
      );
    };
  }),
  Ee = l((e, t) => {
    function n() {
      if (!(
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > `u` ||
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != `function`
      ))
        try {
          __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
        } catch (e) {
          console.error(e);
        }
    }
    (n(), (t.exports = Te()));
  }),
  De = `__TSS_CONTEXT`,
  Oe = Symbol.for(`TSS_SERVER_FUNCTION`),
  ke = `application/x-tss-framed`;
`${ke}`;
var Ae = () => window.__TSS_START_OPTIONS__;
function je(e) {
  e.statusCode = e.statusCode || e.code || 307;
  let t = new Headers(e.headers);
  e.href && t.get(`Location`) === null && t.set(`Location`, e.href);
  let n = new Response(null, { status: e.statusCode, headers: t });
  if (((n.options = e), e.throw)) throw n;
  return n;
}
function Me(e) {
  return e instanceof Response && !!e.options;
}
function Ne(e) {
  if (typeof e == `object` && e && e.isSerializedRedirect) return je(e);
}
function Pe(e) {
  return e
    .replaceAll(`\0`, `/`)
    .replaceAll(`�`, `/`)
    .replace(/~([~0r])/g, (e, t) => (t === `0` ? `\0` : t === `r` ? `�` : t));
}
function Fe(e) {
  let t = new Map(),
    n,
    r;
  return {
    get(e) {
      let n = t.get(e);
      if (n) return ((n.visited = !0), n.value);
    },
    set(i, a) {
      let o = t.get(i);
      if (o) {
        o.value = a;
        return;
      }
      if (t.size >= e) {
        let e = n?.next().value;
        for (; !e || e.visited;)
          (e ? (e.visited = !1) : (n = t.values()), (e = n.next().value));
        (e === r && (n = void 0), t.delete(e.key));
      }
      let s = { key: i, value: a, visited: !1 };
      ((r = s), t.set(i, s));
    },
    clear() {
      (t.clear(), (n = void 0), (r = void 0));
    },
  };
}
var Ie = 4,
  Le = 5;
function Re(e) {
  let t = e.names;
  if (t) return t;
  let n = [];
  for (let t of e) typeof t != `string` && n.push(t[1]);
  return (e.names = n);
}
function ze(e, t, n) {
  let r = e.substring(t, n);
  if (r.charCodeAt(0) === 36)
    return r.length === 1
      ? [2, `_splat`, ``, void 0]
      : [1, r.substring(1), ``, ``];
  let i = r.indexOf(`{`);
  if (i >= 0) {
    let a = r.indexOf(`}`, i),
      o = r.charCodeAt(i + 1) === 45,
      s = i + (o ? 3 : 2);
    if (a >= 0 && r.charCodeAt(s - 1) === 36 && (!o || s < a)) {
      let c = r.substring(s, a);
      return [
        o ? 3 : c ? 1 : 2,
        c || `_splat`,
        r.substring(0, i),
        e.substring(t + a + 1, c ? n : e.length),
      ];
    }
  }
  return r;
}
function Be(e, t, n, r, i, a) {
  let o = n,
    s = t.fullPath ?? t.from,
    c = t.options,
    l = s.length,
    u = s.endsWith(`/`) ? l - 1 : l,
    d = c?.caseSensitive ?? e,
    f = c?.params?.parse ?? c?.parseParams,
    p,
    m = a ? n - 1 : 0;
  if (!r || s.includes(`$`)) {
    p = a?.slice() ?? [];
    let e = oe(p);
    e &&
      typeof e != `string` &&
      e[0] === 2 &&
      ((p[p.length - 1] = [
        e[0],
        e[1],
        e[2],
        e[3] === void 0
          ? void 0
          : e[3] + s.substring(n - (s[n - 2] === `/` ? 2 : 1), u),
      ]),
      (m = l));
  }
  for (; o < l;) {
    let e = o,
      t = s.indexOf(`/`, e),
      n = t === -1 ? l : t,
      a = ze(s, e, n);
    o = n + 1;
    let c;
    if (typeof a == `string`) {
      if (!r) continue;
      let e = a,
        t;
      d
        ? (t = r.static ??= new Map())
        : ((e = a.toLowerCase()), (t = r.staticInsensitive ??= new Map()));
      let n = t.get(e);
      if (n) c = n;
      else {
        let n = He(r);
        ((c = n), t.set(e, n));
      }
    } else {
      let t = a[0],
        h = a[2],
        g = a[3] ?? ``;
      if (
        (t === 2 && ((n = l), (o = n + 1)),
        p &&
          m < n &&
          (m < e - 1 && p.push(s.substring(m, e - 1)),
          (a[2] = `/` + h),
          t === 2 && a[3] !== void 0 && u < l && (a[3] = g.slice(0, -1)),
          p.push(a),
          (m = n)),
        !r)
      )
        continue;
      let _ = d && !!(h || g);
      d || ((h = h.toLowerCase()), (g = g.toLowerCase()));
      let v =
          t === 1
            ? (r.dynamic ??= [])
            : t === 3
              ? (r.optional ??= [])
              : (r.wildcard ??= []),
        y =
          t !== 2 &&
          !f &&
          v.find(
            (e) =>
              !e.parse &&
              e.caseSensitive === _ &&
              e.prefix === h &&
              e.suffix === g,
          );
      if (y) c = y;
      else {
        let e = He(r, t, _, h, g);
        ((c = e), v.push(e), v.length === 2 && i?.push(v));
      }
    }
    r = c;
  }
  p && m < u && p.push(s.substring(m, u));
  let h = p?.slice();
  if (!r) return h;
  if (
    f &&
    t.children &&
    !t.isRoot &&
    t.id &&
    t.id.charCodeAt(t.id.lastIndexOf(`/`) + 1) === 95
  ) {
    let e = He(r, Le);
    ((r.pathless ??= []).push(e), (r = e));
  }
  let g = (t.path || !t.children) && !t.isRoot;
  if (g && u < l) {
    let e = He(r, Ie);
    ((r.index = e), (r = e));
  }
  return (
    (r.parse = f ?? null),
    (r.priority = c?.params?.priority ?? 0),
    r.route || ((r.data = h), g && (r.route = t)),
    [r, o, h]
  );
}
function Ve(e, t) {
  if (e.parse && !t.parse) return -1;
  if (!e.parse && t.parse) return 1;
  if (e.parse && t.parse && (e.priority || t.priority))
    return t.priority - e.priority;
  if (e.prefix && t.prefix && e.prefix !== t.prefix) {
    if (e.prefix.startsWith(t.prefix)) return -1;
    if (t.prefix.startsWith(e.prefix)) return 1;
  }
  if (e.suffix && t.suffix && e.suffix !== t.suffix) {
    if (e.suffix.endsWith(t.suffix)) return -1;
    if (t.suffix.endsWith(e.suffix)) return 1;
  }
  return e.prefix && !t.prefix
    ? -1
    : !e.prefix && t.prefix
      ? 1
      : e.suffix && !t.suffix
        ? -1
        : !e.suffix && t.suffix
          ? 1
          : e.caseSensitive && !t.caseSensitive
            ? -1
            : !e.caseSensitive && t.caseSensitive
              ? 1
              : 0;
}
function He(e, t = 0, n, r, i) {
  return {
    kind: t,
    depth: e ? e.depth + 1 : 0,
    pathless: null,
    index: null,
    static: null,
    staticInsensitive: null,
    dynamic: null,
    optional: null,
    wildcard: null,
    route: null,
    data: void 0,
    parent: e,
    parse: null,
    priority: 0,
    caseSensitive: n,
    prefix: r,
    suffix: i,
  };
}
function Ue(e, t) {
  let n = He(),
    r = [];
  function i(e, t, n, a) {
    let [o, s, c] = Be(!1, e, t, n, r, a);
    if (e.children) for (let t of e.children) i(t, s, o, c);
  }
  for (let t of e) i(t, 1, n);
  for (let e of r) e.sort(Ve);
  ((t.masksTree = n), (t.flatCache = Fe(1e3)));
}
function We(e, t) {
  e ||= `/`;
  let n = t.flatCache.get(e);
  if (n !== void 0) return n;
  let r = Je(e, t.masksTree);
  return (t.flatCache.set(e, r), r);
}
function Ge(e, t, n, r, i) {
  ((e ||= `/`), (r ||= `/`));
  let a = t ? `case\0${e}` : e,
    o = i.singleCache.get(a);
  return (
    o || ((o = He()), Be(t, { from: e }, 1, o), i.singleCache.set(a, o)),
    Je(r, o, n)
  );
}
function Ke(e, t, n = !1) {
  let r = n ? e : `nofuzz\0${e}`,
    i = t.matchCache.get(r);
  if (i !== void 0) return i;
  e ||= `/`;
  let a;
  try {
    a = Je(e, t.segmentTree, n);
  } catch (e) {
    if (e instanceof URIError) a = null;
    else throw e;
  }
  return (a && (a.branch = Xe(a.route)), t.matchCache.set(r, a), a);
}
function qe(e, t = !1) {
  let n = He(),
    r = [],
    i = {},
    a = {},
    o = 0;
  function s(e, n, c, l) {
    if ((e.init(o), e.id in i && ie(), (i[e.id] = e), o !== 0 && e.path)) {
      let t = ue(e.fullPath);
      (!a[t] || e.fullPath.endsWith(`/`)) && (a[t] = e);
    }
    o++;
    let [u, d, f] = Be(t, e, n, c, r, l);
    if (((e._interpolation = f), e.children))
      for (let t of e.children) s(t, d, u, f);
  }
  s(e, 1, n);
  for (let e of r) e.sort(Ve);
  return {
    processedTree: {
      segmentTree: n,
      singleCache: Fe(1e3),
      matchCache: Fe(1e3),
      flatCache: null,
      masksTree: null,
    },
    routesById: i,
    routesByPath: a,
  };
}
function Je(e, t, n = !1) {
  let r = e.split(`/`),
    i = Qe(e, r, t, n);
  if (!i) return null;
  let [a] = Ye(e, r, i);
  return { route: i.node.route, rawParams: a };
}
function Ye(e, t, n) {
  let r = Ze(n.node),
    i = n.node.data && Re(n.node.data),
    a = Object.create(null),
    o = n.extract?.part ?? 0,
    s = n.extract?.node ?? 0,
    c = n.extract?.path ?? 0,
    l = n.extract?.param ?? 0;
  for (; s < r.length; o++, s++, c++) {
    let u = r[s];
    if (u.kind === Ie) break;
    if (u.kind === Le) {
      (o--, c--);
      continue;
    }
    let d = t[o],
      f = c;
    if ((d && (c += d.length), u.kind === 1 || u.kind === 3)) {
      let e = i[l++];
      if (u.kind === 3 && n.skipped & (1 << s)) {
        (o--, (c = f - 1));
        continue;
      }
      let t =
        u.suffix || u.prefix
          ? d.substring(u.prefix.length, d.length - u.suffix.length)
          : d;
      (t || u.kind === 1) && (a[e] = decodeURIComponent(t));
    } else if (u.kind === 2) {
      let t = u,
        n = e.substring(f + t.prefix.length, e.length - t.suffix.length),
        r = decodeURIComponent(n);
      ((a[`*`] = r), (a._splat = r));
      break;
    }
  }
  return (
    n.rawParams && Object.assign(a, n.rawParams),
    [a, { part: o, node: s, path: c, param: l }]
  );
}
function Xe(e) {
  let t = [e];
  for (; e.parentRoute;) ((e = e.parentRoute), t.push(e));
  return (t.reverse(), t);
}
function Ze(e) {
  let t = Array(e.depth + 1);
  do ((t[e.depth] = e), (e = e.parent));
  while (e);
  return t;
}
function Qe(e, t, n, r) {
  if (e === `/` && n.index) return { node: n.index, skipped: 0 };
  let i = !oe(t),
    a = i && e !== `/`,
    o = t.length - +!!i,
    s = [
      { node: n, index: 1, skipped: 0, statics: 0, dynamics: 0, optionals: 0 },
    ],
    c = null,
    l = null;
  for (; s.length;) {
    let n = s.pop(),
      {
        node: i,
        index: u,
        skipped: d,
        statics: f,
        dynamics: p,
        optionals: m,
      } = n,
      { extract: h, rawParams: g } = n;
    if (i.kind === 2 && i.route && !nt(l, n)) continue;
    if (i.parse) {
      if (!tt(e, t, n)) continue;
      ((g = n.rawParams), (h = n.extract));
    }
    r && i.route && i.kind !== Ie && nt(c, n) && (c = n);
    let _ = u === o;
    if (
      _ &&
      (i.route && (!a || i.kind === Ie || i.kind === 2) && nt(l, n) && (l = n),
      !i.optional && !i.wildcard && !i.index && !i.pathless)
    )
      continue;
    let v = _ ? void 0 : t[u],
      y;
    if (_ && i.index) {
      let n = {
          node: i.index,
          index: u,
          skipped: d,
          statics: f,
          dynamics: p,
          optionals: m,
          extract: h,
          rawParams: g,
        },
        r = !0;
      if ((i.index.parse && (tt(e, t, n) || (r = !1)), r)) {
        if (!p && !m && !d && et(f, o)) return n;
        nt(l, n) && (l = n);
      }
    }
    if (i.wildcard)
      for (let e = i.wildcard.length - 1; e >= 0; e--) {
        let n = i.wildcard[e],
          { prefix: r, suffix: a } = n;
        if (!(
          r &&
          (_ || !(n.caseSensitive ? v : (y ??= v.toLowerCase())).startsWith(r))
        )) {
          if (a) {
            if (_) continue;
            let e = t.slice(u).join(`/`),
              i = e.slice(-a.length);
            if (
              (n.caseSensitive ? i : i.toLowerCase()) !== a ||
              e.length - a.length < r.length
            )
              continue;
          }
          s.push({
            node: n,
            index: o,
            skipped: d,
            statics: f,
            dynamics: p,
            optionals: m,
            extract: h,
            rawParams: g,
          });
        }
      }
    if (i.optional) {
      let e = d | (1 << (i.depth + 1));
      for (let t = i.optional.length - 1; t >= 0; t--) {
        let n = i.optional[t];
        s.push({
          node: n,
          index: u,
          skipped: e,
          statics: f,
          dynamics: p,
          optionals: m,
          extract: h,
          rawParams: g,
        });
      }
      if (!_)
        for (let e = i.optional.length - 1; e >= 0; e--) {
          let t = i.optional[e],
            { prefix: n, suffix: r } = t;
          if (n || r) {
            let e = t.caseSensitive ? v : (y ??= v.toLowerCase());
            if (
              (n && !e.startsWith(n)) ||
              (r && e.indexOf(r, e.length - r.length) < n.length)
            )
              continue;
          }
          s.push({
            node: t,
            index: u + 1,
            skipped: d,
            statics: f,
            dynamics: p,
            optionals: m + $e(o, u),
            extract: h,
            rawParams: g,
          });
        }
    }
    if (!_ && i.dynamic && v)
      for (let e = i.dynamic.length - 1; e >= 0; e--) {
        let t = i.dynamic[e],
          { prefix: n, suffix: r } = t;
        if (n || r) {
          let e = t.caseSensitive ? v : (y ??= v.toLowerCase());
          if (
            (n && !e.startsWith(n)) ||
            (r && e.indexOf(r, e.length - r.length) < n.length)
          )
            continue;
        }
        s.push({
          node: t,
          index: u + 1,
          skipped: d,
          statics: f,
          dynamics: p + $e(o, u),
          optionals: m,
          extract: h,
          rawParams: g,
        });
      }
    if (!_ && i.staticInsensitive) {
      let e = i.staticInsensitive.get((y ??= v.toLowerCase()));
      e &&
        s.push({
          node: e,
          index: u + 1,
          skipped: d,
          statics: f + $e(o, u),
          dynamics: p,
          optionals: m,
          extract: h,
          rawParams: g,
        });
    }
    if (!_ && i.static) {
      let e = i.static.get(v);
      e &&
        s.push({
          node: e,
          index: u + 1,
          skipped: d,
          statics: f + $e(o, u),
          dynamics: p,
          optionals: m,
          extract: h,
          rawParams: g,
        });
    }
    if (i.pathless)
      for (let e = i.pathless.length - 1; e >= 0; e--) {
        let t = i.pathless[e];
        s.push({
          node: t,
          index: u,
          skipped: d,
          statics: f,
          dynamics: p,
          optionals: m,
          extract: h,
          rawParams: g,
        });
      }
  }
  if (l) return l;
  if (r && c) {
    let n = c.index;
    for (let e = 0; e < c.index; e++) n += t[e].length;
    let r = n === e.length ? `/` : e.slice(n);
    return (
      (c.rawParams ??= Object.create(null)),
      (c.rawParams[`**`] = decodeURIComponent(r)),
      c
    );
  }
  return null;
}
function $e(e, t) {
  return 2 ** (e - t - 1);
}
function et(e, t) {
  return e === 2 ** (t - 1) - 1;
}
function tt(e, t, n) {
  let r, i;
  try {
    [r, i] = Ye(e, t, n);
  } catch {
    return null;
  }
  if (((n.rawParams = r), (n.extract = i), !n.node.parse)) return !0;
  try {
    if (n.node.parse(r) === !1) return null;
  } catch {}
  return !0;
}
function nt(e, t) {
  return e
    ? t.statics > e.statics ||
        (t.statics === e.statics &&
          (t.dynamics > e.dynamics ||
            (t.dynamics === e.dynamics &&
              (t.optionals > e.optionals ||
                (t.optionals === e.optionals &&
                  ((t.node.kind === Ie) > (e.node.kind === Ie) ||
                    ((t.node.kind === Ie) == (e.node.kind === Ie) &&
                      t.node.depth > e.node.depth)))))))
    : !0;
}
function rt() {
  try {
    return sessionStorage;
  } catch {
    return;
  }
}
var it = `tsr-scroll-restoration-v1_3`,
  at = rt();
function ot() {
  try {
    return JSON.parse(at?.getItem(`tsr-scroll-restoration-v1_3`) || `{}`);
  } catch {
    return {};
  }
}
var st = ot(),
  ct = `data-scroll-restoration-id`,
  lt = (e) => e.state.__TSR_key || e.href;
function ut(e) {
  let t = e.getAttribute(ct);
  if (t) return `[${ct}="${t}"]`;
  let n = ``,
    r = e,
    i;
  for (; (i = r.parentNode);) {
    let e = 1,
      t = r;
    for (; (t = t.previousElementSibling);) e++;
    let a = `${r.localName}:nth-child(${e})`;
    ((n = n ? `${a} > ${n}` : a), (r = i));
  }
  return n;
}
var dt = !1,
  ft = `window`;
function pt(e) {
  try {
    return typeof e == `function` ? e() : document.querySelector(e);
  } catch {}
}
function mt(e) {
  let t = new Set();
  for (let n of e) {
    if (n === ft) continue;
    let e = pt(n);
    e && t.add(e);
  }
  return t;
}
function ht(e, t) {
  let n = t ?? e.options.scrollRestoration,
    r = e._scroll;
  n && (r.e = !0);
  let i = e.options.getScrollRestorationKey || lt,
    a = new Set(),
    o = (e) => {
      let t = (st[e] ||= {});
      for (let e of a)
        e === document
          ? (t[ft] = { scrollX, scrollY })
          : e.isConnected &&
            (t[ut(e)] = { scrollX: e.scrollLeft, scrollY: e.scrollTop });
    };
  (n &&
    !r.s &&
    ((r.s = !0),
    (dt = !1),
    (history.scrollRestoration = `manual`),
    document.addEventListener(
      `scroll`,
      (e) => {
        dt || a.add(e.target);
      },
      !0,
    ),
    e.subscribe(`onBeforeLoad`, (e) => {
      (e.fromLocation && o(i(e.fromLocation)), a.clear());
    }),
    addEventListener(`pagehide`, () => {
      ((history.scrollRestoration = `auto`),
        o(i(e.stores.resolvedLocation.get() ?? e.stores.location.get())));
      try {
        at?.setItem(it, JSON.stringify(st));
      } catch {}
    }),
    addEventListener(`pageshow`, (e) => {
      e.persisted && (history.scrollRestoration = `manual`);
    })),
    !r.r &&
      ((r.r = !0),
      e.subscribe(`onRendered`, (t) => {
        let n = e.options.scrollRestorationBehavior,
          o = e.options.scrollToTopSelectors,
          s = r.n,
          c = r.h,
          l;
        if (
          (a.clear(),
          (r.n = !0),
          (r.h = !1),
          typeof e.options.scrollRestoration == `function` &&
            !e.options.scrollRestoration({ location: e.latestLocation }))
        )
          return;
        let u = i(t.toLocation),
          d = t.fromLocation && i(t.fromLocation);
        if (r.e && d && d !== u) {
          let e = st[d];
          if (e) {
            let t = st[u];
            for (let n in e) {
              if (n === ft) {
                if (s) continue;
              } else {
                let e = pt(n);
                if (!e || (s && o && ((l ??= mt(o)), l.has(e)))) continue;
              }
              ((t ||= st[u] = {}), (t[n] ??= e[n]));
            }
          }
        }
        dt = !0;
        try {
          let e = t.toLocation.hash,
            i = t.toLocation.state.__hashScrollIntoViewOptions ?? !0,
            a = !1;
          if (s) {
            !e && o && (l ??= mt(o));
            let t = e && i && c,
              s = r.e ? st[u] : void 0;
            if (s)
              for (let e in s) {
                let { scrollX: r, scrollY: i } = s[e];
                if (e === ft) {
                  if (t) continue;
                  (scrollTo({ top: i, left: r, behavior: n }), (a = !0));
                } else {
                  let t = pt(e);
                  t && ((t.scrollLeft = r), (t.scrollTop = i), l?.delete(t));
                }
              }
            if (!e) {
              let e = { top: 0, left: 0, behavior: n };
              if ((a || scrollTo(e), l)) for (let t of l) t.scrollTo(e);
            }
          }
          !a && e && i && document.getElementById(e)?.scrollIntoView(i);
        } finally {
          dt = !1;
        }
      })));
}
function gt(e, t = String) {
  let n;
  for (let r in e) {
    let i = e[r];
    i !== void 0 && (n ||= new URLSearchParams()).set(r, t(i));
  }
  return n ? n.toString() : ``;
}
function _t(e) {
  return e
    ? e === `false`
      ? !1
      : e === `true`
        ? !0
        : e * 0 == 0 && +e + `` === e
          ? +e
          : e
    : ``;
}
function vt(e) {
  let t = new URLSearchParams(e),
    n = Object.create(null);
  for (let [e, r] of t.entries()) {
    let t = n[e];
    t == null
      ? (n[e] = _t(r))
      : Array.isArray(t)
        ? t.push(_t(r))
        : (n[e] = [t, _t(r)]);
  }
  return n;
}
var yt = /^(?:\s|["[{\d-]|fa|nu|tr)/,
  bt = St(JSON.parse),
  xt = Ct(JSON.stringify, JSON.parse);
function St(e) {
  let t = e === JSON.parse;
  return (n) => {
    n[0] === `?` && (n = n.substring(1));
    let r = vt(n);
    for (let n in r) {
      let i = r[n];
      if (typeof i == `string`) {
        if (t && !yt.test(i)) continue;
        try {
          r[n] = e(i);
        } catch {}
      }
    }
    return r;
  };
}
function Ct(e, t) {
  let n = t === JSON.parse;
  function r(r) {
    if (r && typeof r == `object`)
      try {
        return e(r);
      } catch {}
    else if (t && typeof r == `string`) {
      if (n && !yt.test(r)) return r;
      try {
        return (t(r), e(r));
      } catch {}
    }
    return r;
  }
  return (e) => {
    let t = gt(e, r);
    return t ? `?${t}` : ``;
  };
}
function wt(e, t, n) {
  let r = g(e),
    i = `/${r}`,
    a = t ? i : i.toLowerCase(),
    o = `${a}/`,
    s = {
      input: ({ url: e }) => {
        let n = t ? e.pathname : e.pathname.toLowerCase();
        return (
          n === a
            ? (e.pathname = `/`)
            : n.startsWith(o) && (e.pathname = e.pathname.slice(i.length)),
          e
        );
      },
      output: ({ url: e }) => ((e.pathname = h(`/${r}${e.pathname}`)), e),
    };
  return n
    ? {
        input: ({ url: e }) => Tt(n, s.input({ url: e })),
        output: ({ url: e }) => s.output({ url: Et(n, e) }),
      }
    : s;
}
function Tt(e, t) {
  let n = e?.input?.({ url: t });
  if (n) {
    if (typeof n == `string`) return new URL(n);
    if (n instanceof URL) return n;
  }
  return t;
}
function Et(e, t) {
  let n = e?.output?.({ url: t });
  if (n) {
    if (typeof n == `string`) return new URL(n);
    if (n instanceof URL) return n;
  }
  return t;
}
function Dt(e, t) {
  let { createMutableStore: n, createReadonlyStore: r, batch: i } = t,
    a = new Map(),
    o = n(`idle`),
    s = n(e),
    c = n(void 0),
    l = n([]),
    u = r(() => l.get().map((e) => a.get(e).get())),
    d = r(() => ({
      status: o.get(),
      isLoading: o.get() === `pending`,
      matches: u.get(),
      location: s.get(),
      resolvedLocation: c.get(),
    }));
  function f(e) {
    let t = a.get(e);
    return (t || ((t = n(void 0)), a.set(e, t)), t);
  }
  let p = {
    status: o,
    location: s,
    resolvedLocation: c,
    ids: l,
    matches: u,
    byRoute: a,
    __store: d,
    getMatchStore: f,
    setMatches: m,
  };
  function m(e) {
    let t = l.get(),
      n = e.map((e) => e.routeId);
    i(() => {
      le(t, n) || l.set(n);
      for (let e of t) n.includes(e) || a.get(e).set(() => void 0);
      for (let t of e) {
        let e = f(t.routeId);
        e.get() !== t && e.set(t);
      }
    });
  }
  return p;
}
var Ot = `__TSR_index`,
  kt = `popstate`,
  At = `beforeunload`,
  jt = /^[\x00-\x20]*(?:[\\/][\t\n\r]*){2,}/;
function Mt(e) {
  let t = jt.exec(e);
  return t ? `/` + e.slice(t[0].length) : e;
}
function Nt(e) {
  return (
    /[\x00-\x1f\x7f]/.test(e) &&
      (e = e.replace(/[\x00-\x1f\x7f]/g, (e) =>
        `	
\r`.includes(e)
          ? ``
          : encodeURIComponent(e),
      )),
    Mt(e)
  );
}
function Pt(e) {
  let t = e.getLocation(),
    n = new Set(),
    r = (r) => {
      ((t = e.getLocation()), n.forEach((e) => e({ location: t, action: r })));
    },
    i = (n) => {
      (e.notifyOnIndexChange ?? !0) ? r(n) : (t = e.getLocation());
    },
    a = async ({ task: n, navigateOpts: r, ...i }) => {
      if (r?.ignoreBlocker ?? !1) {
        n();
        return;
      }
      let a = e.getBlockers?.() ?? [],
        o = i.type === `PUSH` || i.type === `REPLACE`;
      if (typeof document < `u` && a.length && o)
        for (let n of a) {
          let r = Lt(i.path, i.state);
          if (
            await n.blockerFn({
              currentLocation: t,
              nextLocation: r,
              action: i.type,
            })
          ) {
            e.onBlocked?.();
            return;
          }
        }
      n();
    };
  return {
    get location() {
      return t;
    },
    get length() {
      return e.getLength();
    },
    subscribers: n,
    subscribe: (e) => (
      n.add(e),
      () => {
        n.delete(e);
      }
    ),
    push: (n, i, o) => {
      let s = t.state[Ot];
      ((i = Ft(s + 1, i)),
        a({
          task: () => {
            (e.pushState(n, i), r({ type: `PUSH` }));
          },
          navigateOpts: o,
          type: `PUSH`,
          path: n,
          state: i,
        }));
    },
    replace: (n, i, o) => {
      let s = t.state[Ot];
      ((i = Ft(s, i)),
        a({
          task: () => {
            (e.replaceState(n, i), r({ type: `REPLACE` }));
          },
          navigateOpts: o,
          type: `REPLACE`,
          path: n,
          state: i,
        }));
    },
    go: (t, n) => {
      a({
        task: () => {
          (e.go(t, n?.ignoreBlocker ?? !1), i({ type: `GO`, index: t }));
        },
        navigateOpts: n,
        type: `GO`,
      });
    },
    back: (t) => {
      a({
        task: () => {
          (e.back(t?.ignoreBlocker ?? !1), i({ type: `BACK` }));
        },
        navigateOpts: t,
        type: `BACK`,
      });
    },
    forward: (t) => {
      a({
        task: () => {
          (e.forward(t?.ignoreBlocker ?? !1), i({ type: `FORWARD` }));
        },
        navigateOpts: t,
        type: `FORWARD`,
      });
    },
    canGoBack: () => t.state[Ot] !== 0,
    createHref: (t) => e.createHref(t),
    block: (t) => {
      if (!e.setBlockers) return () => {};
      let n = e.getBlockers?.() ?? [];
      return (
        e.setBlockers([...n, t]),
        () => {
          let n = e.getBlockers?.() ?? [];
          e.setBlockers?.(n.filter((e) => e !== t));
        }
      );
    },
    flush: () => e.flush?.(),
    destroy: () => e.destroy?.(),
    notify: r,
    _getBlockers: () => e.getBlockers?.() ?? [],
  };
}
function Ft(e, t) {
  let n = Rt();
  return { ...t, key: n, __TSR_key: n, [Ot]: e };
}
function It(e) {
  let t = e?.window ?? (typeof document < `u` ? window : void 0),
    n = t.history.pushState,
    r = t.history.replaceState,
    i = [],
    a = () => i,
    o = (e) => (i = e),
    s = (t) => Nt(e?.createHref ? e.createHref(t) : t),
    c =
      e?.parseLocation ??
      (() =>
        Lt(
          `${t.location.pathname}${t.location.search}${t.location.hash}`,
          t.history.state,
        ));
  if (!t.history.state?.__TSR_key && !t.history.state?.key) {
    let e = Rt();
    t.history.replaceState({ [Ot]: 0, key: e, __TSR_key: e }, ``);
  }
  let l = c(),
    u,
    d = !1,
    f = !1,
    p = !1,
    m = !1,
    h = () => l,
    g,
    _ = () => {
      g &&
        ((S._ignoreSubscribers = !0),
        (g[2] ? t.history.pushState : t.history.replaceState)(g[1], ``, g[0]),
        (S._ignoreSubscribers = !1),
        (g = void 0),
        (u = void 0));
    },
    v = (t, n, r) => {
      let i = e?.createHref ? s(n) : void 0,
        a = !!g;
      (a || (u = l),
        (l = Lt(n, r)),
        (g = [i ?? l.href, r, g?.[2] || t]),
        a || queueMicrotask(() => _()));
    },
    y = (e) => {
      ((l = c()), S.notify({ type: e }));
    },
    b = async () => {
      if (((m = !1), f)) {
        f = !1;
        return;
      }
      let e = c(),
        n = e.state[Ot] - l.state[Ot],
        r = n === 1,
        i = n === -1,
        o = (!r && !i) || d;
      d = !1;
      let s = o ? `GO` : i ? `BACK` : `FORWARD`,
        u = o ? { type: `GO`, index: n } : { type: i ? `BACK` : `FORWARD` };
      if (p) p = !1;
      else {
        let r = a();
        if (typeof document < `u` && r.length) {
          for (let i of r)
            if (
              await i.blockerFn({
                currentLocation: l,
                nextLocation: e,
                action: s,
              })
            ) {
              ((f = !0), t.history.go(-n), S.notify(u));
              return;
            }
        }
      }
      ((l = c()), S.notify(u));
    },
    x = (e) => {
      if (m) {
        m = !1;
        return;
      }
      let t = !1,
        n = a();
      if (typeof document < `u` && n.length)
        for (let e of n) {
          let n = e.enableBeforeUnload ?? !0;
          if (n === !0) {
            t = !0;
            break;
          }
          if (typeof n == `function` && n() === !0) {
            t = !0;
            break;
          }
        }
      if (t) return (e.preventDefault(), (e.returnValue = ``));
    },
    S = Pt({
      getLocation: h,
      getLength: () => t.history.length,
      pushState: (e, t) => v(!0, e, t),
      replaceState: (e, t) => v(!1, e, t),
      back: (e) => (e && ((p = !0), (m = !0)), t.history.back()),
      forward: (e) => {
        (e && ((p = !0), (m = !0)), t.history.forward());
      },
      go: (e, n) => {
        ((d = !0), n && ((p = !0), (m = !0)), t.history.go(e));
      },
      createHref: (e) => s(e),
      flush: _,
      destroy: () => {
        ((t.history.pushState = n),
          (t.history.replaceState = r),
          t.removeEventListener(At, x, { capture: !0 }),
          t.removeEventListener(kt, b));
      },
      onBlocked: () => {
        u && l !== u && (l = u);
      },
      getBlockers: a,
      setBlockers: o,
      notifyOnIndexChange: !1,
    });
  return (
    (S._ignoreNextBeforeUnload = (e) => {
      m = !1;
      try {
        ((e = new URL(e, t.document.baseURI).href),
          (m =
            /^https?:/.test(e) &&
            (!e.includes(`#`) ||
              e.split(`#`)[0] !== t.location.href.split(`#`)[0])));
      } catch {}
    }),
    t.addEventListener(At, x, { capture: !0 }),
    t.addEventListener(kt, b),
    (t.history.pushState = function (...e) {
      let r = n.apply(t.history, e);
      return (S._ignoreSubscribers || y(`PUSH`), r);
    }),
    (t.history.replaceState = function (...e) {
      let n = r.apply(t.history, e);
      return (S._ignoreSubscribers || y(`REPLACE`), n);
    }),
    S
  );
}
function Lt(e, t) {
  let n = Nt(e),
    r = n.indexOf(`#`),
    i = n.indexOf(`?`);
  if (!t) {
    let e = Rt();
    t = { [Ot]: 0, key: e, __TSR_key: e };
  }
  return {
    href: n,
    pathname: n.substring(
      0,
      r > 0 ? (i > 0 ? Math.min(r, i) : r) : i > 0 ? i : n.length,
    ),
    hash: r > -1 ? n.substring(r) : ``,
    search: i > -1 ? n.slice(i, r === -1 ? void 0 : r) : ``,
    state: t,
  };
}
function Rt() {
  return (Math.random() + 1).toString(36).substring(7);
}
function zt(e, t) {
  return (
    (e.protocol !== `http:` && e.protocol !== `https:`) ||
    e.origin !== t ||
    !!e.username ||
    !!e.password
  );
}
function Bt(e) {
  return e.pathname + e.search + e.hash;
}
function Vt(e) {
  return (
    e.options.loader ||
    e.options.beforeLoad ||
    e.lazyFn ||
    e.options.component?.preload ||
    e.options.pendingComponent?.preload
  );
}
function Ht(e) {
  return e instanceof Error
    ? { name: e.name, message: e.message }
    : { data: e };
}
function Ut(e, t) {
  return {
    fromLocation: t,
    toLocation: e,
    pathChanged: t?.pathname !== e.pathname,
    hrefChanged: t?.href !== e.href,
    hashChanged: t?.hash !== e.hash,
  };
}
function Wt({
  key: e,
  __TSR_key: t,
  __TSR_index: n,
  __hashScrollIntoViewOptions: r,
  ...i
}) {
  return i;
}
function Gt(e) {
  return (
    e.findIndex(
      (e) => e.status === `error` || e.status === `notFound` || e._notFound,
    ) + 1
  );
}
function Kt(e, t, n, r, i, a) {
  (r && (t = t.slice(0, r)), i && (n = n.slice(0, i)));
  for (let r of t) {
    if (a && e._tx !== a) return;
    n.some((e) => e.routeId === r.routeId) ||
      e.routesById[r.routeId].options.onLeave?.(r);
  }
  for (let r of n) {
    if (a && e._tx !== a) return;
    e.routesById[r.routeId].options[
      t.some((e) => e.routeId === r.routeId) ? `onStay` : `onEnter`
    ]?.(r);
  }
}
var qt = class {
  constructor(e, t) {
    ((this.tempLocationKey = `${Math.round(Math.random() * 1e7)}`),
      (this._scroll = { n: !0 }),
      (this.subscribers = new Set()),
      (this._cache = new Map()),
      (this._committed = []),
      (this.startTransition = async (e) => (e(), !1)),
      (this.update = (e) => {
        let t = this.options;
        ((this.options = { ...t, ...e }),
          (this.isServer =
            this.options.isServer ?? !1 ?? typeof document > `u`),
          (this.staticLocations = new WeakMap()),
          (this.protocolAllowlist = new Set(this.options.protocolAllowlist)),
          (!this.history ||
            (this.options.history && this.options.history !== this.history)) &&
            (this.options.history
              ? (this.history = this.options.history)
              : (this.history = It())),
          (this.origin = this.options.origin),
          this.origin ||
            (window?.origin && window.origin !== `null`
              ? (this.origin = window.origin)
              : (this.origin = `http://localhost`)));
        let n = this.options.basepath ?? `/`,
          r = this.options.rewrite,
          i =
            this.basepath !== n ||
            t?.rewrite !== r ||
            t?.caseSensitive !== this.options.caseSensitive;
        if (
          (i &&
            ((this.basepath = n),
            (this.rewrite =
              n !== `/` && g(n) ? wt(n, this.options.caseSensitive, r) : r)),
          this.history && this.updateLatestLocation(),
          this.options.routeTree !== this.routeTree)
        ) {
          this.routeTree = this.options.routeTree;
          let e;
          ((e = this.buildRouteTree()), this.setRoutes(e));
        }
        if (this.stores) i && this.stores.location.set(this.latestLocation);
        else if (this.latestLocation) {
          let e = this.getStoreConfig(this);
          ((this.batch = e.batch),
            (this.stores = Dt(this.latestLocation, e)),
            ht(this));
        }
      }),
      (this.updateLatestLocation = () => {
        this.latestLocation = this.parseLocation(
          this.history.location,
          this.latestLocation,
        );
      }),
      (this.buildRouteTree = () => {
        let e = qe(this.routeTree, this.options.caseSensitive);
        return (
          this.options.routeMasks &&
            Ue(this.options.routeMasks, e.processedTree),
          { ...e, resolvePathCache: Fe(1e3) }
        );
      }),
      (this.subscribe = (e, t) => {
        let n = { eventType: e, fn: t };
        return (
          this.subscribers.add(n),
          () => {
            this.subscribers.delete(n);
          }
        );
      }),
      (this.emit = (e) => {
        for (let t of this.subscribers)
          if (t.eventType === e.type)
            try {
              t.fn(e);
            } catch (e) {
              console.error(e);
            }
      }),
      (this.parseLocation = (e, t) => {
        let n = ({ pathname: e, search: n, hash: r, href: i }, a) => {
            if (!this.rewrite && !/[ \x00-\x1f\x7f\u0080-\uffff]/.test(e)) {
              let i = this.options.parseSearch(n),
                o = this.options.stringifySearch(i);
              return {
                href: e + o + r,
                publicHref: e + o + r,
                pathname: te(e),
                external: !1,
                searchStr: o,
                search: ce(t?.search, i),
                hash: te(r.slice(1)),
                state: S(t?.state, a),
              };
            }
            let o = Tt(this.rewrite, new URL(i, this.origin)),
              s = this.options.parseSearch(o.search),
              c = this.options.stringifySearch(s);
            return (
              (o.search = c),
              {
                href: o.href.replace(o.origin, ``),
                publicHref: i,
                pathname: te(Mt(o.pathname)),
                external: !!this.rewrite && zt(o, this.origin),
                searchStr: c,
                search: ce(t?.search, s),
                hash: te(o.hash.slice(1)),
                state: S(t?.state, a),
              }
            );
          },
          r = n(e, e.state),
          { __tempLocation: i, __tempKey: a } = r.state;
        if (i && (!a || a === this.tempLocationKey)) {
          let e = n(i, {
            ...i.state,
            __tempLocation: void 0,
            key: r.state.key,
            __TSR_key: r.state.__TSR_key,
          });
          return ((e.maskedLocation = r), e);
        }
        return r;
      }),
      (this.matchRoutes = (e, t, n) =>
        typeof e == `string`
          ? this.matchRoutesInternal({ pathname: e, search: t }, n)
          : this.matchRoutesInternal(e, t)),
      (this.getMatchedRoutes = (e) => {
        let t = Object.create(null),
          n = Ke(ue(e), this.processedTree, !0);
        return (
          n && Object.assign(t, n.rawParams),
          [n?.branch || [this.routesById.__root__], t, n?.route]
        );
      }),
      (this.buildLocation = (e) => {
        {
          let t = this.staticLocations.get(e);
          if (t) return t;
        }
        let t = !1,
          n = (n = {}) => {
            if (n.href) {
              let e = Lt(n.href, {});
              n = {
                ...n,
                to: Tt(this.rewrite, new URL(e.pathname, this.origin)).pathname,
                search: this.options.parseSearch(e.search),
                hash: e.hash.slice(1),
              };
            }
            let r =
                n._fromLocation || this._pendingLocation || this.latestLocation,
              i,
              a = () => ((t = !0), r),
              o = () => ((t = !0), (i ??= this.matchRoutesLightweight(r))),
              s = n.to ? `${n.to}` : `.`,
              c = _(
                s[0] === `/`
                  ? ``
                  : n.unsafeRelative === `path`
                    ? a().pathname
                    : (n.from ?? o()[1]),
                s,
                this.options.trailingSlash,
                this.resolvePathCache,
              ),
              l = this.routesByPath[ue(c)],
              u = c.includes(`$`),
              d;
            if (l) d = l._branch ??= Xe(l);
            else if (u) d = [];
            else {
              let [e, t, n] = this.getMatchedRoutes(c);
              ((d = e),
                this.options.notFoundRoute &&
                  (!n || (n.path !== `/` && t[`**`])) &&
                  (d = [...d, this.options.notFoundRoute]));
            }
            let f = u
                ? (l?._interpolation ?? Be(!1, { fullPath: c }, 0))
                : void 0,
              p;
            for (let e of d) {
              let t = e.options.params?.stringify ?? e.options.stringifyParams;
              if (t) {
                let e = o()[3];
                if (((p ??= Qt(n.params, e)), !ge(p))) break;
                p === e && (p = Object.assign(ee(), p));
                try {
                  Object.assign(p, t(p));
                } catch {}
              }
            }
            p ??= Qt(n.params, $t(n.params, f) ? o()[3] : en);
            let m = e.leaveParams
                ? c
                : Mt(te(f ? ae(c, f, p, this.pathParamsDecoder) : c)),
              h = tn(d, e._includeValidateSearch),
              g = () => {
                let t = o()[2];
                if (e._includeValidateSearch && this.options.search?.strict) {
                  let e = {};
                  (d.forEach((n) => {
                    if (n.options.validateSearch)
                      try {
                        Object.assign(
                          e,
                          Zt(n.options.validateSearch, { ...e, ...t }),
                        );
                      } catch {}
                  }),
                    (t = e));
                }
                return t;
              },
              y = h.length
                ? nn(h, g(), n)
                : n.search === !0
                  ? g()
                  : typeof n.search == `function`
                    ? n.search(g())
                    : n.search || en,
              b = this.options.stringifySearch(y),
              x =
                n.hash === !0
                  ? a().hash
                  : typeof n.hash == `function`
                    ? n.hash(a().hash)
                    : n.hash || void 0,
              S = x ? `#${x}` : ``,
              C = n.state
                ? n.state === !0
                  ? a().state
                  : typeof n.state == `function`
                    ? n.state(a().state)
                    : n.state
                : en,
              w = `${m}${b}${S}`,
              ne,
              re,
              ie = !1;
            if (this.rewrite) {
              let e = new URL(w, this.origin),
                t = e.origin,
                n = Et(this.rewrite, e);
              ((ne = Bt(e)),
                zt(n, t) ? ((re = n.href), (ie = !0)) : (re = Mt(Bt(n))));
            } else ((ne = v(w)), (re = ne));
            return {
              publicHref: re,
              href: ne,
              pathname: m,
              search: y,
              searchStr: b,
              state: C,
              hash: x ?? ``,
              external: ie,
              unmaskOnReload: n.unmaskOnReload,
            };
          },
          r = n(e);
        if (e.mask) r.maskedLocation = n({ from: e.from, ...e.mask });
        else if (this.options.routeMasks) {
          let t = We(r.pathname, this.processedTree);
          if (t) {
            let i = Object.assign(ee(), t.rawParams),
              { from: a, params: o, ...s } = t.route,
              c = Qt(o, i);
            r.maskedLocation = n({ from: e.from, ...s, params: c });
          }
        }
        return (
          !t &&
            e._fromLocation &&
            !r.maskedLocation &&
            this.staticLocations.set(e, r),
          r
        );
      }),
      (this.commitLocation = async ({
        viewTransition: e,
        ignoreBlocker: t,
        ...n
      }) => {
        let r = n.maskedLocation ?? n;
        if (r.external)
          return Jt(this, r.publicHref, {
            replace: n.replace,
            ignoreBlocker: t,
          });
        let i,
          a =
            ue(this.latestLocation.href) === ue(n.href) &&
            ne(Wt(n.state), Wt(this.latestLocation.state)),
          o = this._commitPromise,
          s,
          c = new Promise((e) => {
            s = e;
          });
        if (
          ((c.resolve = () => {
            (s(), o?.resolve());
          }),
          (this._commitPromise = c),
          a)
        )
          this.load();
        else {
          let { maskedLocation: r, hashScrollIntoView: a, ...o } = n;
          (r &&
            ((o = {
              ...r,
              state: {
                ...r.state,
                __tempKey: void 0,
                __tempLocation: {
                  ...o,
                  search: o.searchStr,
                  state: {
                    ...o.state,
                    __tempKey: void 0,
                    __tempLocation: void 0,
                    __TSR_key: void 0,
                    key: void 0,
                  },
                },
              },
            }),
            (o.unmaskOnReload ?? this.options.unmaskOnReload ?? !1) &&
              (o.state.__tempKey = this.tempLocationKey)),
            (o.state = {
              ...o.state,
              __hashScrollIntoViewOptions:
                a ?? this.options.defaultHashScrollIntoView ?? !0,
            }),
            (this.shouldViewTransition = e),
            (i = n.replace ? `REPLACE` : `PUSH`),
            this.history[i === `REPLACE` ? `replace` : `push`](
              o.publicHref,
              o.state,
              { ignoreBlocker: t },
            ),
            this.history.subscribers.size ||
              this.load({ action: { type: i } }));
        }
        return ((this._scroll.n = n.resetScroll ?? !0), this._commitPromise);
      }),
      (this.buildAndCommitLocation = ({
        replace: e,
        resetScroll: t,
        hashScrollIntoView: n,
        viewTransition: r,
        ignoreBlocker: i,
        ...a
      } = {}) => {
        let o = this.buildLocation({ ...a, _includeValidateSearch: !0 });
        this._pendingLocation = o;
        let s = this.commitLocation({
          ...o,
          viewTransition: r,
          replace: e,
          resetScroll: t,
          hashScrollIntoView: n,
          ignoreBlocker: i,
        });
        return (
          queueMicrotask(() => {
            this._pendingLocation === o && (this._pendingLocation = void 0);
          }),
          s
        );
      }),
      (this.navigate = async ({
        to: e,
        reloadDocument: t,
        href: n,
        publicHref: r,
        ...i
      }) => {
        let a = n ? re(n) : void 0;
        if (a || t) {
          if (e !== void 0 || !n) {
            let t = this.buildLocation({ to: e, ...i }),
              a = t.maskedLocation ?? t;
            ((n ??= a.publicHref), (r ??= a.publicHref));
          }
          let t = !a && r ? r : n;
          return Jt(this, t, i);
        }
        return this.buildAndCommitLocation({
          ...i,
          href: n,
          to: e,
          _isNavigate: !0,
        });
      }),
      (this.load = async (e) => {
        (this.updateLatestLocation(),
          e?.action &&
            (this._scroll.h =
              e.action.type === `PUSH` || e.action.type === `REPLACE`),
          await Xn(this, e));
      }),
      (this.startViewTransition = (e) => {
        let t = this.shouldViewTransition ?? this.options.defaultViewTransition;
        if (
          ((this.shouldViewTransition = void 0),
          t && typeof document.startViewTransition == `function`)
        ) {
          let n;
          if (
            typeof t == `object` &&
            window.CSS?.supports?.(`selector(:active-view-transition-type(a))`)
          ) {
            let r = this.latestLocation,
              i = this.stores.resolvedLocation.get(),
              a = typeof t.types == `function` ? t.types(Ut(r, i)) : t.types;
            if (a === !1) return e();
            n = { update: e, types: a };
          } else n = e;
          return document.startViewTransition(n).updateCallbackDone;
        }
        return e();
      }),
      (this.invalidate = (e) => {
        let t = this._committed,
          n = e?.filter,
          r = this._preloads,
          i = new Set(),
          a = (e) => {
            (!n || n(e)) && i.add(e.id);
          };
        (t.forEach(a),
          this._cache.forEach(a),
          r?.forEach((e) => e.forEach(a)),
          this._tx?.[3].forEach(a));
        let o = [];
        for (let [e, t] of r ?? [])
          t.some((e) => i.has(e.id)) && (r.delete(e), o.push(e));
        let s = (t) => {
          if (i.has(t.id)) {
            let n = this.routesById[t.routeId],
              r = {
                ...t,
                invalid: !0,
                ...((e?.forcePending ||
                  t.status === `error` ||
                  t.status === `notFound`) &&
                Vt(n)
                  ? { status: `pending`, error: void 0 }
                  : void 0),
              };
            return ((t._flight = void 0), r);
          }
          return t;
        };
        this._committed = t.map(s);
        for (let [t, n] of this._cache)
          i.has(t) &&
            ((n.invalid = !0), e?.forcePending && (n.status = `pending`));
        for (let e of i) {
          let t = this._flights?.get(e);
          (this._flights?.delete(e), t && !t[2] && o.push(t[1]));
        }
        for (let e of o) e.abort();
        return ((this.shouldViewTransition = !1), this.load({ sync: e?.sync }));
      }),
      (this.resolveRedirect = (e) => {
        let t = e.options,
          n = e.headers.get(`Location`) || t.href;
        if (!n) {
          let e = this.buildLocation(t);
          n = (e.maskedLocation ?? e).publicHref || `/`;
        }
        let r;
        if (y.test(n) || ((r = re(n)) && !this.protocolAllowlist.has(r)))
          throw Error(`Redirect blocked: unsafe protocol`);
        if (r === `http:` || r === `https:`) {
          let e = new URL(n);
          e.pathname.startsWith(`//`)
            ? (n = e.href)
            : zt(e, this.origin) || ((n = Bt(e)), (r = void 0));
        }
        return (
          r && (t.reloadDocument = !0),
          (t.href = n),
          e.headers.set(`Location`, n),
          e
        );
      }),
      (this.clearCache = (e) => {
        let t = this._cache,
          n = this._preloads,
          r = e?.filter,
          i = [],
          a = [];
        for (let [e, n] of t) (!r || r(n)) && (a.push(e), i.push(n));
        let o = [];
        for (let [e, t] of n ?? [])
          (!r || t.some(r)) && (o.push(e), i.push(...t));
        for (let e of a) t.delete(e);
        for (let e of o) n.delete(e);
        for (let e of i) {
          let t = e._flight;
          ((e._flight = void 0),
            t &&
              !--t[2] &&
              (this._flights?.get(e.id) === t && this._flights.delete(e.id),
              o.push(t[1])));
        }
        for (let e of o) e.abort();
      }),
      (this.loadRouteChunk = cn),
      (this.preloadRoute = (e) => Zn(this, e)),
      (this.matchRoute = (e, t) => {
        let n = {
            ...e,
            to: e.to
              ? _(
                  e.from || ``,
                  e.to,
                  this.options.trailingSlash,
                  this.resolvePathCache,
                )
              : void 0,
            params: e.params || {},
            leaveParams: !0,
          },
          r = this.buildLocation(n),
          i = this.stores.status.get() === `pending`;
        if (t?.pending && !i) return !1;
        let a =
            (t?.pending ?? !i)
              ? this.latestLocation
              : this.stores.resolvedLocation.get() ||
                this.stores.location.get(),
          o = Ge(
            r.pathname,
            t?.caseSensitive ?? !1,
            t?.fuzzy ?? !1,
            a.pathname,
            this.processedTree,
          );
        return !o || (e.params && !ne(o.rawParams, e.params, !0))
          ? !1
          : (t?.includeSearch ?? !0)
            ? ne(a.search, r.search, !0)
              ? o.rawParams
              : !1
            : o.rawParams;
      }),
      (this.getStoreConfig = t),
      e.pathParamsAllowedCharacters?.length &&
        (this.pathParamsDecoder = D(e.pathParamsAllowedCharacters)),
      this.update({
        defaultPreloadDelay: 50,
        defaultPendingMs: 1e3,
        defaultPendingMinMs: 500,
        context: void 0,
        ...e,
        caseSensitive: e.caseSensitive ?? !1,
        notFoundMode: e.notFoundMode ?? `fuzzy`,
        stringifySearch: e.stringifySearch ?? xt,
        parseSearch: e.parseSearch ?? bt,
        protocolAllowlist: e.protocolAllowlist ?? p,
      }),
      (self.__TSR_ROUTER__ = this));
  }
  isShell() {
    return !!this.options.isShell;
  }
  get state() {
    return this.stores.__store.get();
  }
  setRoutes(e) {
    (Object.assign(this, e),
      (this.lightweightCache = new WeakMap()),
      (this.staticLocations = new WeakMap()));
    let t = this.options.notFoundRoute;
    t &&
      (t.init(99999999999),
      this.routesById[t.id] !== t && (t._interpolation = Be(!1, t, 0)),
      (this.routesById[t.id] = t));
  }
  matchRoutesInternal(e, t) {
    let [n, r, i] = this.getMatchedRoutes(e.pathname),
      a = n,
      o = !1;
    (i ? i.path !== `/` && r[`**`] : ue(e.pathname)) &&
      (this.options.notFoundRoute
        ? (a = [...a, this.options.notFoundRoute])
        : (o = !0));
    let s = o ? rn(this.options.notFoundMode, a) : void 0,
      c = Array(a.length),
      l = this._committed,
      d = (e, t) => {
        let n = l[t];
        return n?.routeId === e.id
          ? n
          : e === this.options.notFoundRoute
            ? l.find((t) => t.routeId === e.id)
            : void 0;
      },
      f;
    for (let n = 0; n < a.length; n++) {
      let i = a[n],
        o = c[n - 1],
        l,
        p,
        m;
      {
        let n = o?.search ?? e.search,
          r = o?._strictSearch ?? void 0;
        try {
          let e = Zt(i.options.validateSearch, { ...n }) ?? void 0;
          ((l = { ...n, ...e }), (p = { ...r, ...e }));
        } catch (e) {
          let r = e;
          if (
            (e instanceof Yt || (r = new Yt(e.message, { cause: e })),
            t?.throwOnError)
          )
            throw r;
          ((l = n), (p = {}), (m = r));
        }
      }
      let h = ``,
        g = ``;
      try {
        ((h = i.options.loaderDeps?.({ search: l }) ?? ``),
          (g = (h && JSON.stringify(h)) || ``));
      } catch (e) {
        if (t?.throwOnError) throw e;
        m ??= e;
      }
      let _ = ee(),
        v = i._interpolation
          ? ae(i.fullPath, i._interpolation, r, this.pathParamsDecoder, _)
          : i.fullPath,
        y = i.id + v + g,
        b = d(i, n),
        x = this._cache.get(y) ?? (b?.id === y ? b : void 0);
      f = x?._strictParams ?? Object.assign(_, f);
      let C;
      if (!x)
        try {
          an(i, f);
        } catch (e) {
          if (
            ((C = u(e) || Me(e) ? e : new Xt(e.message, { cause: e })),
            t?.throwOnError)
          )
            throw C;
        }
      let te = b ? `stay` : `enter`,
        w;
      if (x)
        w = {
          ...x,
          cause: te,
          search: ce(b ? b.search : x.search, l),
          _strictSearch: p,
          searchError: m,
        };
      else {
        let e = Vt(i) ? `pending` : `success`;
        w = {
          id: y,
          ssr: i.options.ssr,
          index: n,
          routeId: i.id,
          params: b?.params ?? f,
          _strictParams: f,
          pathname: v,
          updatedAt: Date.now(),
          search: b ? ce(b.search, l) : l,
          _strictSearch: p,
          searchError: m,
          status: e,
          isFetching: !1,
          error: void 0,
          paramsError: C,
          context: {},
          abortController: t?._controller ?? new AbortController(),
          cause: te,
          loaderDeps: b ? S(b.loaderDeps, h) : h,
          invalid: !1,
          preload: !1,
          staticData: i.options.staticData || {},
          fullPath: i.fullPath,
        };
      }
      let ne = s === i.id;
      (w._notFound && !ne && (w.error = void 0),
        (w._notFound = ne),
        (c[n] = w));
    }
    for (let e = 0; e < c.length; e++) {
      let n = c[e];
      ((n.params = n.cause === `stay` ? ce(n.params, f) : f),
        t?._controller && (n.context = {}));
    }
    return c;
  }
  matchRoutesLightweight(e) {
    let t = oe(this.stores.ids.get()),
      n = t ? this.stores.byRoute.get(t).get() : void 0,
      r = n?.id,
      i = this.lightweightCache.get(e);
    if (i && i[0] === r) return i[1];
    let [a, o] = this.getMatchedRoutes(e.pathname),
      s = oe(a),
      c = { ...e.search };
    for (let e of a)
      try {
        Object.assign(c, Zt(e.options.validateSearch, c));
      } catch {}
    let l = n && n.routeId === s.id && n.pathname === e.pathname,
      u;
    if (l) u = n.params;
    else {
      let e = o;
      for (let t of a)
        try {
          an(t, e);
        } catch {}
      u = e;
    }
    let d = [a, s.fullPath, c, u];
    return (this.lightweightCache.set(e, [r, d]), d);
  }
};
async function Jt(e, t, { replace: n, ignoreBlocker: r }) {
  if (!se(t, e.protocolAllowlist)) {
    if (!r) {
      let t = e.history._getBlockers();
      for (let r of t)
        if (
          r?.blockerFn &&
          (await r.blockerFn({
            currentLocation: e.history.location,
            nextLocation: e.history.location,
            action: n ? `REPLACE` : `PUSH`,
          }))
        )
          return;
    }
    (e.history._ignoreNextBeforeUnload?.(t),
      n ? window.location.replace(t) : (window.location.href = t));
  }
}
var Yt = class extends Error {},
  Xt = class extends Error {};
function Zt(e, t) {
  if (e == null) return {};
  if (`~standard` in e) {
    let n = e[`~standard`].validate(t);
    if (n instanceof Promise) throw new Yt(`Async validation not supported`);
    if (n.issues)
      throw new Yt(JSON.stringify(n.issues, void 0, 2), { cause: n });
    return n.value;
  }
  return `parse` in e ? e.parse(t) : typeof e == `function` ? e(t) : {};
}
function Qt(e, t) {
  if (e === void 0 || e === !0) return t;
  let n = Object.create(null);
  return e === !1 || e === null
    ? n
    : typeof e == `function`
      ? (Object.assign(n, t), Object.assign(n, e(n)))
      : Object.assign(n, t, e);
}
function $t(e, t) {
  return typeof e == `function`
    ? !0
    : !t || e === !1 || e === null
      ? !1
      : e === void 0 ||
        e === !0 ||
        t.some((t) => typeof t != `string` && !m.call(e, t[1]));
}
var en = Object.freeze({});
function tn(e, t) {
  let n = [];
  for (let r = 0; r < e.length; r++) {
    let i = e[r].options;
    `search` in i
      ? i.search?.middlewares && n.push(...i.search.middlewares)
      : (i.preSearchFilters || i.postSearchFilters) &&
        n.push(({ search: e, next: t }) => {
          let n = t(
            i.preSearchFilters
              ? i.preSearchFilters.reduce((e, t) => t(e), e)
              : e,
          );
          return i.postSearchFilters
            ? i.postSearchFilters.reduce((e, t) => t(e), n)
            : n;
        });
    let a = i.validateSearch;
    t &&
      a &&
      n.push(({ search: e, next: t, meta: n }) => {
        let r = t(e);
        try {
          let e = Zt(a, r);
          if (n && e)
            for (let t in e) t in r || (n.defaulted ||= new Map()).set(t, e[t]);
          return { ...r, ...e };
        } catch {}
        return r;
      });
  }
  return n;
}
function nn(e, t, n) {
  let r = (t, i, a) => {
    if (t >= e.length) {
      if (!n.search) return {};
      if (n.search === !0) return i;
      let e = C(n.search, i);
      return (a && (a.explicit = e), e);
    }
    return e[t]({
      search: i,
      next: (e, n) => {
        if (n) {
          let n = a || {};
          return { search: r(t + 1, e, n), meta: n };
        }
        return r(t + 1, e, a);
      },
      meta: a,
    });
  };
  return r(0, t);
}
function rn(e, t) {
  if (e !== `root`) {
    let e;
    for (let n = t.length - 1; n >= 0; n--) {
      let r = t[n];
      if (r.options.notFoundComponent) return r.id;
      e ||= r.children && r.id;
    }
    if (e) return e;
  }
  return f;
}
function an(e, t) {
  let n = e.options.params?.parse ?? e.options.parseParams;
  n && Object.assign(t, n(t));
}
function on(e, t) {
  return e.options[t]?.preload?.();
}
function sn(e, t) {
  let n = on(e, `component`),
    r = on(e, `pendingComponent`);
  return (
    t && (r ? (r = r.then(t)) : t()),
    n && r ? Promise.all([n, r]).then(() => {}) : (n ?? r)
  );
}
function cn(e, t, n) {
  let r = () => (t === !1 ? void 0 : t ? on(e, t) : sn(e, n)),
    i = e._lazy;
  if (i) return i === !0 ? r() : i.then(r);
  if (!e.lazyFn) return r();
  let a = e.lazyFn().then(
    (t) => {
      {
        let { id: n, ...r } = t.options;
        (Object.assign(e.options, r), (e._lazy = !0));
      }
    },
    (t) => {
      throw ((e._lazy = void 0), t);
    },
  );
  return ((e._lazy = a), a.then(r));
}
function ln(e) {
  let t = e.findIndex((e) => e.status !== `success` || e._notFound) + 1;
  return t && t < e.length ? e.slice(0, t) : e;
}
function un(e) {
  let t = e.length;
  for (let n = 0; n < t; n++) {
    let r = e[n];
    if (r._assetEnd !== void 0) {
      t = Math.min(t, Math.max(n + 1, r._assetEnd));
      continue;
    }
    if (r.status !== `success` || r._notFound) {
      t = n + 1;
      break;
    }
  }
  return t < e.length ? e.slice(0, t) : e;
}
var dn = 0,
  fn = 1,
  pn = 2,
  mn = 3,
  hn = [4];
function gn(e) {
  return typeof e[0] == `number`;
}
function _n(e, t) {
  return t.aborted
    ? Promise.race([Promise.reject(t), e])
    : new Promise((n, r) => {
        let i = () => r(t);
        (t.addEventListener(`abort`, i, { once: !0 }),
          Promise.resolve(e)
            .then(n, r)
            .then(() => t.removeEventListener(`abort`, i)));
      });
}
function vn(e, t) {
  return e.routesById[t.routeId];
}
function yn(e, t, n) {
  return Me(e)
    ? [mn, e]
    : u(e)
      ? ((e.routeId ||= n), [pn, e])
      : t
        ? (typeof e?.then == `function` &&
            (e = Error(`A Promise was thrown`, { cause: e })),
          [fn, e])
        : [dn, e];
}
function bn(e, t) {
  let n = yn(t, !0, e.id);
  if (n[0] !== fn) return n;
  try {
    e.options.onError?.(n[1]);
  } catch (t) {
    n = yn(t, !0, e.id);
  }
  return n;
}
function xn(e, t, n, r, i) {
  return i[0].signal.aborted ? hn : Ln(e, t, n, bn(n, r), i);
}
async function Sn(e, t, n, r, i, a) {
  let [o, s] = t,
    c = n[0].signal,
    l = !!n[3];
  for (let i = n[6] ?? 0; i < r; i++) {
    let r = s[i],
      u = vn(e, r);
    r.abortController = n[0];
    let d = s[i - 1]?.context ?? e.options.context ?? {},
      f = {
        params: r.params,
        location: o,
        navigate: (t) => e.navigate({ ...t, _fromLocation: o }),
        buildLocation: e.buildLocation,
        cause: l ? `preload` : r.cause,
        abortController: n[0],
        preload: l,
        matches: s,
        routeId: u.id,
      };
    try {
      let e = (r._ctx ||= u.options.context
        ? u.options.context({ ...f, deps: r.loaderDeps, context: d }) || {}
        : void 0);
      r.context = { ...d, ...e };
    } catch (a) {
      return (wn(e, r), [i, xn(e, t, u, a, n)]);
    }
    if (c.aborted) return [i, hn];
    let p = r.paramsError ?? r.searchError;
    if (p !== void 0) return (wn(e, r), [i, xn(e, t, u, p, n)]);
    let m = u.options.beforeLoad;
    if (!m) continue;
    let h = r.status;
    i >= a && ((r.status = `pending`), n[7]?.());
    try {
      Dn(e, r, `beforeLoad`, n[0]);
      let a = m({
          ...f,
          search: r.search,
          context: r.context,
          ...e.options.additionalContext,
        }),
        o = await (typeof a?.then == `function` ? _n(a, c) : a);
      if (c.aborted) return [i, hn];
      let s = Ln(e, t, u, yn(o, !1, u.id), n);
      if (s[0] !== dn) return (wn(e, r), [i, s]);
      r.context = { ...r.context, ...o };
    } catch (a) {
      return (wn(e, r), [i, xn(e, t, u, a, n)]);
    } finally {
      ((r.status = h), Dn(e, r, !1, n[0]));
    }
  }
  i();
}
function Cn(e, t, n) {
  if (!(!n || --n[2])) {
    if (e._flights?.get(t.id) === n) {
      let n = e._tx;
      if (
        n &&
        !n[0].signal.aborted &&
        !n[3].includes(t) &&
        n[3].some((e) => e.id === t.id) &&
        n[3].some((e) => e.isFetching === `beforeLoad`)
      )
        return;
      e._flights.delete(t.id);
    }
    return n[1];
  }
}
function wn(e, t) {
  let n = t._flight;
  ((t._flight = void 0), Cn(e, t, n)?.abort());
}
function Tn(e, t, n, r) {
  let i = [];
  for (let a of t)
    if (!n?.includes(a)) {
      let t = a._flight;
      if (
        ((a._flight = void 0),
        r &&
          t?.[2] === 1 &&
          e._flights?.get(a.id) === t &&
          n?.some((e) => e.id === a.id))
      )
        t[2] = 0;
      else {
        let n = Cn(e, a, t);
        n && i.push(n);
      }
    }
  for (let e of i) e.abort();
}
function En(e) {
  for (let t of e) {
    let e = t._flight;
    e && e[2]++;
  }
}
function Dn(e, t, n, r) {
  if (((t.isFetching = n), r && e._tx?.[0] !== r)) return;
  let i = e.stores.byRoute.get(t.routeId),
    a = i?.get();
  a?.id === t.id && i.set({ ...a, isFetching: n });
}
function On(e, t, n, r, i, a, o) {
  let s = t[0];
  return {
    params: n.params,
    location: s,
    navigate: (t) => e.navigate({ ...t, _fromLocation: s }),
    cause: o ? `preload` : n.cause,
    abortController: i,
    preload: o,
    deps: n.loaderDeps,
    parentMatchPromise: a,
    context: n.context,
    route: r,
    ...e.options.additionalContext,
  };
}
async function kn(e, t, n, r, i, a, o) {
  let s = o[0],
    c = s.signal;
  if (c.aborted) return hn;
  if (!i) return [dn, void 0];
  let l = n._flight;
  Dn(e, n, `loader`, s);
  try {
    if (!l) {
      let s = new AbortController();
      ((l = [
        Promise.resolve()
          .then(() => i(On(e, t, n, r, s, a, !!o[3])))
          .then(
            (e) => yn(e, !1, r.id),
            (e) => yn(e, !0, r.id),
          )
          .then(
            (t) => (
              t[0] !== dn &&
                e._flights?.get(n.id) === l &&
                (e._flights.delete(n.id), l[2] || s.abort()),
              t[0] === fn && l[2] ? bn(r, t[1]) : t
            ),
          ),
        s,
        1,
      ]),
        (e._flights ??= new Map()).set(n.id, l));
    }
    return (
      (n._flight = l),
      (n.abortController = l[1]),
      Ln(e, t, r, await _n(l[0], c), o)
    );
  } catch (t) {
    if (t !== c || !c.aborted) throw t;
    return (wn(e, n), hn);
  } finally {
    Dn(e, n, !1, s);
  }
}
function An(e, t, n) {
  t[0] !== mn &&
    ((e.status = `success`),
    (e.error = void 0),
    t[0] === dn
      ? ((e.loaderData = t[1]),
        (e.invalid = !1),
        (e.updatedAt = Date.now()),
        (e.preload = n))
      : (e.invalid = !0));
}
function jn(e, t, n) {
  let r = e._cache.get(t.id);
  if (
    r !== n ||
    e._committed.some((e) => e.id === t.id && e._flight === t._flight)
  )
    return;
  let i = { ...t, _notFound: void 0, context: {} };
  (i._flight && i._flight[2]++, e._cache.set(t.id, i), r && wn(e, r));
}
function Mn(e, t) {
  return t[0] === fn || t[0] === pn
    ? {
        ...e,
        status: t[0] === fn ? `error` : `notFound`,
        error: t[1],
        _flight: void 0,
      }
    : e;
}
function Nn(e, t, n, r, i, a, o) {
  let s = t[1][n],
    c = vn(e, s),
    l = !!a[3],
    u = e._cache.get(s.id),
    d,
    f = !1,
    p;
  try {
    if (
      (s.status === `success` &&
        ((d = c.options.shouldReload),
        typeof d == `function` && (d = d(On(e, t, s, c, a[0], i, l))),
        a[0].signal.aborted && (p = hn)),
      !p)
    )
      if (s.status !== `success`) f = !0;
      else {
        let t =
          l || s.preload
            ? (c.options.preloadStaleTime ??
              e.options.defaultPreloadStaleTime ??
              3e4)
            : (c.options.staleTime ?? e.options.defaultStaleTime ?? 0);
        f = !!(
          s.invalid ||
          d ||
          (d === void 0 &&
            Date.now() - s.updatedAt >= t &&
            (a[5] ||
              s.cause === `enter` ||
              a[2].some((e) => e.routeId === s.routeId && e.id !== s.id)))
        );
      }
  } catch (n) {
    ((s.invalid = !0), wn(e, s), (p = xn(e, t, c, n, a)));
  }
  let m = c.options.loader,
    h = typeof m == `function`,
    g = h ? m : m?.handler,
    _ = !l || c.options.preload !== !1,
    v = _ && m ? e._flights?.get(s.id) : void 0;
  v === s._flight || p
    ? (v = void 0)
    : v && !f && !l && d === void 0
      ? (f = !0)
      : f || (v = void 0);
  let y = !!(
      m &&
      f &&
      s.status === `success` &&
      !l &&
      !a[4] &&
      ((h ? void 0 : m.staleReloadMode) ?? e.options.defaultStaleReloadMode) !==
        `blocking`
    ),
    b = f && _,
    x = b && !y && (s.status !== `success` || !!m),
    S = n >= o ? a[7] : void 0,
    C = c.lazyFn && c._lazy !== !0 ? S : void 0;
  if (
    (b && !m && ((s.invalid = !1), (s.updatedAt = Date.now())), v && v[2]++, x)
  ) {
    let t = s._flight;
    ((s._flight = v),
      Cn(e, s, t)?.abort(),
      n >= o && (s.status = `pending`),
      S?.());
  }
  b || (s.isFetching = !1);
  let ee =
      !p && x
        ? kn(e, t, s, c, g, i, a).then(
            (t) => (
              An(s, t, l),
              t[0] === dn &&
                (m && !a[0].signal.aborted && jn(e, s, u),
                n >= o && (s.status = `pending`)),
              t
            ),
          )
        : Promise.resolve(p ?? [dn, s.loaderData]),
    te = (async () => {
      try {
        let e = cn(c, void 0, C);
        e && (await _n(e, a[0].signal));
      } catch (r) {
        if (
          !t[1].some(
            (e, t) =>
              t <= n &&
              (e.status === `error` || e.status === `notFound` || e._notFound),
          )
        )
          return [n, xn(e, t, c, r, a)];
      }
      let r = await ee;
      x &&
        r[0] === dn &&
        s.status === `pending` &&
        !a[0].signal.aborted &&
        ((s.status = `success`), S?.());
    })();
  if ((r.push([n, ee, te]), !y)) return ee.then((e) => Mn(s, e));
  let w = { ...s, status: `pending`, preload: !1, _flight: v };
  ((s.invalid = !1), (s.isFetching = `loader`));
  let ne = kn(e, t, w, c, g, i, a).then(
    (e) => ((s.isFetching = !1), An(w, e, !1), e),
  );
  return ((t[2] ??= []).push([n, ne, te, w]), ne.then((e) => Mn(w, e)));
}
async function Pn(e, t, n, r, i = 0) {
  let a = n?.[1][1],
    o = a?.routeId
      ? t.findIndex((e) => e.routeId === a.routeId)
      : (n?.[0] ?? t.length - 1);
  o < 0 && (o = 0);
  for (let n = o; n >= 0; n--) {
    let i = vn(e, t[n]);
    try {
      let e = cn(i, !1);
      e && (await _n(e, r));
    } catch (e) {
      if (e === r && r.aborted) throw e;
    }
    if (i.options.notFoundComponent) return n;
  }
  return a?.routeId ? o : i;
}
function Fn(e, t) {
  t[2] &&=
    (Tn(
      e,
      t[2].map((e) => e[3]),
    ),
    void 0);
}
async function In(e, t, n, r) {
  let i;
  try {
    await Promise.all(
      e.map((e) =>
        e[1].then(async (t) => {
          let a = e[0];
          if (!(r && a >= (await r))) {
            if (t[0] >= mn) throw [a, t];
            !i &&
              t[0] !== dn &&
              ((i = [a, t]),
              await Promise.all(
                (n ?? []).map((e) => {
                  if (!(e[0] <= a))
                    return e[1].then((t) => {
                      if (t[0] === mn) throw [e[0], t];
                    });
                }),
              ));
          }
        }),
      ),
    );
  } catch (e) {
    return e;
  }
  return t ?? i;
}
function Ln(e, t, n, r, i, a) {
  for (; r[0] === mn;) {
    let o = r[1],
      s = o.options;
    try {
      if (
        ((s.href || o.headers.has(`Location`)) &&
          (e.resolveRedirect(o), s.reloadDocument)) ||
        (s.reloadDocument ? i[3] : i[1] >= 20)
      )
        return r;
      let n = e.buildLocation({
          ...s,
          _fromLocation: t[0],
          _includeValidateSearch: !0,
        }),
        a = n.maskedLocation ?? n;
      if (a.external) {
        let t = o.clone();
        return (
          (t.options = { ...s }),
          t.headers.set(`Location`, a.publicHref),
          e.resolveRedirect(t),
          i[3] ? [mn, t] : [mn, t, a]
        );
      }
      return [mn, o, n];
    } catch (e) {
      ((r = a ? [fn, e] : bn(n, e)), (a = !0));
    }
  }
  return r;
}
async function Rn(e, t, n, r, i, a) {
  let o = t[1],
    s = await i,
    c = !1,
    l = o.findIndex((e) => e._notFound),
    u = (t) => (t[1][0] === pn ? Pn(e, o, t, r.signal) : t[0]),
    d = l < 0 ? o.length : l;
  if ((s?.[1][0] ?? 0) >= mn) d = 0;
  else if (s) {
    d = s[2] ??= await u(s);
    for (let e of n) {
      if (e[0] >= d) break;
      let t = await e[1];
      if (t[0] !== dn && t[0] < mn && !(`loaderData` in o[e[0]])) {
        ((s = [e[0], t]), (d = s[2] = await u(s)));
        break;
      }
    }
  }
  for (let e of n) {
    if (e[0] >= d) break;
    let t = await e[2];
    if (t) {
      s = t;
      break;
    }
  }
  if ((s?.[1][0] ?? 0) >= mn) {
    let n = s[1];
    if (n[0] !== mn || n[1].options.reloadDocument || n[2])
      return (Fn(e, t), n);
    ((c = !0), (s = [0, [fn, Error(`Too many redirects`)]]));
  }
  let f = s ? (s[2] ?? (await u(s))) : l;
  if (f >= 0) {
    let i = s?.[1],
      l = i?.[0],
      u = o[f],
      d = i?.[1],
      p = () => {
        i &&
          ((u._notFound = void 0),
          l === fn
            ? (u.status = `error`)
            : ((d.routeId = u.routeId),
              u.routeId === e.routeTree.id
                ? ((u.status = `success`), (u._notFound = !0))
                : (u.status = `notFound`)),
          (u.error = d),
          (u.isFetching = !1));
      };
    (p(), i || a?.());
    let m = vn(e, u);
    try {
      await _n(
        i
          ? Promise.resolve().then(() =>
              cn(m, l === fn ? `errorComponent` : `notFoundComponent`),
            )
          : Promise.all([cn(m), cn(m, `notFoundComponent`)]),
        r.signal,
      );
    } catch (n) {
      if (n === r.signal && r.signal.aborted) return (Fn(e, t), hn);
    }
    i
      ? c &&
        (r.abort(),
        await Promise.all([
          ...n.map((e) => e[1]),
          ...n.map((e) => e[2]),
          ...(t[2] ?? []).map((e) => e[1]),
        ]),
        Fn(e, t),
        Tn(e, o),
        p())
      : (u.status = `success`);
  }
  return t;
}
async function zn(e, t, n, r = 0, i = t[1].length) {
  let a = t[1];
  for (let t = r; t < i; t++) {
    let r = a[t],
      i = vn(e, r).options;
    if (i.head || i.scripts)
      try {
        let t = {
            ssr: e.options.ssr,
            matches: a,
            match: r,
            params: r.params,
            loaderData: r.loaderData,
          },
          [o, s] = await _n(Promise.all([i.head?.(t), i.scripts?.(t)]), n);
        ((r.meta = o?.meta),
          (r.links = o?.links),
          (r.headScripts = o?.scripts),
          (r.styles = o?.styles),
          (r.scripts = s));
      } catch (e) {
        if (e === n && n.aborted) break;
        console.error(e);
      }
    if (r.status !== `success` || r._notFound) break;
  }
  return t;
}
async function Bn(e, t, n, r) {
  let i = [t, n],
    a = r[0].signal,
    o;
  try {
    let t = e.stores.matches.get(),
      s = n.findIndex((e) => e._notFound);
    if (e.options.notFoundMode !== `root` && s >= 0) {
      let t = await Pn(e, n, void 0, a, s);
      ((n[s]._notFound = void 0), (n[t]._notFound = !0), (s = t));
    }
    let c = s < 0 ? n.length : s + 1,
      l = 0;
    for (; l < c && l !== s;) {
      let e = n[l],
        i = r[2][l],
        a = t[l];
      if (
        i?.id !== e.id ||
        i.status !== `success` ||
        e.preload ||
        a?.id !== e.id ||
        a.status !== `success` ||
        (l++, i._notFound || a._notFound)
      )
        break;
    }
    let u = [],
      d = r[6] ?? 0,
      f = d ? Promise.resolve(n[d - 1]) : void 0,
      p = () => {
        for (let t = d; t < c && !a.aborted; t++) f = Nn(e, i, t, u, f, r, l);
      },
      m = await Sn(e, i, r, c, p, l);
    if (m) {
      if (((r[4] = !0), (c = m[0]), m[1][0] === pn)) {
        let t = await Pn(e, n, m, a);
        ((m[2] = t), (c = Math.min(c, t + 1)));
      } else m[1][0] >= mn && (c = 0);
      p();
    }
    if (!a.aborted && !r[3]) {
      let t = [];
      for (let [n, r] of e._flights ?? [])
        r[2] || (e._flights.delete(n), t.push(r[1]));
      for (let e of t) e.abort();
    }
    let h = Rn(e, i, u, r[0], In(u, m, i[2]), r[7]);
    (i[2]?.length &&
      (i[3] = In(
        i[2],
        void 0,
        void 0,
        h.then(
          (e) => (gn(e) ? 0 : ln(n).length),
          () => 0,
        ),
      )),
      (o = await h));
  } catch (t) {
    if ((Fn(e, i), t === a && a.aborted)) return hn;
    throw t;
  }
  return gn(o) ? o : zn(e, o, a, r[6] === n.length ? r[6] : 0);
}
function Vn(e, t) {
  if (e._tx !== t) return;
  let n = t[3],
    r = e.stores.matches.get(),
    i = e._pending;
  for (let a = 0; a < n.length; a++) {
    let o = n[a],
      s = o.status === `success` && !o._notFound,
      c = r[a]?.id === o.id && r[a]?.status === `pending`;
    if (s && !c) continue;
    let l = vn(e, o),
      u =
        s || o.invalid
          ? 0
          : (l.options.pendingMs ?? e.options.defaultPendingMs),
      d = l.options.pendingComponent ?? e.options.defaultPendingComponent;
    if (!d || typeof u != `number` || u === 1 / 0) {
      i && ((i[0] = t), (i[2] = 0), (i[4] = !0));
      return;
    }
    let f = l.options.pendingMinMs ?? e.options.defaultPendingMinMs ?? 0,
      p = !1;
    if (
      (i?.[1] === o.id
        ? ((p = i[0] !== t), (i[0] = t))
        : (clearTimeout(i?.[3]), (e._pending = i = void 0)),
      i ||
        (e._pending = i =
          [t, o.id, c ? Date.now() + f : t[4] + u, void 0, c || void 0, d]),
      i[4] && !p && i[5] === d)
    )
      return;
    if (((i[5] = d), !i[4])) {
      clearTimeout(i[3]);
      let n = i[2] - Date.now();
      if (n > 0) {
        i[3] = setTimeout(() => Vn(e, t), n);
        return;
      }
      i[2] = 0;
    }
    let m = n.map((e) => ({ ...e, _flight: void 0 }));
    m[a].status = `pending`;
    let h = (i[4] = e
      .startTransition(() => e.stores.setMatches(m), m)
      .then(
        (t) => (
          t &&
            e._pending === i &&
            i[4] === h &&
            !i[2] &&
            (i[2] = Date.now() + f),
          t
        ),
      ));
    return;
  }
}
function Hn(e, t) {
  let n = e._pending;
  (e._tx === t || !e._tx?.[3].some((e) => e.id === n?.[1])) &&
    (clearTimeout(n?.[3]), (e._pending = void 0));
}
async function Un(e, t) {
  let n = e._pending;
  if (!n) return;
  clearTimeout(n[3]);
  let r = n[2] - Date.now();
  if (!n[4] || r <= 0 || !ln(t[3]).some((e) => e.id === n[1])) return;
  let i;
  try {
    await _n(
      new Promise((e) => {
        i = setTimeout(e, r);
      }),
      t[0].signal,
    );
  } catch {}
  clearTimeout(i);
}
function Wn(e, t) {
  ((e._committed = t), e.stores.setMatches(t));
}
function Gn(e, t, n, r) {
  let i = e._committed,
    a = e._lifecycleEnd,
    o = e._cache;
  for (let e of n) ((e.preload = !1), r && (e._assetEnd = void 0));
  let s = ln(n).length,
    c = new Map();
  {
    let t = Date.now(),
      r = new Set();
    for (let e = 0; e < n.length; e++) {
      let t = n[e];
      (e < s || t.status === `success`) && r.add(t.id);
    }
    for (let n of [...i, ...o.values()]) {
      if (n.status !== `success` || r.has(n.id)) continue;
      let i = vn(e, n);
      !i.options.loader ||
        t - n.updatedAt >=
          (n.preload
            ? (i.options.preloadGcTime ?? e.options.defaultPreloadGcTime ?? 3e5)
            : (i.options.gcTime ?? e.options.defaultGcTime ?? 3e5)) ||
        c.set(
          n.id,
          o.get(n.id) === n
            ? n
            : { ...n, _flight: void 0, isFetching: !1, context: {} },
        );
    }
  }
  ((t[3] = []), (e._cache = c));
  let l = (e._lifecycleEnd = Gt(n));
  (Wn(e, n),
    Tn(
      e,
      [...o.values(), ...i].filter((e) => e._flight && c.get(e.id) !== e),
      n,
    ),
    Kt(e, i, n, a, l, t));
}
async function Kn(e, t) {
  let n = e._tx;
  for (; n && n !== t;) ((t = n), await n[5], (n = e._tx));
}
function qn(e, t, n) {
  let r = n[1].options,
    i = n[2];
  if (!i) return e.navigate({ ...r, replace: !0, ignoreBlocker: !0 });
  if (r.reloadDocument)
    return e.navigate({
      href: (i.maskedLocation ?? i).publicHref,
      reloadDocument: !0,
      replace: !0,
      ignoreBlocker: !0,
    });
  ((i._redirects = t[1] + 1), (e._pendingLocation = i));
  let a = e.commitLocation({
    ...i,
    viewTransition: r.viewTransition,
    replace: !0,
    resetScroll: r.resetScroll,
    hashScrollIntoView: r.hashScrollIntoView,
    ignoreBlocker: !0,
  });
  return (
    queueMicrotask(() => {
      e._pendingLocation === i && (e._pendingLocation = void 0);
    }),
    a
  );
}
async function Jn(e, t, n, r, i) {
  let a = n.map((e) => ({ ...e }));
  En(a);
  for (let t of r) (wn(e, a[t[0]]), (a[t[0]] = t[3]));
  let o = [t[2], a],
    s;
  try {
    s = await Rn(e, o, r, t[0], i);
  } catch (t) {
    throw (Tn(e, a), t);
  }
  if (gn(s)) {
    (Tn(e, a),
      s[0] === mn && e._tx === t && e._committed === n && (await qn(e, t, s)));
    return;
  }
  if ((await zn(e, s, t[0].signal), e._tx !== t || e._committed !== n)) {
    Tn(e, a);
    return;
  }
  for (let t of a) {
    let n = e._cache.get(t.id);
    n?._flight && n._flight === t._flight && (e._cache.delete(t.id), wn(e, n));
  }
  (Wn(e, a), Tn(e, n, a));
}
async function Yn(e, t, n, r, i, a) {
  let o = await Bn(e, t[2], t[3], [
    t[0],
    t[1],
    e._committed,
    void 0,
    i,
    n,
    a,
    r,
  ]);
  if (gn(o)) {
    let n = o[0] === mn && e._tx === t;
    if (
      ((!n || o[1].options.reloadDocument) && Hn(e, t),
      Tn(e, t[3]),
      (t[3] = []),
      !n)
    )
      return;
    if (e._tx !== t) {
      Hn(e, t);
      return;
    }
    await qn(e, t, o);
    return;
  }
  let s = o[1];
  if ((e._tx === t && (await Un(e, t)), e._tx !== t)) {
    (Hn(e, t), Tn(e, s), Fn(e, o));
    return;
  }
  let c = t[2],
    l = Ut(c, e.stores.resolvedLocation.get()),
    u = o[2];
  await e.startViewTransition(async () => {
    if ((e._tx === t && (await Un(e, t)), e._tx !== t)) {
      (Hn(e, t), Tn(e, s), Fn(e, o));
      return;
    }
    let n = await e.startTransition(() => {
      (Hn(e, t),
        Gn(e, t, s, a),
        e._tx === t &&
          (e.emit({ type: `onLoad`, ...l }),
          e._tx === t && e.emit({ type: `onBeforeRouteMount`, ...l })));
    }, s);
    if (e._tx !== t) {
      Fn(e, o);
      return;
    }
    (u?.length && Jn(e, t, s, u, o[3]).catch(console.error),
      e.batch(() => {
        (e.stores.resolvedLocation.set(c),
          e.stores.status.set(`idle`),
          e._tx === t && e.emit({ type: `onResolved`, ...l }),
          n && e._tx === t && e.emit({ type: `onRendered`, ...l }));
      }),
      e._tx === t &&
        (e._commitPromise?.resolve(), (e._commitPromise = void 0)));
  });
}
async function Xn(e, t) {
  let n = e._tx,
    r = e.stores.resolvedLocation.get(),
    i = r ?? e.stores.location.get(),
    a = e.latestLocation,
    o = e._pendingLocation,
    s = o?.href === a.href ? (o._redirects ?? 0) : 0,
    c = e._handoff,
    l = c?.[0](),
    u = new AbortController(),
    d = e._preflight;
  if (((e._preflight = u), l || c?.[1](), d?.abort(), !u.signal.aborted)) {
    let t = Ut(a, r);
    (e.emit({ type: `onBeforeNavigate`, ...t }),
      u.signal.aborted || e.emit({ type: `onBeforeLoad`, ...t }));
  }
  if (u.signal.aborted) {
    await Kn(e, n);
    return;
  }
  let f = i.href === a.href,
    p = u,
    m = e.matchRoutes(a, { _controller: u });
  En(m);
  let h = l ? c[1](m) : void 0;
  if ((h ? (p = l) : l?.abort(), u.signal.aborted)) {
    (Tn(e, m), await Kn(e, n));
    return;
  }
  e._preflight = void 0;
  let g,
    _ = () => Yn(e, y, f, () => Vn(e, y), t?.sync, h),
    v = t?.sync ? new Promise((e) => (g = e)) : Promise.resolve().then(_),
    y = [p, s, a, m, Date.now(), v.then(() => Kn(e, y))];
  if (((e._tx = y), n)) {
    for (let t of e.stores.matches.get()) {
      if (e._tx !== y) break;
      t.isFetching && Dn(e, t, !1);
    }
    (n[0].abort(), Tn(e, n[3], y[3], !0));
  }
  if (e._tx !== y) {
    (Tn(e, y[3]), (y[3] = []), g?.(), await Kn(e, y));
    return;
  }
  (e.batch(() => {
    (e.stores.status.set(`pending`), e.stores.location.set(a));
  }),
    (h ||
      (!e._committed.length &&
        m[0]?.status !== `success` &&
        !m.some((e) => e._notFound))) &&
      Vn(e, y),
    g?.(_()),
    await y[5]);
}
async function Zn(e, t) {
  let n = e.buildLocation(t);
  for (let t = 0; ; t++) {
    let r = e._committed,
      i = new AbortController(),
      a,
      o,
      s;
    try {
      try {
        ((a = e.matchRoutes(n, { _controller: i })),
          En(a),
          (o = (e._preloads ??= new Map()).set(i, a)),
          (s = await Bn(e, n, a, [i, t, r, !0])));
      } finally {
        (o && ((o = o.delete(i)), Tn(e, a)), i.abort());
      }
      if (!gn(s)) return s[1];
      if (!o || s.length < 3) return;
      n = s[2];
    } catch (e) {
      u(e) || console.error(e);
      return;
    }
  }
}
async function Qn(e) {
  let t = window.$_TSR,
    n = e.options.serializationAdapters;
  (n?.length &&
    ((t.t = new Map(n.map((e) => [e.key, e.fromSerializable]))),
    t.buffer.forEach((e) => e())),
    (t.initialized = !0));
  let r = t.router;
  ((e.ssr = { manifest: r.manifest }),
    (e.options.ssr = {
      nonce: document.querySelector(`meta[property="csp-nonce"]`)?.content,
    }));
  let i = r.matches,
    a = new AbortController(),
    o = e._preflight;
  ((e._preflight = a), o?.abort());
  let s = () => e._preflight === a,
    c,
    l,
    u,
    d;
  try {
    if ((await _n(e.options.hydrate?.(r.dehydratedData), a.signal), !s()))
      return;
    let t = e.history.location;
    ((u = t.href),
      (d = t.state),
      e.updateLatestLocation(),
      (c = e.latestLocation),
      e.stores.location.set(c),
      (l = e.matchRoutes(c, { _controller: a })));
  } catch (t) {
    if ((s() && (e._preflight = void 0), a.abort(t), t !== a.signal)) throw t;
  }
  if (!s()) return;
  let f = [],
    p,
    m = 0,
    h = (t) => {
      m = Math.min(m, t + 1);
      let n = f.splice(t);
      for (let t of n)
        vn(e, t).options.loader &&
          (t.status === `success` || (!t.invalid && `loaderData` in t)) &&
          jn(
            e,
            { ...t, status: `success`, error: void 0, preload: !0 },
            e._cache.get(t.id),
          );
      Tn(e, n);
    },
    g = i.length > l.length ? l.findIndex((e) => e._notFound) + 1 : i.length,
    _ = !1;
  for (let t = 0; t < g; t++) {
    let n = l[t],
      r = i[t];
    if (typeof r.i != `string` || Pe(r.i) !== n.id) {
      p ??= t;
      break;
    }
    m = t + 1;
    let a = vn(e, n);
    if (
      ((`l` in r ||
        (r.s === `success` && r.e === void 0 && a.options.loader)) &&
        (n.loaderData = r.l),
      (n.status = r.s),
      (n.ssr = r.ssr),
      (a.options.ssr = n.ssr),
      (n.updatedAt = r.u),
      (n.error = r.e),
      (n._notFound ||= r.g),
      n.status === `error` || n.status === `notFound` || n._notFound)
    ) {
      ((_ = !0),
        f.push(n),
        (n.ssr === !1 || n.ssr === `data-only`) && (p ??= t));
      break;
    }
    if (n.status === `pending`) {
      p ??= t;
      break;
    }
    (f.push(n), n.ssr === `data-only` && (p ??= t));
  }
  !_ && f.length === g && g < l.length && (p = g);
  let v = f.map(async (t) => {
      try {
        let n = vn(e, t);
        return (
          await (t._notFound
            ? Promise.all([cn(n), cn(n, `notFoundComponent`)])
            : cn(
                n,
                t.status === `error`
                  ? `errorComponent`
                  : t.status === `notFound`
                    ? `notFoundComponent`
                    : void 0,
              )),
          !0
        );
      } catch {
        return !1;
      }
    }),
    y = 0;
  try {
    for (; y < v.length && (await _n(v[y], a.signal));) y++;
  } catch {
    return;
  }
  if (!s()) return;
  y < f.length && h(y);
  let b = Math.max(
    p === f.length ? f.length + 1 : f.length,
    y < v.length ? y : m,
  );
  for (let t = 0; t < b; t++) {
    let n = l[t],
      r = vn(e, n),
      o = l[t - 1]?.context ?? e.options.context ?? {},
      u;
    if (r.options.context) {
      try {
        u = n._ctx =
          r.options.context({
            deps: n.loaderDeps,
            params: n.params,
            context: o,
            location: c,
            navigate: (t) => e.navigate({ ...t, _fromLocation: c }),
            buildLocation: e.buildLocation,
            cause: n.cause,
            abortController: a,
            preload: !1,
            matches: l,
            routeId: r.id,
          }) || {};
      } catch {
        if (!s()) return;
        if (n.status !== `error` && n.status !== `notFound` && !n._notFound) {
          ((p = Math.min(p ?? t, t)), h(t));
          break;
        }
      }
      if (!s()) return;
    }
    n.context = { ...o, ...u, ...(f[t] && i[t].b) };
  }
  if ((await zn(e, [c, l], a.signal, 0, m), !s())) return;
  let x = p !== void 0 || f.length < g,
    S = _ && f.length === g ? l : f,
    C = x ? l : S,
    ee;
  if (x && p !== void 0) {
    let e = C[p];
    ((ee = e.ssr === `data-only` && m > p + 1 ? m : void 0),
      (C = C.slice()),
      (C[p] = {
        ...e,
        status: `pending`,
        ssr: e.ssr === `data-only` ? `data-only` : !1,
        _assetEnd: ee,
      }));
  }
  let te = () => {
      let t = e.history.location;
      return x &&
        !e._tx &&
        t.href === u &&
        t.state === d &&
        e._committed === S &&
        S.length &&
        !a.signal.aborted
        ? a
        : void 0;
    },
    w = [
      te,
      (t) => {
        if (e._handoff !== w) return;
        e._handoff = void 0;
        let n = S.length;
        if (!t || !te() || S.some((e, n) => e.id !== t[n]?.id)) {
          a.abort();
          return;
        }
        let r = ee;
        if (r !== void 0) {
          for (let e = n; e < r; e++)
            if (l[e]?.id !== t[e]?.id) {
              r = e > p + 1 ? e : void 0;
              break;
            }
        }
        let i = S.map((e) => ({ ...e }));
        (r !== void 0 && (i[p]._assetEnd = r), Tn(e, t.splice(0, n, ...i)));
        for (let e = n; e < t.length; e++) {
          let n = t[e],
            r = l[e];
          (r?.id === n.id && r._ctx && (n._ctx = r._ctx),
            (n.abortController = a));
        }
        return n;
      },
    ];
  ((e._committed = S),
    (e._lifecycleEnd = Gt(S)),
    (e._handoff = w),
    (e._preflight = void 0),
    e.batch(() => {
      (e.stores.setMatches(C),
        e.stores.status.set(`idle`),
        x || e.stores.resolvedLocation.set(e.stores.location.get()));
    }));
}
var $n = Symbol.asyncIterator,
  er = Symbol.hasInstance,
  tr = Symbol.isConcatSpreadable,
  nr = Symbol.iterator,
  rr = Symbol.match,
  ir = Symbol.matchAll,
  ar = Symbol.replace,
  or = Symbol.search,
  sr = Symbol.species,
  cr = Symbol.split,
  lr = Symbol.toPrimitive,
  ur = Symbol.toStringTag,
  dr = Symbol.unscopables,
  fr = {
    [$n]: 0,
    [er]: 1,
    [tr]: 2,
    [nr]: 3,
    [rr]: 4,
    [ir]: 5,
    [ar]: 6,
    [or]: 7,
    [sr]: 8,
    [cr]: 9,
    [lr]: 10,
    [ur]: 11,
    [dr]: 12,
  },
  pr = {
    0: $n,
    1: er,
    2: tr,
    3: nr,
    4: rr,
    5: ir,
    6: ar,
    7: or,
    8: sr,
    9: cr,
    10: lr,
    11: ur,
    12: dr,
  },
  mr = { 2: !0, 3: !1, 1: void 0, 0: null, 4: -0, 5: 1 / 0, 6: -1 / 0, 7: NaN },
  hr = {
    0: `Error`,
    1: `EvalError`,
    2: `RangeError`,
    3: `ReferenceError`,
    4: `SyntaxError`,
    5: `TypeError`,
    6: `URIError`,
  },
  gr = {
    0: Error,
    1: EvalError,
    2: RangeError,
    3: ReferenceError,
    4: SyntaxError,
    5: TypeError,
    6: URIError,
  };
function O(e, t, n, r, i, a, o, s, c, l, u, d) {
  return {
    t: e,
    i: t,
    s: n,
    c: r,
    m: i,
    p: a,
    e: o,
    a: s,
    f: c,
    b: l,
    o: u,
    l: d,
  };
}
function _r(e) {
  return O(
    2,
    void 0,
    e,
    void 0,
    void 0,
    void 0,
    void 0,
    void 0,
    void 0,
    void 0,
    void 0,
    void 0,
  );
}
var vr = _r(2),
  yr = _r(3),
  br = _r(1),
  xr = _r(0),
  Sr = _r(4),
  Cr = _r(5),
  wr = _r(6),
  Tr = _r(7),
  Er = 64,
  Dr = /[\x00-\x07\x0b\x0e-\x1f<\u2028\u2029\ud800-\udfff]/;
function Or(e) {
  switch (e) {
    case `"`:
      return `\\"`;
    case `\\`:
      return `\\\\`;
    case `
`:
      return `\\n`;
    case `\r`:
      return `\\r`;
    case `\b`:
      return `\\b`;
    case `	`:
      return `\\t`;
    case `\f`:
      return `\\f`;
    case `<`:
      return `\\x3C`;
    case `\u2028`:
      return `\\u2028`;
    case `\u2029`:
      return `\\u2029`;
    default:
      return;
  }
}
function kr(e) {
  if (e.length >= Er && !Dr.test(e)) return JSON.stringify(e).slice(1, -1);
  let t = ``,
    n = 0,
    r;
  for (let i = 0, a = e.length; i < a; i++)
    ((r = Or(e[i])), r && ((t += e.slice(n, i) + r), (n = i + 1)));
  return (n === 0 ? (t = e) : (t += e.slice(n)), t);
}
function Ar(e) {
  switch (e) {
    case `\\\\`:
      return `\\`;
    case `\\"`:
      return `"`;
    case `\\n`:
      return `
`;
    case `\\r`:
      return `\r`;
    case `\\b`:
      return `\b`;
    case `\\t`:
      return `	`;
    case `\\f`:
      return `\f`;
    case `\\x3C`:
      return `<`;
    case `\\u2028`:
      return `\u2028`;
    case `\\u2029`:
      return `\u2029`;
    default:
      return e;
  }
}
function jr(e) {
  return typeof e == `string` && !e.includes(`\\`)
    ? e
    : e.replace(/(\\\\|\\"|\\n|\\r|\\b|\\t|\\f|\\u2028|\\u2029|\\x3C)/g, Ar);
}
var { toString: Mr } = Object.prototype,
  Nr = { parsing: 1, serialization: 2, deserialization: 3 };
function Pr(e) {
  return `Seroval Error (step: ${Nr[e]})`;
}
var Fr = (e, t) => Pr(e),
  Ir = class extends Error {
    constructor(e, t) {
      (super(Fr(e, t)), (this.cause = t));
    }
  },
  Lr = class extends Ir {
    constructor(e) {
      super(`parsing`, e);
    }
  },
  Rr = class extends Ir {
    constructor(e) {
      super(`deserialization`, e);
    }
  };
function zr(e) {
  return `Seroval Error (specific: ${e})`;
}
var Br = class extends Error {
    constructor(e) {
      (super(zr(1)), (this.value = e));
    }
  },
  Vr = class extends Error {
    constructor(e) {
      super(zr(2));
    }
  },
  Hr = class extends Error {
    constructor(e) {
      super(zr(3));
    }
  },
  Ur = class extends Error {
    constructor(e) {
      super(zr(4));
    }
  },
  Wr = class extends Error {
    constructor(e) {
      (super(zr(5)), (this.value = e));
    }
  },
  Gr = class extends Error {
    constructor(e) {
      super(zr(6));
    }
  },
  Kr = class extends Error {
    constructor(e) {
      super(zr(7));
    }
  },
  qr = class extends Error {
    constructor(e) {
      super(zr(8));
    }
  },
  Jr = class extends Error {
    constructor(e) {
      super(zr(9));
    }
  },
  Yr = `__SEROVAL_REFS__`,
  Xr = new Map(),
  Zr = new Map();
function Qr(e) {
  return Xr.has(e);
}
function $r(e) {
  return Zr.has(e);
}
function ei(e) {
  if (Qr(e)) return Xr.get(e);
  throw new Wr(e);
}
function ti(e) {
  if ($r(e)) return Zr.get(e);
  throw new Gr(e);
}
typeof globalThis < `u`
  ? Object.defineProperty(globalThis, Yr, {
      value: Zr,
      configurable: !0,
      writable: !1,
      enumerable: !1,
    })
  : typeof window < `u`
    ? Object.defineProperty(window, Yr, {
        value: Zr,
        configurable: !0,
        writable: !1,
        enumerable: !1,
      })
    : typeof self < `u`
      ? Object.defineProperty(self, Yr, {
          value: Zr,
          configurable: !0,
          writable: !1,
          enumerable: !1,
        })
      : typeof global < `u` &&
        Object.defineProperty(global, Yr, {
          value: Zr,
          configurable: !0,
          writable: !1,
          enumerable: !1,
        });
function ni(e) {
  return e instanceof EvalError
    ? 1
    : e instanceof RangeError
      ? 2
      : e instanceof ReferenceError
        ? 3
        : e instanceof SyntaxError
          ? 4
          : e instanceof TypeError
            ? 5
            : e instanceof URIError
              ? 6
              : 0;
}
function ri(e) {
  let t = hr[ni(e)];
  return e.name === t
    ? e.constructor.name === t
      ? {}
      : { name: e.constructor.name }
    : { name: e.name };
}
function ii(e, t) {
  let n = ri(e),
    r = Object.getOwnPropertyNames(e);
  for (let i = 0, a = r.length, o; i < a; i++)
    ((o = r[i]),
      o !== `name` &&
        o !== `message` &&
        (o === `stack`
          ? t & 4 && ((n ||= {}), (n[o] = e[o]))
          : ((n ||= {}), (n[o] = e[o]))));
  return n;
}
function ai(e) {
  return Object.isFrozen(e)
    ? 3
    : Object.isSealed(e)
      ? 2
      : +!Object.isExtensible(e);
}
function oi(e) {
  switch (e) {
    case 1 / 0:
      return Cr;
    case -1 / 0:
      return wr;
  }
  return e === e
    ? Object.is(e, -0)
      ? Sr
      : O(
          0,
          void 0,
          e,
          void 0,
          void 0,
          void 0,
          void 0,
          void 0,
          void 0,
          void 0,
          void 0,
          void 0,
        )
    : Tr;
}
function si(e) {
  return O(
    1,
    void 0,
    kr(e),
    void 0,
    void 0,
    void 0,
    void 0,
    void 0,
    void 0,
    void 0,
    void 0,
    void 0,
  );
}
function ci(e) {
  return O(
    3,
    void 0,
    `` + e,
    void 0,
    void 0,
    void 0,
    void 0,
    void 0,
    void 0,
    void 0,
    void 0,
    void 0,
  );
}
function li(e) {
  return O(
    4,
    e,
    void 0,
    void 0,
    void 0,
    void 0,
    void 0,
    void 0,
    void 0,
    void 0,
    void 0,
    void 0,
  );
}
function ui(e, t) {
  let n = t.valueOf();
  return O(
    5,
    e,
    n === n ? t.toISOString() : ``,
    void 0,
    void 0,
    void 0,
    void 0,
    void 0,
    void 0,
    void 0,
    void 0,
    void 0,
  );
}
function di(e, t, n) {
  return O(
    36,
    e,
    n.toString(),
    t,
    void 0,
    void 0,
    void 0,
    void 0,
    void 0,
    void 0,
    void 0,
    void 0,
  );
}
function fi(e, t) {
  return O(
    6,
    e,
    void 0,
    kr(t.source),
    t.flags,
    void 0,
    void 0,
    void 0,
    void 0,
    void 0,
    void 0,
    void 0,
  );
}
function pi(e, t) {
  return O(
    17,
    e,
    fr[t],
    void 0,
    void 0,
    void 0,
    void 0,
    void 0,
    void 0,
    void 0,
    void 0,
    void 0,
  );
}
function mi(e, t) {
  return O(
    18,
    e,
    kr(ei(t)),
    void 0,
    void 0,
    void 0,
    void 0,
    void 0,
    void 0,
    void 0,
    void 0,
    void 0,
  );
}
function hi(e, t, n) {
  return O(
    25,
    e,
    n,
    kr(t),
    void 0,
    void 0,
    void 0,
    void 0,
    void 0,
    void 0,
    void 0,
    void 0,
  );
}
function gi(e, t, n) {
  return O(
    9,
    e,
    void 0,
    void 0,
    void 0,
    void 0,
    void 0,
    n,
    void 0,
    void 0,
    ai(t),
    void 0,
  );
}
function _i(e, t) {
  return O(
    21,
    e,
    void 0,
    void 0,
    void 0,
    void 0,
    void 0,
    void 0,
    t,
    void 0,
    void 0,
    void 0,
  );
}
var vi = 1e6;
function yi(e, t, n) {
  if (t.length > vi) throw new Br(t);
  return O(
    15,
    e,
    void 0,
    t.constructor.name,
    void 0,
    void 0,
    void 0,
    void 0,
    n,
    t.byteOffset,
    void 0,
    t.length,
  );
}
function bi(e, t, n) {
  if (t.length > vi) throw new Br(t);
  return O(
    16,
    e,
    void 0,
    t.constructor.name,
    void 0,
    void 0,
    void 0,
    void 0,
    n,
    t.byteOffset,
    void 0,
    t.length,
  );
}
function xi(e, t, n) {
  if (t.byteLength > vi) throw new Br(t);
  return O(
    20,
    e,
    void 0,
    void 0,
    void 0,
    void 0,
    void 0,
    void 0,
    n,
    t.byteOffset,
    void 0,
    t.byteLength,
  );
}
function Si(e, t, n) {
  return O(
    13,
    e,
    ni(t),
    void 0,
    kr(t.message),
    n,
    void 0,
    void 0,
    void 0,
    void 0,
    void 0,
    void 0,
  );
}
function Ci(e, t, n) {
  return O(
    14,
    e,
    ni(t),
    void 0,
    kr(t.message),
    n,
    void 0,
    void 0,
    void 0,
    void 0,
    void 0,
    void 0,
  );
}
function wi(e, t) {
  return O(
    7,
    e,
    void 0,
    void 0,
    void 0,
    void 0,
    void 0,
    t,
    void 0,
    void 0,
    void 0,
    void 0,
  );
}
function Ti(e, t) {
  return O(
    28,
    void 0,
    void 0,
    void 0,
    void 0,
    void 0,
    void 0,
    [e, t],
    void 0,
    void 0,
    void 0,
    void 0,
  );
}
function Ei(e, t) {
  return O(
    30,
    void 0,
    void 0,
    void 0,
    void 0,
    void 0,
    void 0,
    [e, t],
    void 0,
    void 0,
    void 0,
    void 0,
  );
}
function Di(e, t, n) {
  return O(
    31,
    e,
    void 0,
    void 0,
    void 0,
    void 0,
    void 0,
    n,
    t,
    void 0,
    void 0,
    void 0,
  );
}
function Oi(e, t) {
  return O(
    32,
    e,
    void 0,
    void 0,
    void 0,
    void 0,
    void 0,
    void 0,
    t,
    void 0,
    void 0,
    void 0,
  );
}
function ki(e, t) {
  return O(
    33,
    e,
    void 0,
    void 0,
    void 0,
    void 0,
    void 0,
    void 0,
    t,
    void 0,
    void 0,
    void 0,
  );
}
function Ai(e, t) {
  return O(
    34,
    e,
    void 0,
    void 0,
    void 0,
    void 0,
    void 0,
    void 0,
    t,
    void 0,
    void 0,
    void 0,
  );
}
function ji(e, t, n, r) {
  return O(
    35,
    e,
    n,
    void 0,
    void 0,
    void 0,
    void 0,
    t,
    void 0,
    void 0,
    void 0,
    r,
  );
}
var Mi = class {
    constructor(e, t) {
      ((this.value = e), (this.replacement = t));
    }
  },
  Ni = () => {
    let e = { p: 0, s: 0, f: 0 };
    return (
      (e.p = new Promise((t, n) => {
        ((e.s = t), (e.f = n));
      })),
      e
    );
  },
  Pi = (e) => (t) => () => {
    let n = 0,
      r = {
        [e]() {
          return r;
        },
        next() {
          if (n > t.d) return { done: !0, value: void 0 };
          let e = n++,
            r = t.v[e];
          if (e === t.t) throw r;
          return { done: e === t.d, value: r };
        },
      };
    return r;
  },
  Fi = (e, t) => (n) => () => {
    let r = 0,
      i = -1,
      a = !1,
      o = [],
      s = [],
      c = {
        finalize(e = 0, t = s.length) {
          for (; e < t; e++) s[e].s({ done: !0, value: void 0 });
        },
      };
    n.on({
      next(e) {
        let t = s.shift();
        (t && t.s({ done: !1, value: e }), o.push(e));
      },
      throw(e) {
        let t = s.shift();
        (t && t.f(e), c.finalize(), (i = o.length), (a = !0), o.push(e));
      },
      return(e) {
        let t = s.shift();
        (t && t.s({ done: !0, value: e }),
          c.finalize(),
          (i = o.length),
          o.push(e));
      },
    });
    let l = {
      [e]() {
        return l;
      },
      next() {
        if (i === -1) {
          let e = r++;
          if (e >= o.length) {
            let e = t();
            return (s.push(e), e.p);
          }
          return { done: !1, value: o[e] };
        }
        if (r > i) return { done: !0, value: void 0 };
        let e = r++,
          n = o[e];
        if (e !== i) return { done: !1, value: n };
        if (a) throw n;
        return { done: !0, value: n };
      },
    };
    return l;
  },
  Ii = (e) => {
    let t = atob(e),
      n = t.length,
      r = new Uint8Array(n);
    for (let e = 0; e < n; e++) r[e] = t.charCodeAt(e);
    return r.buffer;
  },
  Li = class {
    constructor(e, t, n) {
      ((this.v = e), (this.t = t), (this.d = n));
    }
  };
function Ri(e) {
  return e instanceof Li;
}
function zi(e, t, n) {
  return new Li(e, t, n);
}
function Bi(e) {
  let t = [],
    n = -1,
    r = -1,
    i = e[nr]();
  for (;;)
    try {
      let e = i.next();
      if ((t.push(e.value), e.done)) {
        r = t.length - 1;
        break;
      }
    } catch (e) {
      ((n = t.length), (r = n), t.push(e));
      break;
    }
  return zi(t, n, r);
}
var Vi = Pi(nr);
function Hi(e) {
  return Vi(e);
}
var Ui = {},
  Wi = {},
  k = { 0: {}, 1: {}, 2: {}, 3: {}, 4: {}, 5: {} };
function Gi(e, t) {
  if (t.has(e))
    throw TypeError(
      `Cannot initialize the same private elements twice on an object`,
    );
}
function Ki(e, t) {
  (Gi(e, t), t.add(e));
}
function qi(e, t, n) {
  (Gi(e, t), t.set(e, n));
}
function Ji(e, t, n) {
  if (typeof e == `function` ? e === t : e.has(t))
    return arguments.length < 3 ? t : n;
  throw TypeError(`Private element is not present on this object`);
}
function A(e, t) {
  return e.get(Ji(e, t));
}
function Yi(e, t, n) {
  return (e.set(Ji(e, t), n), n);
}
var Xi = new WeakMap(),
  Zi = new WeakMap(),
  Qi = new WeakMap(),
  $i = new WeakMap(),
  ea = new WeakMap(),
  ta = new WeakSet(),
  na = class {
    constructor() {
      (Ki(this, ta),
        qi(this, Xi, []),
        qi(this, Zi, []),
        qi(this, Qi, !0),
        qi(this, $i, !1),
        qi(this, ea, 0));
    }
    on(e) {
      let t = A(Qi, this),
        n = 0;
      if (t) {
        for (; n < A(ea, this) && A(Zi, this)[n]; n++);
        if (n === A(ea, this)) {
          var r;
          Yi(ea, this, ((r = A(ea, this)), r++, r));
        }
        A(Zi, this)[n] = e;
      }
      return (
        Ji(ta, this, ia).call(this, e),
        () => {
          if (A(Qi, this) && t) {
            for (
              t = !1, A(Zi, this)[n] = void 0;
              A(ea, this) > 0 && !A(Zi, this)[A(ea, this) - 1];
            ) {
              var e;
              Yi(ea, this, ((e = A(ea, this)), e--, e));
            }
            A(Zi, this).length = A(ea, this);
          }
        }
      );
    }
    next(e) {
      A(Qi, this) &&
        (A(Xi, this).push(e), Ji(ta, this, ra).call(this, e, `next`));
    }
    throw(e) {
      A(Qi, this) &&
        (A(Xi, this).push(e),
        Ji(ta, this, ra).call(this, e, `throw`),
        Yi(Qi, this, !1),
        Yi($i, this, !1),
        (A(Zi, this).length = 0));
    }
    return(e) {
      A(Qi, this) &&
        (A(Xi, this).push(e),
        Ji(ta, this, ra).call(this, e, `return`),
        Yi(Qi, this, !1),
        Yi($i, this, !0),
        (A(Zi, this).length = 0));
    }
  };
function ra(e, t) {
  for (let r = 0; r < A(ea, this); r++) {
    var n;
    (n = A(Zi, this)[r]) == null || n[t](e);
  }
}
function ia(e) {
  for (let t = 0, n = A(Xi, this).length; t < n; t++) {
    let r = A(Xi, this)[t];
    !A(Qi, this) && t === n - 1
      ? e[A($i, this) ? `return` : `throw`](r)
      : e.next(r);
  }
}
function aa(e) {
  return e instanceof na;
}
function oa() {
  return new na();
}
function sa(e, t) {
  let n = oa(),
    r = e[$n](),
    i = !1,
    a = !1;
  t?.push(() => {
    a ||
      i ||
      ((i = !0),
      Promise.resolve()
        .then(() => r.return?.call(r))
        .catch(() => {}));
  });
  async function o() {
    try {
      for (; !i;) {
        let e = await r.next();
        if (i) return;
        if (e.done) {
          ((a = !0), n.return(e.value));
          break;
        }
        n.next(e.value);
      }
    } catch (e) {
      ((a = !0), i || n.throw(e));
    }
  }
  return (o().catch(() => {}), n);
}
var ca = Fi($n, Ni);
function la(e) {
  return ca(e);
}
async function ua(e) {
  try {
    return [1, await e];
  } catch (e) {
    return [0, e];
  }
}
function da(e, t) {
  return {
    plugins: t.plugins,
    mode: e,
    marked: new Set(),
    features: 127 ^ (t.disabledFeatures || 0),
    refs: t.refs || new Map(),
    depthLimit: t.depthLimit || 1e3,
    compactArrayBufferViews: t.compactArrayBufferViews ?? !1,
  };
}
function fa(e, t) {
  e.marked.add(t);
}
function pa(e, t) {
  let n = e.refs.size;
  return (e.refs.set(t, n), n);
}
function ma(e, t) {
  let n = e.refs.get(t);
  return n == null
    ? { type: 0, value: pa(e, t) }
    : (fa(e, n), { type: 1, value: li(n) });
}
function ha(e, t) {
  let n = ma(e, t);
  return n.type === 1 ? n : Qr(t) ? { type: 2, value: mi(n.value, t) } : n;
}
function ga(e, t) {
  let n = ha(e, t);
  if (n.type !== 0) return n.value;
  if (t in fr) return pi(n.value, t);
  throw new Br(t);
}
function _a(e, t) {
  let n = ma(e, k[t]);
  return n.type === 1
    ? n.value
    : O(
        26,
        n.value,
        t,
        void 0,
        void 0,
        void 0,
        void 0,
        void 0,
        void 0,
        void 0,
        void 0,
        void 0,
      );
}
function va(e) {
  let t = ma(e, Ui);
  return t.type === 1
    ? t.value
    : O(
        27,
        t.value,
        void 0,
        void 0,
        void 0,
        void 0,
        void 0,
        void 0,
        ga(e, nr),
        void 0,
        void 0,
        void 0,
      );
}
function ya(e) {
  let t = ma(e, Wi);
  return t.type === 1
    ? t.value
    : O(
        29,
        t.value,
        void 0,
        void 0,
        void 0,
        void 0,
        void 0,
        [_a(e, 1), ga(e, $n)],
        void 0,
        void 0,
        void 0,
        void 0,
      );
}
function ba(e, t, n, r) {
  return O(
    n ? 11 : 10,
    e,
    void 0,
    void 0,
    void 0,
    r,
    void 0,
    void 0,
    void 0,
    void 0,
    ai(t),
    void 0,
  );
}
function xa(e, t, n, r) {
  return O(
    8,
    t,
    void 0,
    void 0,
    void 0,
    void 0,
    { k: n, v: r },
    void 0,
    _a(e, 0),
    void 0,
    void 0,
    void 0,
  );
}
function Sa(e, t) {
  if (!e.compactArrayBufferViews) return t;
  let n = new Uint8Array(t.buffer, t.byteOffset, t.byteLength).slice().buffer,
    r = t.constructor;
  return new r(n);
}
function Ca(e) {
  if (typeof Buffer < `u`) return Buffer.from(e).toString(`base64`);
  let t = new Uint8Array(e);
  if (typeof t.toBase64 == `function`) return t.toBase64();
  let n = ``;
  for (let e = 0, r = t.length; e < r; e++) n += String.fromCharCode(t[e]);
  return btoa(n);
}
function wa(e, t, n) {
  return O(
    19,
    t,
    Ca(n),
    void 0,
    void 0,
    void 0,
    void 0,
    void 0,
    _a(e, 5),
    void 0,
    void 0,
    void 0,
  );
}
function Ta(e, t) {
  return { base: da(e, t), child: void 0 };
}
var Ea = class {
  constructor(e, t) {
    ((this._p = e), (this.depth = t));
  }
  parse(e) {
    return Ka(this._p, this.depth, e);
  }
};
async function Da(e, t, n) {
  let r = [];
  for (let i = 0, a = n.length; i < a; i++)
    i in n ? (r[i] = await Ka(e, t, n[i])) : (r[i] = 0);
  return r;
}
async function Oa(e, t, n, r) {
  return gi(n, r, await Da(e, t, r));
}
async function ka(e, t, n) {
  let r = Object.entries(n),
    i = [],
    a = [];
  for (let n = 0, o = r.length; n < o; n++)
    (i.push(kr(r[n][0])), a.push(await Ka(e, t, r[n][1])));
  return (
    nr in n &&
      (i.push(ga(e.base, nr)), a.push(Ti(va(e.base), await Ka(e, t, Bi(n))))),
    $n in n &&
      (i.push(ga(e.base, $n)), a.push(Ei(ya(e.base), await Ka(e, t, sa(n))))),
    ur in n && (i.push(ga(e.base, ur)), a.push(si(n[ur]))),
    tr in n && (i.push(ga(e.base, tr)), a.push(n[tr] ? vr : yr)),
    { k: i, v: a }
  );
}
async function Aa(e, t, n, r, i) {
  return ba(n, r, i, await ka(e, t, r));
}
async function ja(e, t, n, r) {
  return _i(n, await Ka(e, t, r.valueOf()));
}
async function Ma(e, t, n, r) {
  return ((r = Sa(e.base, r)), yi(n, r, await Ka(e, t, r.buffer)));
}
async function Na(e, t, n, r) {
  return ((r = Sa(e.base, r)), bi(n, r, await Ka(e, t, r.buffer)));
}
async function Pa(e, t, n, r) {
  return ((r = Sa(e.base, r)), xi(n, r, await Ka(e, t, r.buffer)));
}
async function Fa(e, t, n, r) {
  let i = ii(r, e.base.features);
  return Si(n, r, i ? await ka(e, t, i) : void 0);
}
async function Ia(e, t, n, r) {
  let i = ii(r, e.base.features);
  return Ci(n, r, i ? await ka(e, t, i) : void 0);
}
async function La(e, t, n, r) {
  let i = [],
    a = [];
  for (let [n, o] of r.entries())
    (i.push(await Ka(e, t, n)), a.push(await Ka(e, t, o)));
  return xa(e.base, n, i, a);
}
async function Ra(e, t, n, r) {
  let i = [];
  for (let n of r.keys()) i.push(await Ka(e, t, n));
  return wi(n, i);
}
async function za(e, t, n, r) {
  let i = e.base.plugins;
  if (i)
    for (let a = 0, o = i.length; a < o; a++) {
      let o = i[a];
      if (o.parse.async && o.test(r))
        return hi(n, o.tag, await o.parse.async(r, new Ea(e, t), { id: n }));
    }
}
async function Ba(e, t, n, r) {
  let [i, a] = await ua(r);
  return O(
    12,
    n,
    i,
    void 0,
    void 0,
    void 0,
    void 0,
    void 0,
    await Ka(e, t, a),
    void 0,
    void 0,
    void 0,
  );
}
function Va(e, t, n, r, i) {
  let a = [],
    o = n.on({
      next: (n) => {
        (fa(this.base, t),
          Ka(this, e, n).then(
            (e) => {
              a.push(Oi(t, e));
            },
            (e) => {
              (i(e), o());
            },
          ));
      },
      throw: (n) => {
        (fa(this.base, t),
          Ka(this, e, n).then(
            (e) => {
              (a.push(ki(t, e)), r(a), o());
            },
            (e) => {
              (i(e), o());
            },
          ));
      },
      return: (n) => {
        (fa(this.base, t),
          Ka(this, e, n).then(
            (e) => {
              (a.push(Ai(t, e)), r(a), o());
            },
            (e) => {
              (i(e), o());
            },
          ));
      },
    });
}
async function Ha(e, t, n, r) {
  return Di(n, _a(e.base, 4), await new Promise(Va.bind(e, t, n, r)));
}
async function Ua(e, t, n, r) {
  let i = [];
  for (let n = 0, a = r.v.length; n < a; n++) i[n] = await Ka(e, t, r.v[n]);
  return ji(n, i, r.t, r.d);
}
async function Wa(e, t, n, r) {
  if (Array.isArray(r)) return Oa(e, t, n, r);
  if (aa(r)) return Ha(e, t, n, r);
  if (Ri(r)) return Ua(e, t, n, r);
  let i = r.constructor;
  if (i !== void 0 && typeof i != `function`) {
    let e = Object.getPrototypeOf(r);
    i = e === null ? void 0 : e.constructor;
  }
  if (i === Mi) return Ka(e, t, r.replacement);
  let a = await za(e, t, n, r);
  if (a) return a;
  switch (i) {
    case Object:
      return Aa(e, t, n, r, !1);
    case void 0:
      return Aa(e, t, n, r, !0);
    case Date:
      return ui(n, r);
    case Error:
    case EvalError:
    case RangeError:
    case ReferenceError:
    case SyntaxError:
    case TypeError:
    case URIError:
      return Fa(e, t, n, r);
    case Number:
    case Boolean:
    case String:
    case BigInt:
      return ja(e, t, n, r);
    case ArrayBuffer:
      return wa(e.base, n, r);
    case Int8Array:
    case Int16Array:
    case Int32Array:
    case Uint8Array:
    case Uint16Array:
    case Uint32Array:
    case Uint8ClampedArray:
    case Float32Array:
    case Float64Array:
      return Ma(e, t, n, r);
    case DataView:
      return Pa(e, t, n, r);
    case Map:
      return La(e, t, n, r);
    case Set:
      return Ra(e, t, n, r);
  }
  if (i === Promise || r instanceof Promise) return Ba(e, t, n, r);
  let o = e.base.features;
  if (o & 32 && i === RegExp) return fi(n, r);
  if (o & 16)
    switch (i) {
      case BigInt64Array:
      case BigUint64Array:
        return Na(e, t, n, r);
    }
  if (
    o & 1 &&
    typeof AggregateError < `u` &&
    (i === AggregateError || r instanceof AggregateError)
  )
    return Ia(e, t, n, r);
  if (o & 64 && typeof Temporal < `u`)
    switch (i) {
      case Temporal.Instant:
        return di(n, 0, r);
      case Temporal.Duration:
        return di(n, 1, r);
      case Temporal.PlainDate:
        return di(n, 2, r);
      case Temporal.PlainDateTime:
        return di(n, 3, r);
      case Temporal.PlainMonthDay:
        return di(n, 4, r);
      case Temporal.PlainTime:
        return di(n, 5, r);
      case Temporal.PlainYearMonth:
        return di(n, 6, r);
      case Temporal.ZonedDateTime:
        return di(n, 7, r);
    }
  if (r instanceof Error) return Fa(e, t, n, r);
  if (nr in r || $n in r) return Aa(e, t, n, r, !!i);
  throw new Br(r);
}
async function Ga(e, t, n) {
  let r = ha(e.base, n);
  if (r.type !== 0) return r.value;
  let i = await za(e, t, r.value, n);
  if (i) return i;
  throw new Br(n);
}
async function Ka(e, t, n) {
  if (t >= e.base.depthLimit) throw new Jr(e.base.depthLimit);
  switch (typeof n) {
    case `boolean`:
      return n ? vr : yr;
    case `undefined`:
      return br;
    case `string`:
      return si(n);
    case `number`:
      return oi(n);
    case `bigint`:
      return ci(n);
    case `object`:
      if (n) {
        let r = ha(e.base, n);
        return r.type === 0 ? await Wa(e, t + 1, r.value, n) : r.value;
      }
      return xr;
    case `symbol`:
      return ga(e.base, n);
    case `function`:
      return Ga(e, t, n);
    default:
      throw new Br(n);
  }
}
async function qa(e, t) {
  try {
    return await Ka(e, 0, t);
  } catch (e) {
    throw e instanceof Lr ? e : new Lr(e);
  }
}
function Ja(e) {
  return e;
}
function Ya(e, t) {
  for (let n = 0, r = t.length; n < r; n++) {
    let r = t[n];
    e.has(r) || (e.add(r), r.extends && Ya(e, r.extends));
  }
}
function Xa(e) {
  if (e) {
    let t = new Set();
    return (Ya(t, e), [...t]);
  }
}
function Za(e) {
  switch (e) {
    case `Int8Array`:
      return Int8Array;
    case `Int16Array`:
      return Int16Array;
    case `Int32Array`:
      return Int32Array;
    case `Uint8Array`:
      return Uint8Array;
    case `Uint16Array`:
      return Uint16Array;
    case `Uint32Array`:
      return Uint32Array;
    case `Uint8ClampedArray`:
      return Uint8ClampedArray;
    case `Float32Array`:
      return Float32Array;
    case `Float64Array`:
      return Float64Array;
    case `BigInt64Array`:
      return BigInt64Array;
    case `BigUint64Array`:
      return BigUint64Array;
    default:
      throw new Kr(e);
  }
}
function Qa(e) {
  switch (e) {
    case `constructor`:
    case `__proto__`:
    case `prototype`:
    case `__defineGetter__`:
    case `__defineSetter__`:
    case `__lookupGetter__`:
    case `__lookupSetter__`:
      return !1;
    default:
      return !0;
  }
}
function $a(e) {
  switch (e) {
    case $n:
    case tr:
    case ur:
    case nr:
      return !0;
    default:
      return !1;
  }
}
var eo = 1e6,
  to = 512,
  no = 1e4,
  ro = 2e4;
function io(e, t) {
  switch (t) {
    case 3:
      return Object.freeze(e);
    case 1:
      return Object.preventExtensions(e);
    case 2:
      return Object.seal(e);
    default:
      return e;
  }
}
var ao = 1e3;
function oo(e, t) {
  let n = t.maxBase64Length ?? eo;
  if (!Number.isSafeInteger(n) || n < 0)
    throw RangeError(`maxBase64Length must be a non-negative safe integer`);
  let r = t.refs || new Map();
  return (
    `types` in r || Object.assign(r, { types: new Map() }),
    {
      mode: e,
      plugins: t.plugins,
      refs: r,
      features: t.features ?? 127 ^ (t.disabledFeatures || 0),
      depthLimit: t.depthLimit || ao,
      maxBase64Length: n,
    }
  );
}
function so(e) {
  return { mode: 2, base: oo(2, e), child: void 0 };
}
var co = class {
  constructor(e, t) {
    ((this._p = e), (this.depth = t));
  }
  deserialize(e) {
    return Jo(this._p, this.depth, e);
  }
};
function lo(e, t) {
  if (t < 0 || !Number.isFinite(t) || !Number.isInteger(t))
    throw new qr({ t: 4, i: t });
  if (e.refs.has(t)) throw Error(`Conflicted ref id: ` + t);
}
function uo(e) {
  return (
    !!e &&
    (typeof e == `object` || typeof e == `function`) &&
    `then` in e &&
    typeof e.then == `function`
  );
}
function fo(e, t, n) {
  return (lo(e.base, t), e.state.marked.has(t) && e.base.refs.set(t, n), n);
}
function po(e, t, n) {
  return (lo(e.base, t), e.base.refs.set(t, n), n);
}
function j(e, t, n) {
  return e.mode === 1 ? fo(e, t, n) : po(e, t, n);
}
function mo(e, t, n) {
  if (Object.hasOwn(t, n)) return t[n];
  throw new qr(e);
}
function ho(e, t) {
  return j(e, t.i, ti(jr(t.s)));
}
function go(e, t) {
  if (!Array.isArray(t)) throw new qr(e);
}
function _o(e, t, n) {
  let r = n.a;
  go(n, r);
  let i = r.length,
    a = j(e, n.i, Array(i));
  for (let n = 0, o; n < i; n++) ((o = r[n]), o && (a[n] = Jo(e, t, o)));
  return (io(a, n.o), a);
}
function vo(e, t, n) {
  Qa(t)
    ? (e[t] = n)
    : Object.defineProperty(e, t, {
        value: n,
        configurable: !0,
        enumerable: !0,
        writable: !0,
      });
}
function yo(e, t, n, r, i) {
  if (typeof r == `string`) vo(n, jr(r), Jo(e, t, i));
  else {
    let a = Jo(e, t, r);
    switch (typeof a) {
      case `string`:
        vo(n, a, Jo(e, t, i));
        break;
      case `symbol`:
        $a(a) && (n[a] = Jo(e, t, i));
        break;
      default:
        throw new qr(r);
    }
  }
}
function bo(e, t, n) {
  e.base.refs.types.set(t, n);
}
function xo(e, t, n, r) {
  if (e.base.refs.types.get(n) !== r) throw new qr(t);
}
function M(e, t, n, r) {
  let i = n.k;
  if ((go(n, i), go(n, n.v), i.length > 0))
    for (let a = 0, o = n.v, s = i.length; a < s; a++) yo(e, t, r, i[a], o[a]);
  return r;
}
function N(e, t, n) {
  let r = j(e, n.i, n.t === 10 ? {} : Object.create(null));
  return (M(e, t, n.p, r), io(r, n.o), r);
}
function So(e, t) {
  return j(e, t.i, new Date(t.s));
}
function Co(e, t) {
  if (!(e.base.features & 64)) throw new Vr(t);
  let n;
  switch (t.c) {
    case 0:
      n = Temporal.Instant.from(t.s);
      break;
    case 1:
      n = Temporal.Duration.from(t.s);
      break;
    case 2:
      n = Temporal.PlainDate.from(t.s);
      break;
    case 3:
      n = Temporal.PlainDateTime.from(t.s);
      break;
    case 4:
      n = Temporal.PlainMonthDay.from(t.s);
      break;
    case 5:
      n = Temporal.PlainTime.from(t.s);
      break;
    case 6:
      n = Temporal.PlainYearMonth.from(t.s);
      break;
    case 7:
      n = Temporal.ZonedDateTime.from(t.s);
      break;
    default:
      throw new qr(t);
  }
  return j(e, t.i, n);
}
function wo(e, t) {
  if (e.base.features & 32) {
    let n = jr(t.c);
    if (n.length > ro) throw new qr(t);
    return j(e, t.i, new RegExp(n, t.m));
  }
  throw new Vr(t);
}
function To(e, t, n) {
  let r = j(e, n.i, new Set());
  go(n, n.a);
  for (let i = 0, a = n.a, o = a.length; i < o; i++) r.add(Jo(e, t, a[i]));
  return r;
}
function Eo(e, t, n) {
  let r = j(e, n.i, new Map());
  (go(n, n.e.k), go(n, n.e.v));
  for (let i = 0, a = n.e.k, o = n.e.v, s = a.length; i < s; i++)
    r.set(Jo(e, t, a[i]), Jo(e, t, o[i]));
  return r;
}
function Do(e, t) {
  if (typeof t.s != `string`) throw new qr(t);
  if (t.s.length > e.base.maxBase64Length)
    throw RangeError(
      `ArrayBuffer exceeds maxBase64Length (` + e.base.maxBase64Length + `)`,
    );
  let n = jr(t.s),
    r;
  if (n.length < to || typeof Buffer > `u`) r = Ii(n);
  else {
    let e = atob(n);
    ((r = new ArrayBuffer(e.length)), Buffer.from(r).write(e, `latin1`));
  }
  return j(e, t.i, r);
}
function Oo(e, t, n) {
  let r = Za(n.c),
    i = Jo(e, t, n.f);
  if (!(i instanceof ArrayBuffer)) throw new qr(n);
  let a = n.b ?? 0;
  if (a < 0 || a > i.byteLength) throw new qr(n);
  return j(e, n.i, new r(i, a, n.l));
}
function ko(e, t, n) {
  let r = Jo(e, t, n.f);
  if (!(r instanceof ArrayBuffer)) throw new qr(n);
  let i = n.b ?? 0;
  if (i < 0 || i > r.byteLength) throw new qr(n);
  return j(e, n.i, new DataView(r, i, n.l));
}
function Ao(e, t, n, r) {
  if (n.p) {
    let i = M(e, t, n.p, {});
    Object.defineProperties(r, Object.getOwnPropertyDescriptors(i));
  }
  return r;
}
function jo(e, t, n) {
  return Ao(e, t, n, j(e, n.i, AggregateError([], jr(n.m))));
}
function Mo(e, t, n) {
  let r = mo(n, gr, n.s);
  return Ao(e, t, n, j(e, n.i, new r(jr(n.m))));
}
function No(e, t, n) {
  let r = Ni(),
    i = j(e, n.i, r.p),
    a = Jo(e, t, n.f);
  if (uo(a)) throw new qr(n.f);
  return (n.s ? r.s(a) : r.f(a), i);
}
function Po(e, t, n) {
  return j(e, n.i, Object(Jo(e, t, n.f)));
}
function Fo(e, t, n) {
  let r = e.base.plugins;
  if (r) {
    let i = jr(n.c);
    for (let a = 0, o = r.length; a < o; a++) {
      let o = r[a];
      if (o.tag === i)
        return j(e, n.i, o.deserialize(n.s, new co(e, t), { id: n.i }));
    }
  }
  throw new Hr(n.c);
}
function Io(e, t) {
  let n = j(e, t.i, j(e, t.s, Ni()).p);
  return (bo(e, t.s, 22), n);
}
function Lo(e, t, n) {
  let r = e.base.refs.get(n.i);
  if (r) {
    xo(e, n, n.i, 22);
    let i = Jo(e, t, n.a[1]);
    if (uo(i)) throw new qr(n.a[1]);
    n.t === 23 ? r.s(i) : r.f(i);
    return;
  }
  throw new Ur(`Promise`);
}
function Ro(e, t, n) {
  Jo(e, t, n.a[0]);
  let r = Jo(e, t, n.a[1]);
  if (!Ri(r)) throw new qr(n.a[1]);
  return Hi(r);
}
function zo(e, t, n) {
  Jo(e, t, n.a[0]);
  let r = Jo(e, t, n.a[1]);
  if (!aa(r)) throw new qr(n.a[1]);
  return la(r);
}
function Bo(e, t, n) {
  let r = j(e, n.i, oa());
  bo(e, n.i, 31);
  let i = n.a;
  go(n, i);
  let a = i.length;
  if (a) for (let n = 0; n < a; n++) Jo(e, t, i[n]);
  return r;
}
function Vo(e, t, n) {
  let r = e.base.refs.get(n.i);
  if (r) {
    (xo(e, n, n.i, 31), r.next(Jo(e, t, n.f)));
    return;
  }
  throw new Ur(`Stream`);
}
function Ho(e, t, n) {
  let r = e.base.refs.get(n.i);
  if (r) {
    (xo(e, n, n.i, 31), r.throw(Jo(e, t, n.f)));
    return;
  }
  throw new Ur(`Stream`);
}
function Uo(e, t, n) {
  let r = e.base.refs.get(n.i);
  if (r) {
    (xo(e, n, n.i, 31), r.return(Jo(e, t, n.f)));
    return;
  }
  throw new Ur(`Stream`);
}
function Wo(e, t, n) {
  Jo(e, t, n.f);
}
function Go(e, t, n) {
  Jo(e, t, n.a[1]);
}
function Ko(e, t) {
  return Number.isInteger(e) && e >= -1 && e < t;
}
function qo(e, t, n) {
  go(n, n.a);
  let r = n.a.length;
  if (!(Ko(n.s, r) && Ko(n.l, r))) throw new qr(n);
  let i = j(e, n.i, zi([], n.s, n.l));
  for (let a = 0; a < r; a++) i.v[a] = Jo(e, t, n.a[a]);
  return i;
}
function Jo(e, t, n) {
  if (t > e.base.depthLimit) throw new Jr(e.base.depthLimit);
  switch (((t += 1), n.t)) {
    case 2:
      return mo(n, mr, n.s);
    case 0:
      return Number(n.s);
    case 1:
      return jr(String(n.s));
    case 3:
      if (String(n.s).length > no) throw new qr(n);
      return BigInt(n.s);
    case 4:
      return e.base.refs.get(n.i);
    case 18:
      return ho(e, n);
    case 9:
      return _o(e, t, n);
    case 10:
    case 11:
      return N(e, t, n);
    case 5:
      return So(e, n);
    case 6:
      return wo(e, n);
    case 7:
      return To(e, t, n);
    case 8:
      return Eo(e, t, n);
    case 19:
      return Do(e, n);
    case 16:
    case 15:
      return Oo(e, t, n);
    case 20:
      return ko(e, t, n);
    case 14:
      return jo(e, t, n);
    case 13:
      return Mo(e, t, n);
    case 12:
      return No(e, t, n);
    case 17:
      return mo(n, pr, n.s);
    case 21:
      return Po(e, t, n);
    case 25:
      return Fo(e, t, n);
    case 22:
      return Io(e, n);
    case 23:
    case 24:
      return Lo(e, t, n);
    case 28:
      return Ro(e, t, n);
    case 30:
      return zo(e, t, n);
    case 31:
      return Bo(e, t, n);
    case 32:
      return Vo(e, t, n);
    case 33:
      return Ho(e, t, n);
    case 34:
      return Uo(e, t, n);
    case 27:
      return Wo(e, t, n);
    case 29:
      return Go(e, t, n);
    case 35:
      return qo(e, t, n);
    case 36:
      return Co(e, n);
    default:
      throw new Vr(n);
  }
}
function Yo(e, t) {
  try {
    return Jo(e, 0, t);
  } catch (e) {
    throw new Rr(e);
  }
}
function Xo(e, t) {
  let n = Xa(t.plugins);
  return Yo(
    so({
      maxBase64Length: t.maxBase64Length,
      plugins: n,
      refs: t.refs,
      features: t.features,
      disabledFeatures: t.disabledFeatures,
      depthLimit: t.depthLimit,
    }),
    e,
  );
}
async function Zo(e, t = {}) {
  let n = Xa(t.plugins),
    r = Ta(1, {
      compactArrayBufferViews: t.compactArrayBufferViews,
      plugins: n,
      disabledFeatures: t.disabledFeatures,
    });
  return {
    t: await qa(r, e),
    f: r.base.features,
    m: Array.from(r.base.marked),
  };
}
function Qo(e) {
  return Ja({
    tag: `$TSR/t/` + e.key,
    test: e.test,
    parse: {
      sync(t, n) {
        return { v: n.parse(e.toSerializable(t)) };
      },
      async async(t, n) {
        return { v: await n.parse(e.toSerializable(t)) };
      },
      stream(t, n) {
        return { v: n.parse(e.toSerializable(t)) };
      },
    },
    serialize: void 0,
    deserialize(t, n) {
      return e.fromSerializable(n.deserialize(t.v));
    },
  });
}
var $o = Ja({
    tag: `$TSR/Error`,
    test(e) {
      return e instanceof Error;
    },
    parse: {
      sync(e, t) {
        return { message: t.parse(e.message) };
      },
      async async(e, t) {
        return { message: await t.parse(e.message) };
      },
      stream(e, t) {
        return { message: t.parse(e.message) };
      },
    },
    serialize(e, t) {
      return `new Error(` + t.serialize(e.message) + `)`;
    },
    deserialize(e, t) {
      return Error(t.deserialize(e.message));
    },
  }),
  es = class {
    constructor(e, t) {
      ((this.stream = e), (this.hint = t?.hint ?? `binary`));
    }
  };
function ts(e) {
  let t = [];
  for (let n = 0; n < e.length; n += 32768)
    t.push(String.fromCharCode.apply(null, e.subarray(n, n + 32768)));
  return btoa(t.join(``));
}
var ns = new TextDecoder(`utf-8`, { fatal: !0, ignoreBOM: !0 });
function rs(e) {
  try {
    return `t` + ns.decode(e);
  } catch {
    return `b` + ts(e);
  }
}
function is(e, t, n) {
  n?.throwIfAborted();
  let r = oa(),
    i = e.getReader(),
    a = !0,
    o = () => {
      ((a = !1), n?.removeEventListener(`abort`, c), i.releaseLock());
    },
    s = (e) => (a ? (i.cancel(e).catch(() => {}), o(), !0) : !1),
    c = () => {
      s(n.reason) && r.throw(n.reason);
    };
  return (
    n?.addEventListener(`abort`, c),
    (async () => {
      try {
        for (; a;) {
          let { done: e, value: n } = await i.read();
          if (!a) return;
          if (e) {
            (o(), r.return(void 0));
            return;
          }
          r.next(t(n));
        }
      } catch (e) {
        s(e) && r.throw(e);
      }
    })(),
    [r, s]
  );
}
function as(e) {
  return Ja({
    tag: `tss/RawStream`,
    test: (e) => e instanceof es,
    parse: {
      async: async (t, n) => {
        let r = await n.parse(t.hint === `text`),
          [i] = is(t.stream, t.hint === `text` ? rs : ts, e);
        return { text: r, stream: await n.parse(i) };
      },
    },
    serialize: void 0,
    deserialize: void 0,
  });
}
var os = as(),
  ss = {},
  cs = (e) =>
    new ReadableStream({
      start(t) {
        e.on({
          next(e) {
            try {
              t.enqueue(e);
            } catch {}
          },
          throw(e) {
            t.error(e);
          },
          return() {
            try {
              t.close();
            } catch {}
          },
        });
      },
    }),
  ls = Ja({
    tag: `seroval-plugins/web/ReadableStreamFactory`,
    test(e) {
      return e === ss;
    },
    parse: {
      sync() {
        return ss;
      },
      async async() {
        return await Promise.resolve(ss);
      },
      stream() {
        return ss;
      },
    },
    serialize() {
      return cs.toString();
    },
    deserialize() {
      return ss;
    },
  });
async function us(e, t) {
  try {
    for (;;) {
      let n = await t.read();
      if (n.done) {
        (e.return(n.value), t.releaseLock());
        break;
      }
      e.next(n.value);
    }
  } catch (n) {
    (t.releaseLock(), e.throw(n));
  }
}
function ds(e) {
  (e.cancel().catch(() => {}), e.releaseLock());
}
function fs(e) {
  let t = oa(),
    n = e.getReader(),
    r = ds.bind(null, n);
  return (us(t, n).catch(r), [t, r]);
}
var ps = Ja({
  tag: `seroval/plugins/web/ReadableStream`,
  extends: [ls],
  test(e) {
    return typeof ReadableStream > `u` ? !1 : e instanceof ReadableStream;
  },
  parse: {
    sync(e, t) {
      return { factory: t.parse(ss), stream: t.parse(oa()) };
    },
    async async(e, t) {
      return { factory: await t.parse(ss), stream: await t.parse(fs(e)[0]) };
    },
    stream(e, t) {
      let [n, r] = fs(e);
      return (t.addCleanup(r), { factory: t.parse(ss), stream: t.parse(n) });
    },
  },
  serialize(e, t) {
    return `(` + t.serialize(e.factory) + `)(` + t.serialize(e.stream) + `)`;
  },
  deserialize(e, t) {
    let n = t.deserialize(e.stream);
    if (!n || typeof n != `object` || !aa(n))
      throw Error(`Expected a stream source.`);
    return cs(n);
  },
});
function ms(e) {
  return [$o, e ? as(e) : os, ps];
}
[...ms()];
function hs(e) {
  return Ja({
    tag: `tss/RawStream`,
    test: () => !1,
    parse: {},
    serialize: void 0,
    deserialize(t, n) {
      return e(n.deserialize(t.streamId));
    },
  });
}
function gs(e) {
  return [...(Ae()?.serializationAdapters?.map(Qo) ?? []), ...e];
}
function _s(e) {
  return gs(ms(e));
}
var vs = new TextDecoder(),
  ys = new Uint8Array(),
  bs = new ByteLengthQueuingStrategy({ highWaterMark: 0 });
function xs(e) {
  let t = e.getReader(),
    n = new Map(),
    r = 0,
    i,
    a,
    o = () => {
      (i?.(), (i = void 0));
    },
    s = (e, t) => {
      let n = e[1];
      ((e[1] = !1), n && (t === 1 ? n.close() : n.error(t[0])));
    },
    c = new ReadableStream({
      start(e) {
        a = e;
      },
      pull: o,
      cancel(e) {
        let i = [e === void 0 ? Error(`Framed response cancelled`) : e];
        ((r = i), o(), t.cancel(e).catch(() => {}));
        for (let e of n.values()) s(e, i);
      },
    });
  function l(e) {
    let t = n.get(e);
    if (t) return t;
    if (n.size >= 1024) throw Error(`Too many raw streams`);
    let i,
      a = [
        new ReadableStream(
          {
            start(e) {
              i = e;
            },
            cancel() {
              a[1] !== !1 && (a[1] = null);
            },
          },
          bs,
        ),
        i,
      ];
    return (n.set(e, a), r !== 0 && s(a, r), a);
  }
  function u(e) {
    if (e === 0 || e >>> 0 !== e) throw RangeError(`Invalid raw stream ID`);
    return l(e)[0];
  }
  return (
    (async () => {
      let e = ys,
        o = 0;
      async function c() {
        for (; o === e.byteLength;) {
          ((e = ys), (o = 0));
          let n = await t.read();
          if (r !== 0 || n.done) return !1;
          e = n.value;
        }
        return !0;
      }
      async function u(t, n) {
        if (t === 0) return ys;
        if (!(await c())) {
          if (n) return;
          throw Error(`Incomplete frame`);
        }
        if (e.byteLength - o >= t) {
          let n = e.subarray(o, o + t);
          return ((o += t), o === e.byteLength && ((e = ys), (o = 0)), n);
        }
        let r = new Uint8Array(t),
          i = 0;
        for (; i < t;) {
          if (!(await c())) throw Error(`Incomplete frame`);
          let n = Math.min(t - i, e.byteLength - o);
          (r.set(e.subarray(o, o + n), i), (o += n), (i += n));
        }
        return (o === e.byteLength && ((e = ys), (o = 0)), r);
      }
      try {
        for (; r === 0;) {
          let e = await u(9, !0);
          if (r !== 0) return;
          if (!e) {
            for (let e of n.values())
              if (e[1]) throw Error(`Incomplete raw stream`);
            ((r = 1), a.close());
            return;
          }
          let t = e[0],
            o = ((e[1] << 24) | (e[2] << 16) | (e[3] << 8) | e[4]) >>> 0,
            c = ((e[5] << 24) | (e[6] << 16) | (e[7] << 8) | e[8]) >>> 0;
          if (
            ((e = ys),
            t > 3 ||
              (t === 0) != (o === 0) ||
              c > 16777216 ||
              (t === 2 && c !== 0))
          )
            throw Error(`Invalid frame`);
          let d = t === 0 ? void 0 : l(o);
          if (d?.[1] === !1) throw Error(`Raw stream already ended`);
          let f = await u(c);
          if (r !== 0) return;
          if (!d) {
            let e = vs.decode(f);
            for (f = ys, a.enqueue(e); r === 0 && a.desiredSize <= 0;)
              await new Promise((e) => {
                i = e;
              });
            continue;
          }
          if (t === 1) {
            let e = d[1];
            if (e) {
              if (-e.desiredSize > 134217728) {
                (e.error(Error(`Raw stream ${o} has too many unread bytes`)),
                  (d[1] = null),
                  (f = ys));
                continue;
              }
              let t = f.byteLength * 4 < f.buffer.byteLength ? f.slice() : f;
              ((f = ys), e.enqueue(t));
            }
          } else s(d, t === 2 ? 1 : [Error(vs.decode(f))]);
        }
      } catch (e) {
        if (r === 0) {
          let i = [e];
          ((r = i), t.cancel(e).catch(() => {}), a.error(e));
          for (let e of n.values()) s(e, i);
        }
      } finally {
        ((e = ys), t.releaseLock());
      }
    })(),
    [c, u]
  );
}
var Ss = Symbol.for(`TSR_DEFERRED_PROMISE`);
function Cs(e, t) {
  let n = e;
  return n[Ss]
    ? n
    : ((n[Ss] = { status: `pending` }),
      n
        .then((e) => {
          ((n[Ss].status = `success`), (n[Ss].data = e));
        })
        .catch((e) => {
          ((n[Ss].status = `error`),
            (n[Ss].error = {
              data: (t?.serializeError ?? Ht)(e),
              __isServerError: !0,
            }));
        }),
      n);
}
function ws(e, t) {
  if (e) return typeof e == `string` ? e : e[t];
}
function Ts(e) {
  return e?.scriptFormat ?? `module`;
}
function Es(e, t, n) {
  let r = Ds(t),
    i = ws(n, `script`) ?? r.crossOrigin;
  return {
    ...(Ts(e) === `iife`
      ? { rel: `preload`, as: `script` }
      : { rel: `modulepreload` }),
    href: r.href,
    ...(i ? { crossOrigin: i } : {}),
  };
}
function Ds(e) {
  return typeof e == `string` ? { href: e, crossOrigin: void 0 } : e;
}
function Os(e, t) {
  if (t.length === 0) return;
  if (t.length === 1) {
    e.push(t[0]);
    return;
  }
  let n = new Set();
  for (let r of t) {
    let t = JSON.stringify(r);
    n.has(t) || (n.add(t), e.push(r));
  }
}
function ks(e) {
  return typeof e == `string` ? { href: e, crossOrigin: void 0 } : e;
}
function As(e, t, n, r) {
  let i = un(e),
    a = [],
    o = [];
  for (let e of i)
    for (let t of Array.isArray(e.scripts) ? e.scripts : []) {
      if (!t) continue;
      let { children: e, ...i } = t;
      a.push({ tag: `script`, attrs: { ...i, ...r, nonce: n }, children: e });
    }
  if (t)
    for (let e of i)
      for (let r of t.routes[e.routeId]?.scripts ?? [])
        o.push({
          tag: `script`,
          attrs: { ...r.attrs, nonce: n },
          children: r.children,
        });
  return [a, o];
}
function js([e, t], n) {
  return n ? [...n.before, ...e, ...t, n.boundary] : [...e, ...t];
}
var Ms = class {
    get to() {
      return this._to;
    }
    get id() {
      return this._id;
    }
    get path() {
      return this._path;
    }
    get fullPath() {
      return this._fullPath;
    }
    constructor(e) {
      if (
        ((this.init = (e) => {
          ((this.originalIndex = e), (this._branch = void 0));
          let t = this.options,
            n = !t?.path && !t?.id;
          ((this.parentRoute = this.options.getParentRoute?.()),
            n ? (this._path = f) : this.parentRoute || ie());
          let r = n ? f : t?.path;
          r && r !== `/` && (r = w(r));
          let i = t?.id || r,
            a = n
              ? f
              : h(
                  (this.parentRoute.id === `__root__`
                    ? ``
                    : this.parentRoute.id) +
                    `/` +
                    (i ?? ``),
                );
          r === `__root__` && (r = `/`);
          let o =
            a === `__root__`
              ? `/`
              : r === void 0
                ? this.parentRoute.fullPath
                : h(this.parentRoute.fullPath + `/` + r);
          ((this._path = r),
            (this._id = a),
            (this._fullPath = o),
            (this._to = ue(o)));
        }),
        (this.addChildren = (e) => this._addFileChildren(e)),
        (this._addFileChildren = (e) => (
          Array.isArray(e) && (this.children = e),
          typeof e == `object` && e && (this.children = Object.values(e)),
          this
        )),
        (this._addFileTypes = () => this),
        (this.updateLoader = (e) => (Object.assign(this.options, e), this)),
        (this.update = (e) => (Object.assign(this.options, e), this)),
        (this.lazy = (e) => ((this.lazyFn = e), this)),
        (this.redirect = (e) => je({ from: this.fullPath, ...e })),
        (this.options = e || {}),
        (this.isRoot = !e?.getParentRoute),
        e?.id && e?.path)
      )
        throw Error(`Route cannot have both an 'id' and a 'path' option.`);
    }
  },
  Ns = class extends Ms {
    constructor(e) {
      super(e);
    }
  };
function Ps(e) {
  return e;
}
var Fs;
function Is(e, t, n) {
  try {
    return Xo(e, t);
  } catch (e) {
    throw (Rs(n), e);
  }
}
async function Ls(e) {
  e.length > 0 && (await Promise.allSettled(e), (e.length = 0));
}
function Rs(e) {
  for (let t of e) t.catch(() => {});
  e.length = 0;
}
var zs = Object.prototype.hasOwnProperty;
function Bs(e) {
  for (let t in e) if (zs.call(e, t)) return !0;
  return !1;
}
async function Vs(e, t, n) {
  Fs ||= _s();
  let r = t[0],
    i = r.fetch ?? n,
    a = r.data instanceof FormData,
    o = new Headers(r.headers);
  if (
    (o.set(`x-tsr-serverFn`, `true`),
    a || o.set(`accept`, `${ke}, application/x-ndjson, application/json`),
    r.method === `GET`)
  ) {
    if (a) throw Error(`FormData is not supported with GET requests`);
    let t = await Hs(r);
    if (t !== void 0) {
      let n = gt({ payload: t });
      e.includes(`?`) ? (e += `&${n}`) : (e += `?${n}`);
    }
  }
  let s;
  return (
    r.method === `POST` &&
      ((s = await Ws(r)),
      typeof s == `string` && o.set(`content-type`, `application/json`)),
    Gs(() => i(e, { method: r.method, headers: o, signal: r.signal, body: s }))
  );
}
async function Hs(e) {
  let t;
  return (
    e.data !== void 0 && (t = { data: e.data }),
    e.context && Bs(e.context) && ((t ??= {}).context = e.context),
    t ? Us(t, e.signal) : void 0
  );
}
async function Us(e, t) {
  t?.throwIfAborted();
  let n;
  try {
    n = await Zo(e, { plugins: t ? _s(t) : Fs });
  } finally {
    t?.throwIfAborted();
  }
  return JSON.stringify(n);
}
async function Ws(e) {
  if (e.data instanceof FormData) {
    let t;
    return (
      e.context && Bs(e.context) && (t = await Us(e.context, e.signal)),
      t !== void 0 && e.data.set(De, t),
      e.data
    );
  }
  return Hs(e);
}
async function Gs(e) {
  let t;
  try {
    t = await e();
  } catch (e) {
    if (e instanceof Response) t = e;
    else throw e;
  }
  if (t.headers.get(`x-tss-raw`) === `true`) return t;
  let n = t.headers.get(`content-type`);
  if ((n || ie(), t.headers.get(`x-tss-serialized`))) {
    let e;
    if (n.includes(`application/x-tss-framed`)) {
      let r = /;\s*v=(\d+)/.exec(n)?.[1];
      if (r && +r != 1) throw Error(`Unsupported framed protocol version ${r}`);
      if (!t.body) throw Error(`No response body for framed response`);
      let [i, a] = xs(t.body);
      e = await Ks(i, [hs(a), ...Fs]);
    } else if (n.includes(`application/json`)) {
      let n = await t.json(),
        r = [];
      ((e = Is(n, { plugins: Fs }, r)), await Ls(r));
    }
    if ((e || ie(), e instanceof Error)) throw e;
    return e;
  }
  if (n.includes(`application/json`)) {
    let e = await t.json(),
      n = Ne(e);
    if (n) throw n;
    if (u(e)) throw e;
    return e;
  }
  if (!t.ok) throw Error(await t.text());
  return t;
}
async function Ks(e, t) {
  let n = e.getReader(),
    r = { refs: new Map(), plugins: t },
    i = (e) => {
      n.cancel(e).catch(() => {});
    },
    a,
    o = [];
  try {
    let e = await n.read();
    if (e.done) throw Error(`Stream ended before first object`);
    a = Is(JSON.parse(e.value), r, o);
  } catch (e) {
    throw (i(e), n.releaseLock(), e);
  }
  return (
    (async () => {
      let e = [];
      try {
        for (;;) {
          let t = await n.read();
          if (t.done) return;
          (Is(JSON.parse(t.value), r, e), Rs(e));
        }
      } catch (e) {
        (i(e), console.error(`Stream processing error:`, e));
      } finally {
        n.releaseLock();
      }
    })(),
    await Ls(o),
    a
  );
}
function qs(e) {
  let t = `/_serverFn/` + e;
  return Object.assign(
    (...e) => {
      let n = Ae()?.serverFns?.fetch;
      return Vs(t, e, n ?? fetch);
    },
    { url: t, serverFnMeta: { id: e }, [Oe]: !0 },
  );
}
var Js = Ps({
    key: `$TSS/serverfn`,
    test: (e) => (typeof e != `function` || !(Oe in e) ? !1 : !!e[Oe]),
    toSerializable: ({ serverFnMeta: e }) => ({ functionId: e.id }),
    fromSerializable: ({ functionId: e }) => qs(e),
  }),
  P = n(i(), 1),
  F = t();
function Ys({ promise: e }) {
  if (E) return E(e);
  let t = Cs(e);
  if (t[Ss].status === `pending`) throw t;
  if (t[Ss].status === `error`) throw t[Ss].error;
  return t[Ss].data;
}
function Xs(e) {
  let t = (0, F.jsx)(Zs, { ...e });
  return e.fallback
    ? (0, F.jsx)(P.Suspense, { fallback: e.fallback, children: t })
    : t;
}
function Zs(e) {
  let t = Ys(e);
  return e.children(t);
}
var Qs = class extends P.Component {
  constructor(...e) {
    (super(...e),
      (this.state = { error: 0 }),
      (this.reset = () => {
        this.setState({ error: 0 });
      }));
  }
  static getDerivedStateFromProps(e, t) {
    let n = e.getResetKey();
    return t.error && t.resetKey !== n
      ? { resetKey: n, error: 0 }
      : { resetKey: n };
  }
  static getDerivedStateFromError(e) {
    return { error: [e] };
  }
  componentDidCatch(e, t) {
    this.props.onCatch?.(e, t);
  }
  render() {
    let e = this.state.error;
    return e
      ? P.createElement(this.props.errorComponent ?? $s, {
          error: e[0],
          reset: this.reset,
        })
      : this.props.children;
  }
};
function $s({ error: e }) {
  let [t, n] = P.useState(!1);
  return (0, F.jsxs)(`div`, {
    style: { padding: `.5rem`, maxWidth: `100%` },
    children: [
      (0, F.jsxs)(`div`, {
        style: { display: `flex`, alignItems: `center`, gap: `.5rem` },
        children: [
          (0, F.jsx)(`strong`, {
            style: { fontSize: `1rem` },
            children: `Something went wrong!`,
          }),
          (0, F.jsx)(`button`, {
            style: {
              appearance: `none`,
              fontSize: `.6em`,
              border: `1px solid currentColor`,
              padding: `.1rem .2rem`,
              fontWeight: `bold`,
              borderRadius: `.25rem`,
            },
            onClick: () => n((e) => !e),
            children: t ? `Hide Error` : `Show Error`,
          }),
        ],
      }),
      (0, F.jsx)(`div`, { style: { height: `.25rem` } }),
      t
        ? (0, F.jsx)(`div`, {
            children: (0, F.jsx)(`pre`, {
              style: {
                fontSize: `.7em`,
                border: `1px solid red`,
                borderRadius: `.25rem`,
                padding: `.3rem`,
                color: `red`,
                overflow: `auto`,
              },
              children: e?.message
                ? (0, F.jsx)(`code`, { children: e.message })
                : null,
            }),
          })
        : null,
    ],
  });
}
function ec({ update: e, notify: t, unwatched: n }) {
  return {
    link: r,
    unlink: i,
    propagate: a,
    checkDirty: o,
    shallowPropagate: s,
  };
  function r(e, t, n) {
    let r = t.depsTail;
    if (r !== void 0 && r.dep === e) return;
    let i = r === void 0 ? t.deps : r.nextDep;
    if (i !== void 0 && i.dep === e) {
      ((i.version = n), (t.depsTail = i));
      return;
    }
    let a = e.subsTail;
    if (a !== void 0 && a.version === n && a.sub === t) return;
    let o =
      (t.depsTail =
      e.subsTail =
        {
          version: n,
          dep: e,
          sub: t,
          prevDep: r,
          nextDep: i,
          prevSub: a,
          nextSub: void 0,
        });
    (i !== void 0 && (i.prevDep = o),
      r === void 0 ? (t.deps = o) : (r.nextDep = o),
      a === void 0 ? (e.subs = o) : (a.nextSub = o));
  }
  function i(e, t = e.sub) {
    let r = e.dep,
      i = e.prevDep,
      a = e.nextDep,
      o = e.nextSub,
      s = e.prevSub;
    return (
      a === void 0 ? (t.depsTail = i) : (a.prevDep = i),
      i === void 0 ? (t.deps = a) : (i.nextDep = a),
      o === void 0 ? (r.subsTail = s) : (o.prevSub = s),
      s === void 0 ? (r.subs = o) === void 0 && n(r) : (s.nextSub = o),
      a
    );
  }
  function a(e) {
    let n = e.nextSub,
      r;
    top: do {
      let i = e.sub,
        a = i.flags;
      if (
        (a & 60
          ? a & 12
            ? a & 4
              ? !(a & 48) && c(e, i)
                ? ((i.flags = a | 40), (a &= 1))
                : (a = 0)
              : (i.flags = (a & -9) | 32)
            : (a = 0)
          : (i.flags = a | 32),
        a & 2 && t(i),
        a & 1)
      ) {
        let t = i.subs;
        if (t !== void 0) {
          let i = (e = t).nextSub;
          i !== void 0 && ((r = { value: n, prev: r }), (n = i));
          continue;
        }
      }
      if ((e = n) !== void 0) {
        n = e.nextSub;
        continue;
      }
      for (; r !== void 0;)
        if (((e = r.value), (r = r.prev), e !== void 0)) {
          n = e.nextSub;
          continue top;
        }
      break;
    } while (!0);
  }
  function o(t, n) {
    let r,
      i = 0,
      a = !1;
    top: do {
      let o = t.dep,
        c = o.flags;
      if (n.flags & 16) a = !0;
      else if ((c & 17) == 17) {
        if (e(o)) {
          let e = o.subs;
          (e.nextSub !== void 0 && s(e), (a = !0));
        }
      } else if ((c & 33) == 33) {
        ((t.nextSub !== void 0 || t.prevSub !== void 0) &&
          (r = { value: t, prev: r }),
          (t = o.deps),
          (n = o),
          ++i);
        continue;
      }
      if (!a) {
        let e = t.nextDep;
        if (e !== void 0) {
          t = e;
          continue;
        }
      }
      for (; i--;) {
        let i = n.subs,
          o = i.nextSub !== void 0;
        if ((o ? ((t = r.value), (r = r.prev)) : (t = i), a)) {
          if (e(n)) {
            (o && s(i), (n = t.sub));
            continue;
          }
          a = !1;
        } else n.flags &= -33;
        n = t.sub;
        let c = t.nextDep;
        if (c !== void 0) {
          t = c;
          continue top;
        }
      }
      return a;
    } while (!0);
  }
  function s(e) {
    do {
      let n = e.sub,
        r = n.flags;
      (r & 48) == 32 && ((n.flags = r | 16), (r & 6) == 2 && t(n));
    } while ((e = e.nextSub) !== void 0);
  }
  function c(e, t) {
    let n = t.depsTail;
    for (; n !== void 0;) {
      if (n === e) return !0;
      n = n.prevDep;
    }
    return !1;
  }
}
function tc(e, t, n) {
  let r = typeof e == `object`,
    i = r ? e : void 0;
  return {
    next: (r ? e.next : e)?.bind(i),
    error: (r ? e.error : t)?.bind(i),
    complete: (r ? e.complete : n)?.bind(i),
  };
}
var nc = [],
  rc = 0,
  {
    link: ic,
    unlink: ac,
    propagate: oc,
    checkDirty: sc,
    shallowPropagate: cc,
  } = ec({
    update(e) {
      return e._update();
    },
    notify(e) {
      ((nc[uc++] = e), (e.flags &= -3));
    },
    unwatched(e) {
      e.depsTail !== void 0 && ((e.depsTail = void 0), (e.flags = 17), pc(e));
    },
  }),
  lc = 0,
  uc = 0,
  I,
  dc = 0;
function fc(e) {
  try {
    (++dc, e());
  } finally {
    --dc || mc();
  }
}
function pc(e) {
  let t = e.depsTail,
    n = t === void 0 ? e.deps : t.nextDep;
  for (; n !== void 0;) n = ac(n, e);
}
function mc() {
  if (!(dc > 0)) {
    for (; lc < uc;) {
      let e = nc[lc];
      ((nc[lc++] = void 0), e.notify());
    }
    ((lc = 0), (uc = 0));
  }
}
function hc(e, t) {
  let n = typeof e == `function`,
    r = e,
    i = {
      _snapshot: n ? void 0 : e,
      subs: void 0,
      subsTail: void 0,
      deps: void 0,
      depsTail: void 0,
      flags: +!n,
      get() {
        return (I !== void 0 && ic(i, I, rc), i._snapshot);
      },
      subscribe(e) {
        let t = tc(e),
          n = { current: !1 },
          r = gc(() => {
            (i.get(),
              n.current
                ? ((I = void 0), t.next?.(i._snapshot))
                : (n.current = !0));
          });
        return {
          unsubscribe: () => {
            r.stop();
          },
        };
      },
      _update(e) {
        let a = I,
          o = t?.compare ?? Object.is;
        if (n) ((I = i), ++rc, (i.depsTail = void 0));
        else if (e === void 0) return !1;
        n && (i.flags = 5);
        try {
          let t = i._snapshot,
            a = typeof e == `function` ? e(t) : e === void 0 && n ? r(t) : e;
          return t === void 0 || !o(t, a) ? ((i._snapshot = a), !0) : !1;
        } finally {
          ((I = a), n && (i.flags &= -5), pc(i));
        }
      },
    };
  return (
    n
      ? ((i.flags = 17),
        (i.get = function () {
          let e = i.flags;
          if (e & 16 || (e & 32 && sc(i.deps, i))) {
            if (i._update()) {
              let e = i.subs;
              e !== void 0 && cc(e);
            }
          } else e & 32 && (i.flags = e & -33);
          return (I !== void 0 && ic(i, I, rc), i._snapshot);
        }))
      : (i.set = function (e) {
          if (i._update(e)) {
            let e = i.subs;
            e !== void 0 && (oc(e), cc(e), mc());
          }
        }),
    i
  );
}
function gc(e) {
  let t = () => {
      let t = I;
      ((I = n), ++rc, (n.depsTail = void 0), (n.flags = 6));
      try {
        return e();
      } finally {
        ((I = t), (n.flags &= -5), pc(n));
      }
    },
    n = {
      deps: void 0,
      depsTail: void 0,
      subs: void 0,
      subsTail: void 0,
      flags: 6,
      notify() {
        let e = this.flags;
        e & 16 || (e & 32 && sc(this.deps, this)) ? t() : (this.flags = 2);
      },
      stop() {
        ((this.flags = 0), (this.depsTail = void 0), pc(this));
      },
    };
  return (t(), n);
}
function _c(e) {
  return he({
    from: e.from,
    strict: e.strict,
    structuralSharing: e.structuralSharing,
    select: (t) => (e.select ? e.select(t.loaderData) : t.loaderData),
  });
}
function vc(e) {
  let { select: t, ...n } = e;
  return he({ ...n, select: (e) => (t ? t(e.loaderDeps) : e.loaderDeps) });
}
function yc(e) {
  return he({
    from: e.from,
    shouldThrow: e.shouldThrow,
    structuralSharing: e.structuralSharing,
    strict: e.strict,
    select: (t) => {
      let n = e.strict === !1 ? t.params : t._strictParams;
      return e.select ? e.select(n) : n;
    },
  });
}
function bc(e) {
  return he({
    from: e.from,
    strict: e.strict,
    shouldThrow: e.shouldThrow,
    structuralSharing: e.structuralSharing,
    select: (t) => (e.select ? e.select(t.search) : t.search),
  });
}
function xc(e) {
  return he({
    ...e,
    select: (t) => (e.select ? e.select(t.context) : t.context),
  });
}
var Sc = class extends Ms {
  constructor(e) {
    (super(e),
      (this.useMatch = (e) => he({ ...e, from: this.id })),
      (this.useRouteContext = (e) => xc({ ...e, from: this.id })),
      (this.useSearch = (e) => bc({ ...e, from: this.id })),
      (this.useParams = (e) => yc({ ...e, from: this.id })),
      (this.useLoaderDeps = (e) => vc({ ...e, from: this.id })),
      (this.useLoaderData = (e) => _c({ ...e, from: this.id })),
      (this.useNavigate = () => pe({ from: this.fullPath })),
      (this.Link = P.forwardRef((e, t) =>
        (0, F.jsx)(T, { ref: t, from: this.fullPath, ...e }),
      )));
  }
};
function Cc(e) {
  return new Sc(e);
}
function wc() {
  return (e) => Ec(e);
}
var Tc = class extends Ns {
  constructor(e) {
    (super(e),
      (this.useMatch = (e) => he({ ...e, from: this.id })),
      (this.useRouteContext = (e) => xc({ ...e, from: this.id })),
      (this.useSearch = (e) => bc({ ...e, from: this.id })),
      (this.useParams = (e) => yc({ ...e, from: this.id })),
      (this.useLoaderDeps = (e) => vc({ ...e, from: this.id })),
      (this.useLoaderData = (e) => _c({ ...e, from: this.id })),
      (this.useNavigate = () => pe({ from: this.fullPath })),
      (this.Link = P.forwardRef((e, t) =>
        (0, F.jsx)(T, { ref: t, from: this.fullPath, ...e }),
      )));
  }
};
function Ec(e) {
  return new Tc(e);
}
function Dc(e) {
  return (e) => {
    let t = Cc(e);
    return ((t.isRoot = !1), t);
  };
}
function Oc(e, t) {
  let n,
    r,
    i,
    a = () => (
      (n ||=
        ((i = void 0),
        e()
          .then((e) => {
            ((n = void 0), (o.preload = void 0), (r = e[t ?? `default`]));
          })
          .catch((e) => {
            ((n = void 0), (i = e));
          }))),
      n
    ),
    o = function (e) {
      if (i) {
        if (b(i) && typeof sessionStorage < `u`) {
          let e = `tanstack_router_reload:${i.message}`;
          if (!sessionStorage.getItem(e))
            throw (
              sessionStorage.setItem(e, `1`),
              window.location.reload(),
              new Promise(() => {})
            );
        }
        throw i;
      }
      if (!r)
        if (E) E(a());
        else throw a();
      return P.createElement(r, e);
    };
  return ((o.preload = a), o);
}
function kc(e) {
  let t = r(),
    n = `not-found-${c(t.stores.location, (e) => e.pathname)}-${c(t.stores.status)}`;
  return (0, F.jsx)(Qs, {
    getResetKey: () => n,
    onCatch: (t, n) => {
      if (u(t)) e.onCatch?.(t, n);
      else throw t;
    },
    errorComponent: ({ error: t }) => {
      if (u(t)) return e.fallback?.(t);
      throw t;
    },
    children: e.children,
  });
}
function Ac() {
  return (0, F.jsx)(`p`, { children: `Not Found` });
}
function jc(e, t, n) {
  return t.options.notFoundComponent
    ? (0, F.jsx)(t.options.notFoundComponent, { ...n })
    : e.options.defaultNotFoundComponent
      ? (0, F.jsx)(e.options.defaultNotFoundComponent, { ...n })
      : (0, F.jsx)(Ac, {});
}
function Mc(e, t) {
  let n = t?.options.pendingComponent ?? e.options.defaultPendingComponent;
  return n ? (0, F.jsx)(n, {}) : null;
}
var Nc = (e, t) => e[0] === t[0] && e[1] === t[1],
  Pc = (e, t, n) =>
    !t.isRoot ||
    t.options.shellComponent ||
    t.options.wrapInSuspense ||
    n === !1 ||
    n === `data-only` ||
    !e.ssr,
  Fc = P.memo(function ({ routeId: e }) {
    let t = r();
    return (0, F.jsx)(Ic, { router: t, match: c(t.stores.getMatchStore(e)) });
  });
function Ic({ router: e, match: t }) {
  let n = e.routesById[t.routeId],
    r = Mc(e, n),
    i = n.options.errorComponent ?? e.options.defaultErrorComponent,
    s = n.options.onCatch ?? e.options.defaultOnCatch,
    c = n.isRoot
      ? (n.options.notFoundComponent ??
        e.options.notFoundRoute?.options.component)
      : n.options.notFoundComponent,
    l = t.ssr === !1 || t.ssr === `data-only`,
    d =
      Pc(e, n, t.ssr) &&
      (n.options.wrapInSuspense ??
        r ??
        (n.options.errorComponent?.preload || l)),
    f = (0, F.jsx)(Lc, { match: t });
  (l && (f = (0, F.jsx)(a, { fallback: r, children: f })),
    c &&
      (f = (0, F.jsx)(kc, {
        fallback: (e) => {
          if (((e.routeId ??= t.routeId), e.routeId !== t.routeId)) throw e;
          return P.createElement(c, e);
        },
        children: f,
      })),
    i &&
      (f = (0, F.jsx)(Qs, {
        getResetKey: () => t,
        errorComponent: i,
        onCatch: (e, n) => {
          if (u(e)) throw ((e.routeId ??= t.routeId), e);
          s?.(e, n);
        },
        children: f,
      })),
    d && (f = (0, F.jsx)(P.Suspense, { fallback: r, children: f })));
  let p = n.isRoot ? n.options.shellComponent : void 0;
  return (0, F.jsx)(o.Provider, {
    value: t.routeId,
    children: p
      ? (0, F.jsxs)(p, { children: [f, null] })
      : (0, F.jsxs)(F.Fragment, { children: [f, null] }),
  });
}
var Lc = P.memo(function ({ match: e }) {
    let t = r(),
      n = e.routeId,
      i = t.routesById[n],
      a = P.useMemo(() => {
        let r = (i.options.remountDeps ?? t.options.defaultRemountDeps)?.({
          routeId: n,
          loaderDeps: e.loaderDeps,
          params: e._strictParams,
          search: e._strictSearch,
        });
        return r ? JSON.stringify(r) : void 0;
      }, [
        n,
        e.loaderDeps,
        e._strictParams,
        e._strictSearch,
        i.options.remountDeps,
        t.options.defaultRemountDeps,
      ]),
      o = P.useMemo(() => {
        let e = i.options.component ?? t.options.defaultComponent;
        return e ? (0, F.jsx)(e, {}, a) : (0, F.jsx)(Rc, {});
      }, [a, i.options.component, t.options.defaultComponent]);
    if (e.status === `pending`) {
      if (t.ssr && !Pc(t, i, e.ssr)) return o;
      if (t._tx) throw t._tx[5];
      return Mc(t, i);
    }
    if (e.status === `notFound`) return jc(t, i, e.error);
    if (e.status === `error`) throw e.error;
    return o;
  }),
  Rc = P.memo(function () {
    let e = r(),
      t = P.useContext(o),
      n,
      i,
      a;
    {
      let r = e.stores.getMatchStore(t);
      (([n, i] = c(r, (e) => [!!e._notFound, e.error], { compare: Nc })),
        (a = c(e.stores.ids, (e) => e[e.indexOf(t) + 1])));
    }
    if (n) return jc(e, e.routesById[t], i);
    if (!a) return null;
    let s = (0, F.jsx)(Fc, { routeId: a });
    return t === `__root__`
      ? (0, F.jsx)(P.Suspense, { fallback: Mc(e), children: s })
      : s;
  });
function zc(e, t) {
  let n = e[1];
  ((e.length = 0), n?.(t));
}
function Bc({ t: e }) {
  let t = r(),
    n = (t._rendered ??= []);
  return (
    (t.startTransition = (r, i) =>
      new Promise((a) => {
        (zc(n, !1), n.push(i, a), e(t), P.startTransition(r));
      })),
    me(() => {
      let e = t.history.subscribe(t.load);
      t.updateLatestLocation();
      let r = t.latestLocation,
        i = t.buildLocation({
          to: r.pathname,
          search: !0,
          params: !0,
          hash: !0,
          state: !0,
          _includeValidateSearch: !0,
        });
      if (ue(r.publicHref) !== ue(i.publicHref))
        return (t.commitLocation({ ...i, replace: !0, ignoreBlocker: !0 }), e);
      let a = t.stores.resolvedLocation.get();
      return (
        a?.href === r.href && a.state.__TSR_key === r.state.__TSR_key
          ? n.push(t.stores.matches.get(), (e) => {
              e && t.emit({ type: `onRendered`, ...Ut(a, a) });
            })
          : t._tx || t.load({ sync: !0 }).catch(console.error),
        e
      );
    }, [t, t.history]),
    null
  );
}
function Vc() {
  let e = r(),
    t = e.routesById[f],
    n = Mc(e, t),
    i = (0, F.jsxs)(F.Fragment, {
      children: [
        (0, F.jsx)(Bc, { t: P.useState()[1] }),
        e.ssr
          ? (0, F.jsx)(Hc, {})
          : (0, F.jsx)(P.Suspense, {
              fallback: n,
              children: (0, F.jsx)(Hc, {}),
            }),
      ],
    });
  return e.options.InnerWrap
    ? (0, F.jsx)(e.options.InnerWrap, { children: i })
    : i;
}
function Hc() {
  let e = r(),
    t = e._rendered,
    n = c(e.stores.matches, (e) => t[0] ?? e),
    i = n[0],
    a = i?.routeId;
  me(() => {
    t[0] === n && zc(t, !0);
  }, [t, n]);
  let o = a ? (0, F.jsx)(Fc, { routeId: a }) : null;
  return e.options.disableGlobalCatchBoundary
    ? o
    : (0, F.jsx)(Qs, { getResetKey: () => i, onCatch: void 0, children: o });
}
var Uc = (e) => ({
    createMutableStore: hc,
    createReadonlyStore: hc,
    batch: fc,
  }),
  Wc = (e) => new Gc(e),
  Gc = class extends qt {
    constructor(e) {
      super(e, Uc);
    }
  };
function Kc({ router: t, children: n, ...r }) {
  ge(r) &&
    t.update({
      ...t.options,
      ...r,
      context: { ...t.options.context, ...r.context },
    });
  let i = (0, F.jsx)(e.Provider, { value: t, children: n });
  return t.options.Wrap ? (0, F.jsx)(t.options.Wrap, { children: i }) : i;
}
function qc({ router: e, ...t }) {
  return (0, F.jsx)(Kc, { router: e, ...t, children: (0, F.jsx)(Vc, {}) });
}
function Jc(e, t) {
  if (t)
    for (let [n, r] of Object.entries(t))
      n !== `suppressHydrationWarning` &&
        r !== void 0 &&
        r !== !1 &&
        e.setAttribute(n, typeof r == `boolean` ? `` : String(r));
}
function Yc(e) {
  let { attrs: t, children: n, nonce: r, preventScriptHoist: i } = e,
    a = P.useMemo(() => (n === void 0 ? void 0 : { __html: n }), [n]);
  switch (e.tag) {
    case `title`:
      return (0, F.jsx)(`title`, {
        ...t,
        suppressHydrationWarning: !0,
        children: n,
      });
    case `meta`:
      return (0, F.jsx)(`meta`, { ...t, suppressHydrationWarning: !0 });
    case `link`:
      return (0, F.jsx)(`link`, {
        ...t,
        precedence:
          t?.precedence ?? (t?.rel === `stylesheet` ? `default` : void 0),
        nonce: r,
        suppressHydrationWarning: !0,
      });
    case `style`:
      return (
        e.inlineCss,
        (0, F.jsx)(`style`, { ...t, dangerouslySetInnerHTML: a, nonce: r })
      );
    case `script`:
      return (0, F.jsx)(Xc, { attrs: t, preventScriptHoist: i, children: n });
    default:
      return null;
  }
}
function Xc({ attrs: e, children: t, preventScriptHoist: n }) {
  r();
  let i = s(),
    a = P.useMemo(() => (t === void 0 ? void 0 : { __html: t }), [t]),
    o =
      typeof e?.type == `string` &&
      e.type !== `` &&
      e.type !== `text/javascript` &&
      e.type !== `module`;
  if (
    (P.useEffect(() => {
      if (!o) {
        if (e?.src) {
          let t = document.createElement(`a`);
          t.href = e.src;
          let n = t.href;
          for (let e of document.scripts) if (e.src === n) return;
          let r = document.createElement(`script`);
          return (Jc(r, e), document.head.appendChild(r), () => r.remove());
        }
        if (typeof t == `string`) {
          let n = typeof e?.type == `string` ? e.type : `text/javascript`,
            r = typeof e?.nonce == `string` ? e.nonce : void 0;
          for (let e of document.scripts) {
            if (e.hasAttribute(`src`)) continue;
            let i = e.getAttribute(`type`) ?? `text/javascript`,
              a = e.getAttribute(`nonce`) ?? void 0;
            if (e.textContent === t && i === n && a === r) return;
          }
          let i = document.createElement(`script`);
          return (
            (i.textContent = t),
            Jc(i, e),
            document.head.appendChild(i),
            () => i.remove()
          );
        }
      }
    }, [e, t, o]),
    o && typeof t == `string`)
  )
    return (0, F.jsx)(`script`, {
      ...e,
      suppressHydrationWarning: !0,
      dangerouslySetInnerHTML: a,
    });
  if (!i) {
    if (e?.src)
      return (0, F.jsx)(`script`, { ...e, suppressHydrationWarning: !0 });
    if (typeof t == `string`)
      return (0, F.jsx)(`script`, {
        ...e,
        dangerouslySetInnerHTML: a,
        suppressHydrationWarning: !0,
      });
  }
  return null;
}
function Zc(e, t, n, r) {
  n = un(n);
  let i = n.map((e) => e.meta).filter((e) => e !== void 0),
    a = [],
    o = {},
    s;
  for (let e = i.length - 1; e >= 0; e--) {
    let n = i[e];
    for (let e = n.length - 1; e >= 0; e--) {
      let r = n[e];
      if (r)
        if (r.title) s ||= { tag: `title`, children: r.title };
        else if (`script:ld+json` in r)
          try {
            let e = JSON.stringify(r[`script:ld+json`]);
            a.push({
              tag: `script`,
              attrs: { type: `application/ld+json` },
              children: x(e),
            });
          } catch {}
        else {
          let e = r.name ?? r.property;
          if (e) {
            if (o[e]) continue;
            o[e] = !0;
          }
          a.push({ tag: `meta`, attrs: { ...r, nonce: t } });
        }
    }
  }
  (s && a.push(s),
    t && a.push({ tag: `meta`, attrs: { property: `csp-nonce`, content: t } }),
    a.reverse());
  let c = n
      .flatMap((e) => e.links ?? [])
      .filter((e) => e !== void 0)
      .map((e) => ({ tag: `link`, attrs: { ...e, nonce: t } })),
    l = e.ssr?.manifest,
    u = [];
  l &&
    (n.forEach((e) => {
      l.routes[e.routeId]?.css?.forEach((e) => {
        let n = ks(e);
        u.push({
          tag: `link`,
          attrs: {
            rel: `stylesheet`,
            ...n,
            crossOrigin: ws(r, `stylesheet`) ?? n.crossOrigin,
            suppressHydrationWarning: !0,
            nonce: t,
          },
        });
      });
    }),
    l.inlineStyle &&
      u.push({
        tag: `style`,
        attrs: { ...l.inlineStyle.attrs, nonce: t },
        children: l.inlineStyle.children,
        inlineCss: !0,
      }));
  let d = [];
  l &&
    n.forEach((e) => {
      l.routes[e.routeId]?.preloads?.forEach((e) => {
        d.push({ tag: `link`, attrs: { ...Es(l, e, r), nonce: t } });
      });
    });
  let f = n
      .flatMap((e) => e.styles ?? [])
      .filter((e) => e !== void 0)
      .map(({ children: e, ...n }) => ({
        tag: `style`,
        attrs: { ...n, nonce: t },
        children: e,
      })),
    p = n
      .flatMap((e) => e.headScripts ?? [])
      .filter((e) => e !== void 0)
      .map(({ children: e, ...n }) => ({
        tag: `script`,
        attrs: { ...n, nonce: t },
        children: e,
      })),
    m = [];
  return (
    Os(m, a),
    m.push(...d),
    Os(m, c),
    m.push(...u),
    Os(m, f),
    Os(m, p),
    m
  );
}
var Qc = (e) => {
  let t = r(),
    n = t.options.ssr?.nonce,
    i = P.useCallback((r) => Zc(t, n, r, e), [e, n, t]);
  return c(t.stores.matches, i, { compare: ne });
};
function $c(e) {
  let t = Qc(e.assetCrossOrigin),
    n = r().options.ssr?.nonce;
  return (0, F.jsx)(F.Fragment, {
    children: t.map((e) =>
      (0, P.createElement)(Yc, {
        ...e,
        key: `tsr-meta-${JSON.stringify(e)}`,
        nonce: n,
      }),
    ),
  });
}
var el = { suppressHydrationWarning: !0 },
  tl = () => {
    let e = r(),
      t = e.options.ssr?.nonce,
      n = (n) => {
        let r = As(n, e.ssr?.manifest, t, el);
        for (let e of r[1])
          if (typeof e.attrs?.src == `string`) {
            let t = e;
            t.preventScriptHoist = !0;
          }
        return r;
      };
    return nl(c(e.stores.matches, (e) => js(n(e)), { compare: ne }));
  };
function nl(e) {
  return (0, F.jsx)(F.Fragment, {
    children: e.map((e, t) =>
      (0, P.createElement)(Yc, { ...e, key: `tsr-scripts-${e.tag}-${t}` }),
    ),
  });
}
var rl = (e, t) => {
  let n = { type: `request`, ...(t || e) },
    r = (e) => rl({}, Object.assign(n, { validator: e, inputValidator: e }));
  return {
    options: n,
    middleware: (e) => rl({}, Object.assign(n, { middleware: e })),
    validator: r,
    inputValidator: r,
    client: (e) => rl({}, Object.assign(n, { client: e })),
    server: (e) => rl({}, Object.assign(n, { server: e })),
  };
};
function il(e, t) {
  for (let n = 0, r = t.length; n < r; n++) {
    let r = t[n];
    e.has(r) || (e.add(r), r.extends && il(e, r.extends));
  }
}
var al = (e) => ({
    getOptions: async () => {
      let t = await e();
      if (t.serializationAdapters) {
        let e = new Set();
        (il(e, t.serializationAdapters),
          (t.serializationAdapters = Array.from(e)));
      }
      return t;
    },
    createMiddleware: rl,
  }),
  ol = rl(),
  sl = al(() => ({ requestMiddleware: [ol] })),
  cl = class {
    constructor() {
      ((this.listeners = new Set()),
        (this.subscribe = this.subscribe.bind(this)));
    }
    subscribe(e) {
      return (
        this.listeners.add(e),
        this.onSubscribe(),
        () => {
          (this.listeners.delete(e), this.onUnsubscribe());
        }
      );
    }
    hasListeners() {
      return this.listeners.size > 0;
    }
    onSubscribe() {}
    onUnsubscribe() {}
  },
  ll = new (class extends cl {
    #e;
    #t;
    #n;
    constructor() {
      (super(),
        (this.#n = (e) => {
          if (typeof window < `u` && window.addEventListener) {
            let t = () => e();
            return (
              window.addEventListener(`visibilitychange`, t, !1),
              () => {
                window.removeEventListener(`visibilitychange`, t);
              }
            );
          }
        }));
    }
    onSubscribe() {
      this.#t || this.setEventListener(this.#n);
    }
    onUnsubscribe() {
      this.hasListeners() || (this.#t?.(), (this.#t = void 0));
    }
    setEventListener(e) {
      ((this.#n = e),
        this.#t?.(),
        (this.#t = e((e) => {
          typeof e == `boolean` ? this.setFocused(e) : this.onFocus();
        })));
    }
    setFocused(e) {
      this.#e !== e && ((this.#e = e), this.onFocus());
    }
    onFocus() {
      let e = this.isFocused();
      this.listeners.forEach((t) => {
        t(e);
      });
    }
    isFocused() {
      return typeof this.#e == `boolean`
        ? this.#e
        : globalThis.document?.visibilityState !== `hidden`;
    }
  })(),
  ul = {
    setTimeout: (e, t) => setTimeout(e, t),
    clearTimeout: (e) => clearTimeout(e),
    setInterval: (e, t) => setInterval(e, t),
    clearInterval: (e) => clearInterval(e),
  },
  dl = new (class {
    #e = ul;
    setTimeoutProvider(e) {
      this.#e = e;
    }
    setTimeout(e, t) {
      return this.#e.setTimeout(e, t);
    }
    clearTimeout(e) {
      this.#e.clearTimeout(e);
    }
    setInterval(e, t) {
      return this.#e.setInterval(e, t);
    }
    clearInterval(e) {
      this.#e.clearInterval(e);
    }
  })();
function fl(e) {
  setTimeout(e, 0);
}
var pl = typeof window > `u` || `Deno` in globalThis;
function ml() {}
function hl(e, t) {
  return typeof e == `function` ? e(t) : e;
}
function gl(e) {
  return typeof e == `number` && e >= 0 && e !== 1 / 0;
}
function _l(e, t) {
  return Math.max(e + (t || 0) - Date.now(), 0);
}
function vl(e, t) {
  return typeof e == `function` ? e(t) : e;
}
function yl(e, t) {
  return typeof e == `function` ? e(t) : e;
}
function bl(e, t) {
  let {
    type: n = `all`,
    exact: r,
    fetchStatus: i,
    predicate: a,
    queryKey: o,
    stale: s,
  } = e;
  if (o) {
    if (r) {
      if (t.queryHash !== Sl(o, t.options)) return !1;
    } else if (!wl(t.queryKey, o)) return !1;
  }
  if (n !== `all`) {
    let e = t.isActive();
    if ((n === `active` && !e) || (n === `inactive` && e)) return !1;
  }
  return !(
    (typeof s == `boolean` && t.isStale() !== s) ||
    (i && i !== t.state.fetchStatus) ||
    (a && !a(t))
  );
}
function xl(e, t) {
  let { exact: n, status: r, predicate: i, mutationKey: a } = e;
  if (a) {
    if (!t.options.mutationKey) return !1;
    if (n) {
      if (Cl(t.options.mutationKey) !== Cl(a)) return !1;
    } else if (!wl(t.options.mutationKey, a)) return !1;
  }
  return !((r && t.state.status !== r) || (i && !i(t)));
}
function Sl(e, t) {
  return (t?.queryKeyHashFn || Cl)(e);
}
function Cl(e) {
  return JSON.stringify(e, (e, t) =>
    kl(t)
      ? Object.keys(t)
          .sort()
          .reduce((e, n) => ((e[n] = t[n]), e), {})
      : t,
  );
}
function wl(e, t) {
  return e === t
    ? !0
    : typeof e == typeof t &&
        e &&
        t &&
        typeof e == `object` &&
        typeof t == `object`
      ? Object.keys(t).every((n) => wl(e[n], t[n]))
      : !1;
}
var Tl = Object.prototype.hasOwnProperty;
function El(e, t, n = 0) {
  if (e === t) return e;
  if (n > 500) return t;
  let r = Ol(e) && Ol(t);
  if (!r && !(kl(e) && kl(t))) return t;
  let i = (r ? e : Object.keys(e)).length,
    a = r ? t : Object.keys(t),
    o = a.length,
    s = r ? Array(o) : {},
    c = 0;
  for (let l = 0; l < o; l++) {
    let o = r ? l : a[l],
      u = e[o],
      d = t[o];
    if (u === d) {
      ((s[o] = u), (r ? l < i : Tl.call(e, o)) && c++);
      continue;
    }
    if (
      u === null ||
      d === null ||
      typeof u != `object` ||
      typeof d != `object`
    ) {
      s[o] = d;
      continue;
    }
    let f = El(u, d, n + 1);
    ((s[o] = f), f === u && c++);
  }
  return i === o && c === i ? e : s;
}
function Dl(e, t) {
  if (!t || Object.keys(e).length !== Object.keys(t).length) return !1;
  for (let n in e) if (e[n] !== t[n]) return !1;
  return !0;
}
function Ol(e) {
  return Array.isArray(e) && e.length === Object.keys(e).length;
}
function kl(e) {
  if (!Al(e)) return !1;
  let t = e.constructor;
  if (t === void 0) return !0;
  let n = t.prototype;
  return !(
    !Al(n) ||
    !n.hasOwnProperty(`isPrototypeOf`) ||
    Object.getPrototypeOf(e) !== Object.prototype
  );
}
function Al(e) {
  return Object.prototype.toString.call(e) === `[object Object]`;
}
function jl(e) {
  return new Promise((t) => {
    dl.setTimeout(t, e);
  });
}
function Ml(e, t, n) {
  return typeof n.structuralSharing == `function`
    ? n.structuralSharing(e, t)
    : n.structuralSharing === !1
      ? t
      : El(e, t);
}
function Nl(e, t, n = 0) {
  let r = [...e, t];
  return n && r.length > n ? r.slice(1) : r;
}
function Pl(e, t, n = 0) {
  let r = [t, ...e];
  return n && r.length > n ? r.slice(0, -1) : r;
}
var Fl = Symbol();
function Il(e, t) {
  return !e.queryFn && t?.initialPromise
    ? () => t.initialPromise
    : !e.queryFn || e.queryFn === Fl
      ? () => Promise.reject(Error(`Missing queryFn: '${e.queryHash}'`))
      : e.queryFn;
}
function Ll(e, t) {
  return typeof e == `function` ? e(...t) : !!e;
}
function Rl(e, t, n) {
  let r = !1,
    i;
  return (
    Object.defineProperty(e, "signal", {
      enumerable: !0,
      get: () => (
        (i ??= t()),
        r
          ? i
          : ((r = !0),
            i.aborted ? n() : i.addEventListener(`abort`, n, { once: !0 }),
            i)
      ),
    }),
    e
  );
}
var zl = (() => {
  let e = () => pl;
  return {
    isServer() {
      return e();
    },
    setIsServer(t) {
      e = t;
    },
  };
})();
function Bl() {
  let e,
    t,
    n = new Promise((n, r) => {
      ((e = n), (t = r));
    });
  ((n.status = `pending`), n.catch(() => {}));
  function r(e) {
    (Object.assign(n, e), delete n.resolve, delete n.reject);
  }
  return (
    (n.resolve = (t) => {
      (r({ status: `fulfilled`, value: t }), e(t));
    }),
    (n.reject = (e) => {
      (r({ status: `rejected`, reason: e }), t(e));
    }),
    n
  );
}
var Vl = fl;
function Hl() {
  let e = [],
    t = 0,
    n = (e) => {
      e();
    },
    r = (e) => {
      e();
    },
    i = Vl,
    a = (r) => {
      t
        ? e.push(r)
        : i(() => {
            n(r);
          });
    },
    o = () => {
      let t = e;
      ((e = []),
        t.length &&
          i(() => {
            r(() => {
              t.forEach((e) => {
                n(e);
              });
            });
          }));
    };
  return {
    batch: (e) => {
      let n;
      t++;
      try {
        n = e();
      } finally {
        (t--, t || o());
      }
      return n;
    },
    batchCalls:
      (e) =>
      (...t) => {
        a(() => {
          e(...t);
        });
      },
    schedule: a,
    setNotifyFunction: (e) => {
      n = e;
    },
    setBatchNotifyFunction: (e) => {
      r = e;
    },
    setScheduler: (e) => {
      i = e;
    },
  };
}
var Ul = Hl(),
  Wl = new (class extends cl {
    #e = !0;
    #t;
    #n;
    constructor() {
      (super(),
        (this.#n = (e) => {
          if (typeof window < `u` && window.addEventListener) {
            let t = () => e(!0),
              n = () => e(!1);
            return (
              window.addEventListener(`online`, t, !1),
              window.addEventListener(`offline`, n, !1),
              () => {
                (window.removeEventListener(`online`, t),
                  window.removeEventListener(`offline`, n));
              }
            );
          }
        }));
    }
    onSubscribe() {
      this.#t || this.setEventListener(this.#n);
    }
    onUnsubscribe() {
      this.hasListeners() || (this.#t?.(), (this.#t = void 0));
    }
    setEventListener(e) {
      ((this.#n = e), this.#t?.(), (this.#t = e(this.setOnline.bind(this))));
    }
    setOnline(e) {
      this.#e !== e &&
        ((this.#e = e),
        this.listeners.forEach((t) => {
          t(e);
        }));
    }
    isOnline() {
      return this.#e;
    }
  })();
function Gl(e) {
  return Math.min(1e3 * 2 ** e, 3e4);
}
function Kl(e) {
  return (e ?? `online`) === `online` ? Wl.isOnline() : !0;
}
var ql = class extends Error {
  constructor(e) {
    (super(`CancelledError`),
      (this.revert = e?.revert),
      (this.silent = e?.silent));
  }
};
function L(e) {
  let t = !1,
    n = 0,
    r,
    i = Bl(),
    a = () => i.status !== `pending`,
    o = (t) => {
      if (!a()) {
        let n = new ql(t);
        (f(n), e.onCancel?.(n));
      }
    },
    s = () => {
      t = !0;
    },
    c = () => {
      t = !1;
    },
    l = () =>
      ll.isFocused() &&
      (e.networkMode === `always` || Wl.isOnline()) &&
      e.canRun(),
    u = () => Kl(e.networkMode) && e.canRun(),
    d = (e) => {
      a() || (r?.(), i.resolve(e));
    },
    f = (e) => {
      a() || (r?.(), i.reject(e));
    },
    p = () =>
      new Promise((t) => {
        ((r = (e) => {
          (a() || l()) && t(e);
        }),
          e.onPause?.());
      }).then(() => {
        ((r = void 0), a() || e.onContinue?.());
      }),
    m = () => {
      if (a()) return;
      let r,
        i = n === 0 ? e.initialPromise : void 0;
      try {
        r = i ?? e.fn();
      } catch (e) {
        r = Promise.reject(e);
      }
      Promise.resolve(r)
        .then(d)
        .catch((r) => {
          if (a()) return;
          let i = e.retry ?? (zl.isServer() ? 0 : 3),
            o = e.retryDelay ?? Gl,
            s = typeof o == `function` ? o(n, r) : o,
            c =
              i === !0 ||
              (typeof i == `number` && n < i) ||
              (typeof i == `function` && i(n, r));
          if (t || !c) {
            f(r);
            return;
          }
          (n++,
            e.onFail?.(n, r),
            jl(s)
              .then(() => (l() ? void 0 : p()))
              .then(() => {
                t ? f(r) : m();
              }));
        });
    };
  return {
    promise: i,
    status: () => i.status,
    cancel: o,
    continue: () => (r?.(), i),
    cancelRetry: s,
    continueRetry: c,
    canStart: u,
    start: () => (u() ? m() : p().then(m), i),
  };
}
var Jl = class {
  #e;
  destroy() {
    this.clearGcTimeout();
  }
  scheduleGc() {
    (this.clearGcTimeout(),
      gl(this.gcTime) &&
        (this.#e = dl.setTimeout(() => {
          this.optionalRemove();
        }, this.gcTime)));
  }
  updateGcTime(e) {
    this.gcTime = Math.max(
      this.gcTime || 0,
      e ?? (zl.isServer() ? 1 / 0 : 300 * 1e3),
    );
  }
  clearGcTimeout() {
    this.#e !== void 0 && (dl.clearTimeout(this.#e), (this.#e = void 0));
  }
};
function R(e) {
  return {
    onFetch: (t, n) => {
      let r = t.options,
        i = t.fetchOptions?.meta?.fetchMore?.direction,
        a = t.state.data?.pages || [],
        o = t.state.data?.pageParams || [],
        s = { pages: [], pageParams: [] },
        c = 0,
        l = async () => {
          let n = !1,
            l = (e) => {
              Rl(
                e,
                () => t.signal,
                () => (n = !0),
              );
            },
            u = Il(t.options, t.fetchOptions),
            d = async (e, r, i) => {
              if (n) return Promise.reject(t.signal.reason);
              if (r == null && e.pages.length) return Promise.resolve(e);
              let a = await u(
                  (() => {
                    let e = {
                      client: t.client,
                      queryKey: t.queryKey,
                      pageParam: r,
                      direction: i ? `backward` : `forward`,
                      meta: t.options.meta,
                    };
                    return (l(e), e);
                  })(),
                ),
                { maxPages: o } = t.options,
                s = i ? Pl : Nl;
              return {
                pages: s(e.pages, a, o),
                pageParams: s(e.pageParams, r, o),
              };
            };
          if (i && a.length) {
            let e = i === `backward`,
              t = e ? B : z,
              n = { pages: a, pageParams: o };
            s = await d(n, t(r, n), e);
          } else {
            let t = e ?? a.length;
            do {
              let e = c === 0 ? (o[0] ?? r.initialPageParam) : z(r, s);
              if (c > 0 && e == null) break;
              ((s = await d(s, e)), c++);
            } while (c < t);
          }
          return s;
        };
      t.options.persister
        ? (t.fetchFn = () =>
            t.options.persister?.(
              l,
              {
                client: t.client,
                queryKey: t.queryKey,
                meta: t.options.meta,
                signal: t.signal,
              },
              n,
            ))
        : (t.fetchFn = l);
    },
  };
}
function z(e, { pages: t, pageParams: n }) {
  let r = t.length - 1;
  return t.length > 0 ? e.getNextPageParam(t[r], t, n[r], n) : void 0;
}
function B(e, { pages: t, pageParams: n }) {
  return t.length > 0 ? e.getPreviousPageParam?.(t[0], t, n[0], n) : void 0;
}
function Yl(e, t) {
  return t ? z(e, t) != null : !1;
}
function Xl(e, t) {
  return !t || !e.getPreviousPageParam ? !1 : B(e, t) != null;
}
var Zl = class extends Jl {
  #e;
  #t;
  #n;
  #r;
  #i;
  #a;
  #o;
  #s;
  constructor(e) {
    (super(),
      (this.#s = !1),
      (this.#o = e.defaultOptions),
      this.setOptions(e.options),
      (this.observers = []),
      (this.#i = e.client),
      (this.#r = this.#i.getQueryCache()),
      (this.queryKey = e.queryKey),
      (this.queryHash = e.queryHash),
      (this.#t = eu(this.options)),
      (this.state = e.state ?? this.#t),
      this.scheduleGc());
  }
  get meta() {
    return this.options.meta;
  }
  get queryType() {
    return this.#e;
  }
  get promise() {
    return this.#a?.promise;
  }
  setOptions(e) {
    if (
      ((this.options = { ...this.#o, ...e }),
      e?._type && (this.#e = e._type),
      this.updateGcTime(this.options.gcTime),
      this.state && this.state.data === void 0)
    ) {
      let e = eu(this.options);
      e.data !== void 0 &&
        (this.setState($l(e.data, e.dataUpdatedAt)), (this.#t = e));
    }
  }
  optionalRemove() {
    !this.observers.length &&
      this.state.fetchStatus === `idle` &&
      this.#r.remove(this);
  }
  setData(e, t) {
    let n = Ml(this.state.data, e, this.options);
    return (
      this.#l({
        data: n,
        type: `success`,
        dataUpdatedAt: t?.updatedAt,
        manual: t?.manual,
      }),
      n
    );
  }
  setState(e) {
    this.#l({ type: `setState`, state: e });
  }
  cancel(e) {
    let t = this.#a?.promise;
    return (this.#a?.cancel(e), t ? t.then(ml).catch(ml) : Promise.resolve());
  }
  destroy() {
    (super.destroy(), this.cancel({ silent: !0 }));
  }
  get resetState() {
    return this.#t;
  }
  reset() {
    (this.destroy(), this.setState(this.resetState));
  }
  isActive() {
    return this.observers.some((e) => yl(e.options.enabled, this) !== !1);
  }
  isDisabled() {
    return this.getObserversCount() > 0
      ? !this.isActive()
      : this.options.queryFn === Fl || !this.isFetched();
  }
  isFetched() {
    return this.state.dataUpdateCount + this.state.errorUpdateCount > 0;
  }
  isStatic() {
    return this.getObserversCount() > 0
      ? this.observers.some((e) => vl(e.options.staleTime, this) === `static`)
      : !1;
  }
  isStale() {
    return this.getObserversCount() > 0
      ? this.observers.some((e) => e.getCurrentResult().isStale)
      : this.state.data === void 0 || this.state.isInvalidated;
  }
  isStaleByTime(e = 0) {
    return this.state.data === void 0
      ? !0
      : e === `static`
        ? !1
        : this.state.isInvalidated
          ? !0
          : !_l(this.state.dataUpdatedAt, e);
  }
  onFocus() {
    (this.observers
      .find((e) => e.shouldFetchOnWindowFocus())
      ?.refetch({ cancelRefetch: !1 }),
      this.#a?.continue());
  }
  onOnline() {
    (this.observers
      .find((e) => e.shouldFetchOnReconnect())
      ?.refetch({ cancelRefetch: !1 }),
      this.#a?.continue());
  }
  addObserver(e) {
    this.observers.includes(e) ||
      (this.observers.push(e),
      this.clearGcTimeout(),
      this.#r.notify({ type: `observerAdded`, query: this, observer: e }));
  }
  removeObserver(e) {
    this.observers.includes(e) &&
      ((this.observers = this.observers.filter((t) => t !== e)),
      this.observers.length ||
        (this.#a &&
          (this.#s || this.#c()
            ? this.#a.cancel({ revert: !0 })
            : this.#a.cancelRetry()),
        this.scheduleGc()),
      this.#r.notify({ type: `observerRemoved`, query: this, observer: e }));
  }
  getObserversCount() {
    return this.observers.length;
  }
  #c() {
    return (
      this.state.fetchStatus === `paused` && this.state.status === `pending`
    );
  }
  invalidate() {
    this.state.isInvalidated || this.#l({ type: `invalidate` });
  }
  async fetch(e, t) {
    if (this.state.fetchStatus !== `idle` && this.#a?.status() !== `rejected`) {
      if (this.state.data !== void 0 && t?.cancelRefetch)
        this.cancel({ silent: !0 });
      else if (this.#a) return (this.#a.continueRetry(), this.#a.promise);
    }
    if ((e && this.setOptions(e), !this.options.queryFn)) {
      let e = this.observers.find((e) => e.options.queryFn);
      e && this.setOptions(e.options);
    }
    let n = new AbortController(),
      r = (e) => {
        Object.defineProperty(e, "signal", {
          enumerable: !0,
          get: () => ((this.#s = !0), n.signal),
        });
      },
      i = () => {
        let e = Il(this.options, t),
          n = (() => {
            let e = {
              client: this.#i,
              queryKey: this.queryKey,
              meta: this.meta,
            };
            return (r(e), e);
          })();
        return (
          (this.#s = !1),
          this.options.persister ? this.options.persister(e, n, this) : e(n)
        );
      },
      a = (() => {
        let e = {
          fetchOptions: t,
          options: this.options,
          queryKey: this.queryKey,
          client: this.#i,
          state: this.state,
          fetchFn: i,
        };
        return (r(e), e);
      })();
    ((this.#e === `infinite`
      ? R(this.options.pages)
      : this.options.behavior
    )?.onFetch(a, this),
      (this.#n = this.state),
      (this.state.fetchStatus === `idle` ||
        this.state.fetchMeta !== a.fetchOptions?.meta) &&
        this.#l({ type: `fetch`, meta: a.fetchOptions?.meta }),
      (this.#a = L({
        initialPromise: t?.initialPromise,
        fn: a.fetchFn,
        onCancel: (e) => {
          (e instanceof ql &&
            e.revert &&
            this.setState({ ...this.#n, fetchStatus: `idle` }),
            n.abort());
        },
        onFail: (e, t) => {
          this.#l({ type: `failed`, failureCount: e, error: t });
        },
        onPause: () => {
          this.#l({ type: `pause` });
        },
        onContinue: () => {
          this.#l({ type: `continue` });
        },
        retry: a.options.retry,
        retryDelay: a.options.retryDelay,
        networkMode: a.options.networkMode,
        canRun: () => !0,
      })));
    try {
      let e = await this.#a.start();
      if (e === void 0) throw Error(`${this.queryHash} data is undefined`);
      return (
        this.setData(e),
        this.#r.config.onSuccess?.(e, this),
        this.#r.config.onSettled?.(e, this.state.error, this),
        e
      );
    } catch (e) {
      if (e instanceof ql) {
        if (e.silent) return this.#a.promise;
        if (e.revert) {
          if (this.state.data === void 0) throw e;
          return this.state.data;
        }
      }
      throw (
        this.#l({ type: `error`, error: e }),
        this.#r.config.onError?.(e, this),
        this.#r.config.onSettled?.(this.state.data, e, this),
        e
      );
    } finally {
      this.scheduleGc();
    }
  }
  #l(e) {
    let t = (t) => {
      switch (e.type) {
        case `failed`:
          return {
            ...t,
            fetchFailureCount: e.failureCount,
            fetchFailureReason: e.error,
          };
        case `pause`:
          return { ...t, fetchStatus: `paused` };
        case `continue`:
          return { ...t, fetchStatus: `fetching` };
        case `fetch`:
          return {
            ...t,
            ...Ql(t.data, this.options),
            fetchMeta: e.meta ?? null,
          };
        case `success`:
          let n = {
            ...t,
            ...$l(e.data, e.dataUpdatedAt),
            dataUpdateCount: t.dataUpdateCount + 1,
            ...(!e.manual && {
              fetchStatus: `idle`,
              fetchFailureCount: 0,
              fetchFailureReason: null,
            }),
          };
          return ((this.#n = e.manual ? n : void 0), n);
        case `error`:
          let r = e.error;
          return {
            ...t,
            error: r,
            errorUpdateCount: t.errorUpdateCount + 1,
            errorUpdatedAt: Date.now(),
            fetchFailureCount: t.fetchFailureCount + 1,
            fetchFailureReason: r,
            fetchStatus: `idle`,
            status: `error`,
            isInvalidated: !0,
          };
        case `invalidate`:
          return { ...t, isInvalidated: !0 };
        case `setState`:
          return { ...t, ...e.state };
      }
    };
    ((this.state = t(this.state)),
      Ul.batch(() => {
        (this.observers.forEach((e) => {
          e.onQueryUpdate();
        }),
          this.#r.notify({ query: this, type: `updated`, action: e }));
      }));
  }
};
function Ql(e, t) {
  return {
    fetchFailureCount: 0,
    fetchFailureReason: null,
    fetchStatus: Kl(t.networkMode) ? `fetching` : `paused`,
    ...(e === void 0 && { error: null, status: `pending` }),
  };
}
function $l(e, t) {
  return {
    data: e,
    dataUpdatedAt: t ?? Date.now(),
    error: null,
    isInvalidated: !1,
    status: `success`,
  };
}
function eu(e) {
  let t = typeof e.initialData == `function` ? e.initialData() : e.initialData,
    n = t !== void 0,
    r = n
      ? typeof e.initialDataUpdatedAt == `function`
        ? e.initialDataUpdatedAt()
        : e.initialDataUpdatedAt
      : 0;
  return {
    data: t,
    dataUpdateCount: 0,
    dataUpdatedAt: n ? (r ?? Date.now()) : 0,
    error: null,
    errorUpdateCount: 0,
    errorUpdatedAt: 0,
    fetchFailureCount: 0,
    fetchFailureReason: null,
    fetchMeta: null,
    isInvalidated: !1,
    status: n ? `success` : `pending`,
    fetchStatus: `idle`,
  };
}
var tu = class extends Jl {
  #e;
  #t;
  #n;
  #r;
  constructor(e) {
    (super(),
      (this.#e = e.client),
      (this.mutationId = e.mutationId),
      (this.#n = e.mutationCache),
      (this.#t = []),
      (this.state = e.state || nu()),
      this.setOptions(e.options),
      this.scheduleGc());
  }
  setOptions(e) {
    ((this.options = e), this.updateGcTime(this.options.gcTime));
  }
  get meta() {
    return this.options.meta;
  }
  addObserver(e) {
    this.#t.includes(e) ||
      (this.#t.push(e),
      this.clearGcTimeout(),
      this.#n.notify({ type: `observerAdded`, mutation: this, observer: e }));
  }
  removeObserver(e) {
    ((this.#t = this.#t.filter((t) => t !== e)),
      this.scheduleGc(),
      this.#n.notify({ type: `observerRemoved`, mutation: this, observer: e }));
  }
  optionalRemove() {
    this.#t.length ||
      (this.state.status === `pending`
        ? this.scheduleGc()
        : this.#n.remove(this));
  }
  continue() {
    return this.#r?.continue() ?? this.execute(this.state.variables);
  }
  async execute(e) {
    let t = () => {
        this.#i({ type: `continue` });
      },
      n = {
        client: this.#e,
        meta: this.options.meta,
        mutationKey: this.options.mutationKey,
      };
    this.#r = L({
      fn: () =>
        this.options.mutationFn
          ? this.options.mutationFn(e, n)
          : Promise.reject(Error(`No mutationFn found`)),
      onFail: (e, t) => {
        this.#i({ type: `failed`, failureCount: e, error: t });
      },
      onPause: () => {
        this.#i({ type: `pause` });
      },
      onContinue: t,
      retry: this.options.retry ?? 0,
      retryDelay: this.options.retryDelay,
      networkMode: this.options.networkMode,
      canRun: () => this.#n.canRun(this),
    });
    let r = this.state.status === `pending`,
      i = !this.#r.canStart();
    try {
      if (r) t();
      else {
        (this.#i({ type: `pending`, variables: e, isPaused: i }),
          this.#n.config.onMutate &&
            (await this.#n.config.onMutate(e, this, n)));
        let t = await this.options.onMutate?.(e, n);
        t !== this.state.context &&
          this.#i({ type: `pending`, context: t, variables: e, isPaused: i });
      }
      let a = await this.#r.start();
      return (
        await this.#n.config.onSuccess?.(a, e, this.state.context, this, n),
        await this.options.onSuccess?.(a, e, this.state.context, n),
        await this.#n.config.onSettled?.(
          a,
          null,
          this.state.variables,
          this.state.context,
          this,
          n,
        ),
        await this.options.onSettled?.(a, null, e, this.state.context, n),
        this.#i({ type: `success`, data: a }),
        a
      );
    } catch (t) {
      try {
        await this.#n.config.onError?.(t, e, this.state.context, this, n);
      } catch (e) {
        Promise.reject(e);
      }
      try {
        await this.options.onError?.(t, e, this.state.context, n);
      } catch (e) {
        Promise.reject(e);
      }
      try {
        await this.#n.config.onSettled?.(
          void 0,
          t,
          this.state.variables,
          this.state.context,
          this,
          n,
        );
      } catch (e) {
        Promise.reject(e);
      }
      try {
        await this.options.onSettled?.(void 0, t, e, this.state.context, n);
      } catch (e) {
        Promise.reject(e);
      }
      throw (this.#i({ type: `error`, error: t }), t);
    } finally {
      this.#n.runNext(this);
    }
  }
  #i(e) {
    let t = (t) => {
      switch (e.type) {
        case `failed`:
          return { ...t, failureCount: e.failureCount, failureReason: e.error };
        case `pause`:
          return { ...t, isPaused: !0 };
        case `continue`:
          return { ...t, isPaused: !1 };
        case `pending`:
          return {
            ...t,
            context: e.context,
            data: void 0,
            failureCount: 0,
            failureReason: null,
            error: null,
            isPaused: e.isPaused,
            status: `pending`,
            variables: e.variables,
            submittedAt: Date.now(),
          };
        case `success`:
          return {
            ...t,
            data: e.data,
            failureCount: 0,
            failureReason: null,
            error: null,
            status: `success`,
            isPaused: !1,
          };
        case `error`:
          return {
            ...t,
            data: void 0,
            error: e.error,
            failureCount: t.failureCount + 1,
            failureReason: e.error,
            isPaused: !1,
            status: `error`,
          };
      }
    };
    ((this.state = t(this.state)),
      Ul.batch(() => {
        (this.#t.forEach((t) => {
          t.onMutationUpdate(e);
        }),
          this.#n.notify({ mutation: this, type: `updated`, action: e }));
      }));
  }
};
function nu() {
  return {
    context: void 0,
    data: void 0,
    error: null,
    failureCount: 0,
    failureReason: null,
    isPaused: !1,
    status: `idle`,
    variables: void 0,
    submittedAt: 0,
  };
}
var ru = class extends cl {
  constructor(e = {}) {
    (super(),
      (this.config = e),
      (this.#e = new Set()),
      (this.#t = new Map()),
      (this.#n = 0));
  }
  #e;
  #t;
  #n;
  build(e, t, n) {
    let r = new tu({
      client: e,
      mutationCache: this,
      mutationId: ++this.#n,
      options: e.defaultMutationOptions(t),
      state: n,
    });
    return (this.add(r), r);
  }
  add(e) {
    this.#e.add(e);
    let t = iu(e);
    if (typeof t == `string`) {
      let n = this.#t.get(t);
      n ? n.push(e) : this.#t.set(t, [e]);
    }
    this.notify({ type: `added`, mutation: e });
  }
  remove(e) {
    if (this.#e.delete(e)) {
      let t = iu(e);
      if (typeof t == `string`) {
        let n = this.#t.get(t);
        if (n)
          if (n.length > 1) {
            let t = n.indexOf(e);
            t !== -1 && n.splice(t, 1);
          } else n[0] === e && this.#t.delete(t);
      }
    }
    this.notify({ type: `removed`, mutation: e });
  }
  canRun(e) {
    let t = iu(e);
    if (typeof t == `string`) {
      let n = this.#t.get(t)?.find((e) => e.state.status === `pending`);
      return !n || n === e;
    } else return !0;
  }
  runNext(e) {
    let t = iu(e);
    return typeof t == `string`
      ? (this.#t
          .get(t)
          ?.find((t) => t !== e && t.state.isPaused)
          ?.continue() ?? Promise.resolve())
      : Promise.resolve();
  }
  clear() {
    Ul.batch(() => {
      (this.#e.forEach((e) => {
        this.notify({ type: `removed`, mutation: e });
      }),
        this.#e.clear(),
        this.#t.clear());
    });
  }
  getAll() {
    return Array.from(this.#e);
  }
  find(e) {
    let t = { exact: !0, ...e };
    return this.getAll().find((e) => xl(t, e));
  }
  findAll(e = {}) {
    return this.getAll().filter((t) => xl(e, t));
  }
  notify(e) {
    Ul.batch(() => {
      this.listeners.forEach((t) => {
        t(e);
      });
    });
  }
  resumePausedMutations() {
    let e = this.getAll().filter((e) => e.state.isPaused);
    return Ul.batch(() => Promise.all(e.map((e) => e.continue().catch(ml))));
  }
};
function iu(e) {
  return e.options.scope?.id;
}
var au = class extends cl {
    constructor(e = {}) {
      (super(), (this.config = e), (this.#e = new Map()));
    }
    #e;
    build(e, t, n) {
      let r = t.queryKey,
        i = t.queryHash ?? Sl(r, t),
        a = this.get(i);
      return (
        a ||
          ((a = new Zl({
            client: e,
            queryKey: r,
            queryHash: i,
            options: e.defaultQueryOptions(t),
            state: n,
            defaultOptions: e.getQueryDefaults(r),
          })),
          this.add(a)),
        a
      );
    }
    add(e) {
      this.#e.has(e.queryHash) ||
        (this.#e.set(e.queryHash, e), this.notify({ type: `added`, query: e }));
    }
    remove(e) {
      let t = this.#e.get(e.queryHash);
      t &&
        (e.destroy(),
        t === e && this.#e.delete(e.queryHash),
        this.notify({ type: `removed`, query: e }));
    }
    clear() {
      Ul.batch(() => {
        this.getAll().forEach((e) => {
          this.remove(e);
        });
      });
    }
    get(e) {
      return this.#e.get(e);
    }
    getAll() {
      return [...this.#e.values()];
    }
    find(e) {
      let t = { exact: !0, ...e };
      return this.getAll().find((e) => bl(t, e));
    }
    findAll(e = {}) {
      let t = this.getAll();
      return Object.keys(e).length > 0 ? t.filter((t) => bl(e, t)) : t;
    }
    notify(e) {
      Ul.batch(() => {
        this.listeners.forEach((t) => {
          t(e);
        });
      });
    }
    onFocus() {
      Ul.batch(() => {
        this.getAll().forEach((e) => {
          e.onFocus();
        });
      });
    }
    onOnline() {
      Ul.batch(() => {
        this.getAll().forEach((e) => {
          e.onOnline();
        });
      });
    }
  },
  ou = class {
    #e;
    #t;
    #n;
    #r;
    #i;
    #a;
    #o;
    #s;
    constructor(e = {}) {
      ((this.#e = e.queryCache || new au()),
        (this.#t = e.mutationCache || new ru()),
        (this.#n = e.defaultOptions || {}),
        (this.#r = new Map()),
        (this.#i = new Map()),
        (this.#a = 0));
    }
    mount() {
      (this.#a++,
        this.#a === 1 &&
          ((this.#o = ll.subscribe(async (e) => {
            e && (await this.resumePausedMutations(), this.#e.onFocus());
          })),
          (this.#s = Wl.subscribe(async (e) => {
            e && (await this.resumePausedMutations(), this.#e.onOnline());
          }))));
    }
    unmount() {
      (this.#a--,
        this.#a === 0 &&
          (this.#o?.(), (this.#o = void 0), this.#s?.(), (this.#s = void 0)));
    }
    isFetching(e) {
      return this.#e.findAll({ ...e, fetchStatus: `fetching` }).length;
    }
    isMutating(e) {
      return this.#t.findAll({ ...e, status: `pending` }).length;
    }
    getQueryData(e) {
      let t = this.defaultQueryOptions({ queryKey: e });
      return this.#e.get(t.queryHash)?.state.data;
    }
    ensureQueryData(e) {
      let t = this.defaultQueryOptions(e),
        n = this.#e.build(this, t),
        r = n.state.data;
      return r === void 0
        ? this.fetchQuery(e)
        : (e.revalidateIfStale &&
            n.isStaleByTime(vl(t.staleTime, n)) &&
            this.prefetchQuery(t),
          Promise.resolve(r));
    }
    getQueriesData(e) {
      return this.#e.findAll(e).map(({ queryKey: e, state: t }) => [e, t.data]);
    }
    setQueryData(e, t, n) {
      let r = this.defaultQueryOptions({ queryKey: e }),
        i = this.#e.get(r.queryHash)?.state.data,
        a = hl(t, i);
      if (a !== void 0)
        return this.#e.build(this, r).setData(a, { ...n, manual: !0 });
    }
    setQueriesData(e, t, n) {
      return Ul.batch(() =>
        this.#e
          .findAll(e)
          .map(({ queryKey: e }) => [e, this.setQueryData(e, t, n)]),
      );
    }
    getQueryState(e) {
      let t = this.defaultQueryOptions({ queryKey: e });
      return this.#e.get(t.queryHash)?.state;
    }
    removeQueries(e) {
      let t = this.#e;
      Ul.batch(() => {
        t.findAll(e).forEach((e) => {
          t.remove(e);
        });
      });
    }
    resetQueries(e, t) {
      let n = this.#e;
      return Ul.batch(
        () => (
          n.findAll(e).forEach((e) => {
            e.reset();
          }),
          this.refetchQueries({ type: `active`, ...e }, t)
        ),
      );
    }
    cancelQueries(e, t = {}) {
      let n = { revert: !0, ...t },
        r = Ul.batch(() => this.#e.findAll(e).map((e) => e.cancel(n)));
      return Promise.all(r).then(ml).catch(ml);
    }
    invalidateQueries(e, t = {}) {
      return Ul.batch(
        () => (
          this.#e.findAll(e).forEach((e) => {
            e.invalidate();
          }),
          e?.refetchType === `none`
            ? Promise.resolve()
            : this.refetchQueries(
                { ...e, type: e?.refetchType ?? e?.type ?? `active` },
                t,
              )
        ),
      );
    }
    refetchQueries(e, t = {}) {
      let n = { ...t, cancelRefetch: t.cancelRefetch ?? !0 },
        r = Ul.batch(() =>
          this.#e
            .findAll(e)
            .filter((e) => !e.isDisabled() && !e.isStatic())
            .map((e) => {
              let t = e.fetch(void 0, n);
              return (
                n.throwOnError || (t = t.catch(ml)),
                e.state.fetchStatus === `paused` ? Promise.resolve() : t
              );
            }),
        );
      return Promise.all(r).then(ml);
    }
    fetchQuery(e) {
      let t = this.defaultQueryOptions(e);
      t.retry === void 0 && (t.retry = !1);
      let n = this.#e.build(this, t);
      return n.isStaleByTime(vl(t.staleTime, n))
        ? n.fetch(t)
        : Promise.resolve(n.state.data);
    }
    prefetchQuery(e) {
      return this.fetchQuery(e).then(ml).catch(ml);
    }
    fetchInfiniteQuery(e) {
      return ((e._type = `infinite`), this.fetchQuery(e));
    }
    prefetchInfiniteQuery(e) {
      return this.fetchInfiniteQuery(e).then(ml).catch(ml);
    }
    ensureInfiniteQueryData(e) {
      return ((e._type = `infinite`), this.ensureQueryData(e));
    }
    resumePausedMutations() {
      return Wl.isOnline()
        ? this.#t.resumePausedMutations()
        : Promise.resolve();
    }
    getQueryCache() {
      return this.#e;
    }
    getMutationCache() {
      return this.#t;
    }
    getDefaultOptions() {
      return this.#n;
    }
    setDefaultOptions(e) {
      this.#n = e;
    }
    setQueryDefaults(e, t) {
      this.#r.set(Cl(e), { queryKey: e, defaultOptions: t });
    }
    getQueryDefaults(e) {
      let t = [...this.#r.values()],
        n = {};
      return (
        t.forEach((t) => {
          wl(e, t.queryKey) && Object.assign(n, t.defaultOptions);
        }),
        n
      );
    }
    setMutationDefaults(e, t) {
      this.#i.set(Cl(e), { mutationKey: e, defaultOptions: t });
    }
    getMutationDefaults(e) {
      let t = [...this.#i.values()],
        n = {};
      return (
        t.forEach((t) => {
          wl(e, t.mutationKey) && Object.assign(n, t.defaultOptions);
        }),
        n
      );
    }
    defaultQueryOptions(e) {
      if (e._defaulted) return e;
      let t = {
        ...this.#n.queries,
        ...this.getQueryDefaults(e.queryKey),
        ...e,
        _defaulted: !0,
      };
      return (
        (t.queryHash ||= Sl(t.queryKey, t)),
        t.refetchOnReconnect === void 0 &&
          (t.refetchOnReconnect = t.networkMode !== `always`),
        t.throwOnError === void 0 && (t.throwOnError = !!t.suspense),
        !t.networkMode && t.persister && (t.networkMode = `offlineFirst`),
        t.queryFn === Fl && (t.enabled = !1),
        t
      );
    }
    defaultMutationOptions(e) {
      return e?._defaulted
        ? e
        : {
            ...this.#n.mutations,
            ...(e?.mutationKey && this.getMutationDefaults(e.mutationKey)),
            ...e,
            _defaulted: !0,
          };
    }
    clear() {
      (this.#e.clear(), this.#t.clear());
    }
  },
  su = P.createContext(void 0),
  cu = (e) => {
    let t = P.useContext(su);
    if (e) return e;
    if (!t)
      throw Error(`No QueryClient set, use QueryClientProvider to set one`);
    return t;
  },
  lu = ({ client: e, children: t }) => (
    P.useEffect(
      () => (
        e.mount(),
        () => {
          e.unmount();
        }
      ),
      [e],
    ),
    (0, F.jsx)(su.Provider, { value: e, children: t })
  ),
  uu = `/assets/styles-Dm38Dmp9.css`;
function du(e, t = {}) {
  if (typeof window > `u`) return;
  window.__lovableEvents?.captureException?.(
    e,
    { source: `react_error_boundary`, route: window.location.pathname, ...t },
    { mechanism: `react_error_boundary`, handled: !1, severity: `error` },
  );
  let n =
    e instanceof Response
      ? `Response ${e.status}${e.url ? ` at ${e.url}` : ``}`
      : e instanceof Error
        ? e.message
        : String(e);
  window.__lovableReportRuntimeError?.({
    message: n,
    stack: e instanceof Error ? e.stack : void 0,
    filename: window.location.pathname,
  });
}
var fu = n(we(), 1);
function pu(e) {
  if (!e || typeof document > `u`) return;
  let t = document.head || document.getElementsByTagName(`head`)[0],
    n = document.createElement(`style`);
  ((n.type = `text/css`),
    t.appendChild(n),
    n.styleSheet
      ? (n.styleSheet.cssText = e)
      : n.appendChild(document.createTextNode(e)));
}
var mu = (e) => {
    switch (e) {
      case `success`:
        return _u;
      case `info`:
        return yu;
      case `warning`:
        return vu;
      case `error`:
        return bu;
      default:
        return null;
    }
  },
  hu = Array(12).fill(0),
  gu = ({ visible: e, className: t }) =>
    P.createElement(
      `div`,
      {
        className: [`sonner-loading-wrapper`, t].filter(Boolean).join(` `),
        "data-visible": e,
      },
      P.createElement(
        `div`,
        { className: `sonner-spinner` },
        hu.map((e, t) =>
          P.createElement(`div`, {
            className: `sonner-loading-bar`,
            key: `spinner-bar-${t}`,
          }),
        ),
      ),
    ),
  _u = P.createElement(
    `svg`,
    {
      xmlns: `http://www.w3.org/2000/svg`,
      viewBox: `0 0 20 20`,
      fill: `currentColor`,
      height: `20`,
      width: `20`,
    },
    P.createElement(`path`, {
      fillRule: `evenodd`,
      d: `M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z`,
      clipRule: `evenodd`,
    }),
  ),
  vu = P.createElement(
    `svg`,
    {
      xmlns: `http://www.w3.org/2000/svg`,
      viewBox: `0 0 24 24`,
      fill: `currentColor`,
      height: `20`,
      width: `20`,
    },
    P.createElement(`path`, {
      fillRule: `evenodd`,
      d: `M9.401 3.003c1.155-2 4.043-2 5.197 0l7.355 12.748c1.154 2-.29 4.5-2.599 4.5H4.645c-2.309 0-3.752-2.5-2.598-4.5L9.4 3.003zM12 8.25a.75.75 0 01.75.75v3.75a.75.75 0 01-1.5 0V9a.75.75 0 01.75-.75zm0 8.25a.75.75 0 100-1.5.75.75 0 000 1.5z`,
      clipRule: `evenodd`,
    }),
  ),
  yu = P.createElement(
    `svg`,
    {
      xmlns: `http://www.w3.org/2000/svg`,
      viewBox: `0 0 20 20`,
      fill: `currentColor`,
      height: `20`,
      width: `20`,
    },
    P.createElement(`path`, {
      fillRule: `evenodd`,
      d: `M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a.75.75 0 000 1.5h.253a.25.25 0 01.244.304l-.459 2.066A1.75 1.75 0 0010.747 15H11a.75.75 0 000-1.5h-.253a.25.25 0 01-.244-.304l.459-2.066A1.75 1.75 0 009.253 9H9z`,
      clipRule: `evenodd`,
    }),
  ),
  bu = P.createElement(
    `svg`,
    {
      xmlns: `http://www.w3.org/2000/svg`,
      viewBox: `0 0 20 20`,
      fill: `currentColor`,
      height: `20`,
      width: `20`,
    },
    P.createElement(`path`, {
      fillRule: `evenodd`,
      d: `M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-5a.75.75 0 01.75.75v4.5a.75.75 0 01-1.5 0v-4.5A.75.75 0 0110 5zm0 10a1 1 0 100-2 1 1 0 000 2z`,
      clipRule: `evenodd`,
    }),
  ),
  xu = P.createElement(
    `svg`,
    {
      xmlns: `http://www.w3.org/2000/svg`,
      width: `12`,
      height: `12`,
      viewBox: `0 0 24 24`,
      fill: `none`,
      stroke: `currentColor`,
      strokeWidth: `1.5`,
      strokeLinecap: `round`,
      strokeLinejoin: `round`,
    },
    P.createElement(`line`, { x1: `18`, y1: `6`, x2: `6`, y2: `18` }),
    P.createElement(`line`, { x1: `6`, y1: `6`, x2: `18`, y2: `18` }),
  ),
  Su = () => {
    let [e, t] = P.useState(document.hidden);
    return (
      P.useEffect(() => {
        let e = () => {
          t(document.hidden);
        };
        return (
          document.addEventListener(`visibilitychange`, e),
          () => window.removeEventListener(`visibilitychange`, e)
        );
      }, []),
      e
    );
  },
  Cu = 1,
  wu = new (class {
    constructor() {
      ((this.subscribe = (e) => (
        this.subscribers.push(e),
        () => {
          let t = this.subscribers.indexOf(e);
          this.subscribers.splice(t, 1);
        }
      )),
        (this.publish = (e) => {
          this.subscribers.forEach((t) => t(e));
        }),
        (this.addToast = (e) => {
          (this.publish(e), (this.toasts = [...this.toasts, e]));
        }),
        (this.create = (e) => {
          let { message: t, ...n } = e,
            r = typeof e?.id == `number` || e.id?.length > 0 ? e.id : Cu++,
            i = this.toasts.find((e) => e.id === r),
            a = e.dismissible === void 0 ? !0 : e.dismissible;
          return (
            this.dismissedToasts.has(r) && this.dismissedToasts.delete(r),
            i
              ? (this.toasts = this.toasts.map((n) =>
                  n.id === r
                    ? (this.publish({ ...n, ...e, id: r, title: t }),
                      { ...n, ...e, id: r, dismissible: a, title: t })
                    : n,
                ))
              : this.addToast({ title: t, ...n, dismissible: a, id: r }),
            r
          );
        }),
        (this.dismiss = (e) => (
          e
            ? (this.dismissedToasts.add(e),
              requestAnimationFrame(() =>
                this.subscribers.forEach((t) => t({ id: e, dismiss: !0 })),
              ))
            : this.toasts.forEach((e) => {
                this.subscribers.forEach((t) => t({ id: e.id, dismiss: !0 }));
              }),
          e
        )),
        (this.message = (e, t) => this.create({ ...t, message: e })),
        (this.error = (e, t) =>
          this.create({ ...t, message: e, type: `error` })),
        (this.success = (e, t) =>
          this.create({ ...t, type: `success`, message: e })),
        (this.info = (e, t) => this.create({ ...t, type: `info`, message: e })),
        (this.warning = (e, t) =>
          this.create({ ...t, type: `warning`, message: e })),
        (this.loading = (e, t) =>
          this.create({ ...t, type: `loading`, message: e })),
        (this.promise = (e, t) => {
          if (!t) return;
          let n;
          t.loading !== void 0 &&
            (n = this.create({
              ...t,
              promise: e,
              type: `loading`,
              message: t.loading,
              description:
                typeof t.description == `function` ? void 0 : t.description,
            }));
          let r = Promise.resolve(e instanceof Function ? e() : e),
            i = n !== void 0,
            a,
            o = r
              .then(async (e) => {
                if (((a = [`resolve`, e]), P.isValidElement(e)))
                  ((i = !1),
                    this.create({ id: n, type: `default`, message: e }));
                else if (Eu(e) && !e.ok) {
                  i = !1;
                  let r =
                      typeof t.error == `function`
                        ? await t.error(`HTTP error! status: ${e.status}`)
                        : t.error,
                    a =
                      typeof t.description == `function`
                        ? await t.description(`HTTP error! status: ${e.status}`)
                        : t.description,
                    o =
                      typeof r == `object` && !P.isValidElement(r)
                        ? r
                        : { message: r };
                  this.create({ id: n, type: `error`, description: a, ...o });
                } else if (e instanceof Error) {
                  i = !1;
                  let r =
                      typeof t.error == `function` ? await t.error(e) : t.error,
                    a =
                      typeof t.description == `function`
                        ? await t.description(e)
                        : t.description,
                    o =
                      typeof r == `object` && !P.isValidElement(r)
                        ? r
                        : { message: r };
                  this.create({ id: n, type: `error`, description: a, ...o });
                } else if (t.success !== void 0) {
                  i = !1;
                  let r =
                      typeof t.success == `function`
                        ? await t.success(e)
                        : t.success,
                    a =
                      typeof t.description == `function`
                        ? await t.description(e)
                        : t.description,
                    o =
                      typeof r == `object` && !P.isValidElement(r)
                        ? r
                        : { message: r };
                  this.create({ id: n, type: `success`, description: a, ...o });
                }
              })
              .catch(async (e) => {
                if (((a = [`reject`, e]), t.error !== void 0)) {
                  i = !1;
                  let r =
                      typeof t.error == `function` ? await t.error(e) : t.error,
                    a =
                      typeof t.description == `function`
                        ? await t.description(e)
                        : t.description,
                    o =
                      typeof r == `object` && !P.isValidElement(r)
                        ? r
                        : { message: r };
                  this.create({ id: n, type: `error`, description: a, ...o });
                }
              })
              .finally(() => {
                (i && (this.dismiss(n), (n = void 0)),
                  t.finally == null || t.finally.call(t));
              }),
            s = () =>
              new Promise((e, t) =>
                o.then(() => (a[0] === `reject` ? t(a[1]) : e(a[1]))).catch(t),
              );
          return typeof n != `string` && typeof n != `number`
            ? { unwrap: s }
            : Object.assign(n, { unwrap: s });
        }),
        (this.custom = (e, t) => {
          let n = t?.id || Cu++;
          return (this.create({ jsx: e(n), id: n, ...t }), n);
        }),
        (this.getActiveToasts = () =>
          this.toasts.filter((e) => !this.dismissedToasts.has(e.id))),
        (this.subscribers = []),
        (this.toasts = []),
        (this.dismissedToasts = new Set()));
    }
  })(),
  Tu = (e, t) => {
    let n = t?.id || Cu++;
    return (wu.addToast({ title: e, ...t, id: n }), n);
  },
  Eu = (e) =>
    e &&
    typeof e == `object` &&
    `ok` in e &&
    typeof e.ok == `boolean` &&
    `status` in e &&
    typeof e.status == `number`,
  Du = Object.assign(
    Tu,
    {
      success: wu.success,
      info: wu.info,
      warning: wu.warning,
      error: wu.error,
      custom: wu.custom,
      message: wu.message,
      promise: wu.promise,
      dismiss: wu.dismiss,
      loading: wu.loading,
    },
    { getHistory: () => wu.toasts, getToasts: () => wu.getActiveToasts() },
  );
pu(
  `[data-sonner-toaster][dir=ltr],html[dir=ltr]{--toast-icon-margin-start:-3px;--toast-icon-margin-end:4px;--toast-svg-margin-start:-1px;--toast-svg-margin-end:0px;--toast-button-margin-start:auto;--toast-button-margin-end:0;--toast-close-button-start:0;--toast-close-button-end:unset;--toast-close-button-transform:translate(-35%, -35%)}[data-sonner-toaster][dir=rtl],html[dir=rtl]{--toast-icon-margin-start:4px;--toast-icon-margin-end:-3px;--toast-svg-margin-start:0px;--toast-svg-margin-end:-1px;--toast-button-margin-start:0;--toast-button-margin-end:auto;--toast-close-button-start:unset;--toast-close-button-end:0;--toast-close-button-transform:translate(35%, -35%)}[data-sonner-toaster]{position:fixed;width:var(--width);font-family:ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica Neue,Arial,Noto Sans,sans-serif,Apple Color Emoji,Segoe UI Emoji,Segoe UI Symbol,Noto Color Emoji;--gray1:hsl(0, 0%, 99%);--gray2:hsl(0, 0%, 97.3%);--gray3:hsl(0, 0%, 95.1%);--gray4:hsl(0, 0%, 93%);--gray5:hsl(0, 0%, 90.9%);--gray6:hsl(0, 0%, 88.7%);--gray7:hsl(0, 0%, 85.8%);--gray8:hsl(0, 0%, 78%);--gray9:hsl(0, 0%, 56.1%);--gray10:hsl(0, 0%, 52.3%);--gray11:hsl(0, 0%, 43.5%);--gray12:hsl(0, 0%, 9%);--border-radius:8px;box-sizing:border-box;padding:0;margin:0;list-style:none;outline:0;z-index:999999999;transition:transform .4s ease}@media (hover:none) and (pointer:coarse){[data-sonner-toaster][data-lifted=true]{transform:none}}[data-sonner-toaster][data-x-position=right]{right:var(--offset-right)}[data-sonner-toaster][data-x-position=left]{left:var(--offset-left)}[data-sonner-toaster][data-x-position=center]{left:50%;transform:translateX(-50%)}[data-sonner-toaster][data-y-position=top]{top:var(--offset-top)}[data-sonner-toaster][data-y-position=bottom]{bottom:var(--offset-bottom)}[data-sonner-toast]{--y:translateY(100%);--lift-amount:calc(var(--lift) * var(--gap));z-index:var(--z-index);position:absolute;opacity:0;transform:var(--y);touch-action:none;transition:transform .4s,opacity .4s,height .4s,box-shadow .2s;box-sizing:border-box;outline:0;overflow-wrap:anywhere}[data-sonner-toast][data-styled=true]{padding:16px;background:var(--normal-bg);border:1px solid var(--normal-border);color:var(--normal-text);border-radius:var(--border-radius);box-shadow:0 4px 12px rgba(0,0,0,.1);width:var(--width);font-size:13px;display:flex;align-items:center;gap:6px}[data-sonner-toast]:focus-visible{box-shadow:0 4px 12px rgba(0,0,0,.1),0 0 0 2px rgba(0,0,0,.2)}[data-sonner-toast][data-y-position=top]{top:0;--y:translateY(-100%);--lift:1;--lift-amount:calc(1 * var(--gap))}[data-sonner-toast][data-y-position=bottom]{bottom:0;--y:translateY(100%);--lift:-1;--lift-amount:calc(var(--lift) * var(--gap))}[data-sonner-toast][data-styled=true] [data-description]{font-weight:400;line-height:1.4;color:#3f3f3f}[data-rich-colors=true][data-sonner-toast][data-styled=true] [data-description]{color:inherit}[data-sonner-toaster][data-sonner-theme=dark] [data-description]{color:#e8e8e8}[data-sonner-toast][data-styled=true] [data-title]{font-weight:500;line-height:1.5;color:inherit}[data-sonner-toast][data-styled=true] [data-icon]{display:flex;height:16px;width:16px;position:relative;justify-content:flex-start;align-items:center;flex-shrink:0;margin-left:var(--toast-icon-margin-start);margin-right:var(--toast-icon-margin-end)}[data-sonner-toast][data-promise=true] [data-icon]>svg{opacity:0;transform:scale(.8);transform-origin:center;animation:sonner-fade-in .3s ease forwards}[data-sonner-toast][data-styled=true] [data-icon]>*{flex-shrink:0}[data-sonner-toast][data-styled=true] [data-icon] svg{margin-left:var(--toast-svg-margin-start);margin-right:var(--toast-svg-margin-end)}[data-sonner-toast][data-styled=true] [data-content]{display:flex;flex-direction:column;gap:2px}[data-sonner-toast][data-styled=true] [data-button]{border-radius:4px;padding-left:8px;padding-right:8px;height:24px;font-size:12px;color:var(--normal-bg);background:var(--normal-text);margin-left:var(--toast-button-margin-start);margin-right:var(--toast-button-margin-end);border:none;font-weight:500;cursor:pointer;outline:0;display:flex;align-items:center;flex-shrink:0;transition:opacity .4s,box-shadow .2s}[data-sonner-toast][data-styled=true] [data-button]:focus-visible{box-shadow:0 0 0 2px rgba(0,0,0,.4)}[data-sonner-toast][data-styled=true] [data-button]:first-of-type{margin-left:var(--toast-button-margin-start);margin-right:var(--toast-button-margin-end)}[data-sonner-toast][data-styled=true] [data-cancel]{color:var(--normal-text);background:rgba(0,0,0,.08)}[data-sonner-toaster][data-sonner-theme=dark] [data-sonner-toast][data-styled=true] [data-cancel]{background:rgba(255,255,255,.3)}[data-sonner-toast][data-styled=true] [data-close-button]{position:absolute;left:var(--toast-close-button-start);right:var(--toast-close-button-end);top:0;height:20px;width:20px;display:flex;justify-content:center;align-items:center;padding:0;color:var(--gray12);background:var(--normal-bg);border:1px solid var(--gray4);transform:var(--toast-close-button-transform);border-radius:50%;cursor:pointer;z-index:1;transition:opacity .1s,background .2s,border-color .2s}[data-sonner-toast][data-styled=true] [data-close-button]:focus-visible{box-shadow:0 4px 12px rgba(0,0,0,.1),0 0 0 2px rgba(0,0,0,.2)}[data-sonner-toast][data-styled=true] [data-disabled=true]{cursor:not-allowed}[data-sonner-toast][data-styled=true]:hover [data-close-button]:hover{background:var(--gray2);border-color:var(--gray5)}[data-sonner-toast][data-swiping=true]::before{content:'';position:absolute;left:-100%;right:-100%;height:100%;z-index:-1}[data-sonner-toast][data-y-position=top][data-swiping=true]::before{bottom:50%;transform:scaleY(3) translateY(50%)}[data-sonner-toast][data-y-position=bottom][data-swiping=true]::before{top:50%;transform:scaleY(3) translateY(-50%)}[data-sonner-toast][data-swiping=false][data-removed=true]::before{content:'';position:absolute;inset:0;transform:scaleY(2)}[data-sonner-toast][data-expanded=true]::after{content:'';position:absolute;left:0;height:calc(var(--gap) + 1px);bottom:100%;width:100%}[data-sonner-toast][data-mounted=true]{--y:translateY(0);opacity:1}[data-sonner-toast][data-expanded=false][data-front=false]{--scale:var(--toasts-before) * 0.05 + 1;--y:translateY(calc(var(--lift-amount) * var(--toasts-before))) scale(calc(-1 * var(--scale)));height:var(--front-toast-height)}[data-sonner-toast]>*{transition:opacity .4s}[data-sonner-toast][data-x-position=right]{right:0}[data-sonner-toast][data-x-position=left]{left:0}[data-sonner-toast][data-expanded=false][data-front=false][data-styled=true]>*{opacity:0}[data-sonner-toast][data-visible=false]{opacity:0;pointer-events:none}[data-sonner-toast][data-mounted=true][data-expanded=true]{--y:translateY(calc(var(--lift) * var(--offset)));height:var(--initial-height)}[data-sonner-toast][data-removed=true][data-front=true][data-swipe-out=false]{--y:translateY(calc(var(--lift) * -100%));opacity:0}[data-sonner-toast][data-removed=true][data-front=false][data-swipe-out=false][data-expanded=true]{--y:translateY(calc(var(--lift) * var(--offset) + var(--lift) * -100%));opacity:0}[data-sonner-toast][data-removed=true][data-front=false][data-swipe-out=false][data-expanded=false]{--y:translateY(40%);opacity:0;transition:transform .5s,opacity .2s}[data-sonner-toast][data-removed=true][data-front=false]::before{height:calc(var(--initial-height) + 20%)}[data-sonner-toast][data-swiping=true]{transform:var(--y) translateY(var(--swipe-amount-y,0)) translateX(var(--swipe-amount-x,0));transition:none}[data-sonner-toast][data-swiped=true]{user-select:none}[data-sonner-toast][data-swipe-out=true][data-y-position=bottom],[data-sonner-toast][data-swipe-out=true][data-y-position=top]{animation-duration:.2s;animation-timing-function:ease-out;animation-fill-mode:forwards}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=left]{animation-name:swipe-out-left}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=right]{animation-name:swipe-out-right}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=up]{animation-name:swipe-out-up}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=down]{animation-name:swipe-out-down}@keyframes swipe-out-left{from{transform:var(--y) translateX(var(--swipe-amount-x));opacity:1}to{transform:var(--y) translateX(calc(var(--swipe-amount-x) - 100%));opacity:0}}@keyframes swipe-out-right{from{transform:var(--y) translateX(var(--swipe-amount-x));opacity:1}to{transform:var(--y) translateX(calc(var(--swipe-amount-x) + 100%));opacity:0}}@keyframes swipe-out-up{from{transform:var(--y) translateY(var(--swipe-amount-y));opacity:1}to{transform:var(--y) translateY(calc(var(--swipe-amount-y) - 100%));opacity:0}}@keyframes swipe-out-down{from{transform:var(--y) translateY(var(--swipe-amount-y));opacity:1}to{transform:var(--y) translateY(calc(var(--swipe-amount-y) + 100%));opacity:0}}@media (max-width:600px){[data-sonner-toaster]{position:fixed;right:var(--mobile-offset-right);left:var(--mobile-offset-left);width:100%}[data-sonner-toaster][dir=rtl]{left:calc(var(--mobile-offset-left) * -1)}[data-sonner-toaster] [data-sonner-toast]{left:0;right:0;width:calc(100% - var(--mobile-offset-left) * 2)}[data-sonner-toaster][data-x-position=left]{left:var(--mobile-offset-left)}[data-sonner-toaster][data-y-position=bottom]{bottom:var(--mobile-offset-bottom)}[data-sonner-toaster][data-y-position=top]{top:var(--mobile-offset-top)}[data-sonner-toaster][data-x-position=center]{left:var(--mobile-offset-left);right:var(--mobile-offset-right);transform:none}}[data-sonner-toaster][data-sonner-theme=light]{--normal-bg:#fff;--normal-border:var(--gray4);--normal-text:var(--gray12);--success-bg:hsl(143, 85%, 96%);--success-border:hsl(145, 92%, 87%);--success-text:hsl(140, 100%, 27%);--info-bg:hsl(208, 100%, 97%);--info-border:hsl(221, 91%, 93%);--info-text:hsl(210, 92%, 45%);--warning-bg:hsl(49, 100%, 97%);--warning-border:hsl(49, 91%, 84%);--warning-text:hsl(31, 92%, 45%);--error-bg:hsl(359, 100%, 97%);--error-border:hsl(359, 100%, 94%);--error-text:hsl(360, 100%, 45%)}[data-sonner-toaster][data-sonner-theme=light] [data-sonner-toast][data-invert=true]{--normal-bg:#000;--normal-border:hsl(0, 0%, 20%);--normal-text:var(--gray1)}[data-sonner-toaster][data-sonner-theme=dark] [data-sonner-toast][data-invert=true]{--normal-bg:#fff;--normal-border:var(--gray3);--normal-text:var(--gray12)}[data-sonner-toaster][data-sonner-theme=dark]{--normal-bg:#000;--normal-bg-hover:hsl(0, 0%, 12%);--normal-border:hsl(0, 0%, 20%);--normal-border-hover:hsl(0, 0%, 25%);--normal-text:var(--gray1);--success-bg:hsl(150, 100%, 6%);--success-border:hsl(147, 100%, 12%);--success-text:hsl(150, 86%, 65%);--info-bg:hsl(215, 100%, 6%);--info-border:hsl(223, 43%, 17%);--info-text:hsl(216, 87%, 65%);--warning-bg:hsl(64, 100%, 6%);--warning-border:hsl(60, 100%, 9%);--warning-text:hsl(46, 87%, 65%);--error-bg:hsl(358, 76%, 10%);--error-border:hsl(357, 89%, 16%);--error-text:hsl(358, 100%, 81%)}[data-sonner-toaster][data-sonner-theme=dark] [data-sonner-toast] [data-close-button]{background:var(--normal-bg);border-color:var(--normal-border);color:var(--normal-text)}[data-sonner-toaster][data-sonner-theme=dark] [data-sonner-toast] [data-close-button]:hover{background:var(--normal-bg-hover);border-color:var(--normal-border-hover)}[data-rich-colors=true][data-sonner-toast][data-type=success]{background:var(--success-bg);border-color:var(--success-border);color:var(--success-text)}[data-rich-colors=true][data-sonner-toast][data-type=success] [data-close-button]{background:var(--success-bg);border-color:var(--success-border);color:var(--success-text)}[data-rich-colors=true][data-sonner-toast][data-type=info]{background:var(--info-bg);border-color:var(--info-border);color:var(--info-text)}[data-rich-colors=true][data-sonner-toast][data-type=info] [data-close-button]{background:var(--info-bg);border-color:var(--info-border);color:var(--info-text)}[data-rich-colors=true][data-sonner-toast][data-type=warning]{background:var(--warning-bg);border-color:var(--warning-border);color:var(--warning-text)}[data-rich-colors=true][data-sonner-toast][data-type=warning] [data-close-button]{background:var(--warning-bg);border-color:var(--warning-border);color:var(--warning-text)}[data-rich-colors=true][data-sonner-toast][data-type=error]{background:var(--error-bg);border-color:var(--error-border);color:var(--error-text)}[data-rich-colors=true][data-sonner-toast][data-type=error] [data-close-button]{background:var(--error-bg);border-color:var(--error-border);color:var(--error-text)}.sonner-loading-wrapper{--size:16px;height:var(--size);width:var(--size);position:absolute;inset:0;z-index:10}.sonner-loading-wrapper[data-visible=false]{transform-origin:center;animation:sonner-fade-out .2s ease forwards}.sonner-spinner{position:relative;top:50%;left:50%;height:var(--size);width:var(--size)}.sonner-loading-bar{animation:sonner-spin 1.2s linear infinite;background:var(--gray11);border-radius:6px;height:8%;left:-10%;position:absolute;top:-3.9%;width:24%}.sonner-loading-bar:first-child{animation-delay:-1.2s;transform:rotate(.0001deg) translate(146%)}.sonner-loading-bar:nth-child(2){animation-delay:-1.1s;transform:rotate(30deg) translate(146%)}.sonner-loading-bar:nth-child(3){animation-delay:-1s;transform:rotate(60deg) translate(146%)}.sonner-loading-bar:nth-child(4){animation-delay:-.9s;transform:rotate(90deg) translate(146%)}.sonner-loading-bar:nth-child(5){animation-delay:-.8s;transform:rotate(120deg) translate(146%)}.sonner-loading-bar:nth-child(6){animation-delay:-.7s;transform:rotate(150deg) translate(146%)}.sonner-loading-bar:nth-child(7){animation-delay:-.6s;transform:rotate(180deg) translate(146%)}.sonner-loading-bar:nth-child(8){animation-delay:-.5s;transform:rotate(210deg) translate(146%)}.sonner-loading-bar:nth-child(9){animation-delay:-.4s;transform:rotate(240deg) translate(146%)}.sonner-loading-bar:nth-child(10){animation-delay:-.3s;transform:rotate(270deg) translate(146%)}.sonner-loading-bar:nth-child(11){animation-delay:-.2s;transform:rotate(300deg) translate(146%)}.sonner-loading-bar:nth-child(12){animation-delay:-.1s;transform:rotate(330deg) translate(146%)}@keyframes sonner-fade-in{0%{opacity:0;transform:scale(.8)}100%{opacity:1;transform:scale(1)}}@keyframes sonner-fade-out{0%{opacity:1;transform:scale(1)}100%{opacity:0;transform:scale(.8)}}@keyframes sonner-spin{0%{opacity:1}100%{opacity:.15}}@media (prefers-reduced-motion){.sonner-loading-bar,[data-sonner-toast],[data-sonner-toast]>*{transition:none!important;animation:none!important}}.sonner-loader{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);transform-origin:center;transition:opacity .2s,transform .2s}.sonner-loader[data-visible=false]{opacity:0;transform:scale(.8) translate(-50%,-50%)}`,
);
function Ou(e) {
  return e.label !== void 0;
}
var ku = 3,
  Au = `24px`,
  ju = `16px`,
  Mu = 4e3,
  Nu = 356,
  Pu = 14,
  Fu = 45,
  Iu = 200;
function Lu(...e) {
  return e.filter(Boolean).join(` `);
}
function Ru(e) {
  let [t, n] = e.split(`-`),
    r = [];
  return (t && r.push(t), n && r.push(n), r);
}
var zu = (e) => {
  let {
      invert: t,
      toast: n,
      unstyled: r,
      interacting: i,
      setHeights: a,
      visibleToasts: o,
      heights: s,
      index: c,
      toasts: l,
      expanded: u,
      removeToast: d,
      defaultRichColors: f,
      closeButton: p,
      style: m,
      cancelButtonStyle: h,
      actionButtonStyle: g,
      className: _ = ``,
      descriptionClassName: v = ``,
      duration: y,
      position: b,
      gap: x,
      expandByDefault: S,
      classNames: C,
      icons: ee,
      closeButtonAriaLabel: te = `Close toast`,
    } = e,
    [w, ne] = P.useState(null),
    [re, ie] = P.useState(null),
    [ae, oe] = P.useState(!1),
    [se, ce] = P.useState(!1),
    [T, E] = P.useState(!1),
    [le, ue] = P.useState(!1),
    [de, fe] = P.useState(!1),
    [pe, D] = P.useState(0),
    [me, he] = P.useState(0),
    ge = P.useRef(n.duration || y || Mu),
    _e = P.useRef(null),
    ve = P.useRef(null),
    ye = c === 0,
    be = c + 1 <= o,
    xe = n.type,
    Se = n.dismissible !== !1,
    Ce = n.className || ``,
    we = n.descriptionClassName || ``,
    Te = P.useMemo(
      () => s.findIndex((e) => e.toastId === n.id) || 0,
      [s, n.id],
    ),
    Ee = P.useMemo(() => n.closeButton ?? p, [n.closeButton, p]),
    De = P.useMemo(() => n.duration || y || Mu, [n.duration, y]),
    Oe = P.useRef(0),
    ke = P.useRef(0),
    Ae = P.useRef(0),
    je = P.useRef(null),
    [Me, Ne] = b.split(`-`),
    Pe = P.useMemo(
      () => s.reduce((e, t, n) => (n >= Te ? e : e + t.height), 0),
      [s, Te],
    ),
    Fe = Su(),
    Ie = n.invert || t,
    Le = xe === `loading`;
  ((ke.current = P.useMemo(() => Te * x + Pe, [Te, Pe])),
    P.useEffect(() => {
      ge.current = De;
    }, [De]),
    P.useEffect(() => {
      oe(!0);
    }, []),
    P.useEffect(() => {
      let e = ve.current;
      if (e) {
        let t = e.getBoundingClientRect().height;
        return (
          he(t),
          a((e) => [{ toastId: n.id, height: t, position: n.position }, ...e]),
          () => a((e) => e.filter((e) => e.toastId !== n.id))
        );
      }
    }, [a, n.id]),
    P.useLayoutEffect(() => {
      if (!ae) return;
      let e = ve.current,
        t = e.style.height;
      e.style.height = `auto`;
      let r = e.getBoundingClientRect().height;
      ((e.style.height = t),
        he(r),
        a((e) =>
          e.find((e) => e.toastId === n.id)
            ? e.map((e) => (e.toastId === n.id ? { ...e, height: r } : e))
            : [{ toastId: n.id, height: r, position: n.position }, ...e],
        ));
    }, [ae, n.title, n.description, a, n.id, n.jsx, n.action, n.cancel]));
  let Re = P.useCallback(() => {
    (ce(!0),
      D(ke.current),
      a((e) => e.filter((e) => e.toastId !== n.id)),
      setTimeout(() => {
        d(n);
      }, Iu));
  }, [n, d, a, ke]);
  (P.useEffect(() => {
    if (
      (n.promise && xe === `loading`) ||
      n.duration === 1 / 0 ||
      n.type === `loading`
    )
      return;
    let e;
    return (
      u || i || Fe
        ? (() => {
            if (Ae.current < Oe.current) {
              let e = new Date().getTime() - Oe.current;
              ge.current -= e;
            }
            Ae.current = new Date().getTime();
          })()
        : ge.current !== 1 / 0 &&
          ((Oe.current = new Date().getTime()),
          (e = setTimeout(() => {
            (n.onAutoClose == null || n.onAutoClose.call(n, n), Re());
          }, ge.current))),
      () => clearTimeout(e)
    );
  }, [u, i, n, xe, Fe, Re]),
    P.useEffect(() => {
      n.delete && (Re(), n.onDismiss == null || n.onDismiss.call(n, n));
    }, [Re, n.delete]));
  function ze() {
    return ee?.loading
      ? P.createElement(
          `div`,
          {
            className: Lu(C?.loader, n?.classNames?.loader, `sonner-loader`),
            "data-visible": xe === `loading`,
          },
          ee.loading,
        )
      : P.createElement(gu, {
          className: Lu(C?.loader, n?.classNames?.loader),
          visible: xe === `loading`,
        });
  }
  let Be = n.icon || ee?.[xe] || mu(xe);
  return P.createElement(
    `li`,
    {
      tabIndex: 0,
      ref: ve,
      className: Lu(
        _,
        Ce,
        C?.toast,
        n?.classNames?.toast,
        C?.default,
        C?.[xe],
        n?.classNames?.[xe],
      ),
      "data-sonner-toast": ``,
      "data-rich-colors": n.richColors ?? f,
      "data-styled": !(n.jsx || n.unstyled || r),
      "data-mounted": ae,
      "data-promise": !!n.promise,
      "data-swiped": de,
      "data-removed": se,
      "data-visible": be,
      "data-y-position": Me,
      "data-x-position": Ne,
      "data-index": c,
      "data-front": ye,
      "data-swiping": T,
      "data-dismissible": Se,
      "data-type": xe,
      "data-invert": Ie,
      "data-swipe-out": le,
      "data-swipe-direction": re,
      "data-expanded": !!(u || (S && ae)),
      "data-testid": n.testId,
      style: {
        "--index": c,
        "--toasts-before": c,
        "--z-index": l.length - c,
        "--offset": `${se ? pe : ke.current}px`,
        "--initial-height": S ? `auto` : `${me}px`,
        ...m,
        ...n.style,
      },
      onDragEnd: () => {
        (E(!1), ne(null), (je.current = null));
      },
      onPointerDown: (e) => {
        e.button !== 2 &&
          (Le ||
            !Se ||
            ((_e.current = new Date()),
            D(ke.current),
            e.target.setPointerCapture(e.pointerId),
            e.target.tagName !== `BUTTON` &&
              (E(!0), (je.current = { x: e.clientX, y: e.clientY }))));
      },
      onPointerUp: () => {
        if (le || !Se) return;
        je.current = null;
        let e = Number(
            ve.current?.style
              .getPropertyValue(`--swipe-amount-x`)
              .replace(`px`, ``) || 0,
          ),
          t = Number(
            ve.current?.style
              .getPropertyValue(`--swipe-amount-y`)
              .replace(`px`, ``) || 0,
          ),
          r = new Date().getTime() - _e.current?.getTime(),
          i = w === `x` ? e : t,
          a = Math.abs(i) / r;
        if (Math.abs(i) >= Fu || a > 0.11) {
          (D(ke.current),
            n.onDismiss == null || n.onDismiss.call(n, n),
            ie(w === `x` ? (e > 0 ? `right` : `left`) : t > 0 ? `down` : `up`),
            Re(),
            ue(!0));
          return;
        } else {
          var o, s;
          ((o = ve.current) == null ||
            o.style.setProperty(`--swipe-amount-x`, `0px`),
            (s = ve.current) == null ||
              s.style.setProperty(`--swipe-amount-y`, `0px`));
        }
        (fe(!1), E(!1), ne(null));
      },
      onPointerMove: (t) => {
        var n, r;
        if (!je.current || !Se || window.getSelection()?.toString().length > 0)
          return;
        let i = t.clientY - je.current.y,
          a = t.clientX - je.current.x,
          o = e.swipeDirections ?? Ru(b);
        !w &&
          (Math.abs(a) > 1 || Math.abs(i) > 1) &&
          ne(Math.abs(a) > Math.abs(i) ? `x` : `y`);
        let s = { x: 0, y: 0 },
          c = (e) => 1 / (1.5 + Math.abs(e) / 20);
        if (w === `y`) {
          if (o.includes(`top`) || o.includes(`bottom`))
            if ((o.includes(`top`) && i < 0) || (o.includes(`bottom`) && i > 0))
              s.y = i;
            else {
              let e = i * c(i);
              s.y = Math.abs(e) < Math.abs(i) ? e : i;
            }
        } else if (w === `x` && (o.includes(`left`) || o.includes(`right`)))
          if ((o.includes(`left`) && a < 0) || (o.includes(`right`) && a > 0))
            s.x = a;
          else {
            let e = a * c(a);
            s.x = Math.abs(e) < Math.abs(a) ? e : a;
          }
        ((Math.abs(s.x) > 0 || Math.abs(s.y) > 0) && fe(!0),
          (n = ve.current) == null ||
            n.style.setProperty(`--swipe-amount-x`, `${s.x}px`),
          (r = ve.current) == null ||
            r.style.setProperty(`--swipe-amount-y`, `${s.y}px`));
      },
    },
    Ee && !n.jsx && xe !== `loading`
      ? P.createElement(
          `button`,
          {
            "aria-label": te,
            "data-disabled": Le,
            "data-close-button": !0,
            onClick:
              Le || !Se
                ? () => {}
                : () => {
                    (Re(), n.onDismiss == null || n.onDismiss.call(n, n));
                  },
            className: Lu(C?.closeButton, n?.classNames?.closeButton),
          },
          ee?.close ?? xu,
        )
      : null,
    (xe || n.icon || n.promise) &&
      n.icon !== null &&
      (ee?.[xe] !== null || n.icon)
      ? P.createElement(
          `div`,
          { "data-icon": ``, className: Lu(C?.icon, n?.classNames?.icon) },
          n.promise || (n.type === `loading` && !n.icon)
            ? n.icon || ze()
            : null,
          n.type === `loading` ? null : Be,
        )
      : null,
    P.createElement(
      `div`,
      { "data-content": ``, className: Lu(C?.content, n?.classNames?.content) },
      P.createElement(
        `div`,
        { "data-title": ``, className: Lu(C?.title, n?.classNames?.title) },
        n.jsx ? n.jsx : typeof n.title == `function` ? n.title() : n.title,
      ),
      n.description
        ? P.createElement(
            `div`,
            {
              "data-description": ``,
              className: Lu(v, we, C?.description, n?.classNames?.description),
            },
            typeof n.description == `function`
              ? n.description()
              : n.description,
          )
        : null,
    ),
    P.isValidElement(n.cancel)
      ? n.cancel
      : n.cancel && Ou(n.cancel)
        ? P.createElement(
            `button`,
            {
              "data-button": !0,
              "data-cancel": !0,
              style: n.cancelButtonStyle || h,
              onClick: (e) => {
                Ou(n.cancel) &&
                  Se &&
                  (n.cancel.onClick == null ||
                    n.cancel.onClick.call(n.cancel, e),
                  Re());
              },
              className: Lu(C?.cancelButton, n?.classNames?.cancelButton),
            },
            n.cancel.label,
          )
        : null,
    P.isValidElement(n.action)
      ? n.action
      : n.action && Ou(n.action)
        ? P.createElement(
            `button`,
            {
              "data-button": !0,
              "data-action": !0,
              style: n.actionButtonStyle || g,
              onClick: (e) => {
                Ou(n.action) &&
                  (n.action.onClick == null ||
                    n.action.onClick.call(n.action, e),
                  !e.defaultPrevented && Re());
              },
              className: Lu(C?.actionButton, n?.classNames?.actionButton),
            },
            n.action.label,
          )
        : null,
  );
};
function Bu() {
  if (typeof window > `u` || typeof document > `u`) return `ltr`;
  let e = document.documentElement.getAttribute(`dir`);
  return e === `auto` || !e
    ? window.getComputedStyle(document.documentElement).direction
    : e;
}
function Vu(e, t) {
  let n = {};
  return (
    [e, t].forEach((e, t) => {
      let r = t === 1,
        i = r ? `--mobile-offset` : `--offset`,
        a = r ? ju : Au;
      function o(e) {
        [`top`, `right`, `bottom`, `left`].forEach((t) => {
          n[`${i}-${t}`] = typeof e == `number` ? `${e}px` : e;
        });
      }
      typeof e == `number` || typeof e == `string`
        ? o(e)
        : typeof e == `object`
          ? [`top`, `right`, `bottom`, `left`].forEach((t) => {
              e[t] === void 0
                ? (n[`${i}-${t}`] = a)
                : (n[`${i}-${t}`] =
                    typeof e[t] == `number` ? `${e[t]}px` : e[t]);
            })
          : o(a);
    }),
    n
  );
}
var Hu = P.forwardRef(function (e, t) {
    let {
        id: n,
        invert: r,
        position: i = `bottom-right`,
        hotkey: a = [`altKey`, `KeyT`],
        expand: o,
        closeButton: s,
        className: c,
        offset: l,
        mobileOffset: u,
        theme: d = `light`,
        richColors: f,
        duration: p,
        style: m,
        visibleToasts: h = ku,
        toastOptions: g,
        dir: _ = Bu(),
        gap: v = Pu,
        icons: y,
        containerAriaLabel: b = `Notifications`,
      } = e,
      [x, S] = P.useState([]),
      C = P.useMemo(
        () =>
          n
            ? x.filter((e) => e.toasterId === n)
            : x.filter((e) => !e.toasterId),
        [x, n],
      ),
      ee = P.useMemo(
        () =>
          Array.from(
            new Set(
              [i].concat(C.filter((e) => e.position).map((e) => e.position)),
            ),
          ),
        [C, i],
      ),
      [te, w] = P.useState([]),
      [ne, re] = P.useState(!1),
      [ie, ae] = P.useState(!1),
      [oe, se] = P.useState(
        d === `system`
          ? typeof window < `u` &&
            window.matchMedia &&
            window.matchMedia(`(prefers-color-scheme: dark)`).matches
            ? `dark`
            : `light`
          : d,
      ),
      ce = P.useRef(null),
      T = a.join(`+`).replace(/Key/g, ``).replace(/Digit/g, ``),
      E = P.useRef(null),
      le = P.useRef(!1),
      ue = P.useCallback((e) => {
        S(
          (t) => (
            t.find((t) => t.id === e.id)?.delete || wu.dismiss(e.id),
            t.filter(({ id: t }) => t !== e.id)
          ),
        );
      }, []);
    return (
      P.useEffect(
        () =>
          wu.subscribe((e) => {
            if (e.dismiss) {
              requestAnimationFrame(() => {
                S((t) =>
                  t.map((t) => (t.id === e.id ? { ...t, delete: !0 } : t)),
                );
              });
              return;
            }
            setTimeout(() => {
              fu.flushSync(() => {
                S((t) => {
                  let n = t.findIndex((t) => t.id === e.id);
                  return n === -1
                    ? [e, ...t]
                    : [...t.slice(0, n), { ...t[n], ...e }, ...t.slice(n + 1)];
                });
              });
            });
          }),
        [x],
      ),
      P.useEffect(() => {
        if (d !== `system`) {
          se(d);
          return;
        }
        if (
          (d === `system` &&
            (window.matchMedia &&
            window.matchMedia(`(prefers-color-scheme: dark)`).matches
              ? se(`dark`)
              : se(`light`)),
          typeof window > `u`)
        )
          return;
        let e = window.matchMedia(`(prefers-color-scheme: dark)`);
        try {
          e.addEventListener(`change`, ({ matches: e }) => {
            se(e ? `dark` : `light`);
          });
        } catch {
          e.addListener(({ matches: e }) => {
            try {
              se(e ? `dark` : `light`);
            } catch (e) {
              console.error(e);
            }
          });
        }
      }, [d]),
      P.useEffect(() => {
        x.length <= 1 && re(!1);
      }, [x]),
      P.useEffect(() => {
        let e = (e) => {
          if (a.every((t) => e[t] || e.code === t)) {
            var t;
            (re(!0), (t = ce.current) == null || t.focus());
          }
          e.code === `Escape` &&
            (document.activeElement === ce.current ||
              ce.current?.contains(document.activeElement)) &&
            re(!1);
        };
        return (
          document.addEventListener(`keydown`, e),
          () => document.removeEventListener(`keydown`, e)
        );
      }, [a]),
      P.useEffect(() => {
        if (ce.current)
          return () => {
            E.current &&
              (E.current.focus({ preventScroll: !0 }),
              (E.current = null),
              (le.current = !1));
          };
      }, [ce.current]),
      P.createElement(
        `section`,
        {
          ref: t,
          "aria-label": `${b} ${T}`,
          tabIndex: -1,
          "aria-live": `polite`,
          "aria-relevant": `additions text`,
          "aria-atomic": `false`,
          suppressHydrationWarning: !0,
        },
        ee.map((t, n) => {
          let [i, a] = t.split(`-`);
          return C.length
            ? P.createElement(
                `ol`,
                {
                  key: t,
                  dir: _ === `auto` ? Bu() : _,
                  tabIndex: -1,
                  ref: ce,
                  className: c,
                  "data-sonner-toaster": !0,
                  "data-sonner-theme": oe,
                  "data-y-position": i,
                  "data-x-position": a,
                  style: {
                    "--front-toast-height": `${te[0]?.height || 0}px`,
                    "--width": `${Nu}px`,
                    "--gap": `${v}px`,
                    ...m,
                    ...Vu(l, u),
                  },
                  onBlur: (e) => {
                    le.current &&
                      !e.currentTarget.contains(e.relatedTarget) &&
                      ((le.current = !1),
                      (E.current &&=
                        (E.current.focus({ preventScroll: !0 }), null)));
                  },
                  onFocus: (e) => {
                    (e.target instanceof HTMLElement &&
                      e.target.dataset.dismissible === `false`) ||
                      le.current ||
                      ((le.current = !0), (E.current = e.relatedTarget));
                  },
                  onMouseEnter: () => re(!0),
                  onMouseMove: () => re(!0),
                  onMouseLeave: () => {
                    ie || re(!1);
                  },
                  onDragEnd: () => re(!1),
                  onPointerDown: (e) => {
                    (e.target instanceof HTMLElement &&
                      e.target.dataset.dismissible === `false`) ||
                      ae(!0);
                  },
                  onPointerUp: () => ae(!1),
                },
                C.filter(
                  (e) => (!e.position && n === 0) || e.position === t,
                ).map((n, i) =>
                  P.createElement(zu, {
                    key: n.id,
                    icons: y,
                    index: i,
                    toast: n,
                    defaultRichColors: f,
                    duration: g?.duration ?? p,
                    className: g?.className,
                    descriptionClassName: g?.descriptionClassName,
                    invert: r,
                    visibleToasts: h,
                    closeButton: g?.closeButton ?? s,
                    interacting: ie,
                    position: t,
                    style: g?.style,
                    unstyled: g?.unstyled,
                    classNames: g?.classNames,
                    cancelButtonStyle: g?.cancelButtonStyle,
                    actionButtonStyle: g?.actionButtonStyle,
                    closeButtonAriaLabel: g?.closeButtonAriaLabel,
                    removeToast: ue,
                    toasts: C.filter((e) => e.position == n.position),
                    heights: te.filter((e) => e.position == n.position),
                    setHeights: w,
                    expandByDefault: o,
                    gap: v,
                    expanded: ne,
                    swipeDirections: e.swipeDirections,
                  }),
                ),
              )
            : null;
        }),
      )
    );
  }),
  Uu = ({ ...e }) =>
    (0, F.jsx)(Hu, {
      className: `toaster group`,
      toastOptions: {
        classNames: {
          toast: `group toast group-[.toaster]:glass-sheet group-[.toaster]:rounded-2xl group-[.toaster]:text-foreground group-[.toaster]:border-border/60`,
          description: `group-[.toast]:text-muted-foreground`,
          actionButton: `group-[.toast]:bg-primary group-[.toast]:text-primary-foreground`,
          cancelButton: `group-[.toast]:bg-muted group-[.toast]:text-muted-foreground`,
        },
      },
      ...e,
    });
function Wu() {
  return (0, F.jsx)(`div`, {
    className: `flex min-h-screen items-center justify-center bg-background px-4`,
    children: (0, F.jsxs)(`div`, {
      className: `w-full max-w-md rounded-[2rem] glass-panel p-8 sm:p-10 text-center animate-sheet-in`,
      children: [
        (0, F.jsx)(`h1`, {
          className: `text-7xl font-bold tracking-tight text-foreground`,
          children: `404`,
        }),
        (0, F.jsx)(`h2`, {
          className: `mt-4 text-xl font-semibold text-foreground`,
          children: `Page not found`,
        }),
        (0, F.jsx)(`p`, {
          className: `mt-2 text-sm text-muted-foreground`,
          children: `The page you're looking for doesn't exist or has been moved.`,
        }),
        (0, F.jsx)(`div`, {
          className: `mt-6`,
          children: (0, F.jsx)(T, {
            to: `/`,
            className: `inline-flex h-11 items-center justify-center rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground shadow-[0_10px_24px_-10px] shadow-primary/60 specular transition hover:brightness-110 press`,
            children: `Go home`,
          }),
        }),
      ],
    }),
  });
}
function Gu({ error: e, reset: t }) {
  console.error(e);
  let n = r();
  return (
    (0, P.useEffect)(() => {
      du(e, { boundary: `tanstack_root_error_component` });
    }, [e]),
    (0, F.jsx)(`div`, {
      className: `flex min-h-screen items-center justify-center bg-background px-4`,
      children: (0, F.jsxs)(`div`, {
        className: `w-full max-w-md rounded-[2rem] glass-panel p-8 sm:p-10 text-center animate-sheet-in`,
        children: [
          (0, F.jsx)(`h1`, {
            className: `text-xl font-semibold tracking-tight text-foreground`,
            children: `This page didn't load`,
          }),
          (0, F.jsx)(`p`, {
            className: `mt-2 text-sm text-muted-foreground`,
            children: `Something went wrong on our end. You can try refreshing or head back home.`,
          }),
          (0, F.jsxs)(`div`, {
            className: `mt-6 flex flex-wrap justify-center gap-2`,
            children: [
              (0, F.jsx)(`button`, {
                onClick: () => {
                  (n.invalidate(), t?.());
                },
                className: `inline-flex h-11 items-center justify-center rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground shadow-[0_10px_24px_-10px] shadow-primary/60 specular transition hover:brightness-110 press`,
                children: `Try again`,
              }),
              (0, F.jsx)(`a`, {
                href: `/`,
                className: `inline-flex h-11 items-center justify-center rounded-full glass-chip px-6 text-sm font-semibold text-foreground press`,
                children: `Go home`,
              }),
            ],
          }),
        ],
      }),
    })
  );
}
var Ku = wc()({
  head: () => ({
    meta: [
      { charSet: `utf-8` },
      { name: `viewport`, content: `width=device-width, initial-scale=1` },
      { name: `theme-color`, content: `#0B0B10` },
      { name: `application-name`, content: `IMDB Play` },
      { name: `apple-mobile-web-app-title`, content: `IMDB Play` },
      { name: `author`, content: `IMDB Play` },
      { property: `og:site_name`, content: `IMDB Play` },
      { property: `og:type`, content: `website` },
      { name: `twitter:card`, content: `summary_large_image` },
      { name: `twitter:site`, content: `@imdbplay` },
      {
        name: `google-site-verification`,
        content: `xHgltN5eFvdV-XEOtg46GqJXo7OREl5ATyyghDHPydU`,
      },
      { name: `msvalidate.01`, content: `B94CCCC181BCFE826DDD61CEED08959B` },
      {
        name: `robots`,
        content: `index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1`,
      },
    ],
    links: [
      { rel: `preconnect`, href: `https://fonts.googleapis.com` },
      {
        rel: `preconnect`,
        href: `https://fonts.gstatic.com`,
        crossOrigin: `anonymous`,
      },
      {
        rel: `stylesheet`,
        href: `https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap`,
      },
      { rel: `preconnect`, href: `https://image.tmdb.org` },
      { rel: `preconnect`, href: `https://api.themoviedb.org` },
      { rel: `dns-prefetch`, href: `https://image.tmdb.org` },
      { rel: `stylesheet`, href: uu },
      { rel: `icon`, href: `/imdbplay/favicon.ico`, sizes: `any` },
      { rel: `icon`, type: `image/png`, href: `/imdbplay/icon.png`, sizes: `512x512` },
      { rel: `shortcut icon`, type: `image/png`, href: `/imdbplay/icon.png` },
      { rel: `apple-touch-icon`, href: `/imdbplay/apple-touch-icon.png` },
    ],
  }),
  shellComponent: qu,
  component: Ju,
  notFoundComponent: Wu,
  errorComponent: Gu,
});
function qu({ children: e }) {
  return (0, F.jsxs)(`html`, {
    lang: `en`,
    children: [
      (0, F.jsx)(`head`, { children: (0, F.jsx)($c, {}) }),
      (0, F.jsxs)(`body`, { children: [e, (0, F.jsx)(tl, {})] }),
    ],
  });
}
function Ju() {
  let { queryClient: e } = Ku.useRouteContext();
  return (0, F.jsxs)(lu, {
    client: e,
    children: [
      (0, F.jsx)(Rc, {}),
      (0, F.jsx)(Uu, { richColors: !0, position: `bottom-right` }),
    ],
  });
}
var Yu = `https://sagnik-lab.github.io/imdbplay`,
  Xu = `${Yu}/og-cover.jpg`,
  V = (e = `/`) => `${Yu}${e.startsWith(`/`) ? e : `/${e}`}`,
  Zu = {
    "@context": `https://schema.org`,
    "@type": `Organization`,
    name: `IMDbPlay`,
    url: Yu,
    logo: Xu,
    sameAs: [`https://github.com/imdbplay`, `https://x.com/@imdbplay`],
  },
  Qu = {
    "@context": `https://schema.org`,
    "@type": `WebSite`,
    name: `IMDbPlay`,
    alternateName: [`IMDB Play`, `IMDb Play`, `sagnik-lab.github.io/imdbplay`, `IMDbPlayer`],
    url: `${Yu}/`,
    description: `Watch free movies, TV shows and web series online in HD with multi server playback.`,
    potentialAction: {
      "@type": `SearchAction`,
      target: `${Yu}/search?q={search_term_string}`,
      "query-input": `required name=search_term_string`,
    },
  };
function $u(e) {
  return {
    "@context": `https://schema.org`,
    "@type": `BreadcrumbList`,
    itemListElement: e.map((e, t) => ({
      "@type": `ListItem`,
      position: t + 1,
      name: e.name,
      item: V(e.path),
    })),
  };
}
var H = [
    {
      q: `What is the difference between the IMDbPlay Extension and IMDbPlay Web?`,
      a: `The IMDbPlay Extension is built for laptops and desktops, currently features 1 streaming source, and supports English content, with more sources expanding soon. The IMDbPlay Web platform is accessible anywhere on any device, offering over 10 high speed streaming servers, multi language audio support, and effortless content discovery across multiple mirrors.`,
    },
    {
      q: `Is IMDbPlay paid, or is any subscription required?`,
      a: `IMDbPlay is 100 percent completely free with zero subscription or registration required. All popup ads or redirects you may encounter come directly from third party movie stream providers, not from IMDbPlay or its owners. We strongly recommend using reputable ad blockers and redirect blockers. Never click on redirect ad links.`,
    },
    {
      q: `Can I save movies to watch later or download for offline use?`,
      a: `Yes. You can save any movie or show to your personal Wishlist without logging in, it automatically saves in your browser storage. Regarding downloads, only select third party servers currently support offline downloads. A dedicated download engine is on our roadmap, but technical challenges with file compression and data saving conversions mean it will not be available immediately. We are actively working on it.`,
    },
    {
      q: `What should I do if a movie or show is not found?`,
      a: `Head over to our Request page. You can drop your movie or show request, report broken links, or leave feedback. Things might feel a bit messy during the initial rollout, but we are striving daily to give you the ultimate free streaming experience in one place.`,
    },
  ],
  ed = {
    "@context": `https://schema.org`,
    "@type": `FAQPage`,
    mainEntity: H.map((e) => ({
      "@type": `Question`,
      name: e.q,
      acceptedAnswer: { "@type": `Answer`, text: e.a },
    })),
  },
  td =
    `free movies.watch movies free.123movies.123movies free.movies online free.free streaming.free streaming sites.watch bollywood movies.watch bollywood movies online free.full movies free online.watch movies online free.free movie streaming.watch web series free.netflix alternative.free netflix.watch netflix movies free.watch amazon prime free.netmirror.netmirror free.netmirror alternative.imdb play.imdbplay.imdb player.play imdb.telegram movies free.watch new episode free.watch kapil sharma show free.hindi dubbed movies free.bollywood movies online.south indian hindi dubbed`
      .split(`.`)
      .join(`, `),
  nd = (e, t) => `/${e}/${t}`,
  rd = (e) =>
    e.type === `movie`
      ? `Watch ${e.title}${e.year ? ` (${e.year})` : ``} Free Online HD | IMDbPlay`
      : `Watch ${e.title}${e.year ? ` (${e.year})` : ``} Free Online HD, All Seasons | IMDbPlay`,
  id = (e) =>
    `Stream ${e.title}${e.year ? ` (${e.year})` : ``} ${e.type === `movie` ? `full movie` : `all episodes`} in HD for free. IMDbPlay is your top zero ad Netflix and NetMirror alternative. No sign up required to watch latest web series and movies.`.slice(
      0,
      300,
    ),
  ad = (e) =>
    [
      `watch ${e.title} online free`,
      `${e.title} ${e.type === `movie` ? `full movie` : `all episodes`} free`,
      `${e.title} hd stream`,
      `${e.title} netmirror`,
      `${e.title} free download alternative`,
      `free netflix alternative`,
      `watch movies free online`,
    ].join(`, `);
function od(e) {
  let t = V(nd(e.type, e.id)),
    n = {
      "@context": `https://schema.org`,
      "@type": e.type === `movie` ? `Movie` : `TVSeries`,
      name: e.title,
      url: t,
      image: e.poster || e.backdrop || Xu,
      description: e.overview || id(e),
      inLanguage: `en`,
      genre: e.genres?.length ? e.genres : void 0,
      datePublished: e.releaseDate || void 0,
      potentialAction: { "@type": `WatchAction`, target: t },
    };
  return (
    e.type === `movie` && e.runtime && (n.duration = `PT${e.runtime}M`),
    e.type === `tv` && e.seasons && (n.numberOfSeasons = e.seasons),
    e.rating &&
      e.rating > 0 &&
      (n.aggregateRating = {
        "@type": `AggregateRating`,
        ratingValue: Number(e.rating.toFixed(1)),
        bestRating: 10,
        worstRating: 1,
        ratingCount: e.voteCount && e.voteCount > 0 ? e.voteCount : 100,
      }),
    n
  );
}
function sd(e) {
  return {
    "@context": `https://schema.org`,
    "@type": `VideoObject`,
    name: `${e.title}${e.year ? ` (${e.year})` : ``} trailer and stream`,
    description: e.overview || id(e),
    thumbnailUrl: [e.backdrop || e.poster || Xu],
    uploadDate: e.releaseDate || void 0,
    embedUrl: e.trailerKey
      ? `https://www.youtube.com/embed/${e.trailerKey}`
      : void 0,
    contentUrl: V(nd(e.type, e.id)),
  };
}
function cd(e) {
  let t = e.type === `movie` ? `movie` : `series`;
  return [
    {
      q: `Where can I watch ${e.title} for free?`,
      a: `You can stream ${e.title} in full HD for free on IMDbPlay without any registration. Open the ${t} page and press play, the server starts within a few seconds.`,
    },
    {
      q: `Is ${e.title} free to watch on IMDbPlay?`,
      a: `Yes. ${e.title} is completely free on IMDbPlay. There is no subscription, no login and no app install needed.`,
    },
    {
      q: `Which servers can I use to watch ${e.title}?`,
      a: `IMDbPlay gives you multiple streaming servers with automatic failover. If one server is slow for ${e.title}, switch to the next server in one tap.`,
    },
    {
      q:
        e.type === `movie`
          ? `Can I watch ${e.title} in Hindi or with dubbed audio?`
          : `Can I watch all seasons and episodes of ${e.title}?`,
      a:
        e.type === `movie`
          ? `Several IMDbPlay servers carry multi language audio, so Hindi and other dubbed tracks for ${e.title} are available where the source provides them.`
          : `Yes. Every available season and episode of ${e.title} can be picked from the season selector on the show page and played for free.`,
    },
  ];
}
function ld(e) {
  return {
    "@context": `https://schema.org`,
    "@type": `FAQPage`,
    mainEntity: cd(e).map((e) => ({
      "@type": `Question`,
      name: e.q,
      acceptedAnswer: { "@type": `Answer`, text: e.a },
    })),
  };
}
var ud = `modulepreload`,
  dd = function (e) {
    return `/` + e;
  },
  fd = {},
  U = function (e, t, n) {
    let r = Promise.resolve();
    if (t && t.length > 0) {
      let e = document.getElementsByTagName(`link`),
        i = document.querySelector(`meta[property=csp-nonce]`),
        a = i?.nonce || i?.getAttribute(`nonce`);
      function o(e) {
        return Promise.all(
          e.map((e) =>
            Promise.resolve(e).then(
              (e) => ({ status: `fulfilled`, value: e }),
              (e) => ({ status: `rejected`, reason: e }),
            ),
          ),
        );
      }
      r = o(
        t.map((t) => {
          if (((t = dd(t, n)), t in fd)) return;
          fd[t] = !0;
          let r = t.endsWith(`.css`),
            i = r ? `[rel="stylesheet"]` : ``;
          if (n)
            for (let n = e.length - 1; n >= 0; n--) {
              let i = e[n];
              if (i.href === t && (!r || i.rel === `stylesheet`)) return;
            }
          else if (document.querySelector(`link[href="${t}"]${i}`)) return;
          let o = document.createElement(`link`);
          if (
            ((o.rel = r ? `stylesheet` : ud),
            r || (o.as = `script`),
            (o.crossOrigin = ``),
            (o.href = t),
            a && o.setAttribute(`nonce`, a),
            document.head.appendChild(o),
            r)
          )
            return new Promise((e, n) => {
              (o.addEventListener(`load`, e),
                o.addEventListener(`error`, () =>
                  n(Error(`Unable to preload CSS for ${t}`)),
                ));
            });
        }),
      );
    }
    function i(e) {
      let t = new Event(`vite:preloadError`, { cancelable: !0 });
      if (((t.payload = e), window.dispatchEvent(t), !t.defaultPrevented))
        throw e;
    }
    return r.then((t) => {
      for (let e of t || []) e.status === `rejected` && i(e.reason);
      return e().catch(i);
    });
  },
  pd = Dc(`/`)({
    loader: async () => {
      try {
        return { trending: await ve.trending(`week`) };
      } catch {
        return { trending: null };
      }
    },
    staleTime: 1e3 * 60 * 30,
    head: ({ loaderData: e }) => {
      let t = e?.trending?.results?.find((e) => e.backdrop_path && e.overview);
      return {
        meta: [
          {
            title: `IMDbPlay | Watch Free Movies, TV Shows & Web Series Online in HD`,
          },
          {
            name: `description`,
            content: `Stream the latest blockbusters, Hollywood movies, South Indian Hindi dubbed hits and web series free in HD on IMDbPlay. Zero sign-up, fast multi-server playback.`,
          },
          { name: `keywords`, content: td },
          {
            property: `og:title`,
            content: `IMDbPlay | Watch Free Movies, TV Shows & Web Series Online in HD`,
          },
          {
            property: `og:description`,
            content: `Free HD streaming for movies, TV shows and web series. Multiple servers, zero login, daily updates.`,
          },
          { property: `og:type`, content: `website` },
          { property: `og:image`, content: Xu },
          { property: `og:image:secure_url`, content: Xu },
          { property: `og:image:type`, content: `image/jpeg` },
          { property: `og:image:width`, content: `1200` },
          { property: `og:image:height`, content: `630` },
          {
            property: `og:image:alt`,
            content: `IMDbPlay - Watch Movies & TV Shows Free`,
          },
          { property: `og:url`, content: V(`/`) },
          { name: `twitter:card`, content: `summary_large_image` },
          { name: `twitter:image`, content: Xu },
          {
            name: `twitter:title`,
            content: `IMDbPlay | Free Movie & TV Streaming`,
          },
          {
            name: `twitter:description`,
            content: `Watch movies and web series free in HD. No login, multiple servers.`,
          },
        ],
        links: [
          { rel: `canonical`, href: V(`/`) },
          ...(t
            ? [
                {
                  rel: `preload`,
                  as: `image`,
                  href: ye.backdrop(t.backdrop_path, `w1280`),
                  imageSrcSet: `${ye.backdrop(t.backdrop_path, `w780`)} 780w, ${ye.backdrop(t.backdrop_path, `w1280`)} 1280w`,
                  imageSizes: `100vw`,
                  fetchPriority: `high`,
                },
              ]
            : []),
        ],
        scripts: [
          { type: `application/ld+json`, children: JSON.stringify(Qu) },
          { type: `application/ld+json`, children: JSON.stringify(Zu) },
          { type: `application/ld+json`, children: JSON.stringify(ed) },
        ],
      };
    },
    component: Oc(
      () =>
        U(
          () => import(`./routes-EvRLmI5T.js`),
          __vite__mapDeps([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14]),
        ),
      `component`,
    ),
  }),
  md = Dc(`/about`)({
    head: () => ({
      meta: [
        {
          title: `About IMDbPlay | Free Movie & Web Series Streaming Platform`,
        },
        {
          name: `description`,
          content: `Learn what IMDbPlay is, how the free multi server streaming works, plus our DMCA disclaimer, privacy policy and terms of service.`,
        },
        { property: `og:title`, content: `About IMDbPlay` },
        {
          property: `og:description`,
          content: `The story behind IMDbPlay, how our multi server player works, and our disclaimer, privacy and terms.`,
        },
        { property: `og:type`, content: `website` },
        { property: `og:url`, content: V(`/about`) },
        { property: `og:image`, content: `https://sagnik-lab.github.io/imdbplay/og-cover.jpg` },
        { name: `twitter:card`, content: `summary_large_image` },
        {
          name: `twitter:image`,
          content: `https://sagnik-lab.github.io/imdbplay/og-cover.jpg`,
        },
      ],
      links: [{ rel: `canonical`, href: V(`/about`) }],
      scripts: [
        { type: `application/ld+json`, children: JSON.stringify(Zu) },
        { type: `application/ld+json`, children: JSON.stringify(ed) },
        {
          type: `application/ld+json`,
          children: JSON.stringify(
            $u([
              { name: `Home`, path: `/` },
              { name: `About`, path: `/about` },
            ]),
          ),
        },
      ],
    }),
    component: Oc(
      () =>
        U(
          () => import(`./about-DIUDlnnB.js`),
          __vite__mapDeps([15, 1, 16, 17, 5, 18]),
        ),
      `component`,
    ),
  }),
  hd = Dc(`/bollywood`)({
    head: () => ({
      meta: [
        {
          title: `Bollywood Movies & Hindi Web Series | Watch Free HD | IMDB Play`,
        },
        {
          name: `description`,
          content: `Stream Bollywood hits, Hindi web series, all time blockbusters and South Indian dubbed cinema free in HD. Watch Dhurandhar, Jawan, Pathaan, Animal, Mirzapur, Panchayat and more.`,
        },
        {
          name: `keywords`,
          content: `bollywood movies free, hindi movies online, watch hindi web series, indian movies free hd, dhurandhar online, jawan online, pathaan online, animal movie, mirzapur watch free, panchayat online, south indian dubbed hindi, tollywood hindi dubbed, netmirror bollywood, indian netflix alternative`,
        },
        {
          property: `og:title`,
          content: `Bollywood & Hindi Web Series Free on IMDB Play`,
        },
        {
          property: `og:description`,
          content: `Latest Bollywood hits, blockbusters, Hindi web series and South Indian cinema. Free HD streaming with multiple sources.`,
        },
        { property: `og:type`, content: `website` },
        { property: `og:url`, content: V(`/bollywood`) },
        { property: `og:image`, content: Xu },
        { name: `twitter:card`, content: `summary_large_image` },
        { name: `twitter:image`, content: Xu },
      ],
      links: [{ rel: `canonical`, href: V(`/bollywood`) }],
      scripts: [
        {
          type: `application/ld+json`,
          children: JSON.stringify(
            $u([
              { name: `Home`, path: `/` },
              { name: `Bollywood`, path: `/bollywood` },
            ]),
          ),
        },
        { type: `application/ld+json`, children: JSON.stringify(ed) },
      ],
    }),
    component: Oc(
      () =>
        U(
          () => import(`./bollywood-DAoDML0O.js`),
          __vite__mapDeps([
            19, 1, 16, 17, 5, 18, 4, 3, 6, 7, 8, 9, 10, 20, 21, 12, 22,
          ]),
        ),
      `component`,
    ),
  }),
  W;
(function (e) {
  e.assertEqual = (e) => {};
  function t(e) {}
  e.assertIs = t;
  function n(e) {
    throw Error();
  }
  ((e.assertNever = n),
    (e.arrayToEnum = (e) => {
      let t = {};
      for (let n of e) t[n] = n;
      return t;
    }),
    (e.getValidEnumValues = (t) => {
      let n = e.objectKeys(t).filter((e) => typeof t[t[e]] != `number`),
        r = {};
      for (let e of n) r[e] = t[e];
      return e.objectValues(r);
    }),
    (e.objectValues = (t) =>
      e.objectKeys(t).map(function (e) {
        return t[e];
      })),
    (e.objectKeys =
      typeof Object.keys == `function`
        ? (e) => Object.keys(e)
        : (e) => {
            let t = [];
            for (let n in e)
              Object.prototype.hasOwnProperty.call(e, n) && t.push(n);
            return t;
          }),
    (e.find = (e, t) => {
      for (let n of e) if (t(n)) return n;
    }),
    (e.isInteger =
      typeof Number.isInteger == `function`
        ? (e) => Number.isInteger(e)
        : (e) =>
            typeof e == `number` && Number.isFinite(e) && Math.floor(e) === e));
  function r(e, t = ` | `) {
    return e.map((e) => (typeof e == `string` ? `'${e}'` : e)).join(t);
  }
  ((e.joinValues = r),
    (e.jsonStringifyReplacer = (e, t) =>
      typeof t == `bigint` ? t.toString() : t));
})((W ||= {}));
var gd;
(function (e) {
  e.mergeShapes = (e, t) => ({ ...e, ...t });
})((gd ||= {}));
var G = W.arrayToEnum([
    `string`,
    `nan`,
    `number`,
    `integer`,
    `float`,
    `boolean`,
    `date`,
    `bigint`,
    `symbol`,
    `function`,
    `undefined`,
    `null`,
    `array`,
    `object`,
    `unknown`,
    `promise`,
    `void`,
    `never`,
    `map`,
    `set`,
  ]),
  _d = (e) => {
    switch (typeof e) {
      case `undefined`:
        return G.undefined;
      case `string`:
        return G.string;
      case `number`:
        return Number.isNaN(e) ? G.nan : G.number;
      case `boolean`:
        return G.boolean;
      case `function`:
        return G.function;
      case `bigint`:
        return G.bigint;
      case `symbol`:
        return G.symbol;
      case `object`:
        return Array.isArray(e)
          ? G.array
          : e === null
            ? G.null
            : e.then &&
                typeof e.then == `function` &&
                e.catch &&
                typeof e.catch == `function`
              ? G.promise
              : typeof Map < `u` && e instanceof Map
                ? G.map
                : typeof Set < `u` && e instanceof Set
                  ? G.set
                  : typeof Date < `u` && e instanceof Date
                    ? G.date
                    : G.object;
      default:
        return G.unknown;
    }
  },
  K = W.arrayToEnum([
    `invalid_type`,
    `invalid_literal`,
    `custom`,
    `invalid_union`,
    `invalid_union_discriminator`,
    `invalid_enum_value`,
    `unrecognized_keys`,
    `invalid_arguments`,
    `invalid_return_type`,
    `invalid_date`,
    `invalid_string`,
    `too_small`,
    `too_big`,
    `invalid_intersection_types`,
    `not_multiple_of`,
    `not_finite`,
  ]),
  vd = class e extends Error {
    get errors() {
      return this.issues;
    }
    constructor(e) {
      (super(),
        (this.issues = []),
        (this.addIssue = (e) => {
          this.issues = [...this.issues, e];
        }),
        (this.addIssues = (e = []) => {
          this.issues = [...this.issues, ...e];
        }));
      let t = new.target.prototype;
      (Object.setPrototypeOf
        ? Object.setPrototypeOf(this, t)
        : (this.__proto__ = t),
        (this.name = `ZodError`),
        (this.issues = e));
    }
    format(e) {
      let t =
          e ||
          function (e) {
            return e.message;
          },
        n = { _errors: [] },
        r = (e) => {
          for (let i of e.issues)
            if (i.code === `invalid_union`) i.unionErrors.map(r);
            else if (i.code === `invalid_return_type`) r(i.returnTypeError);
            else if (i.code === `invalid_arguments`) r(i.argumentsError);
            else if (i.path.length === 0) n._errors.push(t(i));
            else {
              let e = n,
                r = 0;
              for (; r < i.path.length;) {
                let n = i.path[r];
                (r === i.path.length - 1
                  ? ((e[n] = e[n] || { _errors: [] }), e[n]._errors.push(t(i)))
                  : (e[n] = e[n] || { _errors: [] }),
                  (e = e[n]),
                  r++);
              }
            }
        };
      return (r(this), n);
    }
    static assert(t) {
      if (!(t instanceof e)) throw Error(`Not a ZodError: ${t}`);
    }
    toString() {
      return this.message;
    }
    get message() {
      return JSON.stringify(this.issues, W.jsonStringifyReplacer, 2);
    }
    get isEmpty() {
      return this.issues.length === 0;
    }
    flatten(e = (e) => e.message) {
      let t = {},
        n = [];
      for (let r of this.issues)
        if (r.path.length > 0) {
          let n = r.path[0];
          ((t[n] = t[n] || []), t[n].push(e(r)));
        } else n.push(e(r));
      return { formErrors: n, fieldErrors: t };
    }
    get formErrors() {
      return this.flatten();
    }
  };
vd.create = (e) => new vd(e);
var yd = (e, t) => {
    let n;
    switch (e.code) {
      case K.invalid_type:
        n =
          e.received === G.undefined
            ? `Required`
            : `Expected ${e.expected}, received ${e.received}`;
        break;
      case K.invalid_literal:
        n = `Invalid literal value, expected ${JSON.stringify(e.expected, W.jsonStringifyReplacer)}`;
        break;
      case K.unrecognized_keys:
        n = `Unrecognized key(s) in object: ${W.joinValues(e.keys, `, `)}`;
        break;
      case K.invalid_union:
        n = `Invalid input`;
        break;
      case K.invalid_union_discriminator:
        n = `Invalid discriminator value. Expected ${W.joinValues(e.options)}`;
        break;
      case K.invalid_enum_value:
        n = `Invalid enum value. Expected ${W.joinValues(e.options)}, received '${e.received}'`;
        break;
      case K.invalid_arguments:
        n = `Invalid function arguments`;
        break;
      case K.invalid_return_type:
        n = `Invalid function return type`;
        break;
      case K.invalid_date:
        n = `Invalid date`;
        break;
      case K.invalid_string:
        typeof e.validation == `object`
          ? `includes` in e.validation
            ? ((n = `Invalid input: must include "${e.validation.includes}"`),
              typeof e.validation.position == `number` &&
                (n = `${n} at one or more positions greater than or equal to ${e.validation.position}`))
            : `startsWith` in e.validation
              ? (n = `Invalid input: must start with "${e.validation.startsWith}"`)
              : `endsWith` in e.validation
                ? (n = `Invalid input: must end with "${e.validation.endsWith}"`)
                : W.assertNever(e.validation)
          : (n =
              e.validation === `regex` ? `Invalid` : `Invalid ${e.validation}`);
        break;
      case K.too_small:
        n =
          e.type === `array`
            ? `Array must contain ${e.exact ? `exactly` : e.inclusive ? `at least` : `more than`} ${e.minimum} element(s)`
            : e.type === `string`
              ? `String must contain ${e.exact ? `exactly` : e.inclusive ? `at least` : `over`} ${e.minimum} character(s)`
              : e.type === `number` || e.type === `bigint`
                ? `Number must be ${e.exact ? `exactly equal to ` : e.inclusive ? `greater than or equal to ` : `greater than `}${e.minimum}`
                : e.type === `date`
                  ? `Date must be ${e.exact ? `exactly equal to ` : e.inclusive ? `greater than or equal to ` : `greater than `}${new Date(Number(e.minimum))}`
                  : `Invalid input`;
        break;
      case K.too_big:
        n =
          e.type === `array`
            ? `Array must contain ${e.exact ? `exactly` : e.inclusive ? `at most` : `less than`} ${e.maximum} element(s)`
            : e.type === `string`
              ? `String must contain ${e.exact ? `exactly` : e.inclusive ? `at most` : `under`} ${e.maximum} character(s)`
              : e.type === `number`
                ? `Number must be ${e.exact ? `exactly` : e.inclusive ? `less than or equal to` : `less than`} ${e.maximum}`
                : e.type === `bigint`
                  ? `BigInt must be ${e.exact ? `exactly` : e.inclusive ? `less than or equal to` : `less than`} ${e.maximum}`
                  : e.type === `date`
                    ? `Date must be ${e.exact ? `exactly` : e.inclusive ? `smaller than or equal to` : `smaller than`} ${new Date(Number(e.maximum))}`
                    : `Invalid input`;
        break;
      case K.custom:
        n = `Invalid input`;
        break;
      case K.invalid_intersection_types:
        n = `Intersection results could not be merged`;
        break;
      case K.not_multiple_of:
        n = `Number must be a multiple of ${e.multipleOf}`;
        break;
      case K.not_finite:
        n = `Number must be finite`;
        break;
      default:
        ((n = t.defaultError), W.assertNever(e));
    }
    return { message: n };
  },
  bd = yd;
function xd() {
  return bd;
}
var Sd = (e) => {
  let { data: t, path: n, errorMaps: r, issueData: i } = e,
    a = [...n, ...(i.path || [])],
    o = { ...i, path: a };
  if (i.message !== void 0) return { ...i, path: a, message: i.message };
  let s = ``,
    c = r
      .filter((e) => !!e)
      .slice()
      .reverse();
  for (let e of c) s = e(o, { data: t, defaultError: s }).message;
  return { ...i, path: a, message: s };
};
function q(e, t) {
  let n = xd(),
    r = Sd({
      issueData: t,
      data: e.data,
      path: e.path,
      errorMaps: [
        e.common.contextualErrorMap,
        e.schemaErrorMap,
        n,
        n === yd ? void 0 : yd,
      ].filter((e) => !!e),
    });
  e.common.issues.push(r);
}
var Cd = class e {
    constructor() {
      this.value = `valid`;
    }
    dirty() {
      this.value === `valid` && (this.value = `dirty`);
    }
    abort() {
      this.value !== `aborted` && (this.value = `aborted`);
    }
    static mergeArray(e, t) {
      let n = [];
      for (let r of t) {
        if (r.status === `aborted`) return J;
        (r.status === `dirty` && e.dirty(), n.push(r.value));
      }
      return { status: e.value, value: n };
    }
    static async mergeObjectAsync(t, n) {
      let r = [];
      for (let e of n) {
        let t = await e.key,
          n = await e.value;
        r.push({ key: t, value: n });
      }
      return e.mergeObjectSync(t, r);
    }
    static mergeObjectSync(e, t) {
      let n = {};
      for (let r of t) {
        let { key: t, value: i } = r;
        if (t.status === `aborted` || i.status === `aborted`) return J;
        (t.status === `dirty` && e.dirty(),
          i.status === `dirty` && e.dirty(),
          t.value !== `__proto__` &&
            (i.value !== void 0 || r.alwaysSet) &&
            (n[t.value] = i.value));
      }
      return { status: e.value, value: n };
    }
  },
  J = Object.freeze({ status: `aborted` }),
  wd = (e) => ({ status: `dirty`, value: e }),
  Td = (e) => ({ status: `valid`, value: e }),
  Ed = (e) => e.status === `aborted`,
  Dd = (e) => e.status === `dirty`,
  Od = (e) => e.status === `valid`,
  kd = (e) => typeof Promise < `u` && e instanceof Promise,
  Y;
(function (e) {
  ((e.errToObj = (e) => (typeof e == `string` ? { message: e } : e || {})),
    (e.toString = (e) => (typeof e == `string` ? e : e?.message)));
})((Y ||= {}));
var Ad = class {
    constructor(e, t, n, r) {
      ((this._cachedPath = []),
        (this.parent = e),
        (this.data = t),
        (this._path = n),
        (this._key = r));
    }
    get path() {
      return (
        this._cachedPath.length ||
          (Array.isArray(this._key)
            ? this._cachedPath.push(...this._path, ...this._key)
            : this._cachedPath.push(...this._path, this._key)),
        this._cachedPath
      );
    }
  },
  jd = (e, t) => {
    if (Od(t)) return { success: !0, data: t.value };
    if (!e.common.issues.length)
      throw Error(`Validation failed but no issues detected.`);
    return {
      success: !1,
      get error() {
        if (this._error) return this._error;
        let t = new vd(e.common.issues);
        return ((this._error = t), this._error);
      },
    };
  };
function X(e) {
  if (!e) return {};
  let {
    errorMap: t,
    invalid_type_error: n,
    required_error: r,
    description: i,
  } = e;
  if (t && (n || r))
    throw Error(
      `Can't use "invalid_type_error" or "required_error" in conjunction with custom error map.`,
    );
  return t
    ? { errorMap: t, description: i }
    : {
        errorMap: (t, i) => {
          let { message: a } = e;
          return t.code === `invalid_enum_value`
            ? { message: a ?? i.defaultError }
            : i.data === void 0
              ? { message: a ?? r ?? i.defaultError }
              : t.code === `invalid_type`
                ? { message: a ?? n ?? i.defaultError }
                : { message: i.defaultError };
        },
        description: i,
      };
}
var Z = class {
    get description() {
      return this._def.description;
    }
    _getType(e) {
      return _d(e.data);
    }
    _getOrReturnCtx(e, t) {
      return (
        t || {
          common: e.parent.common,
          data: e.data,
          parsedType: _d(e.data),
          schemaErrorMap: this._def.errorMap,
          path: e.path,
          parent: e.parent,
        }
      );
    }
    _processInputParams(e) {
      return {
        status: new Cd(),
        ctx: {
          common: e.parent.common,
          data: e.data,
          parsedType: _d(e.data),
          schemaErrorMap: this._def.errorMap,
          path: e.path,
          parent: e.parent,
        },
      };
    }
    _parseSync(e) {
      let t = this._parse(e);
      if (kd(t)) throw Error(`Synchronous parse encountered promise.`);
      return t;
    }
    _parseAsync(e) {
      let t = this._parse(e);
      return Promise.resolve(t);
    }
    parse(e, t) {
      let n = this.safeParse(e, t);
      if (n.success) return n.data;
      throw n.error;
    }
    safeParse(e, t) {
      let n = {
        common: {
          issues: [],
          async: t?.async ?? !1,
          contextualErrorMap: t?.errorMap,
        },
        path: t?.path || [],
        schemaErrorMap: this._def.errorMap,
        parent: null,
        data: e,
        parsedType: _d(e),
      };
      return jd(n, this._parseSync({ data: e, path: n.path, parent: n }));
    }
    "~validate"(e) {
      let t = {
        common: { issues: [], async: !!this[`~standard`].async },
        path: [],
        schemaErrorMap: this._def.errorMap,
        parent: null,
        data: e,
        parsedType: _d(e),
      };
      if (!this[`~standard`].async)
        try {
          let n = this._parseSync({ data: e, path: [], parent: t });
          return Od(n) ? { value: n.value } : { issues: t.common.issues };
        } catch (e) {
          (e?.message?.toLowerCase()?.includes(`encountered`) &&
            (this[`~standard`].async = !0),
            (t.common = { issues: [], async: !0 }));
        }
      return this._parseAsync({ data: e, path: [], parent: t }).then((e) =>
        Od(e) ? { value: e.value } : { issues: t.common.issues },
      );
    }
    async parseAsync(e, t) {
      let n = await this.safeParseAsync(e, t);
      if (n.success) return n.data;
      throw n.error;
    }
    async safeParseAsync(e, t) {
      let n = {
          common: { issues: [], contextualErrorMap: t?.errorMap, async: !0 },
          path: t?.path || [],
          schemaErrorMap: this._def.errorMap,
          parent: null,
          data: e,
          parsedType: _d(e),
        },
        r = this._parse({ data: e, path: n.path, parent: n });
      return jd(n, await (kd(r) ? r : Promise.resolve(r)));
    }
    refine(e, t) {
      let n = (e) =>
        typeof t == `string` || t === void 0
          ? { message: t }
          : typeof t == `function`
            ? t(e)
            : t;
      return this._refinement((t, r) => {
        let i = e(t),
          a = () => r.addIssue({ code: K.custom, ...n(t) });
        return typeof Promise < `u` && i instanceof Promise
          ? i.then((e) => (e ? !0 : (a(), !1)))
          : i
            ? !0
            : (a(), !1);
      });
    }
    refinement(e, t) {
      return this._refinement((n, r) =>
        e(n) ? !0 : (r.addIssue(typeof t == `function` ? t(n, r) : t), !1),
      );
    }
    _refinement(e) {
      return new Pf({
        schema: this,
        typeName: $.ZodEffects,
        effect: { type: `refinement`, refinement: e },
      });
    }
    superRefine(e) {
      return this._refinement(e);
    }
    constructor(e) {
      ((this.spa = this.safeParseAsync),
        (this._def = e),
        (this.parse = this.parse.bind(this)),
        (this.safeParse = this.safeParse.bind(this)),
        (this.parseAsync = this.parseAsync.bind(this)),
        (this.safeParseAsync = this.safeParseAsync.bind(this)),
        (this.spa = this.spa.bind(this)),
        (this.refine = this.refine.bind(this)),
        (this.refinement = this.refinement.bind(this)),
        (this.superRefine = this.superRefine.bind(this)),
        (this.optional = this.optional.bind(this)),
        (this.nullable = this.nullable.bind(this)),
        (this.nullish = this.nullish.bind(this)),
        (this.array = this.array.bind(this)),
        (this.promise = this.promise.bind(this)),
        (this.or = this.or.bind(this)),
        (this.and = this.and.bind(this)),
        (this.transform = this.transform.bind(this)),
        (this.brand = this.brand.bind(this)),
        (this.default = this.default.bind(this)),
        (this.catch = this.catch.bind(this)),
        (this.describe = this.describe.bind(this)),
        (this.pipe = this.pipe.bind(this)),
        (this.readonly = this.readonly.bind(this)),
        (this.isNullable = this.isNullable.bind(this)),
        (this.isOptional = this.isOptional.bind(this)),
        (this[`~standard`] = {
          version: 1,
          vendor: `zod`,
          validate: (e) => this[`~validate`](e),
        }));
    }
    optional() {
      return Ff.create(this, this._def);
    }
    nullable() {
      return If.create(this, this._def);
    }
    nullish() {
      return this.nullable().optional();
    }
    array() {
      return hf.create(this);
    }
    promise() {
      return Nf.create(this, this._def);
    }
    or(e) {
      return vf.create([this, e], this._def);
    }
    and(e) {
      return Sf.create(this, e, this._def);
    }
    transform(e) {
      return new Pf({
        ...X(this._def),
        schema: this,
        typeName: $.ZodEffects,
        effect: { type: `transform`, transform: e },
      });
    }
    default(e) {
      let t = typeof e == `function` ? e : () => e;
      return new Lf({
        ...X(this._def),
        innerType: this,
        defaultValue: t,
        typeName: $.ZodDefault,
      });
    }
    brand() {
      return new Bf({ typeName: $.ZodBranded, type: this, ...X(this._def) });
    }
    catch(e) {
      let t = typeof e == `function` ? e : () => e;
      return new Rf({
        ...X(this._def),
        innerType: this,
        catchValue: t,
        typeName: $.ZodCatch,
      });
    }
    describe(e) {
      let t = this.constructor;
      return new t({ ...this._def, description: e });
    }
    pipe(e) {
      return Vf.create(this, e);
    }
    readonly() {
      return Hf.create(this);
    }
    isOptional() {
      return this.safeParse(void 0).success;
    }
    isNullable() {
      return this.safeParse(null).success;
    }
  },
  Md = /^c[^\s-]{8,}$/i,
  Nd = /^[0-9a-z]+$/,
  Q = /^[0-9A-HJKMNP-TV-Z]{26}$/i,
  Pd =
    /^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/i,
  Fd = /^[a-z0-9_-]{21}$/i,
  Id = /^[A-Za-z0-9-_]+\.[A-Za-z0-9-_]+\.[A-Za-z0-9-_]*$/,
  Ld =
    /^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:[-+]?\d+(?:[.,]\d+)?S)?)??$/,
  Rd =
    /^(?!\.)(?!.*\.\.)([A-Z0-9_'+\-\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\-]*\.)+[A-Z]{2,}$/i,
  zd = `^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$`,
  Bd,
  Vd =
    /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
  Hd =
    /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/(3[0-2]|[12]?[0-9])$/,
  Ud =
    /^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$/,
  Wd =
    /^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/,
  Gd = /^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/,
  Kd = /^([0-9a-zA-Z-_]{4})*(([0-9a-zA-Z-_]{2}(==)?)|([0-9a-zA-Z-_]{3}(=)?))?$/,
  qd = `((\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-((0[13578]|1[02])-(0[1-9]|[12]\\d|3[01])|(0[469]|11)-(0[1-9]|[12]\\d|30)|(02)-(0[1-9]|1\\d|2[0-8])))`,
  Jd = RegExp(`^${qd}$`);
function Yd(e) {
  let t = `[0-5]\\d`;
  e.precision
    ? (t = `${t}\\.\\d{${e.precision}}`)
    : (e.precision ?? (t = `${t}(\\.\\d+)?`));
  let n = e.precision ? `+` : `?`;
  return `([01]\\d|2[0-3]):[0-5]\\d(:${t})${n}`;
}
function Xd(e) {
  return RegExp(`^${Yd(e)}$`);
}
function Zd(e) {
  let t = `${qd}T${Yd(e)}`,
    n = [];
  return (
    n.push(e.local ? `Z?` : `Z`),
    e.offset && n.push(`([+-]\\d{2}:?\\d{2})`),
    (t = `${t}(${n.join(`|`)})`),
    RegExp(`^${t}$`)
  );
}
function Qd(e, t) {
  return !!(
    ((t === `v4` || !t) && Vd.test(e)) ||
    ((t === `v6` || !t) && Ud.test(e))
  );
}
function $d(e, t) {
  if (!Id.test(e)) return !1;
  try {
    let [n] = e.split(`.`);
    if (!n) return !1;
    let r = n
        .replace(/-/g, `+`)
        .replace(/_/g, `/`)
        .padEnd(n.length + ((4 - (n.length % 4)) % 4), `=`),
      i = JSON.parse(atob(r));
    return !(
      typeof i != `object` ||
      !i ||
      (`typ` in i && i?.typ !== `JWT`) ||
      !i.alg ||
      (t && i.alg !== t)
    );
  } catch {
    return !1;
  }
}
function ef(e, t) {
  return !!(
    ((t === `v4` || !t) && Hd.test(e)) ||
    ((t === `v6` || !t) && Wd.test(e))
  );
}
var tf = class e extends Z {
  _parse(e) {
    if (
      (this._def.coerce && (e.data = String(e.data)),
      this._getType(e) !== G.string)
    ) {
      let t = this._getOrReturnCtx(e);
      return (
        q(t, {
          code: K.invalid_type,
          expected: G.string,
          received: t.parsedType,
        }),
        J
      );
    }
    let t = new Cd(),
      n;
    for (let r of this._def.checks)
      if (r.kind === `min`)
        e.data.length < r.value &&
          ((n = this._getOrReturnCtx(e, n)),
          q(n, {
            code: K.too_small,
            minimum: r.value,
            type: `string`,
            inclusive: !0,
            exact: !1,
            message: r.message,
          }),
          t.dirty());
      else if (r.kind === `max`)
        e.data.length > r.value &&
          ((n = this._getOrReturnCtx(e, n)),
          q(n, {
            code: K.too_big,
            maximum: r.value,
            type: `string`,
            inclusive: !0,
            exact: !1,
            message: r.message,
          }),
          t.dirty());
      else if (r.kind === `length`) {
        let i = e.data.length > r.value,
          a = e.data.length < r.value;
        (i || a) &&
          ((n = this._getOrReturnCtx(e, n)),
          i
            ? q(n, {
                code: K.too_big,
                maximum: r.value,
                type: `string`,
                inclusive: !0,
                exact: !0,
                message: r.message,
              })
            : a &&
              q(n, {
                code: K.too_small,
                minimum: r.value,
                type: `string`,
                inclusive: !0,
                exact: !0,
                message: r.message,
              }),
          t.dirty());
      } else if (r.kind === `email`)
        Rd.test(e.data) ||
          ((n = this._getOrReturnCtx(e, n)),
          q(n, {
            validation: `email`,
            code: K.invalid_string,
            message: r.message,
          }),
          t.dirty());
      else if (r.kind === `emoji`)
        ((Bd ||= new RegExp(zd, `u`)),
          Bd.test(e.data) ||
            ((n = this._getOrReturnCtx(e, n)),
            q(n, {
              validation: `emoji`,
              code: K.invalid_string,
              message: r.message,
            }),
            t.dirty()));
      else if (r.kind === `uuid`)
        Pd.test(e.data) ||
          ((n = this._getOrReturnCtx(e, n)),
          q(n, {
            validation: `uuid`,
            code: K.invalid_string,
            message: r.message,
          }),
          t.dirty());
      else if (r.kind === `nanoid`)
        Fd.test(e.data) ||
          ((n = this._getOrReturnCtx(e, n)),
          q(n, {
            validation: `nanoid`,
            code: K.invalid_string,
            message: r.message,
          }),
          t.dirty());
      else if (r.kind === `cuid`)
        Md.test(e.data) ||
          ((n = this._getOrReturnCtx(e, n)),
          q(n, {
            validation: `cuid`,
            code: K.invalid_string,
            message: r.message,
          }),
          t.dirty());
      else if (r.kind === `cuid2`)
        Nd.test(e.data) ||
          ((n = this._getOrReturnCtx(e, n)),
          q(n, {
            validation: `cuid2`,
            code: K.invalid_string,
            message: r.message,
          }),
          t.dirty());
      else if (r.kind === `ulid`)
        Q.test(e.data) ||
          ((n = this._getOrReturnCtx(e, n)),
          q(n, {
            validation: `ulid`,
            code: K.invalid_string,
            message: r.message,
          }),
          t.dirty());
      else if (r.kind === `url`)
        try {
          new URL(e.data);
        } catch {
          ((n = this._getOrReturnCtx(e, n)),
            q(n, {
              validation: `url`,
              code: K.invalid_string,
              message: r.message,
            }),
            t.dirty());
        }
      else
        r.kind === `regex`
          ? ((r.regex.lastIndex = 0),
            r.regex.test(e.data) ||
              ((n = this._getOrReturnCtx(e, n)),
              q(n, {
                validation: `regex`,
                code: K.invalid_string,
                message: r.message,
              }),
              t.dirty()))
          : r.kind === `trim`
            ? (e.data = e.data.trim())
            : r.kind === `includes`
              ? e.data.includes(r.value, r.position) ||
                ((n = this._getOrReturnCtx(e, n)),
                q(n, {
                  code: K.invalid_string,
                  validation: { includes: r.value, position: r.position },
                  message: r.message,
                }),
                t.dirty())
              : r.kind === `toLowerCase`
                ? (e.data = e.data.toLowerCase())
                : r.kind === `toUpperCase`
                  ? (e.data = e.data.toUpperCase())
                  : r.kind === `startsWith`
                    ? e.data.startsWith(r.value) ||
                      ((n = this._getOrReturnCtx(e, n)),
                      q(n, {
                        code: K.invalid_string,
                        validation: { startsWith: r.value },
                        message: r.message,
                      }),
                      t.dirty())
                    : r.kind === `endsWith`
                      ? e.data.endsWith(r.value) ||
                        ((n = this._getOrReturnCtx(e, n)),
                        q(n, {
                          code: K.invalid_string,
                          validation: { endsWith: r.value },
                          message: r.message,
                        }),
                        t.dirty())
                      : r.kind === `datetime`
                        ? Zd(r).test(e.data) ||
                          ((n = this._getOrReturnCtx(e, n)),
                          q(n, {
                            code: K.invalid_string,
                            validation: `datetime`,
                            message: r.message,
                          }),
                          t.dirty())
                        : r.kind === `date`
                          ? Jd.test(e.data) ||
                            ((n = this._getOrReturnCtx(e, n)),
                            q(n, {
                              code: K.invalid_string,
                              validation: `date`,
                              message: r.message,
                            }),
                            t.dirty())
                          : r.kind === `time`
                            ? Xd(r).test(e.data) ||
                              ((n = this._getOrReturnCtx(e, n)),
                              q(n, {
                                code: K.invalid_string,
                                validation: `time`,
                                message: r.message,
                              }),
                              t.dirty())
                            : r.kind === `duration`
                              ? Ld.test(e.data) ||
                                ((n = this._getOrReturnCtx(e, n)),
                                q(n, {
                                  validation: `duration`,
                                  code: K.invalid_string,
                                  message: r.message,
                                }),
                                t.dirty())
                              : r.kind === `ip`
                                ? Qd(e.data, r.version) ||
                                  ((n = this._getOrReturnCtx(e, n)),
                                  q(n, {
                                    validation: `ip`,
                                    code: K.invalid_string,
                                    message: r.message,
                                  }),
                                  t.dirty())
                                : r.kind === `jwt`
                                  ? $d(e.data, r.alg) ||
                                    ((n = this._getOrReturnCtx(e, n)),
                                    q(n, {
                                      validation: `jwt`,
                                      code: K.invalid_string,
                                      message: r.message,
                                    }),
                                    t.dirty())
                                  : r.kind === `cidr`
                                    ? ef(e.data, r.version) ||
                                      ((n = this._getOrReturnCtx(e, n)),
                                      q(n, {
                                        validation: `cidr`,
                                        code: K.invalid_string,
                                        message: r.message,
                                      }),
                                      t.dirty())
                                    : r.kind === `base64`
                                      ? Gd.test(e.data) ||
                                        ((n = this._getOrReturnCtx(e, n)),
                                        q(n, {
                                          validation: `base64`,
                                          code: K.invalid_string,
                                          message: r.message,
                                        }),
                                        t.dirty())
                                      : r.kind === `base64url`
                                        ? Kd.test(e.data) ||
                                          ((n = this._getOrReturnCtx(e, n)),
                                          q(n, {
                                            validation: `base64url`,
                                            code: K.invalid_string,
                                            message: r.message,
                                          }),
                                          t.dirty())
                                        : W.assertNever(r);
    return { status: t.value, value: e.data };
  }
  _regex(e, t, n) {
    return this.refinement((t) => e.test(t), {
      validation: t,
      code: K.invalid_string,
      ...Y.errToObj(n),
    });
  }
  _addCheck(t) {
    return new e({ ...this._def, checks: [...this._def.checks, t] });
  }
  email(e) {
    return this._addCheck({ kind: `email`, ...Y.errToObj(e) });
  }
  url(e) {
    return this._addCheck({ kind: `url`, ...Y.errToObj(e) });
  }
  emoji(e) {
    return this._addCheck({ kind: `emoji`, ...Y.errToObj(e) });
  }
  uuid(e) {
    return this._addCheck({ kind: `uuid`, ...Y.errToObj(e) });
  }
  nanoid(e) {
    return this._addCheck({ kind: `nanoid`, ...Y.errToObj(e) });
  }
  cuid(e) {
    return this._addCheck({ kind: `cuid`, ...Y.errToObj(e) });
  }
  cuid2(e) {
    return this._addCheck({ kind: `cuid2`, ...Y.errToObj(e) });
  }
  ulid(e) {
    return this._addCheck({ kind: `ulid`, ...Y.errToObj(e) });
  }
  base64(e) {
    return this._addCheck({ kind: `base64`, ...Y.errToObj(e) });
  }
  base64url(e) {
    return this._addCheck({ kind: `base64url`, ...Y.errToObj(e) });
  }
  jwt(e) {
    return this._addCheck({ kind: `jwt`, ...Y.errToObj(e) });
  }
  ip(e) {
    return this._addCheck({ kind: `ip`, ...Y.errToObj(e) });
  }
  cidr(e) {
    return this._addCheck({ kind: `cidr`, ...Y.errToObj(e) });
  }
  datetime(e) {
    return typeof e == `string`
      ? this._addCheck({
          kind: `datetime`,
          precision: null,
          offset: !1,
          local: !1,
          message: e,
        })
      : this._addCheck({
          kind: `datetime`,
          precision: e?.precision === void 0 ? null : e?.precision,
          offset: e?.offset ?? !1,
          local: e?.local ?? !1,
          ...Y.errToObj(e?.message),
        });
  }
  date(e) {
    return this._addCheck({ kind: `date`, message: e });
  }
  time(e) {
    return typeof e == `string`
      ? this._addCheck({ kind: `time`, precision: null, message: e })
      : this._addCheck({
          kind: `time`,
          precision: e?.precision === void 0 ? null : e?.precision,
          ...Y.errToObj(e?.message),
        });
  }
  duration(e) {
    return this._addCheck({ kind: `duration`, ...Y.errToObj(e) });
  }
  regex(e, t) {
    return this._addCheck({ kind: `regex`, regex: e, ...Y.errToObj(t) });
  }
  includes(e, t) {
    return this._addCheck({
      kind: `includes`,
      value: e,
      position: t?.position,
      ...Y.errToObj(t?.message),
    });
  }
  startsWith(e, t) {
    return this._addCheck({ kind: `startsWith`, value: e, ...Y.errToObj(t) });
  }
  endsWith(e, t) {
    return this._addCheck({ kind: `endsWith`, value: e, ...Y.errToObj(t) });
  }
  min(e, t) {
    return this._addCheck({ kind: `min`, value: e, ...Y.errToObj(t) });
  }
  max(e, t) {
    return this._addCheck({ kind: `max`, value: e, ...Y.errToObj(t) });
  }
  length(e, t) {
    return this._addCheck({ kind: `length`, value: e, ...Y.errToObj(t) });
  }
  nonempty(e) {
    return this.min(1, Y.errToObj(e));
  }
  trim() {
    return new e({
      ...this._def,
      checks: [...this._def.checks, { kind: `trim` }],
    });
  }
  toLowerCase() {
    return new e({
      ...this._def,
      checks: [...this._def.checks, { kind: `toLowerCase` }],
    });
  }
  toUpperCase() {
    return new e({
      ...this._def,
      checks: [...this._def.checks, { kind: `toUpperCase` }],
    });
  }
  get isDatetime() {
    return !!this._def.checks.find((e) => e.kind === `datetime`);
  }
  get isDate() {
    return !!this._def.checks.find((e) => e.kind === `date`);
  }
  get isTime() {
    return !!this._def.checks.find((e) => e.kind === `time`);
  }
  get isDuration() {
    return !!this._def.checks.find((e) => e.kind === `duration`);
  }
  get isEmail() {
    return !!this._def.checks.find((e) => e.kind === `email`);
  }
  get isURL() {
    return !!this._def.checks.find((e) => e.kind === `url`);
  }
  get isEmoji() {
    return !!this._def.checks.find((e) => e.kind === `emoji`);
  }
  get isUUID() {
    return !!this._def.checks.find((e) => e.kind === `uuid`);
  }
  get isNANOID() {
    return !!this._def.checks.find((e) => e.kind === `nanoid`);
  }
  get isCUID() {
    return !!this._def.checks.find((e) => e.kind === `cuid`);
  }
  get isCUID2() {
    return !!this._def.checks.find((e) => e.kind === `cuid2`);
  }
  get isULID() {
    return !!this._def.checks.find((e) => e.kind === `ulid`);
  }
  get isIP() {
    return !!this._def.checks.find((e) => e.kind === `ip`);
  }
  get isCIDR() {
    return !!this._def.checks.find((e) => e.kind === `cidr`);
  }
  get isBase64() {
    return !!this._def.checks.find((e) => e.kind === `base64`);
  }
  get isBase64url() {
    return !!this._def.checks.find((e) => e.kind === `base64url`);
  }
  get minLength() {
    let e = null;
    for (let t of this._def.checks)
      t.kind === `min` && (e === null || t.value > e) && (e = t.value);
    return e;
  }
  get maxLength() {
    let e = null;
    for (let t of this._def.checks)
      t.kind === `max` && (e === null || t.value < e) && (e = t.value);
    return e;
  }
};
tf.create = (e) =>
  new tf({
    checks: [],
    typeName: $.ZodString,
    coerce: e?.coerce ?? !1,
    ...X(e),
  });
function nf(e, t) {
  let n = (e.toString().split(`.`)[1] || ``).length,
    r = (t.toString().split(`.`)[1] || ``).length,
    i = n > r ? n : r;
  return (
    (Number.parseInt(e.toFixed(i).replace(`.`, ``)) %
      Number.parseInt(t.toFixed(i).replace(`.`, ``))) /
    10 ** i
  );
}
var rf = class e extends Z {
  constructor() {
    (super(...arguments),
      (this.min = this.gte),
      (this.max = this.lte),
      (this.step = this.multipleOf));
  }
  _parse(e) {
    if (
      (this._def.coerce && (e.data = Number(e.data)),
      this._getType(e) !== G.number)
    ) {
      let t = this._getOrReturnCtx(e);
      return (
        q(t, {
          code: K.invalid_type,
          expected: G.number,
          received: t.parsedType,
        }),
        J
      );
    }
    let t,
      n = new Cd();
    for (let r of this._def.checks)
      r.kind === `int`
        ? W.isInteger(e.data) ||
          ((t = this._getOrReturnCtx(e, t)),
          q(t, {
            code: K.invalid_type,
            expected: `integer`,
            received: `float`,
            message: r.message,
          }),
          n.dirty())
        : r.kind === `min`
          ? (r.inclusive ? e.data < r.value : e.data <= r.value) &&
            ((t = this._getOrReturnCtx(e, t)),
            q(t, {
              code: K.too_small,
              minimum: r.value,
              type: `number`,
              inclusive: r.inclusive,
              exact: !1,
              message: r.message,
            }),
            n.dirty())
          : r.kind === `max`
            ? (r.inclusive ? e.data > r.value : e.data >= r.value) &&
              ((t = this._getOrReturnCtx(e, t)),
              q(t, {
                code: K.too_big,
                maximum: r.value,
                type: `number`,
                inclusive: r.inclusive,
                exact: !1,
                message: r.message,
              }),
              n.dirty())
            : r.kind === `multipleOf`
              ? nf(e.data, r.value) !== 0 &&
                ((t = this._getOrReturnCtx(e, t)),
                q(t, {
                  code: K.not_multiple_of,
                  multipleOf: r.value,
                  message: r.message,
                }),
                n.dirty())
              : r.kind === `finite`
                ? Number.isFinite(e.data) ||
                  ((t = this._getOrReturnCtx(e, t)),
                  q(t, { code: K.not_finite, message: r.message }),
                  n.dirty())
                : W.assertNever(r);
    return { status: n.value, value: e.data };
  }
  gte(e, t) {
    return this.setLimit(`min`, e, !0, Y.toString(t));
  }
  gt(e, t) {
    return this.setLimit(`min`, e, !1, Y.toString(t));
  }
  lte(e, t) {
    return this.setLimit(`max`, e, !0, Y.toString(t));
  }
  lt(e, t) {
    return this.setLimit(`max`, e, !1, Y.toString(t));
  }
  setLimit(t, n, r, i) {
    return new e({
      ...this._def,
      checks: [
        ...this._def.checks,
        { kind: t, value: n, inclusive: r, message: Y.toString(i) },
      ],
    });
  }
  _addCheck(t) {
    return new e({ ...this._def, checks: [...this._def.checks, t] });
  }
  int(e) {
    return this._addCheck({ kind: `int`, message: Y.toString(e) });
  }
  positive(e) {
    return this._addCheck({
      kind: `min`,
      value: 0,
      inclusive: !1,
      message: Y.toString(e),
    });
  }
  negative(e) {
    return this._addCheck({
      kind: `max`,
      value: 0,
      inclusive: !1,
      message: Y.toString(e),
    });
  }
  nonpositive(e) {
    return this._addCheck({
      kind: `max`,
      value: 0,
      inclusive: !0,
      message: Y.toString(e),
    });
  }
  nonnegative(e) {
    return this._addCheck({
      kind: `min`,
      value: 0,
      inclusive: !0,
      message: Y.toString(e),
    });
  }
  multipleOf(e, t) {
    return this._addCheck({
      kind: `multipleOf`,
      value: e,
      message: Y.toString(t),
    });
  }
  finite(e) {
    return this._addCheck({ kind: `finite`, message: Y.toString(e) });
  }
  safe(e) {
    return this._addCheck({
      kind: `min`,
      inclusive: !0,
      value: -(2 ** 53 - 1),
      message: Y.toString(e),
    })._addCheck({
      kind: `max`,
      inclusive: !0,
      value: 2 ** 53 - 1,
      message: Y.toString(e),
    });
  }
  get minValue() {
    let e = null;
    for (let t of this._def.checks)
      t.kind === `min` && (e === null || t.value > e) && (e = t.value);
    return e;
  }
  get maxValue() {
    let e = null;
    for (let t of this._def.checks)
      t.kind === `max` && (e === null || t.value < e) && (e = t.value);
    return e;
  }
  get isInt() {
    return !!this._def.checks.find(
      (e) =>
        e.kind === `int` || (e.kind === `multipleOf` && W.isInteger(e.value)),
    );
  }
  get isFinite() {
    let e = null,
      t = null;
    for (let n of this._def.checks)
      if (n.kind === `finite` || n.kind === `int` || n.kind === `multipleOf`)
        return !0;
      else
        n.kind === `min`
          ? (t === null || n.value > t) && (t = n.value)
          : n.kind === `max` && (e === null || n.value < e) && (e = n.value);
    return Number.isFinite(t) && Number.isFinite(e);
  }
};
rf.create = (e) =>
  new rf({
    checks: [],
    typeName: $.ZodNumber,
    coerce: e?.coerce || !1,
    ...X(e),
  });
var af = class e extends Z {
  constructor() {
    (super(...arguments), (this.min = this.gte), (this.max = this.lte));
  }
  _parse(e) {
    if (this._def.coerce)
      try {
        e.data = BigInt(e.data);
      } catch {
        return this._getInvalidInput(e);
      }
    if (this._getType(e) !== G.bigint) return this._getInvalidInput(e);
    let t,
      n = new Cd();
    for (let r of this._def.checks)
      r.kind === `min`
        ? (r.inclusive ? e.data < r.value : e.data <= r.value) &&
          ((t = this._getOrReturnCtx(e, t)),
          q(t, {
            code: K.too_small,
            type: `bigint`,
            minimum: r.value,
            inclusive: r.inclusive,
            message: r.message,
          }),
          n.dirty())
        : r.kind === `max`
          ? (r.inclusive ? e.data > r.value : e.data >= r.value) &&
            ((t = this._getOrReturnCtx(e, t)),
            q(t, {
              code: K.too_big,
              type: `bigint`,
              maximum: r.value,
              inclusive: r.inclusive,
              message: r.message,
            }),
            n.dirty())
          : r.kind === `multipleOf`
            ? e.data % r.value !== BigInt(0) &&
              ((t = this._getOrReturnCtx(e, t)),
              q(t, {
                code: K.not_multiple_of,
                multipleOf: r.value,
                message: r.message,
              }),
              n.dirty())
            : W.assertNever(r);
    return { status: n.value, value: e.data };
  }
  _getInvalidInput(e) {
    let t = this._getOrReturnCtx(e);
    return (
      q(t, {
        code: K.invalid_type,
        expected: G.bigint,
        received: t.parsedType,
      }),
      J
    );
  }
  gte(e, t) {
    return this.setLimit(`min`, e, !0, Y.toString(t));
  }
  gt(e, t) {
    return this.setLimit(`min`, e, !1, Y.toString(t));
  }
  lte(e, t) {
    return this.setLimit(`max`, e, !0, Y.toString(t));
  }
  lt(e, t) {
    return this.setLimit(`max`, e, !1, Y.toString(t));
  }
  setLimit(t, n, r, i) {
    return new e({
      ...this._def,
      checks: [
        ...this._def.checks,
        { kind: t, value: n, inclusive: r, message: Y.toString(i) },
      ],
    });
  }
  _addCheck(t) {
    return new e({ ...this._def, checks: [...this._def.checks, t] });
  }
  positive(e) {
    return this._addCheck({
      kind: `min`,
      value: BigInt(0),
      inclusive: !1,
      message: Y.toString(e),
    });
  }
  negative(e) {
    return this._addCheck({
      kind: `max`,
      value: BigInt(0),
      inclusive: !1,
      message: Y.toString(e),
    });
  }
  nonpositive(e) {
    return this._addCheck({
      kind: `max`,
      value: BigInt(0),
      inclusive: !0,
      message: Y.toString(e),
    });
  }
  nonnegative(e) {
    return this._addCheck({
      kind: `min`,
      value: BigInt(0),
      inclusive: !0,
      message: Y.toString(e),
    });
  }
  multipleOf(e, t) {
    return this._addCheck({
      kind: `multipleOf`,
      value: e,
      message: Y.toString(t),
    });
  }
  get minValue() {
    let e = null;
    for (let t of this._def.checks)
      t.kind === `min` && (e === null || t.value > e) && (e = t.value);
    return e;
  }
  get maxValue() {
    let e = null;
    for (let t of this._def.checks)
      t.kind === `max` && (e === null || t.value < e) && (e = t.value);
    return e;
  }
};
af.create = (e) =>
  new af({
    checks: [],
    typeName: $.ZodBigInt,
    coerce: e?.coerce ?? !1,
    ...X(e),
  });
var of = class extends Z {
  _parse(e) {
    if (
      (this._def.coerce && (e.data = !!e.data), this._getType(e) !== G.boolean)
    ) {
      let t = this._getOrReturnCtx(e);
      return (
        q(t, {
          code: K.invalid_type,
          expected: G.boolean,
          received: t.parsedType,
        }),
        J
      );
    }
    return Td(e.data);
  }
};
of.create = (e) =>
  new of({ typeName: $.ZodBoolean, coerce: e?.coerce || !1, ...X(e) });
var sf = class e extends Z {
  _parse(e) {
    if (
      (this._def.coerce && (e.data = new Date(e.data)),
      this._getType(e) !== G.date)
    ) {
      let t = this._getOrReturnCtx(e);
      return (
        q(t, {
          code: K.invalid_type,
          expected: G.date,
          received: t.parsedType,
        }),
        J
      );
    }
    if (Number.isNaN(e.data.getTime()))
      return (q(this._getOrReturnCtx(e), { code: K.invalid_date }), J);
    let t = new Cd(),
      n;
    for (let r of this._def.checks)
      r.kind === `min`
        ? e.data.getTime() < r.value &&
          ((n = this._getOrReturnCtx(e, n)),
          q(n, {
            code: K.too_small,
            message: r.message,
            inclusive: !0,
            exact: !1,
            minimum: r.value,
            type: `date`,
          }),
          t.dirty())
        : r.kind === `max`
          ? e.data.getTime() > r.value &&
            ((n = this._getOrReturnCtx(e, n)),
            q(n, {
              code: K.too_big,
              message: r.message,
              inclusive: !0,
              exact: !1,
              maximum: r.value,
              type: `date`,
            }),
            t.dirty())
          : W.assertNever(r);
    return { status: t.value, value: new Date(e.data.getTime()) };
  }
  _addCheck(t) {
    return new e({ ...this._def, checks: [...this._def.checks, t] });
  }
  min(e, t) {
    return this._addCheck({
      kind: `min`,
      value: e.getTime(),
      message: Y.toString(t),
    });
  }
  max(e, t) {
    return this._addCheck({
      kind: `max`,
      value: e.getTime(),
      message: Y.toString(t),
    });
  }
  get minDate() {
    let e = null;
    for (let t of this._def.checks)
      t.kind === `min` && (e === null || t.value > e) && (e = t.value);
    return e == null ? null : new Date(e);
  }
  get maxDate() {
    let e = null;
    for (let t of this._def.checks)
      t.kind === `max` && (e === null || t.value < e) && (e = t.value);
    return e == null ? null : new Date(e);
  }
};
sf.create = (e) =>
  new sf({ checks: [], coerce: e?.coerce || !1, typeName: $.ZodDate, ...X(e) });
var cf = class extends Z {
  _parse(e) {
    if (this._getType(e) !== G.symbol) {
      let t = this._getOrReturnCtx(e);
      return (
        q(t, {
          code: K.invalid_type,
          expected: G.symbol,
          received: t.parsedType,
        }),
        J
      );
    }
    return Td(e.data);
  }
};
cf.create = (e) => new cf({ typeName: $.ZodSymbol, ...X(e) });
var lf = class extends Z {
  _parse(e) {
    if (this._getType(e) !== G.undefined) {
      let t = this._getOrReturnCtx(e);
      return (
        q(t, {
          code: K.invalid_type,
          expected: G.undefined,
          received: t.parsedType,
        }),
        J
      );
    }
    return Td(e.data);
  }
};
lf.create = (e) => new lf({ typeName: $.ZodUndefined, ...X(e) });
var uf = class extends Z {
  _parse(e) {
    if (this._getType(e) !== G.null) {
      let t = this._getOrReturnCtx(e);
      return (
        q(t, {
          code: K.invalid_type,
          expected: G.null,
          received: t.parsedType,
        }),
        J
      );
    }
    return Td(e.data);
  }
};
uf.create = (e) => new uf({ typeName: $.ZodNull, ...X(e) });
var df = class extends Z {
  constructor() {
    (super(...arguments), (this._any = !0));
  }
  _parse(e) {
    return Td(e.data);
  }
};
df.create = (e) => new df({ typeName: $.ZodAny, ...X(e) });
var ff = class extends Z {
  constructor() {
    (super(...arguments), (this._unknown = !0));
  }
  _parse(e) {
    return Td(e.data);
  }
};
ff.create = (e) => new ff({ typeName: $.ZodUnknown, ...X(e) });
var pf = class extends Z {
  _parse(e) {
    let t = this._getOrReturnCtx(e);
    return (
      q(t, { code: K.invalid_type, expected: G.never, received: t.parsedType }),
      J
    );
  }
};
pf.create = (e) => new pf({ typeName: $.ZodNever, ...X(e) });
var mf = class extends Z {
  _parse(e) {
    if (this._getType(e) !== G.undefined) {
      let t = this._getOrReturnCtx(e);
      return (
        q(t, {
          code: K.invalid_type,
          expected: G.void,
          received: t.parsedType,
        }),
        J
      );
    }
    return Td(e.data);
  }
};
mf.create = (e) => new mf({ typeName: $.ZodVoid, ...X(e) });
var hf = class e extends Z {
  _parse(e) {
    let { ctx: t, status: n } = this._processInputParams(e),
      r = this._def;
    if (t.parsedType !== G.array)
      return (
        q(t, {
          code: K.invalid_type,
          expected: G.array,
          received: t.parsedType,
        }),
        J
      );
    if (r.exactLength !== null) {
      let e = t.data.length > r.exactLength.value,
        i = t.data.length < r.exactLength.value;
      (e || i) &&
        (q(t, {
          code: e ? K.too_big : K.too_small,
          minimum: i ? r.exactLength.value : void 0,
          maximum: e ? r.exactLength.value : void 0,
          type: `array`,
          inclusive: !0,
          exact: !0,
          message: r.exactLength.message,
        }),
        n.dirty());
    }
    if (
      (r.minLength !== null &&
        t.data.length < r.minLength.value &&
        (q(t, {
          code: K.too_small,
          minimum: r.minLength.value,
          type: `array`,
          inclusive: !0,
          exact: !1,
          message: r.minLength.message,
        }),
        n.dirty()),
      r.maxLength !== null &&
        t.data.length > r.maxLength.value &&
        (q(t, {
          code: K.too_big,
          maximum: r.maxLength.value,
          type: `array`,
          inclusive: !0,
          exact: !1,
          message: r.maxLength.message,
        }),
        n.dirty()),
      t.common.async)
    )
      return Promise.all(
        [...t.data].map((e, n) => r.type._parseAsync(new Ad(t, e, t.path, n))),
      ).then((e) => Cd.mergeArray(n, e));
    let i = [...t.data].map((e, n) =>
      r.type._parseSync(new Ad(t, e, t.path, n)),
    );
    return Cd.mergeArray(n, i);
  }
  get element() {
    return this._def.type;
  }
  min(t, n) {
    return new e({
      ...this._def,
      minLength: { value: t, message: Y.toString(n) },
    });
  }
  max(t, n) {
    return new e({
      ...this._def,
      maxLength: { value: t, message: Y.toString(n) },
    });
  }
  length(t, n) {
    return new e({
      ...this._def,
      exactLength: { value: t, message: Y.toString(n) },
    });
  }
  nonempty(e) {
    return this.min(1, e);
  }
};
hf.create = (e, t) =>
  new hf({
    type: e,
    minLength: null,
    maxLength: null,
    exactLength: null,
    typeName: $.ZodArray,
    ...X(t),
  });
function gf(e) {
  if (e instanceof _f) {
    let t = {};
    for (let n in e.shape) {
      let r = e.shape[n];
      t[n] = Ff.create(gf(r));
    }
    return new _f({ ...e._def, shape: () => t });
  } else if (e instanceof hf) return new hf({ ...e._def, type: gf(e.element) });
  else if (e instanceof Ff) return Ff.create(gf(e.unwrap()));
  else if (e instanceof If) return If.create(gf(e.unwrap()));
  else if (e instanceof Cf) return Cf.create(e.items.map((e) => gf(e)));
  else return e;
}
var _f = class e extends Z {
  constructor() {
    (super(...arguments),
      (this._cached = null),
      (this.nonstrict = this.passthrough),
      (this.augment = this.extend));
  }
  _getCached() {
    if (this._cached !== null) return this._cached;
    let e = this._def.shape(),
      t = W.objectKeys(e);
    return ((this._cached = { shape: e, keys: t }), this._cached);
  }
  _parse(e) {
    if (this._getType(e) !== G.object) {
      let t = this._getOrReturnCtx(e);
      return (
        q(t, {
          code: K.invalid_type,
          expected: G.object,
          received: t.parsedType,
        }),
        J
      );
    }
    let { status: t, ctx: n } = this._processInputParams(e),
      { shape: r, keys: i } = this._getCached(),
      a = [];
    if (!(
      this._def.catchall instanceof pf && this._def.unknownKeys === `strip`
    ))
      for (let e in n.data) i.includes(e) || a.push(e);
    let o = [];
    for (let e of i) {
      let t = r[e],
        i = n.data[e];
      o.push({
        key: { status: `valid`, value: e },
        value: t._parse(new Ad(n, i, n.path, e)),
        alwaysSet: e in n.data,
      });
    }
    if (this._def.catchall instanceof pf) {
      let e = this._def.unknownKeys;
      if (e === `passthrough`)
        for (let e of a)
          o.push({
            key: { status: `valid`, value: e },
            value: { status: `valid`, value: n.data[e] },
          });
      else if (e === `strict`)
        a.length > 0 &&
          (q(n, { code: K.unrecognized_keys, keys: a }), t.dirty());
      else if (e !== `strip`)
        throw Error(`Internal ZodObject error: invalid unknownKeys value.`);
    } else {
      let e = this._def.catchall;
      for (let t of a) {
        let r = n.data[t];
        o.push({
          key: { status: `valid`, value: t },
          value: e._parse(new Ad(n, r, n.path, t)),
          alwaysSet: t in n.data,
        });
      }
    }
    return n.common.async
      ? Promise.resolve()
          .then(async () => {
            let e = [];
            for (let t of o) {
              let n = await t.key,
                r = await t.value;
              e.push({ key: n, value: r, alwaysSet: t.alwaysSet });
            }
            return e;
          })
          .then((e) => Cd.mergeObjectSync(t, e))
      : Cd.mergeObjectSync(t, o);
  }
  get shape() {
    return this._def.shape();
  }
  strict(t) {
    return (
      Y.errToObj,
      new e({
        ...this._def,
        unknownKeys: `strict`,
        ...(t === void 0
          ? {}
          : {
              errorMap: (e, n) => {
                let r = this._def.errorMap?.(e, n).message ?? n.defaultError;
                return e.code === `unrecognized_keys`
                  ? { message: Y.errToObj(t).message ?? r }
                  : { message: r };
              },
            }),
      })
    );
  }
  strip() {
    return new e({ ...this._def, unknownKeys: `strip` });
  }
  passthrough() {
    return new e({ ...this._def, unknownKeys: `passthrough` });
  }
  extend(t) {
    return new e({
      ...this._def,
      shape: () => ({ ...this._def.shape(), ...t }),
    });
  }
  merge(t) {
    return new e({
      unknownKeys: t._def.unknownKeys,
      catchall: t._def.catchall,
      shape: () => ({ ...this._def.shape(), ...t._def.shape() }),
      typeName: $.ZodObject,
    });
  }
  setKey(e, t) {
    return this.augment({ [e]: t });
  }
  catchall(t) {
    return new e({ ...this._def, catchall: t });
  }
  pick(t) {
    let n = {};
    for (let e of W.objectKeys(t))
      t[e] && this.shape[e] && (n[e] = this.shape[e]);
    return new e({ ...this._def, shape: () => n });
  }
  omit(t) {
    let n = {};
    for (let e of W.objectKeys(this.shape)) t[e] || (n[e] = this.shape[e]);
    return new e({ ...this._def, shape: () => n });
  }
  deepPartial() {
    return gf(this);
  }
  partial(t) {
    let n = {};
    for (let e of W.objectKeys(this.shape)) {
      let r = this.shape[e];
      t && !t[e] ? (n[e] = r) : (n[e] = r.optional());
    }
    return new e({ ...this._def, shape: () => n });
  }
  required(t) {
    let n = {};
    for (let e of W.objectKeys(this.shape))
      if (t && !t[e]) n[e] = this.shape[e];
      else {
        let t = this.shape[e];
        for (; t instanceof Ff;) t = t._def.innerType;
        n[e] = t;
      }
    return new e({ ...this._def, shape: () => n });
  }
  keyof() {
    return Af(W.objectKeys(this.shape));
  }
};
((_f.create = (e, t) =>
  new _f({
    shape: () => e,
    unknownKeys: `strip`,
    catchall: pf.create(),
    typeName: $.ZodObject,
    ...X(t),
  })),
  (_f.strictCreate = (e, t) =>
    new _f({
      shape: () => e,
      unknownKeys: `strict`,
      catchall: pf.create(),
      typeName: $.ZodObject,
      ...X(t),
    })),
  (_f.lazycreate = (e, t) =>
    new _f({
      shape: e,
      unknownKeys: `strip`,
      catchall: pf.create(),
      typeName: $.ZodObject,
      ...X(t),
    })));
var vf = class extends Z {
  _parse(e) {
    let { ctx: t } = this._processInputParams(e),
      n = this._def.options;
    function r(e) {
      for (let t of e) if (t.result.status === `valid`) return t.result;
      for (let n of e)
        if (n.result.status === `dirty`)
          return (t.common.issues.push(...n.ctx.common.issues), n.result);
      let n = e.map((e) => new vd(e.ctx.common.issues));
      return (q(t, { code: K.invalid_union, unionErrors: n }), J);
    }
    if (t.common.async)
      return Promise.all(
        n.map(async (e) => {
          let n = { ...t, common: { ...t.common, issues: [] }, parent: null };
          return {
            result: await e._parseAsync({
              data: t.data,
              path: t.path,
              parent: n,
            }),
            ctx: n,
          };
        }),
      ).then(r);
    {
      let e,
        r = [];
      for (let i of n) {
        let n = { ...t, common: { ...t.common, issues: [] }, parent: null },
          a = i._parseSync({ data: t.data, path: t.path, parent: n });
        if (a.status === `valid`) return a;
        (a.status === `dirty` && !e && (e = { result: a, ctx: n }),
          n.common.issues.length && r.push(n.common.issues));
      }
      if (e) return (t.common.issues.push(...e.ctx.common.issues), e.result);
      let i = r.map((e) => new vd(e));
      return (q(t, { code: K.invalid_union, unionErrors: i }), J);
    }
  }
  get options() {
    return this._def.options;
  }
};
vf.create = (e, t) => new vf({ options: e, typeName: $.ZodUnion, ...X(t) });
var yf = (e) =>
    e instanceof Of
      ? yf(e.schema)
      : e instanceof Pf
        ? yf(e.innerType())
        : e instanceof kf
          ? [e.value]
          : e instanceof jf
            ? e.options
            : e instanceof Mf
              ? W.objectValues(e.enum)
              : e instanceof Lf
                ? yf(e._def.innerType)
                : e instanceof lf
                  ? [void 0]
                  : e instanceof uf
                    ? [null]
                    : e instanceof Ff
                      ? [void 0, ...yf(e.unwrap())]
                      : e instanceof If
                        ? [null, ...yf(e.unwrap())]
                        : e instanceof Bf || e instanceof Hf
                          ? yf(e.unwrap())
                          : e instanceof Rf
                            ? yf(e._def.innerType)
                            : [],
  bf = class e extends Z {
    _parse(e) {
      let { ctx: t } = this._processInputParams(e);
      if (t.parsedType !== G.object)
        return (
          q(t, {
            code: K.invalid_type,
            expected: G.object,
            received: t.parsedType,
          }),
          J
        );
      let n = this.discriminator,
        r = t.data[n],
        i = this.optionsMap.get(r);
      return i
        ? t.common.async
          ? i._parseAsync({ data: t.data, path: t.path, parent: t })
          : i._parseSync({ data: t.data, path: t.path, parent: t })
        : (q(t, {
            code: K.invalid_union_discriminator,
            options: Array.from(this.optionsMap.keys()),
            path: [n],
          }),
          J);
    }
    get discriminator() {
      return this._def.discriminator;
    }
    get options() {
      return this._def.options;
    }
    get optionsMap() {
      return this._def.optionsMap;
    }
    static create(t, n, r) {
      let i = new Map();
      for (let e of n) {
        let n = yf(e.shape[t]);
        if (!n.length)
          throw Error(
            `A discriminator value for key \`${t}\` could not be extracted from all schema options`,
          );
        for (let r of n) {
          if (i.has(r))
            throw Error(
              `Discriminator property ${String(t)} has duplicate value ${String(r)}`,
            );
          i.set(r, e);
        }
      }
      return new e({
        typeName: $.ZodDiscriminatedUnion,
        discriminator: t,
        options: n,
        optionsMap: i,
        ...X(r),
      });
    }
  };
function xf(e, t) {
  let n = _d(e),
    r = _d(t);
  if (e === t) return { valid: !0, data: e };
  if (n === G.object && r === G.object) {
    let n = W.objectKeys(t),
      r = W.objectKeys(e).filter((e) => n.indexOf(e) !== -1),
      i = { ...e, ...t };
    for (let n of r) {
      let r = xf(e[n], t[n]);
      if (!r.valid) return { valid: !1 };
      i[n] = r.data;
    }
    return { valid: !0, data: i };
  } else if (n === G.array && r === G.array) {
    if (e.length !== t.length) return { valid: !1 };
    let n = [];
    for (let r = 0; r < e.length; r++) {
      let i = e[r],
        a = t[r],
        o = xf(i, a);
      if (!o.valid) return { valid: !1 };
      n.push(o.data);
    }
    return { valid: !0, data: n };
  } else if (n === G.date && r === G.date && +e == +t)
    return { valid: !0, data: e };
  else return { valid: !1 };
}
var Sf = class extends Z {
  _parse(e) {
    let { status: t, ctx: n } = this._processInputParams(e),
      r = (e, r) => {
        if (Ed(e) || Ed(r)) return J;
        let i = xf(e.value, r.value);
        return i.valid
          ? ((Dd(e) || Dd(r)) && t.dirty(), { status: t.value, value: i.data })
          : (q(n, { code: K.invalid_intersection_types }), J);
      };
    return n.common.async
      ? Promise.all([
          this._def.left._parseAsync({ data: n.data, path: n.path, parent: n }),
          this._def.right._parseAsync({
            data: n.data,
            path: n.path,
            parent: n,
          }),
        ]).then(([e, t]) => r(e, t))
      : r(
          this._def.left._parseSync({ data: n.data, path: n.path, parent: n }),
          this._def.right._parseSync({ data: n.data, path: n.path, parent: n }),
        );
  }
};
Sf.create = (e, t, n) =>
  new Sf({ left: e, right: t, typeName: $.ZodIntersection, ...X(n) });
var Cf = class e extends Z {
  _parse(e) {
    let { status: t, ctx: n } = this._processInputParams(e);
    if (n.parsedType !== G.array)
      return (
        q(n, {
          code: K.invalid_type,
          expected: G.array,
          received: n.parsedType,
        }),
        J
      );
    if (n.data.length < this._def.items.length)
      return (
        q(n, {
          code: K.too_small,
          minimum: this._def.items.length,
          inclusive: !0,
          exact: !1,
          type: `array`,
        }),
        J
      );
    !this._def.rest &&
      n.data.length > this._def.items.length &&
      (q(n, {
        code: K.too_big,
        maximum: this._def.items.length,
        inclusive: !0,
        exact: !1,
        type: `array`,
      }),
      t.dirty());
    let r = [...n.data]
      .map((e, t) => {
        let r = this._def.items[t] || this._def.rest;
        return r ? r._parse(new Ad(n, e, n.path, t)) : null;
      })
      .filter((e) => !!e);
    return n.common.async
      ? Promise.all(r).then((e) => Cd.mergeArray(t, e))
      : Cd.mergeArray(t, r);
  }
  get items() {
    return this._def.items;
  }
  rest(t) {
    return new e({ ...this._def, rest: t });
  }
};
Cf.create = (e, t) => {
  if (!Array.isArray(e))
    throw Error(`You must pass an array of schemas to z.tuple([ ... ])`);
  return new Cf({ items: e, typeName: $.ZodTuple, rest: null, ...X(t) });
};
var wf = class e extends Z {
    get keySchema() {
      return this._def.keyType;
    }
    get valueSchema() {
      return this._def.valueType;
    }
    _parse(e) {
      let { status: t, ctx: n } = this._processInputParams(e);
      if (n.parsedType !== G.object)
        return (
          q(n, {
            code: K.invalid_type,
            expected: G.object,
            received: n.parsedType,
          }),
          J
        );
      let r = [],
        i = this._def.keyType,
        a = this._def.valueType;
      for (let e in n.data)
        r.push({
          key: i._parse(new Ad(n, e, n.path, e)),
          value: a._parse(new Ad(n, n.data[e], n.path, e)),
          alwaysSet: e in n.data,
        });
      return n.common.async
        ? Cd.mergeObjectAsync(t, r)
        : Cd.mergeObjectSync(t, r);
    }
    get element() {
      return this._def.valueType;
    }
    static create(t, n, r) {
      return n instanceof Z
        ? new e({ keyType: t, valueType: n, typeName: $.ZodRecord, ...X(r) })
        : new e({
            keyType: tf.create(),
            valueType: t,
            typeName: $.ZodRecord,
            ...X(n),
          });
    }
  },
  Tf = class extends Z {
    get keySchema() {
      return this._def.keyType;
    }
    get valueSchema() {
      return this._def.valueType;
    }
    _parse(e) {
      let { status: t, ctx: n } = this._processInputParams(e);
      if (n.parsedType !== G.map)
        return (
          q(n, {
            code: K.invalid_type,
            expected: G.map,
            received: n.parsedType,
          }),
          J
        );
      let r = this._def.keyType,
        i = this._def.valueType,
        a = [...n.data.entries()].map(([e, t], a) => ({
          key: r._parse(new Ad(n, e, n.path, [a, `key`])),
          value: i._parse(new Ad(n, t, n.path, [a, `value`])),
        }));
      if (n.common.async) {
        let e = new Map();
        return Promise.resolve().then(async () => {
          for (let n of a) {
            let r = await n.key,
              i = await n.value;
            if (r.status === `aborted` || i.status === `aborted`) return J;
            ((r.status === `dirty` || i.status === `dirty`) && t.dirty(),
              e.set(r.value, i.value));
          }
          return { status: t.value, value: e };
        });
      } else {
        let e = new Map();
        for (let n of a) {
          let r = n.key,
            i = n.value;
          if (r.status === `aborted` || i.status === `aborted`) return J;
          ((r.status === `dirty` || i.status === `dirty`) && t.dirty(),
            e.set(r.value, i.value));
        }
        return { status: t.value, value: e };
      }
    }
  };
Tf.create = (e, t, n) =>
  new Tf({ valueType: t, keyType: e, typeName: $.ZodMap, ...X(n) });
var Ef = class e extends Z {
  _parse(e) {
    let { status: t, ctx: n } = this._processInputParams(e);
    if (n.parsedType !== G.set)
      return (
        q(n, { code: K.invalid_type, expected: G.set, received: n.parsedType }),
        J
      );
    let r = this._def;
    (r.minSize !== null &&
      n.data.size < r.minSize.value &&
      (q(n, {
        code: K.too_small,
        minimum: r.minSize.value,
        type: `set`,
        inclusive: !0,
        exact: !1,
        message: r.minSize.message,
      }),
      t.dirty()),
      r.maxSize !== null &&
        n.data.size > r.maxSize.value &&
        (q(n, {
          code: K.too_big,
          maximum: r.maxSize.value,
          type: `set`,
          inclusive: !0,
          exact: !1,
          message: r.maxSize.message,
        }),
        t.dirty()));
    let i = this._def.valueType;
    function a(e) {
      let n = new Set();
      for (let r of e) {
        if (r.status === `aborted`) return J;
        (r.status === `dirty` && t.dirty(), n.add(r.value));
      }
      return { status: t.value, value: n };
    }
    let o = [...n.data.values()].map((e, t) =>
      i._parse(new Ad(n, e, n.path, t)),
    );
    return n.common.async ? Promise.all(o).then((e) => a(e)) : a(o);
  }
  min(t, n) {
    return new e({
      ...this._def,
      minSize: { value: t, message: Y.toString(n) },
    });
  }
  max(t, n) {
    return new e({
      ...this._def,
      maxSize: { value: t, message: Y.toString(n) },
    });
  }
  size(e, t) {
    return this.min(e, t).max(e, t);
  }
  nonempty(e) {
    return this.min(1, e);
  }
};
Ef.create = (e, t) =>
  new Ef({
    valueType: e,
    minSize: null,
    maxSize: null,
    typeName: $.ZodSet,
    ...X(t),
  });
var Df = class e extends Z {
    constructor() {
      (super(...arguments), (this.validate = this.implement));
    }
    _parse(e) {
      let { ctx: t } = this._processInputParams(e);
      if (t.parsedType !== G.function)
        return (
          q(t, {
            code: K.invalid_type,
            expected: G.function,
            received: t.parsedType,
          }),
          J
        );
      function n(e, n) {
        return Sd({
          data: e,
          path: t.path,
          errorMaps: [
            t.common.contextualErrorMap,
            t.schemaErrorMap,
            xd(),
            yd,
          ].filter((e) => !!e),
          issueData: { code: K.invalid_arguments, argumentsError: n },
        });
      }
      function r(e, n) {
        return Sd({
          data: e,
          path: t.path,
          errorMaps: [
            t.common.contextualErrorMap,
            t.schemaErrorMap,
            xd(),
            yd,
          ].filter((e) => !!e),
          issueData: { code: K.invalid_return_type, returnTypeError: n },
        });
      }
      let i = { errorMap: t.common.contextualErrorMap },
        a = t.data;
      if (this._def.returns instanceof Nf) {
        let e = this;
        return Td(async function (...t) {
          let o = new vd([]),
            s = await e._def.args.parseAsync(t, i).catch((e) => {
              throw (o.addIssue(n(t, e)), o);
            }),
            c = await Reflect.apply(a, this, s);
          return await e._def.returns._def.type.parseAsync(c, i).catch((e) => {
            throw (o.addIssue(r(c, e)), o);
          });
        });
      } else {
        let e = this;
        return Td(function (...t) {
          let o = e._def.args.safeParse(t, i);
          if (!o.success) throw new vd([n(t, o.error)]);
          let s = Reflect.apply(a, this, o.data),
            c = e._def.returns.safeParse(s, i);
          if (!c.success) throw new vd([r(s, c.error)]);
          return c.data;
        });
      }
    }
    parameters() {
      return this._def.args;
    }
    returnType() {
      return this._def.returns;
    }
    args(...t) {
      return new e({ ...this._def, args: Cf.create(t).rest(ff.create()) });
    }
    returns(t) {
      return new e({ ...this._def, returns: t });
    }
    implement(e) {
      return this.parse(e);
    }
    strictImplement(e) {
      return this.parse(e);
    }
    static create(t, n, r) {
      return new e({
        args: t || Cf.create([]).rest(ff.create()),
        returns: n || ff.create(),
        typeName: $.ZodFunction,
        ...X(r),
      });
    }
  },
  Of = class extends Z {
    get schema() {
      return this._def.getter();
    }
    _parse(e) {
      let { ctx: t } = this._processInputParams(e);
      return this._def
        .getter()
        ._parse({ data: t.data, path: t.path, parent: t });
    }
  };
Of.create = (e, t) => new Of({ getter: e, typeName: $.ZodLazy, ...X(t) });
var kf = class extends Z {
  _parse(e) {
    if (e.data !== this._def.value) {
      let t = this._getOrReturnCtx(e);
      return (
        q(t, {
          received: t.data,
          code: K.invalid_literal,
          expected: this._def.value,
        }),
        J
      );
    }
    return { status: `valid`, value: e.data };
  }
  get value() {
    return this._def.value;
  }
};
kf.create = (e, t) => new kf({ value: e, typeName: $.ZodLiteral, ...X(t) });
function Af(e, t) {
  return new jf({ values: e, typeName: $.ZodEnum, ...X(t) });
}
var jf = class e extends Z {
  _parse(e) {
    if (typeof e.data != `string`) {
      let t = this._getOrReturnCtx(e),
        n = this._def.values;
      return (
        q(t, {
          expected: W.joinValues(n),
          received: t.parsedType,
          code: K.invalid_type,
        }),
        J
      );
    }
    if (
      ((this._cache ||= new Set(this._def.values)), !this._cache.has(e.data))
    ) {
      let t = this._getOrReturnCtx(e),
        n = this._def.values;
      return (
        q(t, { received: t.data, code: K.invalid_enum_value, options: n }),
        J
      );
    }
    return Td(e.data);
  }
  get options() {
    return this._def.values;
  }
  get enum() {
    let e = {};
    for (let t of this._def.values) e[t] = t;
    return e;
  }
  get Values() {
    let e = {};
    for (let t of this._def.values) e[t] = t;
    return e;
  }
  get Enum() {
    let e = {};
    for (let t of this._def.values) e[t] = t;
    return e;
  }
  extract(t, n = this._def) {
    return e.create(t, { ...this._def, ...n });
  }
  exclude(t, n = this._def) {
    return e.create(
      this.options.filter((e) => !t.includes(e)),
      { ...this._def, ...n },
    );
  }
};
jf.create = Af;
var Mf = class extends Z {
  _parse(e) {
    let t = W.getValidEnumValues(this._def.values),
      n = this._getOrReturnCtx(e);
    if (n.parsedType !== G.string && n.parsedType !== G.number) {
      let e = W.objectValues(t);
      return (
        q(n, {
          expected: W.joinValues(e),
          received: n.parsedType,
          code: K.invalid_type,
        }),
        J
      );
    }
    if (
      ((this._cache ||= new Set(W.getValidEnumValues(this._def.values))),
      !this._cache.has(e.data))
    ) {
      let e = W.objectValues(t);
      return (
        q(n, { received: n.data, code: K.invalid_enum_value, options: e }),
        J
      );
    }
    return Td(e.data);
  }
  get enum() {
    return this._def.values;
  }
};
Mf.create = (e, t) => new Mf({ values: e, typeName: $.ZodNativeEnum, ...X(t) });
var Nf = class extends Z {
  unwrap() {
    return this._def.type;
  }
  _parse(e) {
    let { ctx: t } = this._processInputParams(e);
    return t.parsedType !== G.promise && t.common.async === !1
      ? (q(t, {
          code: K.invalid_type,
          expected: G.promise,
          received: t.parsedType,
        }),
        J)
      : Td(
          (t.parsedType === G.promise ? t.data : Promise.resolve(t.data)).then(
            (e) =>
              this._def.type.parseAsync(e, {
                path: t.path,
                errorMap: t.common.contextualErrorMap,
              }),
          ),
        );
  }
};
Nf.create = (e, t) => new Nf({ type: e, typeName: $.ZodPromise, ...X(t) });
var Pf = class extends Z {
  innerType() {
    return this._def.schema;
  }
  sourceType() {
    return this._def.schema._def.typeName === $.ZodEffects
      ? this._def.schema.sourceType()
      : this._def.schema;
  }
  _parse(e) {
    let { status: t, ctx: n } = this._processInputParams(e),
      r = this._def.effect || null,
      i = {
        addIssue: (e) => {
          (q(n, e), e.fatal ? t.abort() : t.dirty());
        },
        get path() {
          return n.path;
        },
      };
    if (((i.addIssue = i.addIssue.bind(i)), r.type === `preprocess`)) {
      let e = r.transform(n.data, i);
      if (n.common.async)
        return Promise.resolve(e).then(async (e) => {
          if (t.value === `aborted`) return J;
          let r = await this._def.schema._parseAsync({
            data: e,
            path: n.path,
            parent: n,
          });
          return r.status === `aborted`
            ? J
            : r.status === `dirty` || t.value === `dirty`
              ? wd(r.value)
              : r;
        });
      {
        if (t.value === `aborted`) return J;
        let r = this._def.schema._parseSync({
          data: e,
          path: n.path,
          parent: n,
        });
        return r.status === `aborted`
          ? J
          : r.status === `dirty` || t.value === `dirty`
            ? wd(r.value)
            : r;
      }
    }
    if (r.type === `refinement`) {
      let e = (e) => {
        let t = r.refinement(e, i);
        if (n.common.async) return Promise.resolve(t);
        if (t instanceof Promise)
          throw Error(
            `Async refinement encountered during synchronous parse operation. Use .parseAsync instead.`,
          );
        return e;
      };
      if (n.common.async === !1) {
        let r = this._def.schema._parseSync({
          data: n.data,
          path: n.path,
          parent: n,
        });
        return r.status === `aborted`
          ? J
          : (r.status === `dirty` && t.dirty(),
            e(r.value),
            { status: t.value, value: r.value });
      } else
        return this._def.schema
          ._parseAsync({ data: n.data, path: n.path, parent: n })
          .then((n) =>
            n.status === `aborted`
              ? J
              : (n.status === `dirty` && t.dirty(),
                e(n.value).then(() => ({ status: t.value, value: n.value }))),
          );
    }
    if (r.type === `transform`)
      if (n.common.async === !1) {
        let e = this._def.schema._parseSync({
          data: n.data,
          path: n.path,
          parent: n,
        });
        if (!Od(e)) return J;
        let a = r.transform(e.value, i);
        if (a instanceof Promise)
          throw Error(
            `Asynchronous transform encountered during synchronous parse operation. Use .parseAsync instead.`,
          );
        return { status: t.value, value: a };
      } else
        return this._def.schema
          ._parseAsync({ data: n.data, path: n.path, parent: n })
          .then((e) =>
            Od(e)
              ? Promise.resolve(r.transform(e.value, i)).then((e) => ({
                  status: t.value,
                  value: e,
                }))
              : J,
          );
    W.assertNever(r);
  }
};
((Pf.create = (e, t, n) =>
  new Pf({ schema: e, typeName: $.ZodEffects, effect: t, ...X(n) })),
  (Pf.createWithPreprocess = (e, t, n) =>
    new Pf({
      schema: t,
      effect: { type: `preprocess`, transform: e },
      typeName: $.ZodEffects,
      ...X(n),
    })));
var Ff = class extends Z {
  _parse(e) {
    return this._getType(e) === G.undefined
      ? Td(void 0)
      : this._def.innerType._parse(e);
  }
  unwrap() {
    return this._def.innerType;
  }
};
Ff.create = (e, t) =>
  new Ff({ innerType: e, typeName: $.ZodOptional, ...X(t) });
var If = class extends Z {
  _parse(e) {
    return this._getType(e) === G.null
      ? Td(null)
      : this._def.innerType._parse(e);
  }
  unwrap() {
    return this._def.innerType;
  }
};
If.create = (e, t) =>
  new If({ innerType: e, typeName: $.ZodNullable, ...X(t) });
var Lf = class extends Z {
  _parse(e) {
    let { ctx: t } = this._processInputParams(e),
      n = t.data;
    return (
      t.parsedType === G.undefined && (n = this._def.defaultValue()),
      this._def.innerType._parse({ data: n, path: t.path, parent: t })
    );
  }
  removeDefault() {
    return this._def.innerType;
  }
};
Lf.create = (e, t) =>
  new Lf({
    innerType: e,
    typeName: $.ZodDefault,
    defaultValue: typeof t.default == `function` ? t.default : () => t.default,
    ...X(t),
  });
var Rf = class extends Z {
  _parse(e) {
    let { ctx: t } = this._processInputParams(e),
      n = { ...t, common: { ...t.common, issues: [] } },
      r = this._def.innerType._parse({
        data: n.data,
        path: n.path,
        parent: { ...n },
      });
    return kd(r)
      ? r.then((e) => ({
          status: `valid`,
          value:
            e.status === `valid`
              ? e.value
              : this._def.catchValue({
                  get error() {
                    return new vd(n.common.issues);
                  },
                  input: n.data,
                }),
        }))
      : {
          status: `valid`,
          value:
            r.status === `valid`
              ? r.value
              : this._def.catchValue({
                  get error() {
                    return new vd(n.common.issues);
                  },
                  input: n.data,
                }),
        };
  }
  removeCatch() {
    return this._def.innerType;
  }
};
Rf.create = (e, t) =>
  new Rf({
    innerType: e,
    typeName: $.ZodCatch,
    catchValue: typeof t.catch == `function` ? t.catch : () => t.catch,
    ...X(t),
  });
var zf = class extends Z {
  _parse(e) {
    if (this._getType(e) !== G.nan) {
      let t = this._getOrReturnCtx(e);
      return (
        q(t, { code: K.invalid_type, expected: G.nan, received: t.parsedType }),
        J
      );
    }
    return { status: `valid`, value: e.data };
  }
};
zf.create = (e) => new zf({ typeName: $.ZodNaN, ...X(e) });
var Bf = class extends Z {
    _parse(e) {
      let { ctx: t } = this._processInputParams(e),
        n = t.data;
      return this._def.type._parse({ data: n, path: t.path, parent: t });
    }
    unwrap() {
      return this._def.type;
    }
  },
  Vf = class e extends Z {
    _parse(e) {
      let { status: t, ctx: n } = this._processInputParams(e);
      if (n.common.async)
        return (async () => {
          let e = await this._def.in._parseAsync({
            data: n.data,
            path: n.path,
            parent: n,
          });
          return e.status === `aborted`
            ? J
            : e.status === `dirty`
              ? (t.dirty(), wd(e.value))
              : this._def.out._parseAsync({
                  data: e.value,
                  path: n.path,
                  parent: n,
                });
        })();
      {
        let e = this._def.in._parseSync({
          data: n.data,
          path: n.path,
          parent: n,
        });
        return e.status === `aborted`
          ? J
          : e.status === `dirty`
            ? (t.dirty(), { status: `dirty`, value: e.value })
            : this._def.out._parseSync({
                data: e.value,
                path: n.path,
                parent: n,
              });
      }
    }
    static create(t, n) {
      return new e({ in: t, out: n, typeName: $.ZodPipeline });
    }
  },
  Hf = class extends Z {
    _parse(e) {
      let t = this._def.innerType._parse(e),
        n = (e) => (Od(e) && (e.value = Object.freeze(e.value)), e);
      return kd(t) ? t.then((e) => n(e)) : n(t);
    }
    unwrap() {
      return this._def.innerType;
    }
  };
((Hf.create = (e, t) =>
  new Hf({ innerType: e, typeName: $.ZodReadonly, ...X(t) })),
  _f.lazycreate);
var $;
(function (e) {
  ((e.ZodString = `ZodString`),
    (e.ZodNumber = `ZodNumber`),
    (e.ZodNaN = `ZodNaN`),
    (e.ZodBigInt = `ZodBigInt`),
    (e.ZodBoolean = `ZodBoolean`),
    (e.ZodDate = `ZodDate`),
    (e.ZodSymbol = `ZodSymbol`),
    (e.ZodUndefined = `ZodUndefined`),
    (e.ZodNull = `ZodNull`),
    (e.ZodAny = `ZodAny`),
    (e.ZodUnknown = `ZodUnknown`),
    (e.ZodNever = `ZodNever`),
    (e.ZodVoid = `ZodVoid`),
    (e.ZodArray = `ZodArray`),
    (e.ZodObject = `ZodObject`),
    (e.ZodUnion = `ZodUnion`),
    (e.ZodDiscriminatedUnion = `ZodDiscriminatedUnion`),
    (e.ZodIntersection = `ZodIntersection`),
    (e.ZodTuple = `ZodTuple`),
    (e.ZodRecord = `ZodRecord`),
    (e.ZodMap = `ZodMap`),
    (e.ZodSet = `ZodSet`),
    (e.ZodFunction = `ZodFunction`),
    (e.ZodLazy = `ZodLazy`),
    (e.ZodLiteral = `ZodLiteral`),
    (e.ZodEnum = `ZodEnum`),
    (e.ZodEffects = `ZodEffects`),
    (e.ZodNativeEnum = `ZodNativeEnum`),
    (e.ZodOptional = `ZodOptional`),
    (e.ZodNullable = `ZodNullable`),
    (e.ZodDefault = `ZodDefault`),
    (e.ZodCatch = `ZodCatch`),
    (e.ZodPromise = `ZodPromise`),
    (e.ZodBranded = `ZodBranded`),
    (e.ZodPipeline = `ZodPipeline`),
    (e.ZodReadonly = `ZodReadonly`));
})(($ ||= {}));
var Uf = tf.create,
  Wf = rf.create;
(zf.create,
  af.create,
  of.create,
  sf.create,
  cf.create,
  lf.create,
  uf.create,
  df.create,
  ff.create,
  pf.create,
  mf.create,
  hf.create);
var Gf = _f.create;
(_f.strictCreate,
  vf.create,
  bf.create,
  Sf.create,
  Cf.create,
  wf.create,
  Tf.create,
  Ef.create,
  Df.create,
  Of.create,
  kf.create);
var Kf = jf.create;
(Mf.create,
  Nf.create,
  Pf.create,
  Ff.create,
  If.create,
  Pf.createWithPreprocess,
  Vf.create);
var qf = {
    string: (e) => tf.create({ ...e, coerce: !0 }),
    number: (e) => rf.create({ ...e, coerce: !0 }),
    boolean: (e) => of.create({ ...e, coerce: !0 }),
    bigint: (e) => af.create({ ...e, coerce: !0 }),
    date: (e) => sf.create({ ...e, coerce: !0 }),
  },
  Jf = () =>
    U(
      () => import(`./dmca-BmJkoIuC.js`),
      __vite__mapDeps([23, 1, 24, 5, 25, 26, 27, 28, 10]),
    ),
  Yf = Gf({
    type: Kf([`movie`, `tv`]).optional(),
    id: Uf().optional(),
    title: Uf().optional(),
  }),
  Xf = Dc(`/dmca`)({
    validateSearch: Yf,
    head: () => ({
      meta: [
        { title: `DMCA and Copyright Policy | IMDbPlay` },
        {
          name: `description`,
          content: `Report a copyright concern to IMDbPlay. Search the title, fill the form and we will review and disable the page.`,
        },
        {
          property: `og:title`,
          content: `DMCA and Copyright Policy | IMDbPlay`,
        },
        {
          property: `og:description`,
          content: `Rights holders can report a page here. We review every notice and disable valid ones.`,
        },
        { property: `og:type`, content: `website` },
        { name: `twitter:card`, content: `summary_large_image` },
      ],
    }),
    component: Oc(Jf, `component`),
  }),
  Zf = () =>
    U(
      () => import(`./free-netflix-alternative-D6U3rFQT.js`),
      __vite__mapDeps([29, 1, 30, 16, 17, 5, 18, 2, 3, 6, 7, 8, 9, 10]),
    ),
  Qf = `Best Free Netflix Alternative | Watch Movies & Shows on IMDbPlay`,
  $f = `IMDbPlay is a free Netflix alternative to watch movies, TV shows and web series in HD. No sign up, no subscription, multiple servers with automatic failover.`,
  ep = Dc(`/free-netflix-alternative`)({
    head: () => ({
      meta: [
        { title: Qf },
        { name: `description`, content: $f },
        {
          name: `keywords`,
          content: `free netflix alternative, netflix free, watch netflix movies free, netmirror alternative, free streaming site, watch movies online free, free amazon prime alternative, best free streaming website`,
        },
        { property: `og:title`, content: Qf },
        { property: `og:description`, content: $f },
        { property: `og:type`, content: `website` },
        { property: `og:url`, content: V(`/free-netflix-alternative`) },
        { property: `og:image`, content: Xu },
        { name: `twitter:card`, content: `summary_large_image` },
        { name: `twitter:image`, content: Xu },
      ],
      links: [{ rel: `canonical`, href: V(`/free-netflix-alternative`) }],
      scripts: [
        {
          type: `application/ld+json`,
          children: JSON.stringify(
            $u([
              { name: `Home`, path: `/` },
              {
                name: `Free Netflix alternative`,
                path: `/free-netflix-alternative`,
              },
            ]),
          ),
        },
        { type: `application/ld+json`, children: JSON.stringify(ed) },
      ],
    }),
    component: Oc(Zf, `component`),
  }),
  tp = Dc(`/movies`)({
    head: () => ({
      meta: [
        {
          title: `Watch Free Movies Online in HD | Latest Releases | IMDbPlay`,
        },
        {
          name: `description`,
          content: `Watch the latest movies free in HD. Hollywood, Bollywood, South Indian Hindi dubbed and all time top rated films. No sign up, multi server playback.`,
        },
        {
          name: `keywords`,
          content: `watch movies online free, latest movies free hd, new movie releases online, hindi dubbed movies, ${td}`,
        },
        {
          property: `og:title`,
          content: `Watch Free Movies Online in HD | IMDbPlay`,
        },
        {
          property: `og:description`,
          content: `Latest releases, blockbusters and top rated films streaming free in HD.`,
        },
        { property: `og:type`, content: `website` },
        { property: `og:url`, content: V(`/movies`) },
        { property: `og:image`, content: Xu },
        { name: `twitter:card`, content: `summary_large_image` },
        { name: `twitter:image`, content: Xu },
      ],
      links: [{ rel: `canonical`, href: V(`/movies`) }],
      scripts: [
        {
          type: `application/ld+json`,
          children: JSON.stringify(
            $u([
              { name: `Home`, path: `/` },
              { name: `Movies`, path: `/movies` },
            ]),
          ),
        },
        { type: `application/ld+json`, children: JSON.stringify(ed) },
      ],
    }),
    component: Oc(
      () =>
        U(
          () => import(`./movies-mKoXShuZ.js`),
          __vite__mapDeps([
            31, 1, 16, 17, 5, 18, 4, 3, 20, 21, 10, 12, 6, 7, 8, 9, 22,
          ]),
        ),
      `component`,
    ),
  }),
  np = Dc(`/platforms`)({
    head: () => ({
      meta: [
        {
          title: `Watch by Platform | Netflix, Prime, Hotstar Free | IMDB Play`,
        },
        {
          name: `description`,
          content: `Browse free movies and web series by streaming platform. Pick Netflix, Amazon Prime Video, Disney Plus Hotstar, JioCinema, ZEE5, SonyLIV and more, then watch in HD.`,
        },
        {
          name: `keywords`,
          content: `watch netflix free, prime video free, hotstar free, zee5 free, sonyliv free, jiocinema free, ott platforms india, streaming platforms list`,
        },
        { property: `og:title`, content: `Watch by Platform on IMDB Play` },
        {
          property: `og:description`,
          content: `Netflix, Prime Video, Hotstar, ZEE5, SonyLIV and more. Free HD streaming, no login.`,
        },
        { property: `og:type`, content: `website` },
        { property: `og:url`, content: V(`/platforms`) },
        { property: `og:image`, content: Xu },
        { name: `twitter:card`, content: `summary_large_image` },
        { name: `twitter:title`, content: `Watch by Platform on IMDB Play` },
        {
          name: `twitter:description`,
          content: `Pick your OTT platform and start watching free in HD.`,
        },
        { name: `twitter:image`, content: Xu },
      ],
      links: [{ rel: `canonical`, href: V(`/platforms`) }],
      scripts: [
        {
          type: `application/ld+json`,
          children: JSON.stringify(
            $u([
              { name: `Home`, path: `/` },
              { name: `Platforms`, path: `/platforms` },
            ]),
          ),
        },
      ],
    }),
    component: Oc(
      () =>
        U(
          () => import(`./platforms-oTK9zCwu.js`),
          __vite__mapDeps([32, 1, 4, 3, 5, 22, 10]),
        ),
      `component`,
    ),
  }),
  rp = Dc(`/request`)({
    head: () => ({
      meta: [
        { title: `Request a Movie or Report a Broken Link | IMDbPlay` },
        {
          name: `description`,
          content: `Cannot find a movie or web series on IMDbPlay? Request any title, report a broken server or leave feedback. Community requests are added first.`,
        },
        { property: `og:title`, content: `Request a Movie | IMDbPlay` },
        {
          property: `og:description`,
          content: `Ask for any movie or show, report broken links and vote on what gets added next.`,
        },
        { property: `og:type`, content: `website` },
        { property: `og:url`, content: V(`/request`) },
        { property: `og:image`, content: `https://sagnik-lab.github.io/imdbplay/og-cover.jpg` },
        { name: `twitter:card`, content: `summary_large_image` },
        {
          name: `twitter:image`,
          content: `https://sagnik-lab.github.io/imdbplay/og-cover.jpg`,
        },
      ],
      links: [{ rel: `canonical`, href: V(`/request`) }],
      scripts: [
        { type: `application/ld+json`, children: JSON.stringify(Zu) },
        {
          type: `application/ld+json`,
          children: JSON.stringify(
            $u([
              { name: `Home`, path: `/` },
              { name: `Request`, path: `/request` },
            ]),
          ),
        },
      ],
    }),
    component: Oc(
      () =>
        U(
          () => import(`./request-B7kto15C.js`),
          __vite__mapDeps([33, 1, 16, 17, 5, 18, 34, 25, 24, 26]),
        ),
      `component`,
    ),
  }),
  ip = () =>
    U(
      () => import(`./search-BgiC_2_0.js`),
      __vite__mapDeps([35, 1, 16, 17, 5, 18, 3, 4, 7, 8, 9, 10, 21]),
    ),
  ap = Gf({
    q: Uf().catch(``),
    genre: Wf()
      .optional()
      .catch(void 0),
    type: Uf()
      .optional()
      .catch(void 0),
  }),
  op = Dc(`/search`)({
    validateSearch: (e) => ap.parse(e),
    head: () => ({
      meta: [
        { title: `Search Free Movies & TV Shows | IMDbPlay` },
        {
          name: `description`,
          content: `Search any movie, web series or TV show and watch free in HD. Smart spelling correction finds the right title even if you type it wrong.`,
        },
        { name: `keywords`, content: td },
        { property: `og:title`, content: `Search Movies & Shows | IMDbPlay` },
        {
          property: `og:description`,
          content: `Find any movie or TV show and start watching instantly, free in HD.`,
        },
        { property: `og:type`, content: `website` },
        { property: `og:url`, content: V(`/search`) },
        { property: `og:image`, content: Xu },
        { name: `twitter:card`, content: `summary_large_image` },
        { name: `twitter:image`, content: Xu },
      ],
      links: [{ rel: `canonical`, href: V(`/search`) }],
      scripts: [
        {
          type: `application/ld+json`,
          children: JSON.stringify(
            $u([
              { name: `Home`, path: `/` },
              { name: `Search`, path: `/search` },
            ]),
          ),
        },
        { type: `application/ld+json`, children: JSON.stringify(ed) },
      ],
    }),
    component: Oc(ip, `component`),
  }),
  sp = Dc(`/support`)({
    head: () => ({
      meta: [
        { title: `Support IMDbPlay | Donate, Sponsor and Keep It Free` },
        {
          name: `description`,
          content: `IMDbPlay is free with no paywalls. Help cover server and domain costs with Binance Pay, USDT, Solana or GitHub Sponsors, or sponsor the site.`,
        },
        { property: `og:title`, content: `Support IMDbPlay` },
        {
          property: `og:description`,
          content: `Keep IMDbPlay free for everyone. Donate with crypto or GitHub Sponsors, or become a sponsor.`,
        },
        { property: `og:type`, content: `website` },
        { property: `og:url`, content: V(`/support`) },
        { name: `twitter:card`, content: `summary_large_image` },
      ],
      links: [{ rel: `canonical`, href: V(`/support`) }],
    }),
    component: Oc(
      () =>
        U(
          () => import(`./support-CYTfsdun.js`),
          __vite__mapDeps([36, 1, 5, 37, 27]),
        ),
      `component`,
    ),
  }),
  cp = () =>
    U(
      () => import(`./telegram-movies-free-BD0Lv79o.js`),
      __vite__mapDeps([38, 1, 30, 16, 17, 5, 18, 2, 3, 6, 7, 8, 9, 10]),
    ),
  lp = `Stream Telegram Movies Free in HD | IMDbPlay`,
  up = `Skip Telegram movie channels and stream the same films free in HD on IMDbPlay. No download, no bots, no links that expire. Multiple servers and instant playback.`,
  dp = Dc(`/telegram-movies-free`)({
    head: () => ({
      meta: [
        { title: lp },
        { name: `description`, content: up },
        {
          name: `keywords`,
          content: `telegram movies free, telegram movie channel alternative, watch telegram movies online, free movie download alternative, hindi movies telegram, stream movies free hd`,
        },
        { property: `og:title`, content: lp },
        { property: `og:description`, content: up },
        { property: `og:type`, content: `website` },
        { property: `og:url`, content: V(`/telegram-movies-free`) },
        { property: `og:image`, content: Xu },
        { name: `twitter:card`, content: `summary_large_image` },
        { name: `twitter:image`, content: Xu },
      ],
      links: [{ rel: `canonical`, href: V(`/telegram-movies-free`) }],
      scripts: [
        {
          type: `application/ld+json`,
          children: JSON.stringify(
            $u([
              { name: `Home`, path: `/` },
              { name: `Telegram movies free`, path: `/telegram-movies-free` },
            ]),
          ),
        },
        { type: `application/ld+json`, children: JSON.stringify(ed) },
      ],
    }),
    component: Oc(cp, `component`),
  }),
  fp = Dc(`/tv`)({
    component: Oc(
      () => U(() => import(`./tv-BeYpxR7I.js`), __vite__mapDeps([39, 1])),
      `component`,
    ),
  }),
  pp = () =>
    U(
      () => import(`./watch-web-series-online-BTr4TPh6.js`),
      __vite__mapDeps([40, 1, 30, 16, 17, 5, 18, 2, 3, 6, 7, 8, 9, 10]),
    ),
  mp = `Watch Latest Web Series Online Free | IMDbPlay`,
  hp = `Watch the latest web series online free in HD. All seasons and episodes of Hindi and English shows on IMDbPlay, no login and no subscription needed.`,
  gp = Dc(`/watch-web-series-online`)({
    head: () => ({
      meta: [
        { title: mp },
        { name: `description`, content: hp },
        {
          name: `keywords`,
          content: `watch web series free, latest web series online, hindi web series free, watch new episode free, free tv shows online, all seasons free streaming, netmirror web series`,
        },
        { property: `og:title`, content: mp },
        { property: `og:description`, content: hp },
        { property: `og:type`, content: `website` },
        { property: `og:url`, content: V(`/watch-web-series-online`) },
        { property: `og:image`, content: Xu },
        { name: `twitter:card`, content: `summary_large_image` },
        { name: `twitter:image`, content: Xu },
      ],
      links: [{ rel: `canonical`, href: V(`/watch-web-series-online`) }],
      scripts: [
        {
          type: `application/ld+json`,
          children: JSON.stringify(
            $u([
              { name: `Home`, path: `/` },
              {
                name: `Watch web series online`,
                path: `/watch-web-series-online`,
              },
            ]),
          ),
        },
        { type: `application/ld+json`, children: JSON.stringify(ed) },
      ],
    }),
    component: Oc(pp, `component`),
  }),
  _p = Dc(`/watchlist`)({
    head: () => ({
      meta: [
        { title: `My List & Continue Watching | IMDB Play` },
        {
          name: `description`,
          content: `Your saved movies, TV shows and continue watching queue on IMDB Play. Free HD streaming, resume anywhere.`,
        },
        { property: `og:title`, content: `My List | IMDB Play` },
        {
          property: `og:description`,
          content: `Your saved titles and continue watching queue.`,
        },
        { property: `og:type`, content: `website` },
        { property: `og:url`, content: `/watchlist` },
        { name: `robots`, content: `noindex` },
      ],
      links: [{ rel: `canonical`, href: `/imdbplay/watchlist` }],
    }),
    component: Oc(
      () =>
        U(
          () => import(`./watchlist-DQtnVzTX.js`),
          __vite__mapDeps([41, 1, 5, 13, 8, 14, 22]),
        ),
      `component`,
    ),
  });
function vp(e) {
  return {
    type: `movie`,
    id: e.id,
    title: e.title || e.original_title || `Movie`,
    year: (e.release_date || ``).slice(0, 4),
    overview: e.overview,
    poster: ye.poster(e.poster_path, `w500`),
    backdrop: ye.backdrop(e.backdrop_path, `w1280`),
    rating: e.vote_average,
    genres: e.genres?.map((e) => e.name),
    runtime: e.runtime,
    releaseDate: e.release_date,
    trailerKey: _e(e),
  };
}
function yp() {
  return (0, F.jsxs)(`div`, {
    className: `min-h-screen`,
    children: [
      (0, F.jsx)(de, {}),
      (0, F.jsx)(`main`, {
        className: `pt-32 mx-auto max-w-xl px-6 text-center`,
        children: (0, F.jsxs)(`div`, {
          className: `rounded-[2rem] glass-panel p-8 sm:p-10 animate-sheet-in`,
          children: [
            (0, F.jsx)(`h1`, {
              className: `text-3xl font-semibold tracking-tight`,
              children: `Movie not found`,
            }),
            (0, F.jsx)(`p`, {
              className: `mt-2 text-muted-foreground`,
              children: `We could not load this title.`,
            }),
          ],
        }),
      }),
      (0, F.jsx)(fe, {}),
    ],
  });
}
async function Tp(e, t) {
  return null;
}
var Ep = Dc(`/movie/$id`)({
    head: ({ loaderData: e }) => {
      let t = e;
      if (!t)
        return {
          meta: [
            { title: `Movie | IMDbPlay` },
            { name: `robots`, content: `noindex` },
          ],
        };
      if (t.__dmca)
        return {
          meta: [
            { title: `Content removed | IMDbPlay` },
            {
              name: `description`,
              content: `This title is not available on IMDbPlay after a copyright infringement notice.`,
            },
            { name: `robots`, content: `noindex, nofollow` },
          ],
        };
      let n = vp(t),
        r = V(nd(`movie`, t.id));
      return {
        meta: [
          { title: rd(n) },
          { name: `description`, content: id(n) },
          { name: `keywords`, content: ad(n) },
          { property: `og:title`, content: rd(n) },
          { property: `og:description`, content: id(n) },
          { property: `og:type`, content: `video.movie` },
          { property: `og:url`, content: r },
          ...(n.backdrop || n.poster
            ? [
                { property: `og:image`, content: n.backdrop || n.poster },
                { name: `twitter:image`, content: n.backdrop || n.poster },
              ]
            : []),
          { name: `twitter:card`, content: `summary_large_image` },
          { name: `twitter:title`, content: rd(n) },
          { name: `twitter:description`, content: id(n) },
        ],
        links: [{ rel: `canonical`, href: r }],
        scripts: [
          { type: `application/ld+json`, children: JSON.stringify(od(n)) },
          { type: `application/ld+json`, children: JSON.stringify(sd(n)) },
          { type: `application/ld+json`, children: JSON.stringify(ld(n)) },
          {
            type: `application/ld+json`,
            children: JSON.stringify(
              $u([
                { name: `Home`, path: `/` },
                { name: `Movies`, path: `/movies` },
                { name: n.title, path: nd(`movie`, t.id) },
              ]),
            ),
          },
        ],
      };
    },
    staleTime: 1e3 * 60 * 10,
    loader: async ({ params: e }) => {
      try {
        let [t, n] = await Promise.all([
          ve.detail(`movie`, e.id),
          Tp(`movie`, e.id),
        ]);
        return { ...t, __dmca: n };
      } catch {
        throw d();
      }
    },
    component: Oc(
      () =>
        U(
          () => import(`./movie._id-DcLHySsl.js`),
          __vite__mapDeps([
            42, 1, 43, 17, 34, 5, 4, 3, 44, 37, 11, 8, 28, 14, 10, 6, 7, 9,
          ]),
        ),
      `component`,
    ),
    errorComponent: Oc(
      () =>
        U(() => import(`./movie._id-CNlXjfvK.js`), __vite__mapDeps([45, 1])),
      `errorComponent`,
    ),
    notFoundComponent: Oc(
      () =>
        U(() => import(`./movie._id-Dn2Cg1ow.js`), __vite__mapDeps([46, 1])),
      `notFoundComponent`,
    ),
  }),
  Dp = Dc(`/person/$id`)({
    head: ({ params: e }) => ({
      meta: [
        { title: `Actor Movies & Web Series | IMDbPlay` },
        {
          name: `description`,
          content: `See every movie and web series of this actor, newest first, and watch free on IMDbPlay.`,
        },
        {
          property: `og:title`,
          content: `Actor Movies & Web Series | IMDbPlay`,
        },
        {
          property: `og:description`,
          content: `All movies and shows of this actor, newest first.`,
        },
        { property: `og:type`, content: `profile` },
        { property: `og:url`, content: V(`/person/${e.id}`) },
        { name: `twitter:card`, content: `summary` },
      ],
      links: [{ rel: `canonical`, href: V(`/person/${e.id}`) }],
    }),
    component: Oc(
      () =>
        U(
          () => import(`./person._id-CGUstTET.js`),
          __vite__mapDeps([47, 1, 4, 3, 5, 44, 7, 8, 9, 10]),
        ),
      `component`,
    ),
  }),
  Op = [
    {
      slug: `netflix`,
      name: `Netflix`,
      movieIds: [8],
      tvIds: [8],
      region: `IN`,
      logoId: 8,
      tagline: `New releases, originals and the most watched shows on Netflix.`,
      indian: !0,
    },
    {
      slug: `prime-video`,
      name: `Amazon Prime Video`,
      movieIds: [119, 9],
      tvIds: [119, 9],
      region: `IN`,
      logoId: 119,
      tagline: `Prime Video originals, Hindi films and worldwide series.`,
      indian: !0,
    },
    {
      slug: `hotstar`,
      name: `JioHotstar`,
      movieIds: [2336, 122],
      tvIds: [2336, 122],
      region: `IN`,
      logoId: 2336,
      tagline: `Hotstar specials, Disney and Marvel titles, JioCinema shows and Indian serials.`,
      indian: !0,
    },
    {
      slug: `jiocinema`,
      name: `JioCinema`,
      movieIds: [2336],
      tvIds: [2336],
      region: `IN`,
      logoId: 2336,
      tagline: `JioCinema is now part of JioHotstar.`,
      indian: !0,
      hidden: !0,
      redirectTo: `hotstar`,
    },
    {
      slug: `zee5`,
      name: `ZEE5`,
      movieIds: [232],
      tvIds: [232],
      region: `IN`,
      logoId: 232,
      tagline: `ZEE5 originals, Hindi cinema and regional favourites.`,
      indian: !0,
    },
    {
      slug: `sonyliv`,
      name: `SonyLIV`,
      movieIds: [237],
      tvIds: [237],
      region: `IN`,
      logoId: 237,
      tagline: `SonyLIV originals, dramas and classic Indian television.`,
      indian: !0,
    },
    {
      slug: `apple-tv-plus`,
      name: `Apple TV Plus`,
      movieIds: [350],
      tvIds: [350],
      region: `IN`,
      logoId: 350,
      tagline: `Apple TV Plus originals and award winning drama.`,
    },
    {
      slug: `aha`,
      name: `Aha`,
      movieIds: [532],
      tvIds: [532],
      region: `IN`,
      logoId: 532,
      tagline: `Telugu and Tamil films and originals on Aha.`,
      indian: !0,
    },
    {
      slug: `sun-nxt`,
      name: `Sun NXT`,
      movieIds: [309],
      tvIds: [309],
      region: `IN`,
      logoId: 309,
      tagline: `South Indian cinema across Tamil, Telugu, Malayalam and Kannada.`,
      indian: !0,
    },
    {
      slug: `lionsgate-play`,
      name: `Lionsgate Play`,
      movieIds: [561, 2074, 2053],
      tvIds: [561, 2074, 2053],
      region: `IN`,
      logoId: 561,
      tagline: `Hollywood films and series on Lionsgate Play.`,
    },
    {
      slug: `ullu`,
      name: `Ullu`,
      movieIds: [],
      tvIds: [],
      region: `IN`,
      logoId: 0,
      companyIds: [134066],
      logoPath: `/h6jmxdocTBMXCx31bCfDNUblDsz.png`,
      tagline: `Ullu originals and bold web series.`,
      hidden: !0,
    },
    {
      slug: `altbalaji`,
      name: `ALTBalaji`,
      movieIds: [],
      tvIds: [],
      region: `IN`,
      logoId: 0,
      companyIds: [109229],
      logoPath: `/zZ8gquIrrBvDGyMMcsSgArRuzyh.png`,
      tagline: `ALTBalaji originals and bold web series.`,
      hidden: !0,
    },
    {
      slug: `kooku`,
      name: `Kooku`,
      movieIds: [],
      tvIds: [],
      region: `IN`,
      logoId: 0,
      companyIds: [148435],
      logoPath: `/aDbQUqZNtukLcX5LpOCTrKI2y5v.png`,
      tagline: `Kooku originals and bold web series.`,
      hidden: !0,
    },
    {
      slug: `primeflix`,
      name: `Primeflix`,
      movieIds: [],
      tvIds: [],
      region: `IN`,
      logoId: 0,
      companyIds: [152279],
      logoPath: `/hDhQ7SIwyvQdJFdnqcKifrVvh5Q.png`,
      tagline: `Primeflix originals and bold web series.`,
      hidden: !0,
    },
  ],
  kp = Op.filter((e) => !e.hidden),
  Ap = (e) => Op.find((t) => t.slug === e),
  jp = (e) => e.join(`|`),
  Mp = (e, t = `w154`) => (e ? `https://image.tmdb.org/t/p/${t}${e}` : ``),
  Np = (e) =>
    new Date(Date.now() - 1e3 * 60 * 60 * 24 * e).toISOString().slice(0, 10),
  Pp = () => new Date().toISOString().slice(0, 10),
  Fp = Dc(`/platform/$slug`)({
    loader: ({ params: e }) => {
      let t = Ap(e.slug);
      if (!t) throw d();
      if (t.redirectTo)
        throw je({ to: `/platform/$slug`, params: { slug: t.redirectTo } });
      return t;
    },
    head: ({ loaderData: e }) => {
      let t = e;
      if (!t)
        return {
          meta: [
            { title: `Platform | IMDB Play` },
            { name: `robots`, content: `noindex` },
          ],
        };
      if (t.hidden)
        return {
          meta: [
            { title: `${t.name} | IMDB Play` },
            { name: `description`, content: t.tagline },
            { property: `og:title`, content: `${t.name} | IMDB Play` },
            { property: `og:description`, content: t.tagline },
            { name: `robots`, content: `noindex, nofollow` },
          ],
        };
      let n = `${t.name} Movies & Web Series Free Online | IMDB Play`,
        r = `Watch ${t.name} movies and web series free in HD. New releases, trending titles, Hindi and South Indian picks from ${t.name}, all in one place with multi server playback.`,
        i = V(`/platform/${t.slug}`);
      return {
        meta: [
          { title: n },
          { name: `description`, content: r },
          {
            name: `keywords`,
            content: `${t.name.toLowerCase()} free, watch ${t.name.toLowerCase()} online, ${t.name.toLowerCase()} movies free, ${t.name.toLowerCase()} web series, new on ${t.name.toLowerCase()}, free movies online`,
          },
          { property: `og:title`, content: n },
          { property: `og:description`, content: r },
          { property: `og:type`, content: `website` },
          { property: `og:url`, content: i },
          { property: `og:image`, content: Xu },
          { name: `twitter:card`, content: `summary_large_image` },
          { name: `twitter:title`, content: n },
          { name: `twitter:description`, content: r },
          { name: `twitter:image`, content: Xu },
        ],
        links: [{ rel: `canonical`, href: i }],
        scripts: [
          {
            type: `application/ld+json`,
            children: JSON.stringify(
              $u([
                { name: `Home`, path: `/` },
                { name: `Platforms`, path: `/platforms` },
                { name: t.name, path: `/platform/${t.slug}` },
              ]),
            ),
          },
        ],
      };
    },
    component: Oc(
      () =>
        U(
          () => import(`./platform._slug-Cq8_-rtx.js`),
          __vite__mapDeps([48, 1, 4, 3, 5, 12, 6, 7, 8, 9, 10]),
        ),
      `component`,
    ),
    notFoundComponent: Oc(
      () =>
        U(
          () => import(`./platform._slug-BD-qmBtQ.js`),
          __vite__mapDeps([49, 1, 50, 5]),
        ),
      `notFoundComponent`,
    ),
    errorComponent: Oc(
      () =>
        U(
          () => import(`./platform._slug-L7Teded2.js`),
          __vite__mapDeps([51, 1, 50, 5]),
        ),
      `errorComponent`,
    ),
  }),
  Ip = Dc(`/tv/`)({
    head: () => ({
      meta: [
        { title: `Watch Free TV Shows & Web Series Online in HD | IMDbPlay` },
        {
          name: `description`,
          content: `Watch TV shows and web series free in HD. New episodes, Indian serials, Hindi web series and top rated global series with multi server playback.`,
        },
        {
          name: `keywords`,
          content: `watch tv shows online free, web series free, watch new episode free, hindi web series, indian tv serials online, ${td}`,
        },
        {
          property: `og:title`,
          content: `Watch Free TV Shows & Web Series | IMDbPlay`,
        },
        {
          property: `og:description`,
          content: `Every season and episode, streaming free in HD with multiple servers.`,
        },
        { property: `og:type`, content: `website` },
        { property: `og:url`, content: V(`/tv`) },
        { property: `og:image`, content: Xu },
        { name: `twitter:card`, content: `summary_large_image` },
        { name: `twitter:image`, content: Xu },
      ],
      links: [{ rel: `canonical`, href: V(`/tv`) }],
      scripts: [
        {
          type: `application/ld+json`,
          children: JSON.stringify(
            $u([
              { name: `Home`, path: `/` },
              { name: `TV Shows`, path: `/tv` },
            ]),
          ),
        },
        { type: `application/ld+json`, children: JSON.stringify(ed) },
      ],
    }),
    component: Oc(
      () =>
        U(
          () => import(`./tv.index-BQUNoUmX.js`),
          __vite__mapDeps([
            52, 1, 16, 17, 5, 18, 4, 3, 20, 21, 10, 12, 6, 7, 8, 9, 22,
          ]),
        ),
      `component`,
    ),
  });
function Lp(e) {
  return {
    type: `tv`,
    id: e.id,
    title: e.name || e.original_name || `TV Show`,
    year: (e.first_air_date || ``).slice(0, 4),
    overview: e.overview,
    poster: ye.poster(e.poster_path, `w500`),
    backdrop: ye.backdrop(e.backdrop_path, `w1280`),
    rating: e.vote_average,
    genres: e.genres?.map((e) => e.name),
    releaseDate: e.first_air_date,
    trailerKey: _e(e),
    seasons: e.number_of_seasons,
  };
}
function Rp() {
  return (0, F.jsxs)(`div`, {
    className: `min-h-screen`,
    children: [
      (0, F.jsx)(de, {}),
      (0, F.jsx)(`main`, {
        className: `pt-32 mx-auto max-w-xl px-6 text-center`,
        children: (0, F.jsxs)(`div`, {
          className: `rounded-[2rem] glass-panel p-8 sm:p-10 animate-sheet-in`,
          children: [
            (0, F.jsx)(`h1`, {
              className: `text-3xl font-semibold tracking-tight`,
              children: `Show not found`,
            }),
            (0, F.jsx)(`p`, {
              className: `mt-2 text-muted-foreground`,
              children: `We could not load this title.`,
            }),
          ],
        }),
      }),
      (0, F.jsx)(fe, {}),
    ],
  });
}
var zp = () =>
    U(() => import(`./tv._id-KmAwz8W3.js`), __vite__mapDeps([53, 1])),
  Bp = () => U(() => import(`./tv._id-B73DMs8i.js`), __vite__mapDeps([54, 1])),
  Vp = () =>
    U(
      () => import(`./tv._id-CJeVsWxM.js`),
      __vite__mapDeps([
        55, 1, 43, 17, 34, 5, 4, 3, 44, 37, 11, 8, 28, 14, 10, 18, 9,
      ]),
    ),
  Hp = Gf({
    s: qf.number().int().min(1).catch(1),
    e: qf.number().int().min(1).catch(1),
  }),
  Up = Dc(`/tv/$id`)({
    validateSearch: (e) => Hp.parse(e),
    head: ({ loaderData: e }) => {
      let t = e;
      if (!t)
        return {
          meta: [
            { title: `TV Show | IMDbPlay` },
            { name: `robots`, content: `noindex` },
          ],
        };
      if (t.__dmca)
        return {
          meta: [
            { title: `Content removed | IMDbPlay` },
            {
              name: `description`,
              content: `This title is not available on IMDbPlay after a copyright infringement notice.`,
            },
            { name: `robots`, content: `noindex, nofollow` },
          ],
        };
      let n = Lp(t),
        r = V(nd(`tv`, t.id));
      return {
        meta: [
          { title: rd(n) },
          { name: `description`, content: id(n) },
          { name: `keywords`, content: ad(n) },
          { property: `og:title`, content: rd(n) },
          { property: `og:description`, content: id(n) },
          { property: `og:type`, content: `video.tv_show` },
          { property: `og:url`, content: r },
          ...(n.backdrop || n.poster
            ? [
                { property: `og:image`, content: n.backdrop || n.poster },
                { name: `twitter:image`, content: n.backdrop || n.poster },
              ]
            : []),
          { name: `twitter:card`, content: `summary_large_image` },
          { name: `twitter:title`, content: rd(n) },
          { name: `twitter:description`, content: id(n) },
        ],
        links: [{ rel: `canonical`, href: r }],
        scripts: [
          { type: `application/ld+json`, children: JSON.stringify(od(n)) },
          { type: `application/ld+json`, children: JSON.stringify(sd(n)) },
          { type: `application/ld+json`, children: JSON.stringify(ld(n)) },
          {
            type: `application/ld+json`,
            children: JSON.stringify(
              $u([
                { name: `Home`, path: `/` },
                { name: `TV shows`, path: `/tv` },
                { name: n.title, path: nd(`tv`, t.id) },
              ]),
            ),
          },
        ],
      };
    },
    staleTime: 1e3 * 60 * 10,
    loader: async ({ params: e }) => {
      try {
        let [t, n] = await Promise.all([ve.detail(`tv`, e.id), Tp(`tv`, e.id)]);
        return { ...t, __dmca: n };
      } catch {
        throw d();
      }
    },
    component: Oc(Vp, `component`),
    errorComponent: Oc(Bp, `errorComponent`),
    notFoundComponent: Oc(zp, `notFoundComponent`),
  }),
  Wp = Dc(`/watch/$type/$slug`)({
    beforeLoad: ({ params: e }) => {
      let t = (e.slug || ``).split(`-`)[0],
        n = e.type === `tv` ? `tv` : `movie`;
      throw /^\d+$/.test(t)
        ? je({
            to: n === `tv` ? `/tv/$id` : `/movie/$id`,
            params: { id: t },
            statusCode: 301,
          })
        : je({ to: `/`, statusCode: 301 });
    },
    component: Oc(
      () => U(() => import(`./watch._type._slug-DJ7LAi8J.js`), []),
      `component`,
    ),
  }),
  Gp = pd.update({ id: `/`, path: `/`, getParentRoute: () => Ku }),
  Kp = md.update({ id: `/about`, path: `/about`, getParentRoute: () => Ku }),
  qp = hd.update({
    id: `/bollywood`,
    path: `/bollywood`,
    getParentRoute: () => Ku,
  }),
  Jp = Xf.update({ id: `/dmca`, path: `/dmca`, getParentRoute: () => Ku }),
  Yp = ep.update({
    id: `/free-netflix-alternative`,
    path: `/free-netflix-alternative`,
    getParentRoute: () => Ku,
  }),
  Xp = tp.update({ id: `/movies`, path: `/movies`, getParentRoute: () => Ku }),
  Zp = np.update({
    id: `/platforms`,
    path: `/platforms`,
    getParentRoute: () => Ku,
  }),
  Qp = rp.update({
    id: `/request`,
    path: `/request`,
    getParentRoute: () => Ku,
  }),
  $p = op.update({ id: `/search`, path: `/search`, getParentRoute: () => Ku }),
  em = sp.update({
    id: `/support`,
    path: `/support`,
    getParentRoute: () => Ku,
  }),
  tm = dp.update({
    id: `/telegram-movies-free`,
    path: `/telegram-movies-free`,
    getParentRoute: () => Ku,
  }),
  nm = fp.update({ id: `/tv`, path: `/tv`, getParentRoute: () => Ku }),
  rm = gp.update({
    id: `/watch-web-series-online`,
    path: `/watch-web-series-online`,
    getParentRoute: () => Ku,
  }),
  im = _p.update({
    id: `/watchlist`,
    path: `/watchlist`,
    getParentRoute: () => Ku,
  }),
  am = Ep.update({
    id: `/movie/$id`,
    path: `/movie/$id`,
    getParentRoute: () => Ku,
  }),
  om = Dp.update({
    id: `/person/$id`,
    path: `/person/$id`,
    getParentRoute: () => Ku,
  }),
  sm = Fp.update({
    id: `/platform/$slug`,
    path: `/platform/$slug`,
    getParentRoute: () => Ku,
  }),
  cm = Ip.update({ id: `/`, path: `/`, getParentRoute: () => nm }),
  lm = Up.update({ id: `/$id`, path: `/$id`, getParentRoute: () => nm }),
  um = Wp.update({
    id: `/watch/$type/$slug`,
    path: `/watch/$type/$slug`,
    getParentRoute: () => Ku,
  }),
  dm = { TvIdRoute: lm, TvIndexRoute: cm },
  fm = {
    IndexRoute: Gp,
    AboutRoute: Kp,
    BollywoodRoute: qp,
    DmcaRoute: Jp,
    FreeNetflixAlternativeRoute: Yp,
    MoviesRoute: Xp,
    PlatformsRoute: Zp,
    RequestRoute: Qp,
    SearchRoute: $p,
    SupportRoute: em,
    TelegramMoviesFreeRoute: tm,
    TvRoute: nm._addFileChildren(dm),
    WatchWebSeriesOnlineRoute: rm,
    WatchlistRoute: im,
    MovieIdRoute: am,
    PersonIdRoute: om,
    PlatformSlugRoute: sm,
    WatchTypeSlugRoute: um,
  },
  pm = Ku._addFileChildren(fm),
  mm = () =>
    Wc({
      routeTree: pm,
      context: {
        queryClient: new ou({
          defaultOptions: {
            queries: {
              staleTime: 0,
              gcTime: 1e3 * 60 * 60,
              retry: 1,
              retryDelay: 1500,
              refetchOnWindowFocus: !1,
              refetchOnReconnect: !1,
              refetchOnMount: !0,
            },
          },
        }),
      },
      scrollRestoration: !0,
      defaultPreload: !1,
    });
async function hm() {
  let e = await mm(),
    t;
  if (sl) {
    let n = await sl.getOptions();
    ((n.serializationAdapters = n.serializationAdapters ?? []),
      (window.__TSS_START_OPTIONS__ = n),
      (t = n.serializationAdapters),
      (e.options.defaultSsr = n.defaultSsr));
  } else
    ((t = []), (window.__TSS_START_OPTIONS__ = { serializationAdapters: t }));
  return (
    t.push(Js),
    e.options.serializationAdapters &&
      t.push(...e.options.serializationAdapters),
    e.update({ basepath: `/imdbplay`, serializationAdapters: t }),
    e.stores.ids.get().length || (await Qn(e)),
    e
  );
}
var gm = hm;
function _m() {
  return gm().finally(() => window.$_TSR?.h());
}
var vm;
function ym() {
  return (
    (vm ||= _m()),
    (0, F.jsx)(Xs, {
      promise: vm,
      children: (e) => (0, F.jsx)(qc, { router: e }),
    })
  );
}
var bm = Ee();
(0, P.startTransition)(() => {
  (0, bm.hydrateRoot)(
    document,
    (0, F.jsx)(P.StrictMode, { children: (0, F.jsx)(ym, {}) }),
  );
});
export {
  ml as A,
  cl as B,
  Ql as C,
  Bl as D,
  Ul as E,
  Dl as F,
  we as H,
  Ll as I,
  _l as L,
  El as M,
  yl as N,
  zl as O,
  vl as P,
  dl as R,
  cu as S,
  Xl as T,
  Rc as V,
  pd as _,
  Op as a,
  cd as b,
  Mp as c,
  Dp as d,
  Ep as f,
  Xf as g,
  op as h,
  Fp as i,
  Ml as j,
  gl as k,
  jp as l,
  vp as m,
  Rp as n,
  kp as o,
  yp as p,
  Lp as r,
  Np as s,
  Up as t,
  Pp as u,
  U as v,
  Yl as w,
  Du as x,
  H as y,
  ll as z,
};
