import { c as e, f as t, l as n } from "./useSelector-Arju1Fqk.js";
import {
  A as r,
  B as i,
  C as a,
  D as o,
  E as s,
  F as c,
  I as l,
  L as u,
  N as d,
  O as f,
  P as p,
  R as m,
  j as h,
  k as g,
  z as _,
} from "./index-Bm3Ynoxw.js";
var v = class extends i {
  constructor(e, t) {
    (super(),
      (this.options = t),
      (this.#e = e),
      (this.#s = null),
      (this.#o = o()),
      this.bindMethods(),
      this.setOptions(t));
  }
  #e;
  #t = void 0;
  #n = void 0;
  #r = void 0;
  #i;
  #a;
  #o;
  #s;
  #c;
  #l;
  #u;
  #d;
  #f;
  #p;
  #m = new Set();
  bindMethods() {
    this.refetch = this.refetch.bind(this);
  }
  onSubscribe() {
    this.listeners.size === 1 &&
      (this.#t.addObserver(this),
      b(this.#t, this.options) ? this.#h() : this.updateResult(),
      this.#y());
  }
  onUnsubscribe() {
    this.hasListeners() || this.destroy();
  }
  shouldFetchOnReconnect() {
    return x(this.#t, this.options, this.options.refetchOnReconnect);
  }
  shouldFetchOnWindowFocus() {
    return x(this.#t, this.options, this.options.refetchOnWindowFocus);
  }
  destroy() {
    ((this.listeners = new Set()),
      this.#b(),
      this.#x(),
      this.#t.removeObserver(this));
  }
  setOptions(e) {
    let t = this.options,
      n = this.#t;
    if (
      ((this.options = this.#e.defaultQueryOptions(e)),
      this.options.enabled !== void 0 &&
        typeof this.options.enabled != `boolean` &&
        typeof this.options.enabled != `function` &&
        typeof d(this.options.enabled, this.#t) != `boolean`)
    )
      throw Error(
        `Expected enabled to be a boolean or a callback that returns a boolean`,
      );
    (this.#S(),
      this.#t.setOptions(this.options),
      t._defaulted &&
        !c(this.options, t) &&
        this.#e
          .getQueryCache()
          .notify({
            type: `observerOptionsUpdated`,
            query: this.#t,
            observer: this,
          }));
    let r = this.hasListeners();
    (r && S(this.#t, n, this.options, t) && this.#h(),
      this.updateResult(),
      r &&
        (this.#t !== n ||
          d(this.options.enabled, this.#t) !== d(t.enabled, this.#t) ||
          p(this.options.staleTime, this.#t) !== p(t.staleTime, this.#t)) &&
        this.#g());
    let i = this.#_();
    r &&
      (this.#t !== n ||
        d(this.options.enabled, this.#t) !== d(t.enabled, this.#t) ||
        i !== this.#p) &&
      this.#v(i);
  }
  getOptimisticResult(e) {
    let t = this.#e.getQueryCache().build(this.#e, e),
      n = this.createResult(t, e);
    return (
      w(this, n) &&
        ((this.#r = n), (this.#a = this.options), (this.#i = this.#t.state)),
      n
    );
  }
  getCurrentResult() {
    return this.#r;
  }
  trackResult(e, t) {
    return new Proxy(e, {
      get: (e, n) => (
        this.trackProp(n),
        t?.(n),
        n === `promise` &&
          (this.trackProp(`data`),
          !this.options.experimental_prefetchInRender &&
            this.#o.status === `pending` &&
            this.#o.reject(
              Error(
                `experimental_prefetchInRender feature flag is not enabled`,
              ),
            )),
        Reflect.get(e, n)
      ),
    });
  }
  trackProp(e) {
    this.#m.add(e);
  }
  getCurrentQuery() {
    return this.#t;
  }
  refetch({ ...e } = {}) {
    return this.fetch({ ...e });
  }
  fetchOptimistic(e) {
    let t = this.#e.defaultQueryOptions(e),
      n = this.#e.getQueryCache().build(this.#e, t);
    return n.fetch().then(() => this.createResult(n, t));
  }
  fetch(e) {
    return this.#h({ ...e, cancelRefetch: e.cancelRefetch ?? !0 }).then(
      () => (this.updateResult(), this.#r),
    );
  }
  #h(e) {
    this.#S();
    let t = this.#t.fetch(this.options, e);
    return (e?.throwOnError || (t = t.catch(r)), t);
  }
  #g() {
    this.#b();
    let e = p(this.options.staleTime, this.#t);
    if (f.isServer() || this.#r.isStale || !g(e)) return;
    let t = u(this.#r.dataUpdatedAt, e) + 1;
    this.#d = m.setTimeout(() => {
      this.#r.isStale || this.updateResult();
    }, t);
  }
  #_() {
    return (
      (typeof this.options.refetchInterval == `function`
        ? this.options.refetchInterval(this.#t)
        : this.options.refetchInterval) ?? !1
    );
  }
  #v(e) {
    (this.#x(),
      (this.#p = e),
      !(
        f.isServer() ||
        d(this.options.enabled, this.#t) === !1 ||
        !g(this.#p) ||
        this.#p === 0
      ) &&
        (this.#f = m.setInterval(() => {
          (this.options.refetchIntervalInBackground || _.isFocused()) &&
            this.#h();
        }, this.#p)));
  }
  #y() {
    (this.#g(), this.#v(this.#_()));
  }
  #b() {
    this.#d !== void 0 && (m.clearTimeout(this.#d), (this.#d = void 0));
  }
  #x() {
    this.#f !== void 0 && (m.clearInterval(this.#f), (this.#f = void 0));
  }
  createResult(e, t) {
    let n = this.#t,
      r = this.options,
      i = this.#r,
      s = this.#i,
      c = this.#a,
      l = e === n ? this.#n : e.state,
      { state: u } = e,
      f = { ...u },
      p = !1,
      m;
    if (t._optimisticResults) {
      let i = this.hasListeners(),
        o = !i && b(e, t),
        s = i && S(e, n, t, r);
      ((o || s) && (f = { ...f, ...a(u.data, e.options) }),
        t._optimisticResults === `isRestoring` && (f.fetchStatus = `idle`));
    }
    let { error: g, errorUpdatedAt: _, status: v } = f;
    m = f.data;
    let y = !1;
    if (t.placeholderData !== void 0 && m === void 0 && v === `pending`) {
      let e;
      (i?.isPlaceholderData && t.placeholderData === c?.placeholderData
        ? ((e = i.data), (y = !0))
        : (e =
            typeof t.placeholderData == `function`
              ? t.placeholderData(this.#u?.state.data, this.#u)
              : t.placeholderData),
        e !== void 0 && ((v = `success`), (m = h(i?.data, e, t)), (p = !0)));
    }
    if (t.select && m !== void 0 && !y)
      if (i && m === s?.data && t.select === this.#c) m = this.#l;
      else
        try {
          ((this.#c = t.select),
            (m = t.select(m)),
            (m = h(i?.data, m, t)),
            (this.#l = m),
            (this.#s = null));
        } catch (e) {
          this.#s = e;
        }
    this.#s && ((g = this.#s), (m = this.#l), (_ = Date.now()), (v = `error`));
    let x = f.fetchStatus === `fetching`,
      w = v === `pending`,
      T = v === `error`,
      E = w && x,
      D = m !== void 0,
      O = {
        status: v,
        fetchStatus: f.fetchStatus,
        isPending: w,
        isSuccess: v === `success`,
        isError: T,
        isInitialLoading: E,
        isLoading: E,
        data: m,
        dataUpdatedAt: f.dataUpdatedAt,
        error: g,
        errorUpdatedAt: _,
        failureCount: f.fetchFailureCount,
        failureReason: f.fetchFailureReason,
        errorUpdateCount: f.errorUpdateCount,
        isFetched: e.isFetched(),
        isFetchedAfterMount:
          f.dataUpdateCount > l.dataUpdateCount ||
          f.errorUpdateCount > l.errorUpdateCount,
        isFetching: x,
        isRefetching: x && !w,
        isLoadingError: T && !D,
        isPaused: f.fetchStatus === `paused`,
        isPlaceholderData: p,
        isRefetchError: T && D,
        isStale: C(e, t),
        refetch: this.refetch,
        promise: this.#o,
        isEnabled: d(t.enabled, e) !== !1,
      };
    if (this.options.experimental_prefetchInRender) {
      let t = O.data !== void 0,
        r = O.status === `error` && !t,
        i = (e) => {
          r ? e.reject(O.error) : t && e.resolve(O.data);
        },
        a = () => {
          i((this.#o = O.promise = o()));
        },
        s = this.#o;
      switch (s.status) {
        case `pending`:
          e.queryHash === n.queryHash && i(s);
          break;
        case `fulfilled`:
          (r || O.data !== s.value) && a();
          break;
        case `rejected`:
          (!r || O.error !== s.reason) && a();
          break;
      }
    }
    return O;
  }
  updateResult() {
    let e = this.#r,
      t = this.createResult(this.#t, this.options);
    ((this.#i = this.#t.state),
      (this.#a = this.options),
      this.#i.data !== void 0 && (this.#u = this.#t),
      !c(t, e) &&
        ((this.#r = t),
        this.#C({
          listeners: (() => {
            if (!e) return !0;
            let { notifyOnChangeProps: t } = this.options,
              n = typeof t == `function` ? t() : t;
            if (n === `all` || (!n && !this.#m.size)) return !0;
            let r = new Set(n ?? this.#m);
            return (
              this.options.throwOnError && r.add(`error`),
              Object.keys(this.#r).some((t) => {
                let n = t;
                return this.#r[n] !== e[n] && r.has(n);
              })
            );
          })(),
        })));
  }
  #S() {
    let e = this.#e.getQueryCache().build(this.#e, this.options);
    if (e === this.#t) return;
    let t = this.#t;
    ((this.#t = e),
      (this.#n = e.state),
      this.hasListeners() && (t?.removeObserver(this), e.addObserver(this)));
  }
  onQueryUpdate() {
    (this.updateResult(), this.hasListeners() && this.#y());
  }
  #C(e) {
    s.batch(() => {
      (e.listeners &&
        this.listeners.forEach((e) => {
          e(this.#r);
        }),
        this.#e
          .getQueryCache()
          .notify({ query: this.#t, type: `observerResultsUpdated` }));
    });
  }
};
function y(e, t) {
  return (
    d(t.enabled, e) !== !1 &&
    e.state.data === void 0 &&
    !(e.state.status === `error` && d(t.retryOnMount, e) === !1)
  );
}
function b(e, t) {
  return y(e, t) || (e.state.data !== void 0 && x(e, t, t.refetchOnMount));
}
function x(e, t, n) {
  if (d(t.enabled, e) !== !1 && p(t.staleTime, e) !== `static`) {
    let r = typeof n == `function` ? n(e) : n;
    return r === `always` || (r !== !1 && C(e, t));
  }
  return !1;
}
function S(e, t, n, r) {
  return (
    (e !== t || d(r.enabled, e) === !1) &&
    (!n.suspense || e.state.status !== `error`) &&
    C(e, n)
  );
}
function C(e, t) {
  return d(t.enabled, e) !== !1 && e.isStaleByTime(p(t.staleTime, e));
}
function w(e, t) {
  return !c(e.getCurrentResult(), t);
}
var T = t(n(), 1),
  E = T.createContext(!1),
  D = () => T.useContext(E);
(E.Provider, e());
function O() {
  let e = !1;
  return {
    clearReset: () => {
      e = !1;
    },
    reset: () => {
      e = !0;
    },
    isReset: () => e,
  };
}
var k = T.createContext(O()),
  A = () => T.useContext(k),
  j = (e, t, n) => {
    let r =
      n?.state.error && typeof e.throwOnError == `function`
        ? l(e.throwOnError, [n.state.error, n])
        : e.throwOnError;
    (e.suspense || e.experimental_prefetchInRender || r) &&
      (t.isReset() || (e.retryOnMount = !1));
  },
  M = (e) => {
    T.useEffect(() => {
      e.clearReset();
    }, [e]);
  },
  N = ({
    result: e,
    errorResetBoundary: t,
    throwOnError: n,
    query: r,
    suspense: i,
  }) =>
    e.isError &&
    !t.isReset() &&
    !e.isFetching &&
    r &&
    ((i && e.data === void 0) || l(n, [e.error, r])),
  P = (e) => {
    if (e.suspense) {
      let t = 1e3,
        n = (e) => (e === `static` ? e : Math.max(e ?? t, t)),
        r = e.staleTime;
      ((e.staleTime = typeof r == `function` ? (...e) => n(r(...e)) : n(r)),
        typeof e.gcTime == `number` && (e.gcTime = Math.max(e.gcTime, t)));
    }
  },
  F = (e, t) => e.isLoading && e.isFetching && !t,
  I = (e, t) => e?.suspense && t.isPending,
  L = (e, t, n) =>
    t.fetchOptimistic(e).catch(() => {
      n.clearReset();
    });
export {
  j as a,
  A as c,
  F as i,
  D as l,
  L as n,
  N as o,
  I as r,
  M as s,
  P as t,
  v as u,
};
