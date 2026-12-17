import { c as e, f as t, l as n } from "./useSelector-Arju1Fqk.js";
import {
  d as r,
  g as i,
  n as a,
  p as o,
  r as s,
  t as c,
} from "./footer-CsWNUCO3.js";
import { n as l, t as u } from "./server-Dn2eCmBB.js";
import { t as d } from "./mail-D13YDT9i.js";
var f = i(`coffee`, [
    [`path`, { d: `M10 2v2`, key: `7u0qdc` }],
    [`path`, { d: `M14 2v2`, key: `6buw04` }],
    [
      `path`,
      {
        d: `M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1`,
        key: `pwadti`,
      },
    ],
    [`path`, { d: `M6 2v2`, key: `colzsn` }],
  ]),
  p = i(`copy`, [
    [
      `rect`,
      {
        width: `14`,
        height: `14`,
        x: `8`,
        y: `8`,
        rx: `2`,
        ry: `2`,
        key: `17jyea`,
      },
    ],
    [
      `path`,
      {
        d: `M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2`,
        key: `zix9uf`,
      },
    ],
  ]),
  m = i(`qr-code`, [
    [
      `rect`,
      { width: `5`, height: `5`, x: `3`, y: `3`, rx: `1`, key: `1tu5fj` },
    ],
    [
      `rect`,
      { width: `5`, height: `5`, x: `16`, y: `3`, rx: `1`, key: `1v8r4q` },
    ],
    [
      `rect`,
      { width: `5`, height: `5`, x: `3`, y: `16`, rx: `1`, key: `1x03jg` },
    ],
    [`path`, { d: `M21 16h-3a2 2 0 0 0-2 2v3`, key: `177gqh` }],
    [`path`, { d: `M21 21v.01`, key: `ents32` }],
    [`path`, { d: `M12 7v3a2 2 0 0 1-2 2H7`, key: `8crl2c` }],
    [`path`, { d: `M3 12h.01`, key: `nlz23k` }],
    [`path`, { d: `M12 3h.01`, key: `n36tog` }],
    [`path`, { d: `M12 16v.01`, key: `133mhm` }],
    [`path`, { d: `M16 12h1`, key: `1slzba` }],
    [`path`, { d: `M21 12v.01`, key: `1lwtk9` }],
    [`path`, { d: `M12 21v-1`, key: `1880an` }],
  ]),
  h = t(n()),
  g = e(),
  _ = `support@imdbplay.tech`,
  v = [
    {
      id: `usdt`,
      name: `USDT`,
      network: `BNB Smart Chain (BEP20)`,
      address: `0x97c513d8e79abf52b9d5011366fc0f0e4a9ea694`,
      qr: `/imdbplay/support/usdt-bep20.webp`,
      note: `Send only USDT or BNB on BEP20. Other networks will be lost.`,
    },
    {
      id: `sol`,
      name: `Solana`,
      network: `Solana`,
      address: `2Xxqp1V5BPCBZWGSfeFUDHmWxMW4eGEnAUt81Z65fc6p`,
      qr: `/imdbplay/support/solana.webp`,
      note: `Send SOL on the Solana network only.`,
    },
  ];
function y({ value: e }) {
  let [t, n] = (0, h.useState)(!1);
  return (0, g.jsxs)(`button`, {
    type: `button`,
    onClick: () => {
      navigator.clipboard?.writeText(e).then(() => {
        (n(!0), setTimeout(() => n(!1), 1600));
      });
    },
    className: `inline-flex shrink-0 items-center gap-1.5 rounded-full bg-brand px-3 py-1.5 text-xs font-semibold text-brand-foreground transition hover:opacity-90`,
    children: [
      t
        ? (0, g.jsx)(l, { className: `h-3.5 w-3.5` })
        : (0, g.jsx)(p, { className: `h-3.5 w-3.5` }),
      t ? `Copied` : `Copy`,
    ],
  });
}
function b({ src: e, alt: t }) {
  return (0, g.jsx)(`div`, {
    className: `mx-auto w-full max-w-[240px] overflow-hidden rounded-2xl bg-card ring-1 ring-border`,
    children: (0, g.jsx)(`img`, {
      src: e,
      alt: t,
      loading: `lazy`,
      decoding: `async`,
      className: `h-auto w-full`,
    }),
  });
}
function x({ w: e }) {
  let [t, n] = (0, h.useState)(!1);
  return (0, g.jsxs)(`div`, {
    className: `flex flex-col rounded-3xl glass-panel p-5`,
    children: [
      (0, g.jsxs)(`div`, {
        className: `flex items-start justify-between gap-3`,
        children: [
          (0, g.jsxs)(`div`, {
            children: [
              (0, g.jsx)(`div`, {
                className: `text-lg font-semibold tracking-tight`,
                children: e.name,
              }),
              (0, g.jsx)(`span`, {
                className: `mt-1 inline-block rounded-full glass-chip px-2.5 py-0.5 text-[11px] font-medium text-muted-foreground`,
                children: e.network,
              }),
            ],
          }),
          (0, g.jsxs)(`button`, {
            type: `button`,
            onClick: () => n((e) => !e),
            "aria-pressed": t,
            className: `inline-flex items-center gap-1.5 rounded-full glass-chip px-3 py-1.5 text-xs font-medium`,
            children: [
              (0, g.jsx)(m, { className: `h-3.5 w-3.5` }),
              t ? `Hide QR` : `Show QR`,
            ],
          }),
        ],
      }),
      t &&
        (0, g.jsx)(`div`, {
          className: `mt-4`,
          children: (0, g.jsx)(b, {
            src: e.qr,
            alt: `${e.name} ${e.network} deposit QR code`,
          }),
        }),
      (0, g.jsxs)(`div`, {
        className: `mt-4 flex items-center gap-2 rounded-2xl bg-background/60 p-2 pl-3 ring-1 ring-border`,
        children: [
          (0, g.jsx)(`code`, {
            className: `min-w-0 flex-1 break-all text-xs leading-relaxed`,
            children: e.address,
          }),
          (0, g.jsx)(y, { value: e.address }),
        ],
      }),
      (0, g.jsx)(`p`, {
        className: `mt-3 text-xs text-muted-foreground`,
        children: e.note,
      }),
    ],
  });
}
function S() {
  return (0, g.jsxs)(`div`, {
    className: `min-h-screen`,
    children: [
      (0, g.jsx)(a, {}),
      (0, g.jsxs)(`main`, {
        className: `mx-auto max-w-5xl px-4 pt-28 sm:px-6`,
        children: [
          (0, g.jsxs)(`section`, {
            className: `text-center`,
            children: [
              (0, g.jsxs)(`span`, {
                className: `inline-flex items-center gap-1.5 rounded-full glass-chip px-3 py-1 text-xs font-medium`,
                children: [
                  (0, g.jsx)(o, { className: `h-3.5 w-3.5 text-brand` }),
                  ` Keep it free`,
                ],
              }),
              (0, g.jsx)(`h1`, {
                className: `mt-4 text-4xl font-semibold tracking-tight sm:text-5xl`,
                children: `Support IMDbPlay`,
              }),
              (0, g.jsx)(`p`, {
                className: `mx-auto mt-4 max-w-2xl text-muted-foreground`,
                children: `IMDbPlay and our other tools are fully free, with no paywalls and no login. We pay for servers, domains and upkeep ourselves. If it helps you, any small support keeps it running.`,
              }),
            ],
          }),
          (0, g.jsxs)(`section`, {
            className: `mt-12 grid gap-5 md:grid-cols-[1fr_1.4fr]`,
            children: [
              (0, g.jsxs)(`div`, {
                className: `flex flex-col rounded-3xl glass-panel p-5`,
                children: [
                  (0, g.jsx)(`div`, {
                    className: `text-lg font-semibold tracking-tight`,
                    children: `Binance Pay`,
                  }),
                  (0, g.jsx)(`p`, {
                    className: `mt-1 text-sm text-muted-foreground`,
                    children: `Scan with the Binance app. Instant and zero fees between Binance users.`,
                  }),
                  (0, g.jsx)(`div`, {
                    className: `mt-4`,
                    children: (0, g.jsx)(b, {
                      src: `/imdbplay/support/binance-pay.webp`,
                      alt: `Binance Pay QR code`,
                    }),
                  }),
                ],
              }),
              (0, g.jsx)(`div`, {
                className: `grid gap-5`,
                children: v.map((e) => (0, g.jsx)(x, { w: e }, e.id)),
              }),
            ],
          }),
          (0, g.jsxs)(`section`, {
            className: `mt-5 grid gap-5 md:grid-cols-3`,
            children: [
              (0, g.jsxs)(`div`, {
                className: `rounded-3xl glass-panel p-5`,
                children: [
                  (0, g.jsx)(`div`, {
                    className: `text-lg font-semibold tracking-tight`,
                    children: `GitHub Sponsors`,
                  }),
                  (0, g.jsx)(`p`, {
                    className: `mt-1 text-sm text-muted-foreground`,
                    children: `One time or monthly. GitHub takes no cut.`,
                  }),
                  (0, g.jsx)(`iframe`, {
                    src: `https://github.com/sponsors/cu-sanjay/button`,
                    title: `Sponsor cu-sanjay`,
                    height: `32`,
                    width: `114`,
                    loading: `lazy`,
                    className: `mt-4 rounded-md border-0`,
                  }),
                ],
              }),
              [
                { name: `Ko-fi`, desc: `Buy us a coffee on Ko-fi.` },
                { name: `Buy Me a Coffee`, desc: `Small one time tips.` },
              ].map((e) =>
                (0, g.jsxs)(
                  `div`,
                  {
                    "aria-disabled": !0,
                    className: `relative rounded-3xl glass-panel p-5 opacity-70`,
                    children: [
                      (0, g.jsx)(`span`, {
                        className: `absolute right-4 top-4 rounded-full bg-brand/15 px-2.5 py-0.5 text-[11px] font-semibold text-brand`,
                        children: `Coming soon`,
                      }),
                      (0, g.jsx)(f, {
                        className: `h-5 w-5 text-muted-foreground`,
                      }),
                      (0, g.jsx)(`div`, {
                        className: `mt-3 text-lg font-semibold tracking-tight`,
                        children: e.name,
                      }),
                      (0, g.jsx)(`p`, {
                        className: `mt-1 text-sm text-muted-foreground`,
                        children: e.desc,
                      }),
                    ],
                  },
                  e.name,
                ),
              ),
            ],
          }),
          (0, g.jsxs)(`section`, {
            className: `mt-5 grid gap-5 md:grid-cols-2`,
            children: [
              (0, g.jsxs)(`div`, {
                className: `rounded-3xl glass-panel p-6`,
                children: [
                  (0, g.jsx)(r, { className: `h-5 w-5 text-brand` }),
                  (0, g.jsx)(`h2`, {
                    className: `mt-3 text-xl font-semibold tracking-tight`,
                    children: `Become a sponsor`,
                  }),
                  (0, g.jsx)(`p`, {
                    className: `mt-2 text-sm text-muted-foreground`,
                    children: `Lakhs of visits every month. Get a clean, non intrusive spot on our site, like the sponsor space in the footer. No popups and no redirects, ever.`,
                  }),
                  (0, g.jsxs)(`a`, {
                    href: `mailto:${_}?subject=Sponsorship%20for%20IMDbPlay`,
                    className: `mt-4 inline-flex items-center gap-2 rounded-full bg-brand px-4 py-2 text-sm font-semibold text-brand-foreground transition hover:opacity-90`,
                    children: [(0, g.jsx)(d, { className: `h-4 w-4` }), ` `, _],
                  }),
                ],
              }),
              (0, g.jsxs)(`div`, {
                className: `rounded-3xl glass-panel p-6`,
                children: [
                  (0, g.jsx)(u, { className: `h-5 w-5 text-brand` }),
                  (0, g.jsx)(`h2`, {
                    className: `mt-3 text-xl font-semibold tracking-tight`,
                    children: `Other coins or methods`,
                  }),
                  (0, g.jsx)(`p`, {
                    className: `mt-2 text-sm text-muted-foreground`,
                    children: `Want to send BTC, ETH, USDT on another network, or something else? Mail us and we will share the right address. Please never send on a network not listed here.`,
                  }),
                  (0, g.jsxs)(`a`, {
                    href: `mailto:${_}?subject=Support%20IMDbPlay`,
                    className: s(
                      `mt-4 inline-flex items-center gap-2 rounded-full glass-chip px-4 py-2 text-sm font-medium`,
                    ),
                    children: [
                      (0, g.jsx)(d, { className: `h-4 w-4` }),
                      ` Ask for an address`,
                    ],
                  }),
                ],
              }),
            ],
          }),
        ],
      }),
      (0, g.jsx)(c, {}),
    ],
  });
}
export { S as component };
