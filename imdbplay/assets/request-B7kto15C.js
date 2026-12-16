const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = ["assets/index.esm-CcR_rN5G.js", "assets/useSelector-Arju1Fqk.js"]),
) => i.map((i) => d[i]);
import { c as e, f as t, l as n } from "./useSelector-Arju1Fqk.js";
import { g as r, n as i, r as a, t as o } from "./footer-CsWNUCO3.js";
import { t as s } from "./circle-check-Th_gukwW.js";
import { n as c, t as l } from "./button-VaSRaHT9.js";
import { i as u, n as d } from "./firebase-CLTNYJaH.js";
import { v as f, x as p } from "./index-Bm3Ynoxw.js";
import { t as m } from "./seo-content-DO8e_ssh.js";
var h = r(`message-square-plus`, [
    [
      `path`,
      {
        d: `M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z`,
        key: `18887p`,
      },
    ],
    [`path`, { d: `M12 8v6`, key: `1ib9pf` }],
    [`path`, { d: `M9 11h6`, key: `1fldmi` }],
  ]),
  g = r(`thumbs-up`, [
    [
      `path`,
      {
        d: `M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z`,
        key: `emmmcr`,
      },
    ],
    [`path`, { d: `M7 10v12`, key: `1qc93n` }],
  ]),
  _ = t(n(), 1),
  v = e(),
  y = _.forwardRef(({ className: e, type: t, ...n }, r) =>
    (0, v.jsx)(`input`, {
      type: t,
      className: a(
        `flex h-11 w-full rounded-full glass-chip px-4 py-1 text-base file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:border-brand/50 focus-visible:ring-2 focus-visible:ring-brand/25 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm`,
        e,
      ),
      ref: r,
      ...n,
    }),
  );
y.displayName = `Input`;
var b = _.forwardRef(({ className: e, ...t }, n) =>
  (0, v.jsx)(`textarea`, {
    className: a(
      `flex min-h-[72px] w-full rounded-2xl glass-chip px-4 py-3 text-base placeholder:text-muted-foreground transition focus-visible:outline-none focus-visible:border-brand/50 focus-visible:ring-2 focus-visible:ring-brand/25 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm`,
      e,
    ),
    ref: n,
    ...t,
  }),
);
b.displayName = `Textarea`;
var x =
  /(\[[^\]]+\]\((?:https?:\/\/|\/)[^\s)]+\)|\*\*[^*]+\*\*|\*[^*\s][^*]*\*|`[^`]+`|https?:\/\/[^\s)]+)/g;
function S(e, t) {
  return e.split(x).map((e, n) => {
    let r = `${t}-${n}`;
    if (!e) return null;
    let i = e.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    return i
      ? (0, v.jsx)(C, { href: i[2], children: i[1] }, r)
      : /^https?:\/\//.test(e)
        ? (0, v.jsx)(
            C,
            { href: e, children: e.replace(/^https?:\/\/(www\.)?/, ``) },
            r,
          )
        : e.startsWith(`**`)
          ? (0, v.jsx)(
              `strong`,
              {
                className: `font-semibold text-foreground`,
                children: e.slice(2, -2),
              },
              r,
            )
          : e.startsWith("`")
            ? (0, v.jsx)(
                `code`,
                {
                  className: `rounded bg-foreground/10 px-1 py-0.5 text-[0.85em] font-mono`,
                  children: e.slice(1, -1),
                },
                r,
              )
            : e.startsWith(`*`) && e.endsWith(`*`) && e.length > 2
              ? (0, v.jsx)(`em`, { children: e.slice(1, -1) }, r)
              : (0, v.jsx)(_.Fragment, { children: e }, r);
  });
}
function C({ href: e, children: t }) {
  let n =
    e.startsWith(`/`) ||
    /^https?:\/\/(www\.)?imdbplay\.(tech|lovable\.app)/.test(e);
  return (0, v.jsx)(`a`, {
    href: n
      ? e.replace(/^https?:\/\/(www\.)?imdbplay\.(tech|lovable\.app)/, ``) ||
        `/`
      : e,
    ...(n ? {} : { target: `_blank`, rel: `noopener noreferrer nofollow` }),
    className: `font-medium text-brand underline-offset-2 hover:underline`,
    children: t,
  });
}
function w({ text: e }) {
  return (0, v.jsx)(v.Fragment, {
    children: e
      .replace(
        /\\n/g,
        `
`,
      )
      .split(
        `
`,
      )
      .map((e, t) =>
        (0, v.jsxs)(
          _.Fragment,
          { children: [t > 0 && (0, v.jsx)(`br`, {}), S(e, String(t))] },
          t,
        ),
      ),
  });
}
function T(e, t) {
  let n = e.toLowerCase();
  return t || /live|added|fixed|done|available/.test(n)
    ? `bg-emerald-500/15 text-emerald-500 ring-emerald-500/30`
    : /not|reject|unavailable|no ott/.test(n)
      ? `bg-rose-500/15 text-rose-500 ring-rose-500/30`
      : /print|wait|theatre|soon/.test(n)
        ? `bg-amber-500/15 text-amber-500 ring-amber-500/30`
        : `bg-sky-500/15 text-sky-500 ring-sky-500/30`;
}
var E = [
    { value: `request`, label: `Request a title` },
    { value: `broken`, label: `Report broken link` },
    { value: `feedback`, label: `Feedback` },
  ],
  D = `imdbplay:voted`;
function O() {
  if (typeof window > `u`) return [];
  try {
    return JSON.parse(window.localStorage.getItem(D) || `[]`);
  } catch {
    return [];
  }
}
function k() {
  let [e, t] = (0, _.useState)(`request`),
    [n, r] = (0, _.useState)(``),
    [a, x] = (0, _.useState)(``),
    [S, C] = (0, _.useState)(``),
    [k, A] = (0, _.useState)(!1),
    [j, M] = (0, _.useState)([]),
    [N, P] = (0, _.useState)([]);
  ((0, _.useEffect)(() => P(O()), []),
    (0, _.useEffect)(() => {
      let e = !1,
        t;
      return (
        (async () => {
          let n = await u();
          if (!n || e) return;
          let {
            collection: r,
            onSnapshot: i,
            orderBy: a,
            query: o,
            limit: s,
          } = await f(
            async () => {
              let {
                collection: e,
                onSnapshot: t,
                orderBy: n,
                query: r,
                limit: i,
              } = await import(`./index.esm-CcR_rN5G.js`).then((e) => e.t);
              return {
                collection: e,
                onSnapshot: t,
                orderBy: n,
                query: r,
                limit: i,
              };
            },
            __vite__mapDeps([0, 1]),
          );
          t = i(
            o(r(n, d), a(`createdAt`, `desc`), s(60)),
            (e) => {
              M(
                e.docs.map((e) => {
                  let t = e.data();
                  return {
                    id: e.id,
                    kind: t.kind ?? `request`,
                    title: String(t.title ?? ``),
                    note: t.note ? String(t.note) : void 0,
                    name: t.name ? String(t.name) : void 0,
                    votes: Number(t.votes ?? 0),
                    resolved: !!(t.resolved ?? t.solved ?? t.done ?? !1),
                    reply: t.reply ? String(t.reply) : void 0,
                    status: t.status ? String(t.status) : void 0,
                  };
                }),
              );
            },
            () => M([]),
          );
        })(),
        () => {
          ((e = !0), t?.());
        }
      );
    }, []));
  async function F(t) {
    t.preventDefault();
    let i = n.trim();
    if (i.length < 2) {
      p.error(`Please type the movie or show name.`);
      return;
    }
    let o = await u();
    if (!o) {
      p.error(`Requests are not connected yet. Please try again later.`);
      return;
    }
    A(!0);
    try {
      let {
        addDoc: t,
        collection: n,
        serverTimestamp: s,
      } = await f(
        async () => {
          let {
            addDoc: e,
            collection: t,
            serverTimestamp: n,
          } = await import(`./index.esm-CcR_rN5G.js`).then((e) => e.t);
          return { addDoc: e, collection: t, serverTimestamp: n };
        },
        __vite__mapDeps([0, 1]),
      );
      (await t(n(o, d), {
        kind: e,
        title: i.slice(0, 120),
        note: a.trim().slice(0, 500),
        name: S.trim().slice(0, 40),
        votes: 0,
        resolved: !1,
        createdAt: s(),
      }),
        r(``),
        x(``),
        p.success(`Sent. Thanks for helping out.`));
    } catch {
      p.error(`Could not send that. Please try again.`);
    } finally {
      A(!1);
    }
  }
  async function I(e) {
    if (N.includes(e)) return;
    let t = await u();
    if (!t) return;
    let n = [...N, e];
    (P(n), window.localStorage.setItem(D, JSON.stringify(n)));
    try {
      let {
        doc: n,
        increment: r,
        updateDoc: i,
      } = await f(
        async () => {
          let {
            doc: e,
            increment: t,
            updateDoc: n,
          } = await import(`./index.esm-CcR_rN5G.js`).then((e) => e.t);
          return { doc: e, increment: t, updateDoc: n };
        },
        __vite__mapDeps([0, 1]),
      );
      await i(n(t, d, e), { votes: r(1) });
    } catch {}
  }
  return (0, v.jsxs)(`div`, {
    className: `min-h-screen`,
    children: [
      (0, v.jsx)(i, {}),
      (0, v.jsxs)(`main`, {
        className: `pt-24`,
        children: [
          (0, v.jsxs)(`div`, {
            className: `mx-auto max-w-3xl px-4 sm:px-6`,
            children: [
              (0, v.jsx)(`h1`, {
                className: `text-3xl sm:text-5xl font-bold tracking-tight animate-fade-up`,
                children: `Request a movie or show`,
              }),
              (0, v.jsxs)(`p`, {
                className: `mt-3 text-muted-foreground animate-fade-up`,
                children: [
                  `Cannot find something, or hit a dead server? Drop it here. No login needed. Requests with more votes get added first. For anything else, email `,
                  (0, v.jsx)(`a`, {
                    href: `mailto:support@imdbplay.tech`,
                    className: `font-medium text-brand hover:underline`,
                    children: `support@imdbplay.tech`,
                  }),
                  `.`,
                ],
              }),
              (0, v.jsxs)(`form`, {
                onSubmit: F,
                className: `mt-8 rounded-[2rem] glass-panel p-5 sm:p-7 animate-fade-up`,
                children: [
                  (0, v.jsx)(`div`, {
                    className: `flex flex-wrap gap-2`,
                    children: E.map((n) =>
                      (0, v.jsx)(
                        `button`,
                        {
                          type: `button`,
                          onClick: () => t(n.value),
                          className:
                            `rounded-full px-3.5 py-1.5 text-xs font-medium press ` +
                            (e === n.value
                              ? `bg-brand text-brand-foreground shadow-[0_8px_20px_-8px] shadow-brand/60 specular`
                              : `glass-chip text-muted-foreground hover:text-foreground`),
                          children: n.label,
                        },
                        n.value,
                      ),
                    ),
                  }),
                  (0, v.jsxs)(`div`, {
                    className: `mt-4 space-y-3`,
                    children: [
                      (0, v.jsx)(y, {
                        value: n,
                        onChange: (e) => r(e.target.value),
                        placeholder:
                          e === `feedback`
                            ? `What is on your mind?`
                            : `Movie or show name, with year if you know it`,
                        maxLength: 120,
                      }),
                      (0, v.jsx)(b, {
                        value: a,
                        onChange: (e) => x(e.target.value),
                        placeholder: `Any extra detail, like season and episode, language or which server failed`,
                        rows: 3,
                        maxLength: 500,
                      }),
                      (0, v.jsx)(y, {
                        value: S,
                        onChange: (e) => C(e.target.value),
                        placeholder: `Your name or nickname, optional`,
                        maxLength: 40,
                      }),
                    ],
                  }),
                  (0, v.jsxs)(l, {
                    type: `submit`,
                    disabled: k,
                    className: `mt-5`,
                    children: [
                      k
                        ? (0, v.jsx)(c, { className: `h-4 w-4 animate-spin` })
                        : (0, v.jsx)(h, { className: `h-4 w-4` }),
                      `Send it`,
                    ],
                  }),
                  !1,
                ],
              }),
              (0, v.jsxs)(`section`, {
                className: `mt-10`,
                children: [
                  (0, v.jsx)(`h2`, {
                    className: `text-lg sm:text-xl font-semibold tracking-tight`,
                    children: `Community board`,
                  }),
                  j.length === 0
                    ? (0, v.jsx)(`p`, {
                        className: `mt-3 text-sm text-muted-foreground`,
                        children: `Nothing here yet. Be the first to ask for a title.`,
                      })
                    : (0, v.jsx)(`ul`, {
                        className: `mt-4 space-y-3`,
                        children: [...j]
                          .sort(
                            (e, t) => Number(e.resolved) - Number(t.resolved),
                          )
                          .map((e) =>
                            (0, v.jsxs)(
                              `li`,
                              {
                                className:
                                  `flex items-start gap-3 rounded-3xl glass-panel p-4 transition ` +
                                  (e.resolved
                                    ? `border-emerald-500/40 bg-emerald-500/[0.07]`
                                    : ``),
                                children: [
                                  (0, v.jsxs)(`button`, {
                                    onClick: () => I(e.id),
                                    disabled: N.includes(e.id),
                                    "aria-label": `Upvote`,
                                    className:
                                      `flex w-12 shrink-0 flex-col items-center gap-1 rounded-2xl glass-chip px-2 py-2 text-xs press ` +
                                      (N.includes(e.id)
                                        ? `border-brand/60 text-brand`
                                        : ``),
                                    children: [
                                      (0, v.jsx)(g, {
                                        className: `h-3.5 w-3.5`,
                                      }),
                                      e.votes + +!!N.includes(e.id),
                                    ],
                                  }),
                                  (0, v.jsxs)(`div`, {
                                    className: `min-w-0`,
                                    children: [
                                      (0, v.jsxs)(`div`, {
                                        className: `flex flex-wrap items-center gap-2`,
                                        children: [
                                          (0, v.jsx)(`span`, {
                                            className: `font-medium`,
                                            children: e.title,
                                          }),
                                          (0, v.jsx)(`span`, {
                                            className: `rounded-full bg-brand/15 px-2 py-0.5 text-[11px] text-brand`,
                                            children: E.find(
                                              (t) => t.value === e.kind,
                                            )?.label,
                                          }),
                                          (e.resolved || e.status) &&
                                            (0, v.jsxs)(`span`, {
                                              className:
                                                `inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium ring-1 ` +
                                                T(e.status ?? ``, e.resolved),
                                              children: [
                                                e.resolved &&
                                                  (0, v.jsx)(s, {
                                                    className: `h-3 w-3`,
                                                  }),
                                                e.status || `Added and live`,
                                              ],
                                            }),
                                        ],
                                      }),
                                      e.note &&
                                        (0, v.jsx)(`p`, {
                                          className: `mt-1 text-sm text-muted-foreground`,
                                          children: e.note,
                                        }),
                                      e.name &&
                                        (0, v.jsxs)(`p`, {
                                          className: `mt-1 text-xs text-muted-foreground/80`,
                                          children: [`by `, e.name],
                                        }),
                                      e.reply &&
                                        (0, v.jsxs)(`div`, {
                                          className: `mt-2.5 rounded-2xl border-l-2 border-brand bg-brand/[0.06] px-3 py-2 text-sm leading-relaxed text-muted-foreground break-words`,
                                          children: [
                                            (0, v.jsx)(`span`, {
                                              className: `mr-1.5 text-[10px] font-semibold uppercase tracking-wider text-brand`,
                                              children: `IMDbPlay`,
                                            }),
                                            (0, v.jsx)(w, { text: e.reply }),
                                          ],
                                        }),
                                    ],
                                  }),
                                ],
                              },
                              e.id,
                            ),
                          ),
                      }),
                ],
              }),
            ],
          }),
          (0, v.jsx)(m, {
            intro: `If a movie, series or a new episode is missing from IMDbPlay, request it here and it usually gets indexed within a day. You can also report a broken server so we can push that title to a different mirror.`,
          }),
        ],
      }),
      (0, v.jsx)(o, { trust: !0 }),
    ],
  });
}
export { k as component };
