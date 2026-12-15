import { c as e, f as t, l as n } from "./useSelector-Arju1Fqk.js";
import { l as r, n as i, o as a, t as o } from "./footer-CsWNUCO3.js";
import { i as s, t as c } from "./tmdb-xYjEm1g-.js";
import { t as l } from "./circle-check-Th_gukwW.js";
import { t as u } from "./mail-D13YDT9i.js";
import { t as d } from "./shield-check-CeZgFhRF.js";
import { a as f, n as p, r as m } from "./index.esm-CcR_rN5G.js";
import { i as h, r as g, t as _ } from "./firebase-CLTNYJaH.js";
import { g as v } from "./index-Bm3Ynoxw.js";
var y = t(n()),
  b = e(),
  x = `w-full rounded-2xl glass-chip px-4 py-2.5 text-sm outline-none focus:border-brand/50 focus:ring-2 focus:ring-brand/25`;
function S() {
  let e = v.useSearch(),
    [t, n] = (0, y.useState)(
      e.type && e.id ? { type: e.type, id: e.id, title: e.title || `` } : null,
    ),
    [S, C] = (0, y.useState)(``),
    [w, T] = (0, y.useState)([]),
    [E, D] = (0, y.useState)({
      name: ``,
      company: ``,
      email: ``,
      original: ``,
      note: ``,
    }),
    [O, k] = (0, y.useState)(!1),
    [A, j] = (0, y.useState)(`idle`);
  return (
    (0, y.useEffect)(() => {
      if (S.trim().length < 2) return T([]);
      let e = setTimeout(async () => {
        try {
          T(
            ((await s.search(S.trim())).results || [])
              .filter((e) => e.media_type === `movie` || e.media_type === `tv`)
              .slice(0, 8),
          );
        } catch {
          T([]);
        }
      }, 350);
      return () => clearTimeout(e);
    }, [S]),
    (0, b.jsxs)(`div`, {
      className: `min-h-screen`,
      children: [
        (0, b.jsx)(i, {}),
        (0, b.jsx)(`main`, {
          className: `pt-24 pb-10`,
          children: (0, b.jsxs)(`div`, {
            className: `mx-auto max-w-3xl px-4 sm:px-6`,
            children: [
              (0, b.jsx)(`div`, {
                className: `flex h-14 w-14 items-center justify-center rounded-3xl bg-brand/15 ring-1 ring-brand/30 specular shadow-[0_12px_30px_-12px] shadow-brand/40`,
                children: (0, b.jsx)(d, { className: `h-6 w-6 text-brand` }),
              }),
              (0, b.jsx)(`h1`, {
                className: `mt-4 text-3xl sm:text-5xl font-bold tracking-tight`,
                children: `DMCA and copyright`,
              }),
              (0, b.jsx)(`p`, {
                className: `mt-3 text-muted-foreground leading-relaxed`,
                children: `IMDbPlay does not host any video files. If you own the rights to a title and want its page disabled, search it below and send us a notice. We review every report and usually disable valid ones within 24 to 48 hours.`,
              }),
              (0, b.jsxs)(`a`, {
                href: `mailto:${g}`,
                className: `mt-4 inline-flex h-10 items-center gap-2 rounded-full glass-chip px-4 text-sm font-medium press`,
                children: [(0, b.jsx)(u, { className: `h-4 w-4` }), ` `, g],
              }),
              A === `done`
                ? (0, b.jsxs)(`div`, {
                    className: `mt-8 rounded-[2rem] glass-panel p-8 text-center animate-sheet-in`,
                    children: [
                      (0, b.jsx)(l, {
                        className: `mx-auto h-10 w-10 text-brand`,
                      }),
                      (0, b.jsx)(`h2`, {
                        className: `mt-3 text-xl font-semibold`,
                        children: `Notice received`,
                      }),
                      (0, b.jsxs)(`p`, {
                        className: `mt-2 text-sm text-muted-foreground`,
                        children: [
                          `Thank you. We will review it and reply on `,
                          E.email || `your email`,
                          `. For anything urgent, write to `,
                          g,
                          `.`,
                        ],
                      }),
                    ],
                  })
                : (0, b.jsxs)(`form`, {
                    onSubmit: async (e) => {
                      if ((e.preventDefault(), !(!t || !O))) {
                        j(`sending`);
                        try {
                          let e = await h();
                          if (!e) throw Error(`no db`);
                          (await p(m(e, _), {
                            docId: `${t.type}_${t.id}`,
                            type: t.type,
                            tmdbId: t.id,
                            title: t.title,
                            url: `https://sagnik-lab.github.io/imdbplay/${t.type}/${t.id}`,
                            ...E,
                            status: `pending`,
                            createdAt: f(),
                          }),
                            j(`done`));
                        } catch {
                          j(`error`);
                        }
                      }
                    },
                    className: `mt-8 space-y-5 rounded-[2rem] glass-panel p-5 sm:p-7 animate-fade-up`,
                    children: [
                      (0, b.jsxs)(`div`, {
                        children: [
                          (0, b.jsx)(`label`, {
                            className: `text-sm font-semibold`,
                            children: `1. Pick the title`,
                          }),
                          t
                            ? (0, b.jsxs)(`div`, {
                                className: `mt-2 flex items-center gap-3 rounded-2xl glass-chip p-3`,
                                children: [
                                  t.poster &&
                                    (0, b.jsx)(`img`, {
                                      src: t.poster,
                                      alt: ``,
                                      className: `h-14 w-10 rounded object-cover`,
                                    }),
                                  (0, b.jsxs)(`div`, {
                                    className: `min-w-0 flex-1`,
                                    children: [
                                      (0, b.jsx)(`div`, {
                                        className: `truncate font-medium`,
                                        children:
                                          t.title || `${t.type} ${t.id}`,
                                      }),
                                      (0, b.jsxs)(`div`, {
                                        className: `truncate text-xs text-muted-foreground`,
                                        children: [
                                          `sagnik-lab.github.io/imdbplay/`,
                                          t.type,
                                          `/`,
                                          t.id,
                                        ],
                                      }),
                                    ],
                                  }),
                                  (0, b.jsx)(`button`, {
                                    type: `button`,
                                    onClick: () => n(null),
                                    "aria-label": `Change title`,
                                    className: `rounded-full p-1.5 hover:bg-secondary`,
                                    children: (0, b.jsx)(a, {
                                      className: `h-4 w-4`,
                                    }),
                                  }),
                                ],
                              })
                            : (0, b.jsxs)(`div`, {
                                className: `mt-2`,
                                children: [
                                  (0, b.jsxs)(`div`, {
                                    className: `relative`,
                                    children: [
                                      (0, b.jsx)(r, {
                                        className: `pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground`,
                                      }),
                                      (0, b.jsx)(`input`, {
                                        value: S,
                                        onChange: (e) => C(e.target.value),
                                        placeholder: `Search movie or show name`,
                                        className: `${x} pl-9`,
                                      }),
                                    ],
                                  }),
                                  w.length > 0 &&
                                    (0, b.jsx)(`ul`, {
                                      className: `mt-2 max-h-72 overflow-auto rounded-2xl glass-sheet p-1`,
                                      children: w.map((e) => {
                                        let t = e.title || e.name || ``,
                                          r = (
                                            e.release_date ||
                                            e.first_air_date ||
                                            ``
                                          ).slice(0, 4);
                                        return (0, b.jsx)(
                                          `li`,
                                          {
                                            children: (0, b.jsxs)(`button`, {
                                              type: `button`,
                                              onClick: () =>
                                                n({
                                                  type: e.media_type,
                                                  id: String(e.id),
                                                  title: t,
                                                  poster: c.poster(
                                                    e.poster_path,
                                                    `w200`,
                                                  ),
                                                }),
                                              className: `flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left transition hover:bg-(--chip-bg-hover)`,
                                              children: [
                                                (0, b.jsx)(`img`, {
                                                  src:
                                                    c.poster(
                                                      e.poster_path,
                                                      `w200`,
                                                    ) || `/imdbplay/icon-96.png`,
                                                  alt: ``,
                                                  loading: `lazy`,
                                                  className: `h-12 w-8 rounded object-cover`,
                                                }),
                                                (0, b.jsx)(`span`, {
                                                  className: `min-w-0 flex-1 truncate text-sm`,
                                                  children: t,
                                                }),
                                                (0, b.jsxs)(`span`, {
                                                  className: `text-xs text-muted-foreground`,
                                                  children: [
                                                    e.media_type === `tv`
                                                      ? `Show`
                                                      : `Movie`,
                                                    ` `,
                                                    r,
                                                  ],
                                                }),
                                              ],
                                            }),
                                          },
                                          `${e.media_type}-${e.id}`,
                                        );
                                      }),
                                    }),
                                ],
                              }),
                        ],
                      }),
                      (0, b.jsxs)(`div`, {
                        children: [
                          (0, b.jsx)(`label`, {
                            className: `text-sm font-semibold`,
                            children: `2. Your details`,
                          }),
                          (0, b.jsxs)(`div`, {
                            className: `mt-2 grid gap-3 sm:grid-cols-2`,
                            children: [
                              (0, b.jsx)(`input`, {
                                required: !0,
                                placeholder: `Full name`,
                                value: E.name,
                                onChange: (e) =>
                                  D({ ...E, name: e.target.value }),
                                className: x,
                              }),
                              (0, b.jsx)(`input`, {
                                placeholder: `Company / agency`,
                                value: E.company,
                                onChange: (e) =>
                                  D({ ...E, company: e.target.value }),
                                className: x,
                              }),
                              (0, b.jsx)(`input`, {
                                required: !0,
                                type: `email`,
                                placeholder: `Official email`,
                                value: E.email,
                                onChange: (e) =>
                                  D({ ...E, email: e.target.value }),
                                className: `${x} sm:col-span-2`,
                              }),
                              (0, b.jsx)(`input`, {
                                required: !0,
                                placeholder: `Link to original work (IMDb, OTT page)`,
                                value: E.original,
                                onChange: (e) =>
                                  D({ ...E, original: e.target.value }),
                                className: `${x} sm:col-span-2`,
                              }),
                              (0, b.jsx)(`textarea`, {
                                rows: 3,
                                placeholder: `Notes or report ID (optional)`,
                                value: E.note,
                                onChange: (e) =>
                                  D({ ...E, note: e.target.value }),
                                className: `${x} sm:col-span-2`,
                              }),
                            ],
                          }),
                        ],
                      }),
                      (0, b.jsxs)(`label`, {
                        className: `flex items-start gap-2.5 text-sm text-muted-foreground`,
                        children: [
                          (0, b.jsx)(`input`, {
                            type: `checkbox`,
                            checked: O,
                            onChange: (e) => k(e.target.checked),
                            className: `mt-1 accent-[hsl(var(--brand))]`,
                          }),
                          `I confirm in good faith that I own or am authorised to act for the owner of this work, and the information above is accurate.`,
                        ],
                      }),
                      A === `error` &&
                        (0, b.jsxs)(`p`, {
                          className: `text-sm text-destructive`,
                          children: [
                            `Could not send right now. Please email `,
                            `support@imdbplay.tech`,
                            `.`,
                          ],
                        }),
                      (0, b.jsx)(`button`, {
                        type: `submit`,
                        disabled: !t || !O || A === `sending`,
                        className: `w-full rounded-full bg-brand px-5 py-3 text-sm font-semibold text-brand-foreground shadow-[0_10px_24px_-10px] shadow-brand/60 specular transition hover:brightness-110 disabled:opacity-50 press`,
                        children:
                          A === `sending` ? `Sending...` : `Send notice`,
                      }),
                    ],
                  }),
            ],
          }),
        }),
        (0, b.jsx)(o, { trust: !0 }),
      ],
    })
  );
}
export { S as component };
