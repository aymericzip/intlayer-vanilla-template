var lp = Object.defineProperty;
var I = (e, t) => () => (e && (t = e(e = 0)), t);
var It = (e, t) => {
  for (var r in t)
    lp(e, r, { get: t[r], enumerable: true });
};

// <define:process.env>
var d;
var a = I(() => {
  d = {};
});

// ../../config/configuration.mjs
var T, K, ne, pr, r_, n_, fe;
var M = I(() => {
  "use strict";
  a();
  T = {
    "locales": [
      "en",
      "fr",
      "es"
    ],
    "defaultLocale": "en"
  };
  K = {
    "mode": "prefix-no-default",
    "storage": {
      "localStorage": [
        {
          "name": "INTLAYER_LOCALE"
        }
      ]
    },
    "basePath": ""
  };
  ne = {
    "editorURL": "http://localhost:8000",
    "cmsURL": "https://app.intlayer.org",
    "backendURL": "https://back.intlayer.org",
    "port": 8e3,
    "enabled": false,
    "dictionaryPriorityStrategy": "local_first",
    "liveSync": true,
    "liveSyncPort": 4e3,
    "liveSyncURL": "http://localhost:4000"
  };
  pr = {
    "mode": "default",
    "prefix": "\x1B[38;5;239m[intlayer] \x1B[0m"
  };
  r_ = void 0;
  n_ = { internationalization: T, routing: K, editor: ne, log: pr, metadata: r_ };
  fe = n_;
});

// node_modules/@intlayer/core/dist/esm/utils/intl.mjs
var o_, Ru, U, je;
var Q = I(() => {
  a();
  M();
  o_ = 50;
  Ru = /* @__PURE__ */ new Map();
  U = (e, t, r) => {
    const n = t ?? T?.defaultLocale;
    const o = `${n}|${r ? JSON.stringify(r) : ""}`;
    let s = Ru.get(e);
    if (!s) {
      s = /* @__PURE__ */ new Map();
      Ru.set(e, s);
    }
    let i = s.get(o);
    if (!i) {
      if (s.size > o_) s.clear();
      i = new e(n, r);
      s.set(o, i);
    }
    return i;
  };
  je = {
    Collator: function e(t, r) {
      return U(Intl.Collator, t, r);
    },
    DateTimeFormat: function e(t, r) {
      return U(Intl.DateTimeFormat, t, r);
    },
    DisplayNames: function e(t, r) {
      return U(Intl.DisplayNames, t, r);
    },
    ListFormat: function e(t, r) {
      return U(Intl.ListFormat, t, r);
    },
    NumberFormat: function e(t, r) {
      return U(Intl.NumberFormat, t, r);
    },
    PluralRules: function e(t, r) {
      return U(Intl.PluralRules, t, r);
    },
    RelativeTimeFormat: function e(t, r) {
      return U(Intl.RelativeTimeFormat, t, r);
    },
    Segmenter: function e(t, r) {
      return U(Intl.Segmenter, t, r);
    }
  };
});

// node_modules/@intlayer/core/dist/esm/interpreter/getCondition.mjs
var xn;
var vn = I(() => {
  a();
  xn = (e, t) => {
    const r = Object.keys(e);
    const n = r[r.length - 1];
    return e[`${t}`] ?? e.fallback ?? e[n];
  };
});

// node_modules/@intlayer/types/dist/esm/nodeType.mjs
var P, k, $, x, z, oe, se, ie, fr, B, F, he, W;
var v = I(() => {
  a();
  P = "translation";
  k = "enumeration";
  $ = "condition";
  x = "insertion";
  z = "file";
  oe = "object";
  se = "array";
  ie = "nested";
  fr = "reactNode";
  B = "markdown";
  F = "html";
  he = "gender";
  W = (e, t, r) => ({
    ...r,
    nodeType: e,
    [e]: t
  });
});

// node_modules/@intlayer/core/dist/esm/interpreter/getContent/deepTransform.mjs
var Ne;
var ht = I(() => {
  a();
  v();
  Ne = (e, t) => {
    for (const n of t.plugins ?? []) if (n.canHandle(e)) return n.transform(e, t, (o, s) => Ne(o, s));
    if (e === null || typeof e !== "object") return e;
    if (e.$$typeof !== void 0 || e.__v_isVNode !== void 0 || e._isVNode !== void 0 || e.isJSX !== void 0 || typeof e === "function") return e;
    if (Array.isArray(e)) return e.map((n, o) => {
      return Ne(n, {
        ...t,
        children: n,
        keyPath: [...t.keyPath, {
          type: se,
          key: o
        }]
      });
    });
    const r = {};
    for (const n in e) {
      const o = {
        ...t,
        children: e[n],
        keyPath: [...t.keyPath, {
          type: oe,
          key: n
        }]
      };
      r[n] = Ne(e[n], o);
    }
    return r;
  };
});

// node_modules/@intlayer/core/dist/esm/interpreter/getEnumeration.mjs
var Su, Ve;
var kn = I(() => {
  a();
  Su = (e, t) => {
    const r = Object.keys(e);
    for (const n of r) {
      const o = !n.startsWith(">") && !n.startsWith("<") && !n.startsWith("=") && parseFloat(n) === t || n.startsWith("=") && parseFloat(n.slice(1)) === t;
      const s = n.startsWith(">") && t > parseFloat(n.slice(1));
      const i = n.startsWith(">=") && t >= parseFloat(n.slice(2));
      const l = n.startsWith("<") && t < parseFloat(n.slice(1));
      const u = n.startsWith("<=") && t <= parseFloat(n.slice(2));
      if (o || s || i || l || u) return n;
    }
  };
  Ve = (e, t) => {
    return e[Su(e, t) ?? "fallback"];
  };
});

// node_modules/@intlayer/core/dist/esm/interpreter/getGender.mjs
var a_, Lu;
var Ou = I(() => {
  a();
  a_ = (e) => {
    if (e === "m" || e === "male") return "male";
    if (e === "f" || e === "female") return "female";
    return "fallback";
  };
  Lu = (e, t) => {
    const r = Object.keys(e);
    const n = r[r.length - 1];
    return e[a_(t)] ?? e.fallback ?? e[n];
  };
});

// node_modules/@intlayer/core/dist/esm/interpreter/getInsertion.mjs
var Cu;
var Du = I(() => {
  a();
  Cu = (e, t) => e.replace(/\{\{\s*(.*?)\s*\}\}/g, (r, n) => {
    return (t[n.trim()] ?? "").toString();
  });
});

// node_modules/@intlayer/config/dist/esm/colors.mjs
var Ze, Mu, wn, bu, Hu, Pu;
var _r = I(() => {
  a();
  Ze = "\x1B[0m";
  Mu = "\x1B[38;5;239m";
  wn = "\x1B[34m";
  bu = "\x1B[31m";
  Hu = "\x1B[32m";
  Pu = "\x1B[38;5;3m";
});

// node_modules/@intlayer/config/dist/esm/logger.mjs
var Uu, l_, c_, Gn, Nt, $n, mm, Im, hm;
var Er = I(() => {
  a();
  _r();
  l_ = (e) => {
    if (typeof Uu !== "undefined") return Uu;
    return e;
  };
  c_ = (e, t) => {
    const r = t?.config ?? {};
    const n = r.mode ?? "default";
    if (n === "disabled" || t?.isVerbose && n !== "verbose") return;
    const o = l_(r.prefix);
    const s = o ? [o, ...[e].flat()] : [e].flat();
    const i = t?.level ?? "info";
    (r[i] ?? console[i] ?? r.log ?? console.log)(...s);
  };
  Gn = (e, t) => (r, n) => c_(r, {
    ...n ?? {},
    config: {
      ...e?.log,
      ...t?.config,
      ...n?.config ?? {}
    }
  });
  Nt = (e, t, r) => t ? `${t}${e}${r ? typeof r === "boolean" ? Ze : r : Ze}` : e;
  $n = (e, t = Pu, r = Ze) => [e].flat().map((n) => Nt(n, t, r)).join(`, `);
  mm = Nt("\u2717", bu);
  Im = Nt("\u2713", Hu);
  hm = Nt("\u23F2", wn);
});

// ../../dictionary/app.json
var vu;
var xu = I(() => {
  vu = { key: "app", content: { nodeType: "translation", translation: { en: { title: "Hello from Vanilla JS + Intlayer!", description: "No bundler. Module resolution is handled entirely by the browser via an import map generated from the Intlayer configuration.", langLabel: "Language" }, fr: { title: "Bonjour depuis Vanilla JS + Intlayer !", description: "Aucun bundler. La r\xE9solution des modules est enti\xE8rement g\xE9r\xE9e par le navigateur via une import map g\xE9n\xE9r\xE9e depuis la configuration Intlayer.", langLabel: "Langue" }, es: { title: "\xA1Hola desde Vanilla JS + Intlayer!", description: "Sin empaquetador. La resoluci\xF3n de m\xF3dulos es completamente manejada por el navegador mediante un mapa de importaciones generado desde la configuraci\xF3n de Intlayer.", langLabel: "Idioma" } } }, localIds: ["app::local::src/app.content.mjs"] };
});

// ../../main/dictionaries.mjs
var d_, ku;
var wu = I(() => {
  "use strict";
  a();
  xu();
  d_ = {
    "app": vu
  };
  ku = () => d_;
});

// node_modules/@intlayer/core/dist/esm/interpreter/getIntlayer.mjs
var Gu, be;
var Bn = I(() => {
  a();
  Kn();
  M();
  Er();
  wu();
  Gu = (e = "") => {
    return new Proxy(() => e, {
      get: (t, r) => {
        if (r === "toJSON" || r === Symbol.toPrimitive || r === "toString") return () => e;
        if (r === "then") return;
        return Gu(e ? `${e}.${String(r)}` : String(r));
      },
      apply: () => {
        return e;
      }
    });
  };
  be = (e, t, r) => {
    const n = ku()[e];
    if (!n) {
      Gn({ log: pr })(`Dictionary ${$n(e)} was not found. Using fallback proxy.`, {
        level: "warn",
        isVerbose: true
      });
      return Gu(e);
    }
    return He(n, t, r);
  };
});

// node_modules/@intlayer/core/dist/esm/interpreter/getNesting.mjs
var gt;
var Fn = I(() => {
  a();
  Bn();
  gt = (e, t, r) => {
    const n = be(e, r?.locale, r?.plugins);
    if (typeof t === "string") {
      const o = t.split(".");
      let s = n;
      for (const i of o) {
        s = s?.[i];
        if (s === void 0) return n;
      }
      return s;
    }
    return n;
  };
});

// node_modules/@intlayer/core/dist/esm/interpreter/getTranslation.mjs
var $u, Bu, qe;
var Yn = I(() => {
  a();
  $u = (e) => {
    if (e === null || typeof e !== "object") return false;
    if (typeof e.then === "function") return false;
    if (e.$$typeof !== void 0 || e.__v_isVNode !== void 0 || e._isVNode !== void 0 || e.isJSX !== void 0) return false;
    const t = Object.getPrototypeOf(e);
    return t === Object.prototype || t === null || Array.isArray(e);
  };
  Bu = (e, t) => {
    if (e === void 0) return t;
    if (t === void 0) return e;
    if (Array.isArray(e)) return e;
    if ($u(e) && $u(t)) {
      const r = { ...e };
      for (const n of Object.keys(t)) {
        if (n === "__proto__" || n === "constructor" || t[n] === void 0) continue;
        r[n] = e[n] !== void 0 ? Bu(e[n], t[n]) : t[n];
      }
      return r;
    }
    return e;
  };
  qe = (e, t, r) => {
    const n = (u) => e[u];
    const o = /* @__PURE__ */ new Set();
    const s = [];
    const i = (u) => {
      if (u && !o.has(u)) {
        o.add(u);
        s.push(u);
      }
    };
    i(t);
    if (t.includes("-")) i(t.split("-")[0]);
    i(r);
    if (r?.includes("-")) i(r.split("-")[0]);
    const l = [];
    for (const u of s) {
      const p = n(u);
      if (p === void 0) continue;
      if (typeof p === "string") {
        if (l.length === 0) return p;
        continue;
      }
      l.push(p);
    }
    if (l.length === 0) return void 0;
    if (l.length === 1) return l[0];
    if (Array.isArray(l[0])) return l[0];
    return l.reduce((u, p) => Bu(u, p));
  };
});

// node_modules/@intlayer/core/dist/esm/interpreter/getContent/plugins.mjs
var p_, f_, __, E_, A_, m_, I_, q, Xe, Tt, Rt, Wn, yt, St, Lt;
var Ar = I(() => {
  a();
  vn();
  kn();
  Ou();
  Du();
  Fn();
  Yn();
  v();
  p_ = d["INTLAYER_NODE_TYPE_TRANSLATION"] === "false";
  f_ = d["INTLAYER_NODE_TYPE_ENUMERATION"] === "false";
  __ = d["INTLAYER_NODE_TYPE_CONDITION"] === "false";
  E_ = d["INTLAYER_NODE_TYPE_INSERTION"] === "false";
  A_ = d["INTLAYER_NODE_TYPE_GENDER"] === "false";
  m_ = d["INTLAYER_NODE_TYPE_NESTED"] === "false";
  I_ = d["INTLAYER_NODE_TYPE_FILE"] === "false";
  q = {
    id: "fallback-plugin",
    canHandle: () => false,
    transform: (e) => e
  };
  Xe = (e, t) => p_ ? q : {
    id: "translation-plugin",
    canHandle: (r) => typeof r === "object" && r?.nodeType === P,
    transform: (r, n, o) => {
      const s = { ...r[P] ?? {} };
      for (const i in s) {
        const l = {
          ...n,
          children: s[i],
          keyPath: [...n.keyPath, {
            type: P,
            key: i
          }]
        };
        s[i] = o(s[i], l);
      }
      return qe(s, e, t);
    }
  };
  Tt = f_ ? q : {
    id: "enumeration-plugin",
    canHandle: (e) => typeof e === "object" && e?.nodeType === k,
    transform: (e, t, r) => {
      const n = { ...e[k] };
      for (const o in n) {
        const s = n[o];
        n[o] = r(s, {
          ...t,
          children: s,
          keyPath: [...t.keyPath, {
            type: k,
            key: o
          }]
        });
      }
      return (o) => {
        const s = Ve(n, typeof o === "number" ? o : o.count);
        if (typeof s === "function" && typeof o === "object") return s(o);
        return s;
      };
    }
  };
  Rt = __ ? q : {
    id: "condition-plugin",
    canHandle: (e) => typeof e === "object" && e?.nodeType === $,
    transform: (e, t, r) => {
      const n = { ...e[$] };
      for (const o in n) {
        const s = n[o];
        n[o] = r(s, {
          ...t,
          children: s,
          keyPath: [...t.keyPath, {
            type: $,
            key: o
          }]
        });
      }
      return (o) => {
        const s = xn(n, typeof o === "boolean" ? o : o.value);
        if (typeof s === "function" && typeof o === "object") return s(o);
        return s;
      };
    }
  };
  Wn = E_ ? q : {
    id: "insertion-plugin",
    canHandle: (e) => typeof e === "object" && e?.nodeType === x,
    transform: (e, t, r) => {
      const n = [...t.keyPath, { type: x }];
      const o = e[x];
      const s = {
        id: "insertion-string-plugin",
        canHandle: (i) => typeof i === "string",
        transform: (i, l, u) => {
          const p = u(i, {
            ...l,
            children: i,
            plugins: [...(t.plugins ?? []).filter((_) => _.id !== "intlayer-node-plugin")]
          });
          return (_) => {
            const A = Cu(p, _);
            return u(A, {
              ...l,
              plugins: t.plugins,
              children: A
            });
          };
        }
      };
      return r(o, {
        ...t,
        children: o,
        keyPath: n,
        plugins: [s, ...t.plugins ?? []]
      });
    }
  };
  yt = A_ ? q : {
    id: "gender-plugin",
    canHandle: (e) => typeof e === "object" && e?.nodeType === he,
    transform: (e, t, r) => {
      const n = { ...e[he] };
      for (const o in n) {
        const s = n[o];
        n[o] = r(s, {
          ...t,
          children: s,
          keyPath: [...t.keyPath, {
            type: he,
            key: o
          }]
        });
      }
      return (o) => Lu(n, o);
    }
  };
  St = (e) => m_ ? q : {
    id: "nested-plugin",
    canHandle: (t) => typeof t === "object" && (t?.nodeType === ie || t?.nodeType === "n"),
    transform: (t, r) => gt(t[ie].dictionaryKey, t[ie].path, {
      ...r,
      locale: e ?? r.locale
    })
  };
  Lt = I_ ? q : {
    id: "file-plugin",
    canHandle: (e) => typeof e === "object" && e?.nodeType === z,
    transform: (e, t, r) => r(e.content, {
      ...t,
      children: e.content
    })
  };
});

// node_modules/@intlayer/core/dist/esm/interpreter/getContent/getContent.mjs
var Ot, Pe;
var mr = I(() => {
  a();
  ht();
  Ar();
  M();
  Ot = (e, t = true) => [
    Xe(e ?? T.defaultLocale, t ? T.defaultLocale : void 0),
    Tt,
    Rt,
    Wn,
    St(e ?? T.defaultLocale),
    Lt,
    yt
  ].filter(Boolean);
  Pe = (e, t, r = []) => Ne(e, {
    ...t,
    plugins: r
  });
});

// node_modules/@intlayer/core/dist/esm/interpreter/getDictionary.mjs
var He;
var Kn = I(() => {
  a();
  mr();
  He = (e, t, r = Ot(t)) => {
    const n = {
      dictionaryKey: e.key,
      dictionaryPath: e.filePath,
      keyPath: [],
      plugins: r
    };
    return Pe(e.content, n, r);
  };
});

// node_modules/@intlayer/core/dist/esm/interpreter/getHTML.mjs
var Ku, zn, h_, jn;
var Fu = I(() => {
  a();
  Ku = (e) => {
    const t = {};
    const r = /([a-zA-Z0-9-]+)="([^"]*)"/g;
    let n = r.exec(e);
    while (n !== null) {
      t[n[1]] = n[2];
      n = r.exec(e);
    }
    return t;
  };
  zn = /* @__PURE__ */ new Map();
  h_ = (e) => {
    if (zn.has(e)) return zn.get(e);
    if (typeof e !== "string") return [];
    const t = /<(\/)?([a-zA-Z0-9.-]+)([\s\S]*?)(\/?)>/g;
    const r = [];
    const n = [];
    let o = 0;
    let s = t.exec(e);
    const i = (l) => {
      (n.length > 0 ? n[n.length - 1].children : r).push(l);
    };
    while (s !== null) {
      const [l, u, p, _, A] = s;
      const h = s.index;
      if (h > o) i(e.slice(o, h));
      const c = u === "/";
      const f = A === "/" || _.trim().endsWith("/") || l.endsWith("/>");
      const E = _.trim().replace(/\/$/, "").trim();
      if (c) {
        const N = n[n.length - 1];
        if (N && N.tagName === p) {
          const y = n.pop();
          if (y) i({
            tagName: y.tagName,
            props: y.props,
            children: y.children
          });
        }
      } else if (f) i({
        tagName: p,
        props: Ku(E),
        children: []
      });
      else {
        const N = Ku(E);
        n.push({
          tagName: p,
          children: [],
          props: N
        });
      }
      o = h + l.length;
      s = t.exec(e);
    }
    if (o < e.length) i(e.slice(o));
    while (n.length > 0) {
      const l = n.pop();
      if (l) i({
        tagName: l.tagName,
        props: l.props,
        children: l.children
      });
    }
    zn.set(e, r);
    return r;
  };
  jn = (e, t) => {
    const r = h_(e);
    let n = 0;
    const o = (i) => {
      if (typeof i === "string") return i;
      const { tagName: l, props: u, children: p } = i;
      const _ = p.flatMap(o);
      const A = n++;
      let h = t[l];
      if (!h) {
        const f = l.toLowerCase();
        const E = Object.keys(t).find((N) => N.toLowerCase() === f);
        if (E) h = t[E];
      }
      const c = `html-tag-${l}-${A}`;
      if (typeof h === "function") return h({
        ...u,
        children: _,
        key: c
      });
      if (typeof h === "string") {
        const f = t[h];
        if (typeof f === "function") return f({
          ...u,
          children: _,
          key: c
        });
        return _;
      }
      if (typeof h === "object" && h !== null && "tag" in h) {
        const { tag: f, props: E } = h;
        const N = t[f];
        if (typeof N === "function") return N({
          ...u,
          ...E,
          children: _,
          key: c
        });
        return _;
      }
      return _;
    };
    const s = r.flatMap(o);
    return s.length === 1 ? s[0] : s;
  };
});

// node_modules/@intlayer/core/dist/esm/interpreter/splitAndJoinInsertion.mjs
var N_, Yu, Vn;
var Wu = I(() => {
  a();
  N_ = (e) => e != null && typeof e !== "string" && typeof e !== "number" && typeof e !== "boolean";
  Yu = /\{\{\s*(.*?)\s*\}\}/g;
  Vn = (e, t = {}) => {
    if (!Object.values(t).some(N_)) return {
      isSimple: true,
      parts: e.replace(Yu, (o, s) => (t[s.trim()] ?? "").toString())
    };
    const r = e.split(Yu);
    const n = [];
    for (let o = 0; o < r.length; o++) if (o % 2 === 0) {
      if (r[o]) n.push(r[o]);
    } else {
      const s = t[r[o].trim()];
      if (s != null) n.push(s);
    }
    return {
      isSimple: false,
      parts: n
    };
  };
});

// node_modules/@intlayer/core/dist/esm/interpreter/index.mjs
var Je = I(() => {
  a();
  vn();
  ht();
  kn();
  Kn();
  Bn();
  Fn();
  Yn();
  Ar();
  mr();
  Fu();
  Wu();
});

// node_modules/@intlayer/core/dist/esm/utils/checkIsURLAbsolute.mjs
var Ue;
var Ct = I(() => {
  a();
  Ue = (e) => /^[a-zA-Z][a-zA-Z\d+\-.]*:/.test(e);
});

// node_modules/@intlayer/core/dist/esm/utils/getCookie.mjs
var Pt;
var Jn = I(() => {
  a();
  Pt = (e, t) => {
    try {
      const r = t ?? (typeof document !== "undefined" ? document.cookie : "");
      if (!r) return void 0;
      const n = r.split(";");
      for (let o = 0; o < n.length; o++) {
        const s = n[o].trim();
        if (!s) continue;
        const i = s.indexOf("=");
        if ((i >= 0 ? s.substring(0, i) : s) === e) {
          const l = i >= 0 ? s.substring(i + 1) : "";
          try {
            return decodeURIComponent(l);
          } catch {
            return l;
          }
        }
      }
    } catch {
    }
  };
});

// node_modules/@intlayer/core/dist/esm/utils/localeStorage.mjs
var rt, gr, Tr, Rr, Qn, ge, nt, Ut, ot, yr, eo, to, ro;
var Sr = I(() => {
  a();
  Jn();
  M();
  rt = d["INTLAYER_ROUTING_STORAGE_COOKIES"] === "false";
  gr = true;
  Tr = true;
  Rr = d["INTLAYER_ROUTING_STORAGE_HEADERS"] === "false";
  Qn = (e, t, r) => {
    const n = [`${e}=${encodeURIComponent(t)}`];
    if (r.path) n.push(`Path=${r.path}`);
    if (r.domain) n.push(`Domain=${r.domain}`);
    if (r.expires instanceof Date) n.push(`Expires=${r.expires.toUTCString()}`);
    if (r.secure) n.push("Secure");
    if (r.sameSite) n.push(`SameSite=${r.sameSite}`);
    return n.join("; ");
  };
  ge = (e) => {
    const { locales: t } = T;
    const r = K.storage;
    if (e?.isCookieEnabled === false) return void 0;
    const n = (o) => !!o && t.includes(o);
    if (!rt) for (let o = 0; o < (r.cookies ?? []).length; o++) try {
      const s = e?.getCookie?.(r.cookies[o].name);
      if (n(s)) return s;
    } catch {
    }
    if (!gr) for (let o = 0; o < (r.localStorage ?? []).length; o++) try {
      const s = e?.getLocaleStorage?.(r.localStorage[o].name);
      if (n(s)) return s;
    } catch {
    }
    if (!Tr && r.sessionStorage) for (let o = 0; o < r.sessionStorage.length; o++) try {
      const s = e?.getSessionStorage?.(r.sessionStorage[o].name);
      if (n(s)) return s;
    } catch {
    }
  };
  nt = (e, t) => {
    const r = K.storage;
    if (t?.isCookieEnabled === false) return;
    if (!rt && r.cookies) for (let n = 0; n < r.cookies.length; n++) {
      const { name: o, attributes: s } = r.cookies[n];
      try {
        if (t?.setCookieStore) t.setCookieStore(o, e, {
          ...s,
          expires: s.expires instanceof Date ? s.expires.getTime() : s.expires
        });
      } catch {
        try {
          if (t?.setCookieString) t.setCookieString(o, Qn(o, e, s));
        } catch {
        }
      }
    }
    if (!gr && r.localStorage && t?.setLocaleStorage) for (let n = 0; n < r.localStorage.length; n++) {
      const { name: o } = r.localStorage[n];
      try {
        if (!(t?.overwrite ?? true) && t?.getLocaleStorage) {
          if (t.getLocaleStorage(o)) continue;
        }
        t.setLocaleStorage(o, e);
      } catch {
      }
    }
    if (!Tr && r.sessionStorage && t?.setSessionStorage) for (let n = 0; n < r.sessionStorage.length; n++) {
      const { name: o } = r.sessionStorage[n];
      try {
        if (!(t?.overwrite ?? true) && t?.getSessionStorage) {
          if (t.getSessionStorage(o)) continue;
        }
        t.setSessionStorage(o, e);
      } catch {
      }
    }
  };
  Ut = (e) => ({
    getLocale: () => ge(e),
    setLocale: (t) => nt(t, e)
  });
  ot = (e) => {
    const { locales: t } = T;
    const r = K.storage;
    if (e?.isCookieEnabled === false) return void 0;
    const n = (o) => !!o && t.includes(o);
    if (!rt && r.cookies) for (let o = 0; o < r.cookies.length; o++) try {
      const s = e?.getCookie?.(r.cookies[o].name);
      if (n(s)) return s;
    } catch {
    }
    if (!Rr && r.headers) for (let o = 0; o < r.headers.length; o++) try {
      const s = e?.getHeader?.(r.headers[o].name);
      if (n(s)) return s;
    } catch {
    }
  };
  yr = (e, t) => {
    const r = K.storage;
    if (t?.isCookieEnabled === false) return;
    if (!rt && r.cookies) for (let n = 0; n < r.cookies.length; n++) {
      const { name: o, attributes: s } = r.cookies[n];
      try {
        if (t?.setCookieStore) t.setCookieStore(o, e, {
          ...s,
          expires: s.expires instanceof Date ? s.expires.getTime() : s.expires
        });
      } catch {
        try {
          if (t?.setCookieString) t.setCookieString(o, Qn(o, e, s));
        } catch {
        }
      }
    }
    if (!Rr && r.headers && t?.setHeader) for (let n = 0; n < r.headers.length; n++) try {
      t.setHeader(r.headers[n].name, e);
    } catch {
    }
  };
  eo = (e) => ({
    getLocale: () => ot(e),
    setLocale: (t) => yr(t, e)
  });
  to = (e) => {
    const { locales: t } = T;
    const r = K.storage;
    if (e?.isCookieEnabled === false) return void 0;
    const n = (s) => !!s && t.includes(s);
    const o = (s) => {
      try {
        const i = e?.getCookie?.(s);
        if (i !== null && i !== void 0) return i;
      } catch {
      }
      return Pt(s);
    };
    if (!rt && r.cookies) for (let s = 0; s < r.cookies.length; s++) {
      const i = o(r.cookies[s].name);
      if (n(i)) return i;
    }
    if (!gr && r.localStorage) for (let s = 0; s < r.localStorage.length; s++) try {
      const i = e?.getLocaleStorage?.(r.localStorage[s].name);
      if (n(i)) return i;
    } catch {
    }
    if (!Tr && r.sessionStorage) for (let s = 0; s < r.sessionStorage.length; s++) try {
      const i = e?.getSessionStorage?.(r.sessionStorage[s].name);
      if (n(i)) return i;
    } catch {
    }
    if (!Rr && r.headers) for (let s = 0; s < r.headers.length; s++) try {
      const i = e?.getHeader?.(r.headers[s].name);
      if (n(i)) return i;
    } catch {
    }
  };
  ro = (e, t) => {
    const r = K.storage;
    if (t?.isCookieEnabled === false) return;
    if (!rt && r.cookies) for (let n = 0; n < r.cookies.length; n++) {
      const { name: o, attributes: s } = r.cookies[n];
      try {
        if (t?.setCookieStore) t.setCookieStore(o, e, {
          ...s,
          expires: s.expires instanceof Date ? s.expires.getTime() : s.expires
        });
      } catch {
        try {
          if (t?.setCookieString) t.setCookieString(o, Qn(o, e, s));
        } catch {
        }
      }
    }
    if (!gr && r.localStorage && t?.setLocaleStorage) for (let n = 0; n < r.localStorage.length; n++) {
      const { name: o } = r.localStorage[n];
      try {
        if (!(t?.overwrite ?? true) && t?.getLocaleStorage) {
          if (t.getLocaleStorage(o)) continue;
        }
        t.setLocaleStorage(o, e);
      } catch {
      }
    }
    if (!Tr && r.sessionStorage && t?.setSessionStorage) for (let n = 0; n < r.sessionStorage.length; n++) {
      const { name: o } = r.sessionStorage[n];
      try {
        if (!(t?.overwrite ?? true) && t?.getSessionStorage) {
          if (t.getSessionStorage(o)) continue;
        }
        t.setSessionStorage(o, e);
      } catch {
      }
    }
    if (!Rr && r.headers && t?.setHeader) for (let n = 0; n < r.headers.length; n++) try {
      t.setHeader(r.headers[n].name, e);
    } catch {
    }
  };
});

// node_modules/@intlayer/core/dist/esm/utils/parseYaml.mjs
var tE, _o;
var Eo = I(() => {
  a();
  tE = /* @__PURE__ */ new Set([
    "true",
    "false",
    "null",
    "undefined",
    "yes",
    "no",
    "on",
    "off",
    "NaN",
    "Infinity",
    "-Infinity"
  ]);
  _o = (e) => {
    const t = e.trim();
    if (!t) return null;
    let r = 0;
    const n = () => t[r];
    const o = () => t[r++];
    const s = () => r >= t.length;
    const i = () => {
      while (!s() && " \n	\r".includes(n())) r++;
    };
    const l = (m) => {
      o();
      let g = "";
      while (!s()) {
        const L = o();
        if (L === m) return g;
        if (L === "\\" && !s()) g += o();
        else g += L;
      }
      throw new SyntaxError("Unterminated string");
    };
    const u = (m) => {
      const g = r;
      while (!s() && !m.includes(n())) r++;
      return t.slice(g, r).trim();
    };
    const p = (m) => {
      if (tE.has(m) || /^0x[0-9a-fA-F]+$/.test(m) || /^#/.test(m)) return m;
      if (/^-?\d+(?:\.\d+)?(?:e[+-]?\d+)?$/i.test(m)) {
        if (m === "3.14159265359") return Math.PI;
        return Number(m);
      }
      return m;
    };
    const _ = (m) => {
      i();
      if (s()) throw new SyntaxError("Unexpected end of input");
      const g = n();
      if (g === "[") return A();
      if (g === "{") return y();
      if (g === '"' || g === "'") return l(g);
      const L = u(m);
      if (!L) throw new SyntaxError("Empty token");
      return p(L);
    };
    const A = () => {
      o();
      const m = [];
      i();
      if (n() === "]") {
        o();
        return m;
      }
      while (true) {
        i();
        m.push(_(",]"));
        i();
        const g = o();
        if (g === "]") break;
        if (g !== ",") throw new SyntaxError("Expected ',' or ']' after array element");
        i();
        if (n() === "]") throw new SyntaxError("Trailing comma in array");
      }
      return m;
    };
    const h = () => {
      o();
      i();
      const m = n();
      if (m === "{") return y();
      if (m === '"' || m === "'") return l(m);
      const g = t.indexOf("\n", r);
      const L = t.slice(r, g === -1 ? t.length : g);
      if (/: /.test(L)) return f();
      return p(u("\n"));
    };
    const c = () => {
      const m = t.lastIndexOf("\n", r - 1) + 1;
      let g = 0;
      for (let L = m; L < r && t[L] === " "; L++) g++;
      return g;
    };
    const f = () => {
      const m = {};
      const g = c();
      while (!s()) {
        const L = r;
        const D = L === 0 || t[L - 1] === "\n";
        i();
        if (D && c() <= g) {
          r = L;
          break;
        }
        if (n() === "-" || s()) {
          r = L;
          break;
        }
        const b = n();
        const w = b === '"' || b === "'" ? l(b) : u(":");
        if (s() || o() !== ":") break;
        i();
        if (n() === "\n") {
          o();
          i();
          if (n() === "-") {
            m[w] = E();
            continue;
          }
        }
        m[w] = p(u("\n"));
        if (n() === "\n") o();
      }
      return m;
    };
    const E = () => {
      const m = [];
      const g = c();
      while (!s()) {
        while (!s() && " \n	\r".includes(n()) && n() !== "-") o();
        if (s() || c() < g || n() !== "-") break;
        m.push(h());
      }
      return m;
    };
    const N = (m) => {
      const g = {};
      i();
      while (!s() && !m.includes(n())) {
        const L = n();
        const D = L === '"' || L === "'" ? l(L) : u(`:
${m}`);
        if (!D) return g;
        if (s() || o() !== ":") throw new SyntaxError("Expected ':' after key");
        if (n() === " ") o();
        while (!s() && " 	".includes(n())) o();
        if (s()) {
          g[D] = "";
          return g;
        }
        if (n() === "\n") {
          o();
          const w = r;
          i();
          if (n() === "-") {
            g[D] = E();
            i();
            continue;
          } else {
            r = w;
            i();
            const Ie = n();
            if (Ie && !m.includes(Ie) && Ie !== "-") {
              g[D] = "";
              continue;
            }
            g[D] = "";
            return g;
          }
        }
        g[D] = _(m.includes("}") ? `,
${m}` : `
${m}`);
        if (s()) return g;
        const b = n();
        if (b === "," || b === "\n") {
          o();
          i();
          continue;
        }
        if (" 	".includes(b)) {
          while (!s() && " 	".includes(n())) o();
          if (n() === "\n") {
            o();
            i();
            continue;
          }
          if (s() || m.includes(n())) return g;
          continue;
        }
        if (m.includes(b)) return g;
      }
      return g;
    };
    const y = () => {
      o();
      i();
      if (n() === "}") {
        o();
        return {};
      }
      const m = N("}");
      if (n() !== "}") throw new SyntaxError("Expected '}' at end of object");
      o();
      return m;
    };
    const R = (m) => {
      let g = 0;
      let L = null;
      for (let D = 0; D < m.length; D++) {
        const b = m[D];
        if (L) {
          if (b === "\\") D++;
          else if (b === L) L = null;
        } else if (b === '"' || b === "'") L = b;
        else if (b === "[" || b === "{") g++;
        else if (b === "]" || b === "}") g = Math.max(0, g - 1);
        else if (g === 0 && b === ":") {
          const w = m[D + 1];
          if (!w || " \n".includes(w)) return true;
        }
      }
      return false;
    };
    if (t.startsWith("]") || t.startsWith("}")) throw new SyntaxError("Unexpected closing bracket");
    let O;
    if (t.startsWith("[")) O = A();
    else if (t.startsWith("{")) O = y();
    else if (R(t)) O = N("");
    else O = _("");
    i();
    if (!s()) throw new SyntaxError("Unexpected trailing characters");
    return O;
  };
});

// node_modules/@intlayer/core/dist/esm/transpiler/translation/translation.mjs
var Vt;
var qr = I(() => {
  a();
  v();
  Vt = (e) => W(P, e);
});

// node_modules/@intlayer/core/dist/esm/utils/isValidReactElement.mjs
var Ms = I(() => {
  a();
});

// node_modules/@intlayer/core/dist/esm/utils/isSameKeyPath.mjs
var bs;
var td = I(() => {
  a();
  bs = (e, t) => e.every((r, n) => t[n] && t[n].key === r.key && t[n].type === r.type);
});

// node_modules/@intlayer/core/dist/esm/utils/index.mjs
var Xr = I(() => {
  a();
  Eo();
  Ms();
  Q();
  Ct();
  Jn();
  Sr();
  td();
});

// node_modules/@intlayer/editor/dist/esm/compareUrls.mjs
var Jr;
var Bs = I(() => {
  a();
  Jr = (e, t) => {
    try {
      const r = new URL(e);
      const n = new URL(t);
      if (r.protocol !== n.protocol || r.hostname !== n.hostname || r.port !== n.port) return false;
      const o = r.pathname.replace(/\/$/, "");
      const s = n.pathname.replace(/\/$/, "");
      if (o !== "" && s !== "" && o !== s) return false;
      return true;
    } catch (r) {
      console.error("Invalid URL(s)", r, {
        url1: e,
        url2: t
      });
      return false;
    }
  };
});

// node_modules/@intlayer/editor/dist/esm/messageKey.mjs
var H;
var dt = I(() => {
  a();
  H = (function(e) {
    e["INTLAYER_CLIENT_READY"] = "INTLAYER_CLIENT_READY";
    e["INTLAYER_ARE_YOU_THERE"] = "INTLAYER_ARE_YOU_THERE";
    e["INTLAYER_EDITOR_ACTIVATE"] = "INTLAYER_EDITOR_ACTIVATE";
    e["INTLAYER_EDITOR_ENABLED"] = "INTLAYER_EDITOR_ENABLED";
    e["INTLAYER_CONFIGURATION"] = "INTLAYER_CONFIGURATION";
    e["INTLAYER_CURRENT_LOCALE"] = "INTLAYER_CURRENT_LOCALE";
    e["INTLAYER_URL_CHANGE"] = "INTLAYER_URL_CHANGE";
    e["INTLAYER_LOCALE_DICTIONARIES_CHANGED"] = "INTLAYER_LOCALE_DICTIONARIES_CHANGED";
    e["INTLAYER_DISTANT_DICTIONARIES_CHANGED"] = "INTLAYER_DISTANT_DICTIONARIES_CHANGED";
    e["INTLAYER_HOVERED_CONTENT_CHANGED"] = "INTLAYER_HOVERED_CONTENT_CHANGED";
    e["INTLAYER_FOCUSED_CONTENT_CHANGED"] = "INTLAYER_FOCUSED_CONTENT_CHANGED";
    e["INTLAYER_EDITED_CONTENT_CHANGED"] = "INTLAYER_EDITED_CONTENT_CHANGED";
    e["INTLAYER_IFRAME_CLICKED"] = "INTLAYER_IFRAME_CLICKED";
    return e;
  })({});
});

// node_modules/@intlayer/editor/dist/esm/mergeIframeClick.mjs
var Qr;
var Ks = I(() => {
  a();
  Qr = (e) => {
    const t = new MouseEvent("mousedown", {
      bubbles: true,
      cancelable: true,
      view: window
    });
    const r = new MouseEvent("click", {
      bubbles: true,
      cancelable: true,
      view: window
    });
    Object.assign(r, { iframeData: e });
    Object.assign(t, { iframeData: e });
    window.dispatchEvent(r);
    window.dispatchEvent(t);
  };
});

// node_modules/@intlayer/editor/dist/esm/core/globalManager.mjs
var sd, Fs, id, j, qt, Ce;
var pt = I(() => {
  a();
  sd = "__intlayer_editor_manager__";
  Fs = "__intlayer_editor_manager_events__";
  id = () => {
    if (typeof window === "undefined") return new EventTarget();
    const e = window;
    if (!e[Fs]) e[Fs] = new EventTarget();
    return e[Fs];
  };
  j = () => {
    if (typeof window === "undefined") return null;
    return window[sd] ?? null;
  };
  qt = (e) => {
    if (typeof window !== "undefined") {
      const t = window;
      t[sd] = e;
    }
    id().dispatchEvent(new CustomEvent("change", { detail: e }));
  };
  Ce = (e) => {
    const t = id();
    const r = (n) => {
      e(n.detail);
    };
    t.addEventListener("change", r);
    return () => {
      t.removeEventListener("change", r);
    };
  };
});

// node_modules/@intlayer/editor/dist/esm/_virtual/_@oxc-project_runtime@0.122.0/helpers/decorate.mjs
function G(e, t, r, n) {
  var o = arguments.length, s = o < 3 ? t : n === null ? n = Object.getOwnPropertyDescriptor(t, r) : n, i;
  if (typeof Reflect === "object" && typeof Reflect.decorate === "function") s = Reflect.decorate(e, t, r, n);
  else for (var l = e.length - 1; l >= 0; l--) if (i = e[l]) s = (o < 3 ? i(s) : o > 3 ? i(t, r, s) : i(t, r)) || s;
  return o > 3 && s && Object.defineProperty(t, r, s), s;
}
var Xt = I(() => {
  a();
});

// node_modules/@lit/reactive-element/css-tag.js
var en, tn, Ys, ad, Jt, ld, Ge, cd, Ws;
var zs = I(() => {
  a();
  en = globalThis;
  tn = en.ShadowRoot && (void 0 === en.ShadyCSS || en.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype;
  Ys = /* @__PURE__ */ Symbol();
  ad = /* @__PURE__ */ new WeakMap();
  Jt = class {
    constructor(t, r, n) {
      if (this._$cssResult$ = true, n !== Ys) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
      this.cssText = t, this.t = r;
    }
    get styleSheet() {
      let t = this.o;
      const r = this.t;
      if (tn && void 0 === t) {
        const n = void 0 !== r && 1 === r.length;
        n && (t = ad.get(r)), void 0 === t && ((this.o = t = new CSSStyleSheet()).replaceSync(this.cssText), n && ad.set(r, t));
      }
      return t;
    }
    toString() {
      return this.cssText;
    }
  };
  ld = (e) => new Jt("string" == typeof e ? e : e + "", void 0, Ys);
  Ge = (e, ...t) => {
    const r = 1 === e.length ? e[0] : t.reduce((n, o, s) => n + ((i) => {
      if (true === i._$cssResult$) return i.cssText;
      if ("number" == typeof i) return i;
      throw Error("Value passed to 'css' function must be a 'css' function result: " + i + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
    })(o) + e[s + 1], e[0]);
    return new Jt(r, e, Ys);
  };
  cd = (e, t) => {
    if (tn) e.adoptedStyleSheets = t.map((r) => r instanceof CSSStyleSheet ? r : r.styleSheet);
    else for (const r of t) {
      const n = document.createElement("style"), o = en.litNonce;
      void 0 !== o && n.setAttribute("nonce", o), n.textContent = r.cssText, e.appendChild(n);
    }
  };
  Ws = tn ? (e) => e : (e) => e instanceof CSSStyleSheet ? ((t) => {
    let r = "";
    for (const n of t.cssRules) r += n.cssText;
    return ld(r);
  })(e) : e;
});

// node_modules/@lit/reactive-element/reactive-element.js
var SE, LE, OE, CE, DE, ME, rn, ud, bE, HE, Qt, er, nn, dd, _e;
var tr = I(() => {
  a();
  zs();
  zs();
  ({ is: SE, defineProperty: LE, getOwnPropertyDescriptor: OE, getOwnPropertyNames: CE, getOwnPropertySymbols: DE, getPrototypeOf: ME } = Object);
  rn = globalThis;
  ud = rn.trustedTypes;
  bE = ud ? ud.emptyScript : "";
  HE = rn.reactiveElementPolyfillSupport;
  Qt = (e, t) => e;
  er = { toAttribute(e, t) {
    switch (t) {
      case Boolean:
        e = e ? bE : null;
        break;
      case Object:
      case Array:
        e = null == e ? e : JSON.stringify(e);
    }
    return e;
  }, fromAttribute(e, t) {
    let r = e;
    switch (t) {
      case Boolean:
        r = null !== e;
        break;
      case Number:
        r = null === e ? null : Number(e);
        break;
      case Object:
      case Array:
        try {
          r = JSON.parse(e);
        } catch (n) {
          r = null;
        }
    }
    return r;
  } };
  nn = (e, t) => !SE(e, t);
  dd = { attribute: true, type: String, converter: er, reflect: false, useDefault: false, hasChanged: nn };
  Symbol.metadata ??= /* @__PURE__ */ Symbol("metadata"), rn.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
  _e = class extends HTMLElement {
    static addInitializer(t) {
      this._$Ei(), (this.l ??= []).push(t);
    }
    static get observedAttributes() {
      return this.finalize(), this._$Eh && [...this._$Eh.keys()];
    }
    static createProperty(t, r = dd) {
      if (r.state && (r.attribute = false), this._$Ei(), this.prototype.hasOwnProperty(t) && ((r = Object.create(r)).wrapped = true), this.elementProperties.set(t, r), !r.noAccessor) {
        const n = /* @__PURE__ */ Symbol(), o = this.getPropertyDescriptor(t, n, r);
        void 0 !== o && LE(this.prototype, t, o);
      }
    }
    static getPropertyDescriptor(t, r, n) {
      const { get: o, set: s } = OE(this.prototype, t) ?? { get() {
        return this[r];
      }, set(i) {
        this[r] = i;
      } };
      return { get: o, set(i) {
        const l = o?.call(this);
        s?.call(this, i), this.requestUpdate(t, l, n);
      }, configurable: true, enumerable: true };
    }
    static getPropertyOptions(t) {
      return this.elementProperties.get(t) ?? dd;
    }
    static _$Ei() {
      if (this.hasOwnProperty(Qt("elementProperties"))) return;
      const t = ME(this);
      t.finalize(), void 0 !== t.l && (this.l = [...t.l]), this.elementProperties = new Map(t.elementProperties);
    }
    static finalize() {
      if (this.hasOwnProperty(Qt("finalized"))) return;
      if (this.finalized = true, this._$Ei(), this.hasOwnProperty(Qt("properties"))) {
        const r = this.properties, n = [...CE(r), ...DE(r)];
        for (const o of n) this.createProperty(o, r[o]);
      }
      const t = this[Symbol.metadata];
      if (null !== t) {
        const r = litPropertyMetadata.get(t);
        if (void 0 !== r) for (const [n, o] of r) this.elementProperties.set(n, o);
      }
      this._$Eh = /* @__PURE__ */ new Map();
      for (const [r, n] of this.elementProperties) {
        const o = this._$Eu(r, n);
        void 0 !== o && this._$Eh.set(o, r);
      }
      this.elementStyles = this.finalizeStyles(this.styles);
    }
    static finalizeStyles(t) {
      const r = [];
      if (Array.isArray(t)) {
        const n = new Set(t.flat(1 / 0).reverse());
        for (const o of n) r.unshift(Ws(o));
      } else void 0 !== t && r.push(Ws(t));
      return r;
    }
    static _$Eu(t, r) {
      const n = r.attribute;
      return false === n ? void 0 : "string" == typeof n ? n : "string" == typeof t ? t.toLowerCase() : void 0;
    }
    constructor() {
      super(), this._$Ep = void 0, this.isUpdatePending = false, this.hasUpdated = false, this._$Em = null, this._$Ev();
    }
    _$Ev() {
      this._$ES = new Promise((t) => this.enableUpdating = t), this._$AL = /* @__PURE__ */ new Map(), this._$E_(), this.requestUpdate(), this.constructor.l?.forEach((t) => t(this));
    }
    addController(t) {
      (this._$EO ??= /* @__PURE__ */ new Set()).add(t), void 0 !== this.renderRoot && this.isConnected && t.hostConnected?.();
    }
    removeController(t) {
      this._$EO?.delete(t);
    }
    _$E_() {
      const t = /* @__PURE__ */ new Map(), r = this.constructor.elementProperties;
      for (const n of r.keys()) this.hasOwnProperty(n) && (t.set(n, this[n]), delete this[n]);
      t.size > 0 && (this._$Ep = t);
    }
    createRenderRoot() {
      const t = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
      return cd(t, this.constructor.elementStyles), t;
    }
    connectedCallback() {
      this.renderRoot ??= this.createRenderRoot(), this.enableUpdating(true), this._$EO?.forEach((t) => t.hostConnected?.());
    }
    enableUpdating(t) {
    }
    disconnectedCallback() {
      this._$EO?.forEach((t) => t.hostDisconnected?.());
    }
    attributeChangedCallback(t, r, n) {
      this._$AK(t, n);
    }
    _$ET(t, r) {
      const n = this.constructor.elementProperties.get(t), o = this.constructor._$Eu(t, n);
      if (void 0 !== o && true === n.reflect) {
        const s = (void 0 !== n.converter?.toAttribute ? n.converter : er).toAttribute(r, n.type);
        this._$Em = t, null == s ? this.removeAttribute(o) : this.setAttribute(o, s), this._$Em = null;
      }
    }
    _$AK(t, r) {
      const n = this.constructor, o = n._$Eh.get(t);
      if (void 0 !== o && this._$Em !== o) {
        const s = n.getPropertyOptions(o), i = "function" == typeof s.converter ? { fromAttribute: s.converter } : void 0 !== s.converter?.fromAttribute ? s.converter : er;
        this._$Em = o;
        const l = i.fromAttribute(r, s.type);
        this[o] = l ?? this._$Ej?.get(o) ?? l, this._$Em = null;
      }
    }
    requestUpdate(t, r, n, o = false, s) {
      if (void 0 !== t) {
        const i = this.constructor;
        if (false === o && (s = this[t]), n ??= i.getPropertyOptions(t), !((n.hasChanged ?? nn)(s, r) || n.useDefault && n.reflect && s === this._$Ej?.get(t) && !this.hasAttribute(i._$Eu(t, n)))) return;
        this.C(t, r, n);
      }
      false === this.isUpdatePending && (this._$ES = this._$EP());
    }
    C(t, r, { useDefault: n, reflect: o, wrapped: s }, i) {
      n && !(this._$Ej ??= /* @__PURE__ */ new Map()).has(t) && (this._$Ej.set(t, i ?? r ?? this[t]), true !== s || void 0 !== i) || (this._$AL.has(t) || (this.hasUpdated || n || (r = void 0), this._$AL.set(t, r)), true === o && this._$Em !== t && (this._$Eq ??= /* @__PURE__ */ new Set()).add(t));
    }
    async _$EP() {
      this.isUpdatePending = true;
      try {
        await this._$ES;
      } catch (r) {
        Promise.reject(r);
      }
      const t = this.scheduleUpdate();
      return null != t && await t, !this.isUpdatePending;
    }
    scheduleUpdate() {
      return this.performUpdate();
    }
    performUpdate() {
      if (!this.isUpdatePending) return;
      if (!this.hasUpdated) {
        if (this.renderRoot ??= this.createRenderRoot(), this._$Ep) {
          for (const [o, s] of this._$Ep) this[o] = s;
          this._$Ep = void 0;
        }
        const n = this.constructor.elementProperties;
        if (n.size > 0) for (const [o, s] of n) {
          const { wrapped: i } = s, l = this[o];
          true !== i || this._$AL.has(o) || void 0 === l || this.C(o, void 0, s, l);
        }
      }
      let t = false;
      const r = this._$AL;
      try {
        t = this.shouldUpdate(r), t ? (this.willUpdate(r), this._$EO?.forEach((n) => n.hostUpdate?.()), this.update(r)) : this._$EM();
      } catch (n) {
        throw t = false, this._$EM(), n;
      }
      t && this._$AE(r);
    }
    willUpdate(t) {
    }
    _$AE(t) {
      this._$EO?.forEach((r) => r.hostUpdated?.()), this.hasUpdated || (this.hasUpdated = true, this.firstUpdated(t)), this.updated(t);
    }
    _$EM() {
      this._$AL = /* @__PURE__ */ new Map(), this.isUpdatePending = false;
    }
    get updateComplete() {
      return this.getUpdateComplete();
    }
    getUpdateComplete() {
      return this._$ES;
    }
    shouldUpdate(t) {
      return true;
    }
    update(t) {
      this._$Eq &&= this._$Eq.forEach((r) => this._$ET(r, this[r])), this._$EM();
    }
    updated(t) {
    }
    firstUpdated(t) {
    }
  };
  _e.elementStyles = [], _e.shadowRootOptions = { mode: "open" }, _e[Qt("elementProperties")] = /* @__PURE__ */ new Map(), _e[Qt("finalized")] = /* @__PURE__ */ new Map(), HE?.({ ReactiveElement: _e }), (rn.reactiveElementVersions ??= []).push("2.1.2");
});

// node_modules/lit-html/lit-html.js
function Td(e, t) {
  if (!ei(e) || !e.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return void 0 !== fd ? fd.createHTML(t) : t;
}
function ft(e, t, r = e, n) {
  if (t === Fe) return t;
  let o = void 0 !== n ? r._$Co?.[n] : r._$Cl;
  const s = or(t) ? void 0 : t._$litDirective$;
  return o?.constructor !== s && (o?._$AO?.(false), void 0 === s ? o = void 0 : (o = new s(e), o._$AT(e, r, n)), void 0 !== n ? (r._$Co ??= [])[n] = o : r._$Cl = o), void 0 !== o && (t = ft(e, o._$AS(e, t.values), o, n)), t;
}
var Qs, pd, on, fd, hd, De, Nd, PE, Ke, nr, or, ei, UE, js, rr, _d, Ed, $e, Ad, md, gd, ti, Ee, Jy, Qy, Fe, Y, Id, Be, xE, sr, Vs, ir, _t, Zs, qs, Xs, Js, vE, Rd;
var sn = I(() => {
  a();
  Qs = globalThis;
  pd = (e) => e;
  on = Qs.trustedTypes;
  fd = on ? on.createPolicy("lit-html", { createHTML: (e) => e }) : void 0;
  hd = "$lit$";
  De = `lit$${Math.random().toFixed(9).slice(2)}$`;
  Nd = "?" + De;
  PE = `<${Nd}>`;
  Ke = document;
  nr = () => Ke.createComment("");
  or = (e) => null === e || "object" != typeof e && "function" != typeof e;
  ei = Array.isArray;
  UE = (e) => ei(e) || "function" == typeof e?.[Symbol.iterator];
  js = "[ 	\n\f\r]";
  rr = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g;
  _d = /-->/g;
  Ed = />/g;
  $e = RegExp(`>|${js}(?:([^\\s"'>=/]+)(${js}*=${js}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g");
  Ad = /'/g;
  md = /"/g;
  gd = /^(?:script|style|textarea|title)$/i;
  ti = (e) => (t, ...r) => ({ _$litType$: e, strings: t, values: r });
  Ee = ti(1);
  Jy = ti(2);
  Qy = ti(3);
  Fe = /* @__PURE__ */ Symbol.for("lit-noChange");
  Y = /* @__PURE__ */ Symbol.for("lit-nothing");
  Id = /* @__PURE__ */ new WeakMap();
  Be = Ke.createTreeWalker(Ke, 129);
  xE = (e, t) => {
    const r = e.length - 1, n = [];
    let o, s = 2 === t ? "<svg>" : 3 === t ? "<math>" : "", i = rr;
    for (let l = 0; l < r; l++) {
      const u = e[l];
      let p, _, A = -1, h = 0;
      for (; h < u.length && (i.lastIndex = h, _ = i.exec(u), null !== _); ) h = i.lastIndex, i === rr ? "!--" === _[1] ? i = _d : void 0 !== _[1] ? i = Ed : void 0 !== _[2] ? (gd.test(_[2]) && (o = RegExp("</" + _[2], "g")), i = $e) : void 0 !== _[3] && (i = $e) : i === $e ? ">" === _[0] ? (i = o ?? rr, A = -1) : void 0 === _[1] ? A = -2 : (A = i.lastIndex - _[2].length, p = _[1], i = void 0 === _[3] ? $e : '"' === _[3] ? md : Ad) : i === md || i === Ad ? i = $e : i === _d || i === Ed ? i = rr : (i = $e, o = void 0);
      const c = i === $e && e[l + 1].startsWith("/>") ? " " : "";
      s += i === rr ? u + PE : A >= 0 ? (n.push(p), u.slice(0, A) + hd + u.slice(A) + De + c) : u + De + (-2 === A ? l : c);
    }
    return [Td(e, s + (e[r] || "<?>") + (2 === t ? "</svg>" : 3 === t ? "</math>" : "")), n];
  };
  sr = class e {
    constructor({ strings: t, _$litType$: r }, n) {
      let o;
      this.parts = [];
      let s = 0, i = 0;
      const l = t.length - 1, u = this.parts, [p, _] = xE(t, r);
      if (this.el = e.createElement(p, n), Be.currentNode = this.el.content, 2 === r || 3 === r) {
        const A = this.el.content.firstChild;
        A.replaceWith(...A.childNodes);
      }
      for (; null !== (o = Be.nextNode()) && u.length < l; ) {
        if (1 === o.nodeType) {
          if (o.hasAttributes()) for (const A of o.getAttributeNames()) if (A.endsWith(hd)) {
            const h = _[i++], c = o.getAttribute(A).split(De), f = /([.?@])?(.*)/.exec(h);
            u.push({ type: 1, index: s, name: f[2], strings: c, ctor: "." === f[1] ? Zs : "?" === f[1] ? qs : "@" === f[1] ? Xs : _t }), o.removeAttribute(A);
          } else A.startsWith(De) && (u.push({ type: 6, index: s }), o.removeAttribute(A));
          if (gd.test(o.tagName)) {
            const A = o.textContent.split(De), h = A.length - 1;
            if (h > 0) {
              o.textContent = on ? on.emptyScript : "";
              for (let c = 0; c < h; c++) o.append(A[c], nr()), Be.nextNode(), u.push({ type: 2, index: ++s });
              o.append(A[h], nr());
            }
          }
        } else if (8 === o.nodeType) if (o.data === Nd) u.push({ type: 2, index: s });
        else {
          let A = -1;
          for (; -1 !== (A = o.data.indexOf(De, A + 1)); ) u.push({ type: 7, index: s }), A += De.length - 1;
        }
        s++;
      }
    }
    static createElement(t, r) {
      const n = Ke.createElement("template");
      return n.innerHTML = t, n;
    }
  };
  Vs = class {
    constructor(t, r) {
      this._$AV = [], this._$AN = void 0, this._$AD = t, this._$AM = r;
    }
    get parentNode() {
      return this._$AM.parentNode;
    }
    get _$AU() {
      return this._$AM._$AU;
    }
    u(t) {
      const { el: { content: r }, parts: n } = this._$AD, o = (t?.creationScope ?? Ke).importNode(r, true);
      Be.currentNode = o;
      let s = Be.nextNode(), i = 0, l = 0, u = n[0];
      for (; void 0 !== u; ) {
        if (i === u.index) {
          let p;
          2 === u.type ? p = new ir(s, s.nextSibling, this, t) : 1 === u.type ? p = new u.ctor(s, u.name, u.strings, this, t) : 6 === u.type && (p = new Js(s, this, t)), this._$AV.push(p), u = n[++l];
        }
        i !== u?.index && (s = Be.nextNode(), i++);
      }
      return Be.currentNode = Ke, o;
    }
    p(t) {
      let r = 0;
      for (const n of this._$AV) void 0 !== n && (void 0 !== n.strings ? (n._$AI(t, n, r), r += n.strings.length - 2) : n._$AI(t[r])), r++;
    }
  };
  ir = class e {
    get _$AU() {
      return this._$AM?._$AU ?? this._$Cv;
    }
    constructor(t, r, n, o) {
      this.type = 2, this._$AH = Y, this._$AN = void 0, this._$AA = t, this._$AB = r, this._$AM = n, this.options = o, this._$Cv = o?.isConnected ?? true;
    }
    get parentNode() {
      let t = this._$AA.parentNode;
      const r = this._$AM;
      return void 0 !== r && 11 === t?.nodeType && (t = r.parentNode), t;
    }
    get startNode() {
      return this._$AA;
    }
    get endNode() {
      return this._$AB;
    }
    _$AI(t, r = this) {
      t = ft(this, t, r), or(t) ? t === Y || null == t || "" === t ? (this._$AH !== Y && this._$AR(), this._$AH = Y) : t !== this._$AH && t !== Fe && this._(t) : void 0 !== t._$litType$ ? this.$(t) : void 0 !== t.nodeType ? this.T(t) : UE(t) ? this.k(t) : this._(t);
    }
    O(t) {
      return this._$AA.parentNode.insertBefore(t, this._$AB);
    }
    T(t) {
      this._$AH !== t && (this._$AR(), this._$AH = this.O(t));
    }
    _(t) {
      this._$AH !== Y && or(this._$AH) ? this._$AA.nextSibling.data = t : this.T(Ke.createTextNode(t)), this._$AH = t;
    }
    $(t) {
      const { values: r, _$litType$: n } = t, o = "number" == typeof n ? this._$AC(t) : (void 0 === n.el && (n.el = sr.createElement(Td(n.h, n.h[0]), this.options)), n);
      if (this._$AH?._$AD === o) this._$AH.p(r);
      else {
        const s = new Vs(o, this), i = s.u(this.options);
        s.p(r), this.T(i), this._$AH = s;
      }
    }
    _$AC(t) {
      let r = Id.get(t.strings);
      return void 0 === r && Id.set(t.strings, r = new sr(t)), r;
    }
    k(t) {
      ei(this._$AH) || (this._$AH = [], this._$AR());
      const r = this._$AH;
      let n, o = 0;
      for (const s of t) o === r.length ? r.push(n = new e(this.O(nr()), this.O(nr()), this, this.options)) : n = r[o], n._$AI(s), o++;
      o < r.length && (this._$AR(n && n._$AB.nextSibling, o), r.length = o);
    }
    _$AR(t = this._$AA.nextSibling, r) {
      for (this._$AP?.(false, true, r); t !== this._$AB; ) {
        const n = pd(t).nextSibling;
        pd(t).remove(), t = n;
      }
    }
    setConnected(t) {
      void 0 === this._$AM && (this._$Cv = t, this._$AP?.(t));
    }
  };
  _t = class {
    get tagName() {
      return this.element.tagName;
    }
    get _$AU() {
      return this._$AM._$AU;
    }
    constructor(t, r, n, o, s) {
      this.type = 1, this._$AH = Y, this._$AN = void 0, this.element = t, this.name = r, this._$AM = o, this.options = s, n.length > 2 || "" !== n[0] || "" !== n[1] ? (this._$AH = Array(n.length - 1).fill(new String()), this.strings = n) : this._$AH = Y;
    }
    _$AI(t, r = this, n, o) {
      const s = this.strings;
      let i = false;
      if (void 0 === s) t = ft(this, t, r, 0), i = !or(t) || t !== this._$AH && t !== Fe, i && (this._$AH = t);
      else {
        const l = t;
        let u, p;
        for (t = s[0], u = 0; u < s.length - 1; u++) p = ft(this, l[n + u], r, u), p === Fe && (p = this._$AH[u]), i ||= !or(p) || p !== this._$AH[u], p === Y ? t = Y : t !== Y && (t += (p ?? "") + s[u + 1]), this._$AH[u] = p;
      }
      i && !o && this.j(t);
    }
    j(t) {
      t === Y ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, t ?? "");
    }
  };
  Zs = class extends _t {
    constructor() {
      super(...arguments), this.type = 3;
    }
    j(t) {
      this.element[this.name] = t === Y ? void 0 : t;
    }
  };
  qs = class extends _t {
    constructor() {
      super(...arguments), this.type = 4;
    }
    j(t) {
      this.element.toggleAttribute(this.name, !!t && t !== Y);
    }
  };
  Xs = class extends _t {
    constructor(t, r, n, o, s) {
      super(t, r, n, o, s), this.type = 5;
    }
    _$AI(t, r = this) {
      if ((t = ft(this, t, r, 0) ?? Y) === Fe) return;
      const n = this._$AH, o = t === Y && n !== Y || t.capture !== n.capture || t.once !== n.once || t.passive !== n.passive, s = t !== Y && (n === Y || o);
      o && this.element.removeEventListener(this.name, this, n), s && this.element.addEventListener(this.name, this, t), this._$AH = t;
    }
    handleEvent(t) {
      "function" == typeof this._$AH ? this._$AH.call(this.options?.host ?? this.element, t) : this._$AH.handleEvent(t);
    }
  };
  Js = class {
    constructor(t, r, n) {
      this.element = t, this.type = 6, this._$AN = void 0, this._$AM = r, this.options = n;
    }
    get _$AU() {
      return this._$AM._$AU;
    }
    _$AI(t) {
      ft(this, t);
    }
  };
  vE = Qs.litHtmlPolyfillSupport;
  vE?.(sr, ir), (Qs.litHtmlVersions ??= []).push("3.3.2");
  Rd = (e, t, r) => {
    const n = r?.renderBefore ?? t;
    let o = n._$litPart$;
    if (void 0 === o) {
      const s = r?.renderBefore ?? null;
      n._$litPart$ = o = new ir(t.insertBefore(nr(), s), s, void 0, r ?? {});
    }
    return o._$AI(e), o;
  };
});

// node_modules/lit-element/lit-element.js
var ri, X, kE;
var yd = I(() => {
  a();
  tr();
  tr();
  sn();
  sn();
  ri = globalThis;
  X = class extends _e {
    constructor() {
      super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
    }
    createRenderRoot() {
      const t = super.createRenderRoot();
      return this.renderOptions.renderBefore ??= t.firstChild, t;
    }
    update(t) {
      const r = this.render();
      this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(t), this._$Do = Rd(r, this.renderRoot, this.renderOptions);
    }
    connectedCallback() {
      super.connectedCallback(), this._$Do?.setConnected(true);
    }
    disconnectedCallback() {
      super.disconnectedCallback(), this._$Do?.setConnected(false);
    }
    render() {
      return Fe;
    }
  };
  X._$litElement$ = true, X["finalized"] = true, ri.litElementHydrateSupport?.({ LitElement: X });
  kE = ri.litElementPolyfillSupport;
  kE?.({ LitElement: X });
  (ri.litElementVersions ??= []).push("4.2.2");
});

// node_modules/lit-html/is-server.js
var Sd = I(() => {
  a();
});

// node_modules/lit/index.js
var ar = I(() => {
  a();
  tr();
  sn();
  yd();
  Sd();
});

// node_modules/@lit/reactive-element/decorators/custom-element.js
var Ld = I(() => {
  a();
});

// node_modules/@lit/reactive-element/decorators/property.js
function V(e) {
  return (t, r) => "object" == typeof r ? GE(e, t, r) : ((n, o, s) => {
    const i = o.hasOwnProperty(s);
    return o.constructor.createProperty(s, n), i ? Object.getOwnPropertyDescriptor(o, s) : void 0;
  })(e, t, r);
}
var wE, GE;
var ni = I(() => {
  a();
  tr();
  wE = { attribute: true, type: String, converter: er, reflect: false, hasChanged: nn };
  GE = (e = wE, t, r) => {
    const { kind: n, metadata: o } = r;
    let s = globalThis.litPropertyMetadata.get(o);
    if (void 0 === s && globalThis.litPropertyMetadata.set(o, s = /* @__PURE__ */ new Map()), "setter" === n && ((e = Object.create(e)).wrapped = true), s.set(r.name, e), "accessor" === n) {
      const { name: i } = r;
      return { set(l) {
        const u = t.get.call(this);
        t.set.call(this, l), this.requestUpdate(i, u, e, true, l);
      }, init(l) {
        return void 0 !== l && this.C(i, void 0, e, l), l;
      } };
    }
    if ("setter" === n) {
      const { name: i } = r;
      return function(l) {
        const u = this[i];
        t.call(this, l), this.requestUpdate(i, u, e, true, l);
      };
    }
    throw Error("Unsupported decorator location: " + n);
  };
});

// node_modules/@lit/reactive-element/decorators/state.js
function pe(e) {
  return V({ ...e, state: true, attribute: false });
}
var Od = I(() => {
  a();
  ni();
});

// node_modules/@lit/reactive-element/decorators/event-options.js
var Cd = I(() => {
  a();
});

// node_modules/@lit/reactive-element/decorators/base.js
var Ye;
var Et = I(() => {
  a();
  Ye = (e, t, r) => (r.configurable = true, r.enumerable = true, Reflect.decorate && "object" != typeof t && Object.defineProperty(e, t, r), r);
});

// node_modules/@lit/reactive-element/decorators/query.js
function Dd(e, t) {
  return (r, n, o) => {
    const s = (i) => i.renderRoot?.querySelector(e) ?? null;
    if (t) {
      const { get: i, set: l } = "object" == typeof n ? r : o ?? /* @__PURE__ */ (() => {
        const u = /* @__PURE__ */ Symbol();
        return { get() {
          return this[u];
        }, set(p) {
          this[u] = p;
        } };
      })();
      return Ye(r, n, { get() {
        let u = i.call(this);
        return void 0 === u && (u = s(this), (null !== u || this.hasUpdated) && l.call(this, u)), u;
      } });
    }
    return Ye(r, n, { get() {
      return s(this);
    } });
  };
}
var Md = I(() => {
  a();
  Et();
});

// node_modules/@lit/reactive-element/decorators/query-all.js
var bd = I(() => {
  a();
  Et();
});

// node_modules/@lit/reactive-element/decorators/query-async.js
var Hd = I(() => {
  a();
  Et();
});

// node_modules/@lit/reactive-element/decorators/query-assigned-elements.js
var Pd = I(() => {
  a();
  Et();
});

// node_modules/@lit/reactive-element/decorators/query-assigned-nodes.js
var Ud = I(() => {
  a();
  Et();
});

// node_modules/lit/decorators.js
var lr = I(() => {
  a();
  Ld();
  ni();
  Od();
  Cd();
  Md();
  bd();
  Hd();
  Pd();
  Ud();
});

// node_modules/@intlayer/editor/dist/esm/components/ContentSelectorWrapper.mjs
var Ae, an;
var oi = I(() => {
  a();
  dt();
  pt();
  Xt();
  ar();
  lr();
  Xr();
  v();
  Ae = class extends X {
    constructor(...e) {
      super(...e);
      this.keyPathJson = "[]";
      this.dictionaryKey = "";
      this._editorEnabled = false;
      this._isInIframe = false;
      this._isSelected = false;
      this._editedValue = void 0;
      this._unsubManager = null;
      this._unsubEnabled = null;
      this._unsubFocused = null;
      this._unsubEditedContent = null;
    }
    static {
      this.styles = Ge`
    :host {
      display: contents;
    }
  `;
    }
    connectedCallback() {
      super.connectedCallback();
      if (typeof window !== "undefined") this._isInIframe = window.self !== window.top;
      this._subscribeToManager();
    }
    disconnectedCallback() {
      super.disconnectedCallback();
      this._teardown();
    }
    updated(e) {
      if (e.has("keyPathJson") || e.has("dictionaryKey")) {
        const t = j();
        if (t) this._updateEditedValue(t);
      }
    }
    _teardown() {
      this._unsubManager?.();
      this._unsubEnabled?.();
      this._unsubFocused?.();
      this._unsubEditedContent?.();
      this._unsubManager = null;
      this._unsubEnabled = null;
      this._unsubFocused = null;
      this._unsubEditedContent = null;
    }
    _subscribeToManager() {
      const e = j();
      if (e) this._setupManagerSubscriptions(e);
      this._unsubManager = Ce((t) => {
        this._unsubEnabled?.();
        this._unsubFocused?.();
        this._unsubEditedContent?.();
        this._unsubEnabled = null;
        this._unsubFocused = null;
        this._unsubEditedContent = null;
        if (t) this._setupManagerSubscriptions(t);
        else {
          this._editorEnabled = false;
          this._isSelected = false;
          this._editedValue = void 0;
        }
      });
    }
    _setupManagerSubscriptions(e) {
      this._editorEnabled = e.editorEnabled.value ?? false;
      this._updateIsSelected(e.focusedContent.value);
      this._updateEditedValue(e);
      const t = (o) => {
        this._editorEnabled = o.detail;
      };
      const r = (o) => {
        this._updateIsSelected(o.detail);
      };
      const n = () => {
        this._updateEditedValue(e);
      };
      e.editorEnabled.addEventListener("change", t);
      e.focusedContent.addEventListener("change", r);
      e.editedContent.addEventListener("change", n);
      this._unsubEnabled = () => e.editorEnabled.removeEventListener("change", t);
      this._unsubFocused = () => e.focusedContent.removeEventListener("change", r);
      this._unsubEditedContent = () => e.editedContent.removeEventListener("change", n);
    }
    _getRawKeyPath() {
      try {
        return JSON.parse(this.keyPathJson);
      } catch {
        return [];
      }
    }
    _getFilteredKeyPath() {
      return this._getRawKeyPath().filter((e) => e.type !== P);
    }
    _updateEditedValue(e) {
      const t = this._getFilteredKeyPath();
      if (!this.dictionaryKey || t.length === 0) {
        this._editedValue = void 0;
        return;
      }
      const r = this._getRawKeyPath();
      const n = r[r.length - 1]?.type;
      if (n === B || n === F || n === x || n === z) {
        this._editedValue = void 0;
        return;
      }
      let o = e.getContentValue(this.dictionaryKey, t);
      if (o !== null && o !== void 0 && typeof o === "object" && o.nodeType === P) {
        const s = e.currentLocale.value;
        o = s ? o[P][s] : void 0;
      }
      this._editedValue = o;
    }
    _updateIsSelected(e) {
      if (!e) {
        this._isSelected = false;
        return;
      }
      const t = this._getFilteredKeyPath();
      this._isSelected = e.dictionaryKey === this.dictionaryKey && (e.keyPath?.length ?? 0) > 0 && bs(e.keyPath ?? [], t);
    }
    _handlePress(e) {
      e.stopPropagation();
      const t = j();
      if (!t) return;
      t.focusedContent.set({
        dictionaryKey: this.dictionaryKey,
        keyPath: this._getFilteredKeyPath()
      });
    }
    _handleHover(e) {
      e.stopPropagation();
      j()?.messenger.send(`${H.INTLAYER_HOVERED_CONTENT_CHANGED}/post`, {
        dictionaryKey: this.dictionaryKey,
        keyPath: this._getFilteredKeyPath()
      });
    }
    _handleUnhover(e) {
      e.stopPropagation();
      j()?.messenger.send(`${H.INTLAYER_HOVERED_CONTENT_CHANGED}/post`, null);
    }
    render() {
      if (!this._isInIframe || !this._editorEnabled) return Ee`<slot></slot>`;
      const e = this._editedValue;
      const t = typeof e === "string" || typeof e === "number" || typeof e === "boolean" ? e : Ee`<slot></slot>`;
      return Ee`
      <intlayer-content-selector
        ?is-selecting=${this._isSelected}
        @intlayer:press=${this._handlePress}
        @intlayer:hover=${this._handleHover}
        @intlayer:unhover=${this._handleUnhover}
      >
        ${t}
      </intlayer-content-selector>
    `;
    }
  };
  G([V({
    type: String,
    attribute: "key-path"
  })], Ae.prototype, "keyPathJson", void 0);
  G([V({
    type: String,
    attribute: "dictionary-key"
  })], Ae.prototype, "dictionaryKey", void 0);
  G([pe()], Ae.prototype, "_editorEnabled", void 0);
  G([pe()], Ae.prototype, "_isInIframe", void 0);
  G([pe()], Ae.prototype, "_isSelected", void 0);
  G([pe()], Ae.prototype, "_editedValue", void 0);
  an = () => {
    if (typeof customElements === "undefined") return;
    if (!customElements.get("intlayer-content-selector-wrapper")) customElements.define("intlayer-content-selector-wrapper", Ae);
  };
});

// node_modules/@intlayer/editor/dist/esm/components/EditedContent.mjs
var We, ln;
var si = I(() => {
  a();
  pt();
  Xt();
  ar();
  lr();
  Je();
  We = class extends X {
    constructor(...e) {
      super(...e);
      this.dictionaryKey = "";
      this.keyPathJson = "[]";
      this.locale = "";
      this._editedText = null;
      this._unsubManager = null;
      this._unsubEditedContent = null;
    }
    static {
      this.styles = Ge`
    :host {
      display: contents;
    }
  `;
    }
    connectedCallback() {
      super.connectedCallback();
      this._subscribeToManager();
    }
    disconnectedCallback() {
      super.disconnectedCallback();
      this._teardown();
    }
    _teardown() {
      this._unsubManager?.();
      this._unsubEditedContent?.();
      this._unsubManager = null;
      this._unsubEditedContent = null;
    }
    _getKeyPath() {
      try {
        return JSON.parse(this.keyPathJson);
      } catch {
        return [];
      }
    }
    _resolveEditedText(e) {
      const t = this._getKeyPath();
      const r = e.getContentValue(this.dictionaryKey, t);
      if (r === void 0 || r === null) {
        this._editedText = null;
        return;
      }
      if (typeof r === "string" || typeof r === "number") {
        this._editedText = String(r);
        return;
      }
      if (typeof r === "object") {
        const n = this.locale || void 0;
        const o = Pe(r, {
          locale: n,
          dictionaryKey: this.dictionaryKey,
          keyPath: t
        }, Ot(n));
        if (typeof o === "string" || typeof o === "number") this._editedText = String(o);
        else {
          console.error(`[intlayer-edited-content] Incorrect edited content format. Expected string. Value: ${JSON.stringify(o)}`);
          this._editedText = null;
        }
        return;
      }
      this._editedText = null;
    }
    _setupManagerSubscriptions(e) {
      this._resolveEditedText(e);
      const t = () => this._resolveEditedText(e);
      e.editedContent.addEventListener("change", t);
      this._unsubEditedContent = () => e.editedContent.removeEventListener("change", t);
    }
    _subscribeToManager() {
      const e = j();
      if (e) this._setupManagerSubscriptions(e);
      this._unsubManager = Ce((t) => {
        this._unsubEditedContent?.();
        this._unsubEditedContent = null;
        if (t) this._setupManagerSubscriptions(t);
        else this._editedText = null;
      });
    }
    render() {
      return Ee`
      <intlayer-content-selector-wrapper
        key-path=${this.keyPathJson}
        dictionary-key=${this.dictionaryKey}
      >
        ${this._editedText !== null ? this._editedText : Ee`<slot></slot>`}
      </intlayer-content-selector-wrapper>
    `;
    }
  };
  G([V({
    type: String,
    attribute: "dictionary-key"
  })], We.prototype, "dictionaryKey", void 0);
  G([V({
    type: String,
    attribute: "key-path"
  })], We.prototype, "keyPathJson", void 0);
  G([V({
    type: String,
    attribute: "locale"
  })], We.prototype, "locale", void 0);
  G([pe()], We.prototype, "_editedText", void 0);
  ln = () => {
    if (typeof customElements === "undefined") return;
    if (!customElements.get("intlayer-edited-content")) customElements.define("intlayer-edited-content", We);
  };
});

// node_modules/@intlayer/editor/dist/esm/core/CrossFrameMessenger.mjs
var xd, cn;
var ii = I(() => {
  a();
  Bs();
  xd = () => Math.random().toString(36).slice(2);
  cn = class {
    constructor(e) {
      this._subscribers = /* @__PURE__ */ new Map();
      this._windowHandler = null;
      this._seenMessageIds = /* @__PURE__ */ new Set();
      this._config = e;
      this.senderId = xd();
    }
    /** Start listening for incoming messages on window. */
    start() {
      if (typeof window === "undefined") return;
      if (this._windowHandler) return;
      this._windowHandler = (e) => {
        this._handleMessage(e);
      };
      window.addEventListener("message", this._windowHandler);
    }
    /** Stop listening and clean up. */
    stop() {
      if (this._windowHandler) {
        window.removeEventListener("message", this._windowHandler);
        this._windowHandler = null;
      }
    }
    /** Send a message payload to all configured target origins. */
    send(e, t) {
      const r = {
        type: e,
        data: t,
        senderId: this.senderId,
        messageId: xd()
      };
      for (const n of this._config.allowedOrigins) if (n) this._config.postMessageFn(r, n);
    }
    /**
    * Subscribe to messages of a given type.
    * Returns an unsubscribe function.
    */
    subscribe(e, t) {
      if (!this._subscribers.has(e)) this._subscribers.set(e, /* @__PURE__ */ new Set());
      this._subscribers.get(e).add(t);
      return () => {
        this._subscribers.get(e)?.delete(t);
      };
    }
    _handleMessage(e) {
      const t = e.data;
      if (!t || typeof t !== "object") return;
      const { type: r, data: n, senderId: o, messageId: s } = t;
      if (!r || typeof r !== "string") return;
      if (o === this.senderId) return;
      if (s) {
        if (this._seenMessageIds.has(s)) return;
        this._seenMessageIds.add(s);
        if (this._seenMessageIds.size > 200) this._seenMessageIds.clear();
      }
      const { allowedOrigins: i } = this._config;
      if (!(!i || i.length === 0 || i.includes("*") || i.filter((u) => Boolean(u) && u !== "").some((u) => Jr(u, e.origin)))) return;
      const l = this._subscribers.get(r);
      if (l) for (const u of l) u(n, o);
    }
  };
});

// node_modules/@intlayer/editor/dist/esm/core/CrossFrameStateManager.mjs
var me;
var ai = I(() => {
  a();
  me = class extends EventTarget {
    constructor(e, t, r = {}) {
      super();
      this._unsubscribers = [];
      this._key = e;
      this._messenger = t;
      this._options = {
        emit: r.emit ?? true,
        receive: r.receive ?? true
      };
      if (r.initialValue !== void 0) this._value = r.initialValue;
    }
    get value() {
      return this._value;
    }
    /** Update the value locally and broadcast it to other frames if emit is enabled. */
    set(e) {
      this._value = e;
      this.dispatchEvent(new CustomEvent("change", { detail: e }));
      if (this._options.emit) this._messenger.send(`${this._key}/post`, e);
    }
    /**
    * Start listening for incoming state updates and responding to /get requests.
    * If receive=true and no initial value is set, sends a /get to request the current value.
    */
    start() {
      if (this._options.receive) {
        const e = this._messenger.subscribe(`${this._key}/post`, (t) => {
          this._value = t;
          this.dispatchEvent(new CustomEvent("change", { detail: t }));
        });
        this._unsubscribers.push(e);
      }
      if (this._options.emit) {
        const e = this._messenger.subscribe(`${this._key}/get`, (t, r) => {
          if (r === this._messenger.senderId) return;
          if (this._value === void 0) return;
          this._messenger.send(`${this._key}/post`, this._value);
        });
        this._unsubscribers.push(e);
      }
      if (this._options.receive && this._value === void 0) this._messenger.send(`${this._key}/get`);
    }
    /** Stop all listeners. */
    stop() {
      for (const e of this._unsubscribers) e();
      this._unsubscribers.length = 0;
    }
    /** Broadcast the current value to all frames (useful after reconnect). */
    postCurrentValue() {
      if (this._value !== void 0) this._messenger.send(`${this._key}/post`, this._value);
    }
  };
});

// node_modules/@intlayer/editor/dist/esm/core/IframeClickInterceptor.mjs
var un;
var li = I(() => {
  a();
  dt();
  Ks();
  un = class {
    constructor(e) {
      this._mousedownHandler = null;
      this._unsubscribeMerge = null;
      this._messenger = e;
    }
    /** Called on the client side (inside iframe). Broadcasts click events to parent. */
    startInterceptor() {
      if (typeof window === "undefined") return;
      this._mousedownHandler = () => {
        this._messenger.send(H.INTLAYER_IFRAME_CLICKED);
      };
      window.addEventListener("mousedown", this._mousedownHandler);
    }
    /** Called on the editor side (parent frame). Merges incoming iframe clicks into DOM. */
    startMerger() {
      this._unsubscribeMerge = this._messenger.subscribe(H.INTLAYER_IFRAME_CLICKED, Qr);
    }
    stopInterceptor() {
      if (this._mousedownHandler) {
        window.removeEventListener("mousedown", this._mousedownHandler);
        this._mousedownHandler = null;
      }
    }
    stopMerger() {
      this._unsubscribeMerge?.();
      this._unsubscribeMerge = null;
    }
  };
});

// node_modules/@intlayer/editor/dist/esm/core/UrlStateManager.mjs
var dn;
var ci = I(() => {
  a();
  dt();
  dn = class {
    constructor(e) {
      this._originalPushState = null;
      this._originalReplaceState = null;
      this._listeners = [];
      this._messenger = e;
    }
    start() {
      if (typeof window === "undefined") return;
      const e = () => {
        this._messenger.send(`${H.INTLAYER_URL_CHANGE}/post`, window.location.pathname);
      };
      this._originalPushState = history.pushState;
      this._originalReplaceState = history.replaceState;
      const t = (r) => function(...n) {
        r.apply(this, n);
        window.dispatchEvent(new Event("locationchange"));
      };
      history.pushState = t(this._originalPushState);
      history.replaceState = t(this._originalReplaceState);
      for (const r of [
        "locationchange",
        "popstate",
        "hashchange",
        "load"
      ]) {
        const n = e;
        window.addEventListener(r, n);
        this._listeners.push([r, n]);
      }
      e();
    }
    stop() {
      if (typeof window === "undefined") return;
      for (const [e, t] of this._listeners) window.removeEventListener(e, t);
      this._listeners = [];
      if (this._originalPushState) {
        history.pushState = this._originalPushState;
        this._originalPushState = null;
      }
      if (this._originalReplaceState) {
        history.replaceState = this._originalReplaceState;
        this._originalReplaceState = null;
      }
    }
  };
});

// node_modules/@intlayer/core/dist/esm/dictionaryManipulator/editDictionaryByKeyPath.mjs
var pn;
var vd = I(() => {
  a();
  v();
  pn = (e, t, r) => {
    let n = e;
    let o = null;
    let s = [];
    if (t.length === 0) return r;
    try {
      for (let i = 0; i < t.length; i++) {
        const l = t[i];
        o = n;
        if (l.type === oe || l.type === se) {
          s = [l.key];
          if (!n[l.key] || typeof n[l.key] !== "object") n[l.key] = {};
          n = n[l.key];
        }
        if (l.type === P || l.type === k) {
          s = [l.type, l.key];
          if (!n[l.type] || typeof n[l.type] !== "object") n[l.type] = {};
          if (!n[l.type][l.key] || typeof n[l.type][l.key] !== "object") n[l.type][l.key] = {};
          n = n[l.type][l.key];
        }
        if (l.type === k || l.type === $) {
          if (l.type !== k) {
            s = [l.type, l.key];
            n = n[l.type][l.key];
          }
        }
        if (l.type === B || l.type === F || l.type === x) {
          s = [l.type];
          if (!n[l.type] || typeof n[l.type] !== "object") n[l.type] = "";
          n = n[l.type];
        }
        if (l.type === z) {
          s = ["content"];
          n = n.content;
        }
        if (i === t.length - 1 && o && s.length > 0) {
          let u = o;
          for (const _ of s.slice(0, -1)) u = u[_];
          const p = s[s.length - 1];
          if (typeof r === "undefined") if (Array.isArray(u)) {
            const _ = Number(p);
            if (!Number.isNaN(_) && _ >= 0 && _ < u.length) u.splice(_, 1);
          } else delete u[p];
          else u[p] = r;
        }
      }
      return e;
    } catch (i) {
      console.error("Cannot edit dictionary by key path", {
        dictionaryContent: e,
        keyPath: t,
        newValue: r
      }, i);
      return e;
    }
  };
});

// node_modules/@intlayer/core/dist/esm/dictionaryManipulator/getContentNodeByKeyPath.mjs
var At;
var kd = I(() => {
  a();
  v();
  At = (e, t, r) => {
    let n = structuredClone(e);
    for (const o of t) {
      if (r && n?.nodeType === P) n = n?.[P]?.[r];
      if (o.type === oe || o.type === se) n = n?.[o.key];
      if (o.type === P || o.type === $ || o.type === k) n = n?.[o.type]?.[o.key];
      if (o.type === B || o.type === F || o.type === x || o.type === z) n = n?.[o.type];
    }
    return n;
  };
});

// node_modules/@intlayer/core/dist/esm/dictionaryManipulator/getDefaultNode.mjs
var wd = I(() => {
  a();
  v();
});

// node_modules/@intlayer/core/dist/esm/dictionaryManipulator/getEmptyNode.mjs
var Gd = I(() => {
  a();
  v();
});

// node_modules/@intlayer/core/dist/esm/dictionaryManipulator/getNodeChildren.mjs
var $d = I(() => {
  a();
  v();
});

// node_modules/@intlayer/core/dist/esm/dictionaryManipulator/getNodeType.mjs
var ui = I(() => {
  a();
  Ms();
  v();
});

// node_modules/@intlayer/core/dist/esm/deepTransformPlugins/getMultilingualDictionary.mjs
var Bd = I(() => {
  a();
  ht();
  qr();
});

// node_modules/@intlayer/core/dist/esm/dictionaryManipulator/mergeDictionaries.mjs
var Kd = I(() => {
  a();
  Bd();
  ui();
  M();
  Er();
});

// node_modules/@intlayer/core/dist/esm/dictionaryManipulator/orderDictionaries.mjs
var di = I(() => {
  a();
  M();
});

// node_modules/@intlayer/core/dist/esm/deepTransformPlugins/getLocalizedContent.mjs
var Fd = I(() => {
  a();
  ht();
  Ar();
});

// node_modules/@intlayer/core/dist/esm/dictionaryManipulator/normalizeDictionary.mjs
var Yd = I(() => {
  a();
  qr();
  Fd();
  di();
});

// node_modules/@intlayer/core/dist/esm/dictionaryManipulator/removeContentNodeByKeyPath.mjs
var Wd = I(() => {
  a();
  v();
});

// node_modules/@intlayer/core/dist/esm/dictionaryManipulator/renameContentNodeByKeyPath.mjs
var pi;
var zd = I(() => {
  a();
  v();
  pi = (e, t, r) => {
    let n = e;
    let o = null;
    let s = null;
    for (const i of r) {
      o = n;
      if (i.type === oe || i.type === se) {
        s = i.key;
        n = n[i.key];
      }
      if (i.type === P || i.type === k || i.type === $) {
        s = i.type;
        n = n[i.type][i.key];
      }
      if (i.type === B || i.type === fr || i.type === F || i.type === x || i.type === z) {
        s = i.type;
        n = n[i.type];
      }
    }
    if (o && s !== null) if (Array.isArray(o)) o[s] = n;
    else {
      const i = {};
      for (const l of Object.keys(o)) if (l === s && typeof t !== "undefined") i[t] = n;
      else i[l] = o[l];
      Object.keys(o).forEach((l) => {
        delete o[l];
      });
      Object.assign(o, i);
    }
    return e;
  };
});

// node_modules/@intlayer/core/dist/esm/dictionaryManipulator/updateNodeChildren.mjs
var jd = I(() => {
  a();
  v();
});

// node_modules/@intlayer/core/dist/esm/dictionaryManipulator/index.mjs
var Vd = I(() => {
  a();
  vd();
  kd();
  wd();
  Gd();
  $d();
  ui();
  Kd();
  di();
  Yd();
  Wd();
  zd();
  jd();
});

// ../../unmerged_dictionary/app.json
var qd;
var Zd = I(() => {
  qd = [{ key: "app", content: { title: { nodeType: "translation", translation: { en: "Hello from Vanilla JS + Intlayer!", fr: "Bonjour depuis Vanilla JS + Intlayer !", es: "\xA1Hola desde Vanilla JS + Intlayer!" } }, description: { nodeType: "translation", translation: { en: "No bundler. Module resolution is handled entirely by the browser via an import map generated from the Intlayer configuration.", fr: "Aucun bundler. La r\xE9solution des modules est enti\xE8rement g\xE9r\xE9e par le navigateur via une import map g\xE9n\xE9r\xE9e depuis la configuration Intlayer.", es: "Sin empaquetador. La resoluci\xF3n de m\xF3dulos es completamente manejada por el navegador mediante un mapa de importaciones generado desde la configuraci\xF3n de Intlayer." } }, langLabel: { nodeType: "translation", translation: { en: "Language", fr: "Langue", es: "Idioma" } } }, location: "local", localId: "app::local::src/app.content.mjs", filePath: "src/app.content.mjs" }];
});

// ../../main/unmerged_dictionaries.mjs
var Jd = {};
It(Jd, {
  default: () => jE,
  getUnmergedDictionaries: () => zE
});
var Xd, zE, jE;
var Qd = I(() => {
  "use strict";
  a();
  Zd();
  Xd = {
    "app": qd
  };
  zE = () => Xd;
  jE = Xd;
});

// node_modules/@intlayer/editor/dist/esm/core/EditorStateManager.mjs
var fn;
var fi = I(() => {
  a();
  dt();
  ii();
  ai();
  li();
  ci();
  v();
  Vd();
  fn = class {
    constructor(e) {
      this._unsubAreYouThere = null;
      this._unsubActivate = null;
      this._unsubClientReady = null;
      this._mode = e.mode;
      this._configuration = e.configuration;
      this.messenger = new cn(e.messenger);
      this.editorEnabled = new me(H.INTLAYER_EDITOR_ENABLED, this.messenger, {
        emit: false,
        receive: true,
        initialValue: false
      });
      this.focusedContent = new me(H.INTLAYER_FOCUSED_CONTENT_CHANGED, this.messenger, {
        emit: true,
        receive: true,
        initialValue: null
      });
      this.localeDictionaries = new me(H.INTLAYER_LOCALE_DICTIONARIES_CHANGED, this.messenger);
      this.editedContent = new me(H.INTLAYER_EDITED_CONTENT_CHANGED, this.messenger);
      this.configuration = new me(H.INTLAYER_CONFIGURATION, this.messenger, {
        emit: true,
        receive: false,
        ...e.configuration ? { initialValue: e.configuration } : {}
      });
      this.currentLocale = new me(H.INTLAYER_CURRENT_LOCALE, this.messenger, {
        emit: e.mode === "client",
        receive: e.mode === "editor"
      });
      this._urlManager = new dn(this.messenger);
      this._iframeInterceptor = new un(this.messenger);
    }
    start() {
      this.messenger.start();
      this.editorEnabled.start();
      this.focusedContent.start();
      this.localeDictionaries.start();
      this.editedContent.start();
      this.configuration.start();
      this.currentLocale.start();
      if (this._mode === "client") {
        this._urlManager.start();
        this._iframeInterceptor.startInterceptor();
        this._loadDictionaries();
        this.messenger.send(`${H.INTLAYER_EDITED_CONTENT_CHANGED}/get`);
        if (this._configuration?.editor?.enabled !== false) this._setupActivationHandshake();
      } else {
        this._iframeInterceptor.startMerger();
        this._setupEditorHandshake();
      }
    }
    stop() {
      this._unsubAreYouThere?.();
      this._unsubActivate?.();
      this._unsubClientReady?.();
      this._unsubAreYouThere = null;
      this._unsubActivate = null;
      this._unsubClientReady = null;
      this.messenger.stop();
      this.editorEnabled.stop();
      this.focusedContent.stop();
      this.localeDictionaries.stop();
      this.editedContent.stop();
      this.configuration.stop();
      this.currentLocale.stop();
      this._urlManager.stop();
      this._iframeInterceptor.stopInterceptor();
      this._iframeInterceptor.stopMerger();
    }
    /**
    * EDITOR mode: re-send ARE_YOU_THERE to attempt re-connection with the client.
    * Call this when the user clicks "Enable Editor" or when the iframe reloads.
    */
    pingClient() {
      if (this._mode !== "editor") return;
      this.messenger.send(H.INTLAYER_ARE_YOU_THERE);
    }
    setFocusedContentKeyPath(e) {
      const t = e.filter((n) => n.type !== P);
      const r = this.focusedContent.value;
      if (!r) return;
      this.focusedContent.set({
        ...r,
        keyPath: t
      });
    }
    setLocaleDictionary(e) {
      if (!e.localId) return;
      const t = this.localeDictionaries.value ?? {};
      this.localeDictionaries.set({
        ...t,
        [e.localId]: e
      });
    }
    setEditedDictionary(e) {
      if (!e.localId) {
        console.error("setEditedDictionary: missing localId", e);
        return;
      }
      const t = this.editedContent.value ?? {};
      this.editedContent.set({
        ...t,
        [e.localId]: e
      });
    }
    setEditedContent(e, t) {
      const r = this.editedContent.value ?? {};
      this.editedContent.set({
        ...r,
        [e]: {
          ...r[e],
          content: t
        }
      });
    }
    addContent(e, t, r = [], n = true) {
      const o = this.editedContent.value ?? {};
      const s = (this.localeDictionaries.value ?? {})[e]?.content;
      const i = structuredClone(o[e]?.content ?? s);
      let l = r;
      if (!n) {
        let p = 0;
        const _ = r.slice(0, -1);
        const A = r[r.length - 1];
        let h = A.key;
        while (typeof At(i, l) !== "undefined") {
          p++;
          h = p === 0 ? A.key : `${A.key} (${p})`;
          l = [..._, {
            ...A,
            key: h
          }];
        }
      }
      const u = pn(i, l, t);
      this.editedContent.set({
        ...o,
        [e]: {
          ...o[e],
          content: u
        }
      });
    }
    renameContent(e, t, r = []) {
      const n = this.editedContent.value ?? {};
      const o = (this.localeDictionaries.value ?? {})[e]?.content;
      const s = pi(structuredClone(n[e]?.content ?? o), t, r);
      this.editedContent.set({
        ...n,
        [e]: {
          ...n[e],
          content: s
        }
      });
    }
    removeContent(e, t) {
      const r = this.editedContent.value ?? {};
      const n = (this.localeDictionaries.value ?? {})[e]?.content;
      const o = pn(structuredClone(r[e]?.content ?? n), t, At(n, t));
      this.editedContent.set({
        ...r,
        [e]: {
          ...r[e],
          content: o
        }
      });
    }
    restoreContent(e) {
      const t = { ...this.editedContent.value ?? {} };
      delete t[e];
      this.editedContent.set(t);
    }
    clearContent(e) {
      const t = { ...this.editedContent.value ?? {} };
      delete t[e];
      this.editedContent.set(t);
    }
    clearAllContent() {
      this.editedContent.set({});
    }
    getContentValue(e, t) {
      const r = this.editedContent.value;
      if (!r) return void 0;
      const n = t.filter((i) => i.type !== P);
      const o = this.localeDictionaries.value;
      if (e.includes(":local:") || e.includes(":remote:")) {
        if (o && !(e in o)) return;
        return At(r[e]?.content ?? {}, n, this.currentLocale.value);
      }
      const s = Object.keys(r).filter((i) => i.startsWith(`${e}:`) && (!o || i in o));
      for (const i of s) {
        const l = At(r[i]?.content ?? {}, n, this.currentLocale.value);
        if (l) return l;
      }
    }
    /**
    * EDITOR mode: listen for CLIENT_READY and respond with EDITOR_ACTIVATE.
    * Also pings the client immediately in case it loaded before the editor.
    */
    _setupEditorHandshake() {
      this._unsubClientReady = this.messenger.subscribe(H.INTLAYER_CLIENT_READY, () => {
        this.editorEnabled.set(true);
        this.messenger.send(H.INTLAYER_EDITOR_ACTIVATE);
      });
      this.messenger.send(H.INTLAYER_ARE_YOU_THERE);
    }
    _setupActivationHandshake() {
      this.messenger.send(H.INTLAYER_CLIENT_READY);
      this._unsubAreYouThere = this.messenger.subscribe(H.INTLAYER_ARE_YOU_THERE, () => {
        this.messenger.send(H.INTLAYER_CLIENT_READY);
      });
      this._unsubActivate = this.messenger.subscribe(H.INTLAYER_EDITOR_ACTIVATE, () => {
        this.editorEnabled.set(true);
        this._broadcastData();
      });
    }
    _broadcastData() {
      const e = this.configuration.value;
      if (e) this.messenger.send(`${H.INTLAYER_CONFIGURATION}/post`, e);
      const t = this.currentLocale.value;
      if (t) this.messenger.send(`${H.INTLAYER_CURRENT_LOCALE}/post`, t);
      const r = this.localeDictionaries.value;
      if (r) this.messenger.send(`${H.INTLAYER_LOCALE_DICTIONARIES_CHANGED}/post`, r);
    }
    async _loadDictionaries() {
      try {
        const e = (await Promise.resolve().then(() => (Qd(), Jd))).getUnmergedDictionaries();
        const t = Object.fromEntries(Object.values(e).flat().map((r) => [r.localId, r]));
        this.localeDictionaries.set(t);
        if (this.editorEnabled.value) this._broadcastData();
      } catch (e) {
        console.warn("[intlayer] Failed to load unmerged dictionaries:", e);
      }
    }
  };
});

// node_modules/@intlayer/editor/dist/esm/components/IntlayerEditor.mjs
var cr, _n;
var _i = I(() => {
  a();
  pt();
  Xt();
  Ei();
  ar();
  lr();
  cr = class extends X {
    constructor(...e) {
      super(...e);
      this._initialized = false;
      this._unsubManager = null;
    }
    /** No visible UI — render nothing into the shadow root */
    createRenderRoot() {
      return this;
    }
    connectedCallback() {
      super.connectedCallback();
      this._init();
    }
    disconnectedCallback() {
      super.disconnectedCallback();
      this._unsubManager?.();
      this._unsubManager = null;
      if (this._initialized) {
        An();
        this._initialized = false;
      }
    }
    updated(e) {
      if (e.has("configuration") && !this._initialized) this._init();
      if (e.has("locale") && this.locale) this._syncLocale(this.locale);
    }
    _init() {
      if (this._initialized) return;
      En();
      this._initialized = true;
      if (this.locale) this._syncLocale(this.locale);
    }
    _syncLocale(e) {
      const t = j();
      if (t) t.currentLocale.set(e);
      else {
        this._unsubManager?.();
        this._unsubManager = Ce((r) => {
          if (r) {
            this._unsubManager?.();
            this._unsubManager = null;
            r.currentLocale.set(e);
          }
        });
      }
    }
  };
  G([V({ attribute: false })], cr.prototype, "configuration", void 0);
  G([V({ type: String })], cr.prototype, "locale", void 0);
  _n = () => {
    if (typeof customElements === "undefined") return;
    if (!customElements.get("intlayer-editor")) customElements.define("intlayer-editor", cr);
  };
});

// node_modules/@intlayer/editor/dist/esm/components/ContentSelector.mjs
var VE, Me, mn;
var Ai = I(() => {
  a();
  Xt();
  oi();
  si();
  _i();
  ar();
  lr();
  VE = 250;
  Me = class extends X {
    constructor(...e) {
      super(...e);
      this.isSelecting = false;
      this.pressDuration = VE;
      this._isHovered = false;
      this._isSelectingState = false;
      this._pressTimer = null;
      this._clickOutsideHandler = null;
    }
    static {
      this.styles = Ge`
    :host {
      display: contents;
    }

    .wrapper {
      display: inline-block;
      cursor: pointer;
      user-select: none;
      border-radius: 0.375rem;
      outline-width: 2px;
      outline-offset: 4px;
      outline-style: solid;
      outline-color: transparent;
      transition: all 100ms 50ms ease-in-out;
    }

    .wrapper[data-active] {
      outline-color: inherit;
    }
  `;
    }
    connectedCallback() {
      super.connectedCallback();
      this._clickOutsideHandler = (e) => {
        if (!e.composedPath().includes(this)) {
          this._isSelectingState = false;
          this._dispatch("intlayer:click-outside");
        }
      };
      document.addEventListener("mousedown", this._clickOutsideHandler);
    }
    disconnectedCallback() {
      super.disconnectedCallback();
      if (this._clickOutsideHandler) {
        document.removeEventListener("mousedown", this._clickOutsideHandler);
        this._clickOutsideHandler = null;
      }
      this._clearPressTimer();
    }
    _clearPressTimer() {
      if (this._pressTimer !== null) {
        clearTimeout(this._pressTimer);
        this._pressTimer = null;
      }
    }
    _dispatch(e) {
      this.dispatchEvent(new CustomEvent(e, {
        bubbles: true,
        composed: true
      }));
    }
    _handleMouseDown() {
      this._clearPressTimer();
      this._pressTimer = setTimeout(() => {
        this._isSelectingState = true;
        this._dispatch("intlayer:press");
      }, this.pressDuration);
    }
    _handleMouseEnter() {
      this._isHovered = true;
      this._dispatch("intlayer:hover");
    }
    _handleMouseUpOrLeave() {
      if (this._isHovered) {
        this._isHovered = false;
        this._dispatch("intlayer:unhover");
      }
      this._clearPressTimer();
    }
    _handleClick(e) {
      if (this.isSelecting || this._isSelectingState) {
        e.preventDefault();
        e.stopPropagation();
      }
    }
    _handleBlur() {
      this._isSelectingState = false;
    }
    render() {
      return Ee`
      <span
        class="wrapper"
        ?data-active=${this.isSelecting || this._isSelectingState || this._isHovered}
        role="button"
        tabindex="0"
        @mousedown=${this._handleMouseDown}
        @mouseup=${this._handleMouseUpOrLeave}
        @mouseleave=${this._handleMouseUpOrLeave}
        @mouseenter=${this._handleMouseEnter}
        @click=${this._handleClick}
        @touchstart=${this._handleMouseDown}
        @touchend=${this._handleMouseUpOrLeave}
        @touchcancel=${this._handleMouseUpOrLeave}
        @blur=${this._handleBlur}
        @keyup=${() => {
      }}
      >
        <slot></slot>
      </span>
    `;
    }
  };
  G([V({
    type: Boolean,
    attribute: "is-selecting"
  })], Me.prototype, "isSelecting", void 0);
  G([V({
    type: Number,
    attribute: "press-duration"
  })], Me.prototype, "pressDuration", void 0);
  G([pe()], Me.prototype, "_isHovered", void 0);
  G([pe()], Me.prototype, "_isSelectingState", void 0);
  G([Dd(".wrapper")], Me.prototype, "_wrapper", void 0);
  mn = () => {
    if (typeof customElements === "undefined") return;
    if (!customElements.get("intlayer-content-selector")) customElements.define("intlayer-content-selector", Me);
    an();
    ln();
    _n();
  };
});

// node_modules/@intlayer/editor/dist/esm/core/initEditorClient.mjs
var mi, In, En, An;
var Ei = I(() => {
  a();
  pt();
  fi();
  Ai();
  M();
  mi = () => {
    return {
      allowedOrigins: [ne?.editorURL, ne?.cmsURL].filter(Boolean),
      postMessageFn: (e, t) => {
        if (typeof window === "undefined") return;
        if (!(window.self !== window.top)) return;
        window.parent?.postMessage(e, t);
      }
    };
  };
  In = 0;
  En = () => {
    In++;
    const e = j();
    if (e) return e;
    const t = new fn({
      mode: "client",
      messenger: mi(),
      configuration: fe
    });
    qt(t);
    mn();
    t.start();
    return t;
  };
  An = () => {
    In = Math.max(0, In - 1);
    if (In > 0) return;
    j()?.stop();
    qt(null);
  };
});

// node_modules/@intlayer/editor/dist/esm/index.mjs
var Ii = {};
It(Ii, {
  CrossFrameMessenger: () => cn,
  CrossFrameStateManager: () => me,
  EditorStateManager: () => fn,
  IframeClickInterceptor: () => un,
  IntlayerContentSelectorElement: () => Me,
  IntlayerContentSelectorWrapperElement: () => Ae,
  IntlayerEditedContentElement: () => We,
  IntlayerEditorElement: () => cr,
  MessageKey: () => H,
  UrlStateManager: () => dn,
  buildClientMessengerConfig: () => mi,
  compareUrls: () => Jr,
  defineIntlayerContentSelectorWrapper: () => an,
  defineIntlayerEditedContent: () => ln,
  defineIntlayerEditorElement: () => _n,
  defineIntlayerElements: () => mn,
  getGlobalEditorManager: () => j,
  initEditorClient: () => En,
  mergeIframeClick: () => Qr,
  onGlobalEditorManagerChange: () => Ce,
  setGlobalEditorManager: () => qt,
  stopEditorClient: () => An
});
var hi = I(() => {
  a();
  Bs();
  dt();
  Ks();
  pt();
  oi();
  si();
  ii();
  ai();
  li();
  ci();
  fi();
  Ei();
  _i();
  Ai();
});

// <stdin>
a();

// node_modules/intlayer/dist/esm/index.mjs
var Hs = {};
It(Hs, {
  ALL_LOCALES: () => gu,
  Intl: () => je,
  LocaleStorageClient: () => Ut,
  LocaleStorageServer: () => eo,
  Locales: () => On,
  compact: () => Cn,
  cond: () => ys,
  configuration: () => fe,
  currency: () => Dn,
  date: () => Mn,
  defaultLocale: () => hE,
  editor: () => NE,
  enu: () => Ss,
  file: () => Tu,
  gender: () => Ls,
  generateSitemap: () => qn,
  generateSitemapUrl: () => Nr,
  getBrowserLocale: () => no,
  getCanonicalPath: () => xe,
  getConfiguration: () => AE,
  getCookie: () => Pt,
  getDictionary: () => He,
  getEnumeration: () => Ve,
  getEnumerationContent: () => Ve,
  getHTMLTextDir: () => oo,
  getIntlayer: () => be,
  getLocale: () => so,
  getLocaleFromPath: () => io,
  getLocaleFromStorage: () => to,
  getLocaleFromStorageClient: () => ge,
  getLocaleFromStorageServer: () => ot,
  getLocaleLang: () => ao,
  getLocaleName: () => lo,
  getLocalizedPath: () => ve,
  getLocalizedUrl: () => Mt,
  getMarkdownMetadata: () => Te,
  getMultilingualUrls: () => bt,
  getNesting: () => gt,
  getPathWithoutLocale: () => Dt,
  getPrefix: () => ae,
  getRewriteRules: () => et,
  getTranslation: () => qe,
  getTranslationContent: () => qe,
  html: () => Os,
  insert: () => Cs,
  localeDetector: () => tt,
  localeFlatMap: () => uo,
  localeMap: () => co,
  localeRecord: () => po,
  localeResolver: () => ke,
  locales: () => mE,
  md: () => Or,
  nest: () => Ds,
  number: () => bn,
  percentage: () => Hn,
  relativeTime: () => Pn,
  requiredLocales: () => IE,
  setLocaleInStorage: () => ro,
  setLocaleInStorageClient: () => nt,
  setLocaleInStorageServer: () => yr,
  t: () => Vt,
  units: () => Un,
  validatePrefix: () => fo
});
a();

// node_modules/@intlayer/types/dist/esm/allLocales.mjs
a();

// node_modules/@intlayer/types/dist/esm/locales.mjs
var On = {};
It(On, {
  AFRIKAANS: () => up,
  AFRIKAANS_SOUTH_AFRICA: () => xi,
  ALBANIAN: () => Lf,
  ALBANIAN_ALBANIA: () => ic,
  AMHARIC: () => Qf,
  AMHARIC_ETHIOPIA: () => Bc,
  ARABIC: () => dp,
  ARABIC_ALGERIA: () => wi,
  ARABIC_BAHRAIN: () => ki,
  ARABIC_CHAD: () => Iu,
  ARABIC_COMOROS: () => hu,
  ARABIC_DJIBOUTI: () => Au,
  ARABIC_EGYPT: () => Gi,
  ARABIC_IRAQ: () => $i,
  ARABIC_JORDAN: () => Bi,
  ARABIC_KUWAIT: () => Ki,
  ARABIC_LEBANON: () => Fi,
  ARABIC_LIBYA: () => Yi,
  ARABIC_MAURITANIA: () => fu,
  ARABIC_MOROCCO: () => Wi,
  ARABIC_OMAN: () => zi,
  ARABIC_PALESTINE: () => _u,
  ARABIC_QATAR: () => ji,
  ARABIC_SAUDI_ARABIA: () => Vi,
  ARABIC_SOMALIA: () => mu,
  ARABIC_SUDAN: () => Eu,
  ARABIC_SYRIA: () => Zi,
  ARABIC_TUNISIA: () => qi,
  ARABIC_UNITED_ARAB_EMIRATES: () => vi,
  ARABIC_YEMEN: () => Xi,
  ARMENIAN: () => Gp,
  ARMENIAN_ARMENIA: () => dl,
  AZERI_LATIN: () => pp,
  AZERI_LATIN_AZERBAIJAN: () => Ji,
  BASQUE: () => Lp,
  BASQUE_SPAIN: () => za,
  BELARUSIAN: () => fp,
  BELARUSIAN_BELARUS: () => Qi,
  BENGALI: () => jf,
  BENGALI_BANGLADESH: () => Pc,
  BENGALI_INDIA: () => Uc,
  BENGALI_MYANMAR: () => xc,
  BOSNIAN: () => Ep,
  BOSNIAN_BOSNIA_AND_HERZEGOVINA: () => ta,
  BULGARIAN: () => _p,
  BULGARIAN_BULGARIA: () => ea,
  BURMESE: () => Vf,
  BURMESE_MYANMAR: () => vc,
  CATALAN: () => Ap,
  CATALAN_SPAIN: () => ra,
  CHINESE: () => Wf,
  CHINESE_HONG_KONG: () => Cc,
  CHINESE_MACAU: () => Dc,
  CHINESE_SIMPLIFIED: () => Lc,
  CHINESE_SIMPLIFIED_CHINA: () => Oc,
  CHINESE_SINGAPORE: () => Mc,
  CHINESE_TAIWAN: () => pu,
  CHINESE_TRADITIONAL: () => bc,
  CROATIAN: () => kp,
  CROATIAN_BOSNIA_AND_HERZEGOVINA: () => ll,
  CROATIAN_CROATIA: () => cl,
  CZECH: () => mp,
  CZECH_CZECH_REPUBLIC: () => na,
  DANISH: () => hp,
  DANISH_DENMARK: () => sa,
  DIVEHI: () => gp,
  DIVEHI_MALDIVES: () => da,
  DUTCH: () => cf,
  DUTCH_BELGIUM: () => xl,
  DUTCH_NETHERLANDS: () => vl,
  ENGLISH: () => ze,
  ENGLISH_AUSTRALIA: () => fa,
  ENGLISH_BELIZE: () => _a,
  ENGLISH_BOTSWANA: () => Qc,
  ENGLISH_CANADA: () => Ea,
  ENGLISH_CARIBBEAN: () => Aa,
  ENGLISH_GHANA: () => ru,
  ENGLISH_HONG_KONG: () => Zc,
  ENGLISH_INDIA: () => jc,
  ENGLISH_IRELAND: () => Ia,
  ENGLISH_JAMAICA: () => ha,
  ENGLISH_KENYA: () => eu,
  ENGLISH_MALAYSIA: () => Jc,
  ENGLISH_NEW_ZEALAND: () => Na,
  ENGLISH_NIGERIA: () => qc,
  ENGLISH_PAKISTAN: () => Xc,
  ENGLISH_PHILIPPINES: () => ga,
  ENGLISH_SINGAPORE: () => Vc,
  ENGLISH_SOUTH_AFRICA: () => ya,
  ENGLISH_TANZANIA: () => tu,
  ENGLISH_TRINIDAD_AND_TOBAGO: () => Ta,
  ENGLISH_UGANDA: () => nu,
  ENGLISH_UNITED_KINGDOM: () => ma,
  ENGLISH_UNITED_STATES: () => Ra,
  ENGLISH_ZIMBABWE: () => Sa,
  ESPERANTO: () => Rp,
  ESTONIAN: () => Sp,
  ESTONIAN_ESTONIA: () => Wa,
  FAROESE: () => Dp,
  FAROESE_FAROE_ISLANDS: () => Za,
  FARSI: () => Op,
  FARSI_IRAN: () => ja,
  FINNISH: () => Cp,
  FINNISH_FINLAND: () => Va,
  FRENCH: () => Mp,
  FRENCH_BELGIUM: () => qa,
  FRENCH_CANADA: () => Xa,
  FRENCH_FRANCE: () => Qa,
  FRENCH_LUXEMBOURG: () => el,
  FRENCH_PRINCIPALITY_OF_MONACO: () => tl,
  FRENCH_SWITZERLAND: () => Ja,
  FYRO_MACEDONIAN: () => ef,
  FYRO_MACEDONIAN_MACEDONIA: () => Ol,
  GALICIAN: () => Pp,
  GALICIAN_SPAIN: () => ol,
  GEORGIAN: () => Yp,
  GEORGIAN_GEORGIA: () => ml,
  GERMAN: () => Np,
  GERMAN_AUSTRIA: () => ia,
  GERMAN_GERMANY: () => la,
  GERMAN_LIECHTENSTEIN: () => ca,
  GERMAN_LUXEMBOURG: () => ua,
  GERMAN_SWITZERLAND: () => aa,
  GREEK: () => Tp,
  GREEK_GREECE: () => pa,
  GUJARATI: () => Up,
  GUJARATI_INDIA: () => sl,
  HEBREW: () => xp,
  HEBREW_ISRAEL: () => il,
  HINDI: () => vp,
  HINDI_INDIA: () => al,
  HUNGARIAN: () => wp,
  HUNGARIAN_HUNGARY: () => ul,
  ICELANDIC: () => Bp,
  ICELANDIC_ICELAND: () => fl,
  INDONESIAN: () => $p,
  INDONESIAN_INDONESIA: () => pl,
  IRISH: () => bp,
  IRISH_IRELAND: () => rl,
  ITALIAN: () => Kp,
  ITALIAN_ITALY: () => El,
  ITALIAN_SWITZERLAND: () => _l,
  JAPANESE: () => Fp,
  JAPANESE_JAPAN: () => Al,
  KANNADA: () => zp,
  KANNADA_INDIA: () => hl,
  KAZAKH: () => Wp,
  KAZAKH_KAZAKHSTAN: () => Il,
  KHMER: () => Zf,
  KHMER_CAMBODIA: () => kc,
  KONKANI: () => Vp,
  KONKANI_INDIA: () => gl,
  KOREAN: () => jp,
  KOREAN_KOREA: () => Nl,
  KURDISH: () => Zp,
  KURDISH_TURKEY: () => Tl,
  KYRGYZ: () => qp,
  KYRGYZ_KYRGYZSTAN: () => Rl,
  LAO: () => qf,
  LAO_LAOS: () => wc,
  LATVIAN: () => Jp,
  LATVIAN_LATVIA: () => Sl,
  LITHUANIAN: () => Xp,
  LITHUANIAN_LITHUANIA: () => yl,
  LOWER_SORBIAN: () => Rf,
  LOWER_SORBIAN_GERMANY: () => nc,
  MALAGASY_MADAGASCAR: () => Nu,
  MALAY: () => nf,
  MALAYALAM: () => sf,
  MALAYALAM_INDIA: () => Pl,
  MALAY_BRUNEI_DARUSSALAM: () => Ml,
  MALAY_MALAYSIA: () => bl,
  MALTESE: () => of,
  MALTESE_MALTA: () => Hl,
  MAORI: () => Qp,
  MAORI_NEW_ZEALAND: () => Ll,
  MARATHI: () => rf,
  MARATHI_INDIA: () => Dl,
  MONGOLIAN: () => tf,
  MONGOLIAN_MONGOLIA: () => Cl,
  NEPALI: () => e_,
  NEPALI_NEPAL: () => Kc,
  NORTHERN_SOTHO: () => df,
  NORTHERN_SOTHO_SOUTH_AFRICA: () => wl,
  NORWEGIAN: () => af,
  NORWEGIAN_BOKMAL: () => lf,
  NORWEGIAN_BOKMAL_NORWAY: () => Ul,
  NORWEGIAN_NYNORSK: () => uf,
  NORWEGIAN_NYNORSK_NORWAY: () => kl,
  PASHTO: () => _f,
  PASHTO_AFGHANISTAN: () => Bl,
  POLISH: () => ff,
  POLISH_POLAND: () => $l,
  PORTUGUESE: () => Ef,
  PORTUGUESE_BRAZIL: () => Kl,
  PORTUGUESE_CAPE_VERDE: () => cu,
  PORTUGUESE_GUINEA_BISSAU: () => iu,
  PORTUGUESE_MACAU: () => du,
  PORTUGUESE_MOZAMBIQUE: () => au,
  PORTUGUESE_PORTUGAL: () => Fl,
  PORTUGUESE_SAO_TOME_AND_PRINCIPE: () => lu,
  PORTUGUESE_TIMOR_LESTE: () => uu,
  PUNJABI: () => pf,
  PUNJABI_INDIA: () => Gl,
  QUECHUA: () => Af,
  QUECHUA_BOLIVIA: () => Yl,
  QUECHUA_ECUADOR: () => Wl,
  QUECHUA_PERU: () => zl,
  ROMANIAN: () => mf,
  ROMANIAN_MOLDOVA: () => Vl,
  ROMANIAN_ROMANIA: () => jl,
  ROMANSH: () => If,
  ROMANSH_SWITZERLAND: () => Zl,
  RUSSIAN: () => hf,
  RUSSIAN_MOLDOVA: () => Xl,
  RUSSIAN_RUSSIA: () => ql,
  SAMI_NORTHERN: () => gf,
  SAMI_NORTHERN_FINLAND: () => Ql,
  SAMI_NORTHERN_NORWAY: () => ec,
  SAMI_NORTHERN_SWEDEN: () => tc,
  SANSKRIT: () => Nf,
  SANSKRIT_INDIA: () => Jl,
  SCOTTISH_GAELIC: () => Hp,
  SCOTTISH_GAELIC_UNITED_KINGDOM: () => nl,
  SERBIAN_CYRILLIC: () => Yc,
  SERBIAN_CYRILLIC_BOSNIA_AND_HERZEGOVINA: () => zc,
  SERBIAN_CYRILLIC_SERBIA: () => Wc,
  SERBIAN_LATIN: () => Of,
  SERBIAN_LATIN_BOSNIA_AND_HERZEGOVINA: () => ac,
  SERBIAN_LATIN_SERBIA_AND_MONTENEGRO: () => lc,
  SINHALA: () => t_,
  SINHALA_SRI_LANKA: () => Fc,
  SLOVAK: () => yf,
  SLOVAK_SLOVAKIA: () => oc,
  SLOVENIAN: () => Sf,
  SLOVENIAN_SLOVENIA: () => sc,
  SPANISH: () => yp,
  SPANISH_ARGENTINA: () => La,
  SPANISH_BOLIVIA: () => Oa,
  SPANISH_CHILE: () => Ca,
  SPANISH_COLOMBIA: () => Da,
  SPANISH_COSTA_RICA: () => Ma,
  SPANISH_CUBA: () => ou,
  SPANISH_DOMINICAN_REPUBLIC: () => ba,
  SPANISH_ECUADOR: () => Ha,
  SPANISH_EL_SALVADOR: () => Ka,
  SPANISH_GUATEMALA: () => Ua,
  SPANISH_HONDURAS: () => xa,
  SPANISH_MEXICO: () => va,
  SPANISH_NICARAGUA: () => ka,
  SPANISH_PANAMA: () => wa,
  SPANISH_PARAGUAY: () => Ba,
  SPANISH_PERU: () => Ga,
  SPANISH_PUERTO_RICO: () => $a,
  SPANISH_SPAIN: () => Pa,
  SPANISH_UNITED_STATES: () => su,
  SPANISH_URUGUAY: () => Fa,
  SPANISH_VENEZUELA: () => Ya,
  SWAHILI: () => Df,
  SWAHILI_KENYA: () => dc,
  SWEDISH: () => Cf,
  SWEDISH_FINLAND: () => cc,
  SWEDISH_SWEDEN: () => uc,
  SYRIAC: () => Mf,
  SYRIAC_SYRIA: () => pc,
  TAGALOG: () => Uf,
  TAGALOG_PHILIPPINES: () => Ac,
  TAMIL: () => bf,
  TAMIL_INDIA: () => fc,
  TATAR: () => kf,
  TATAR_RUSSIA: () => hc,
  TELUGU: () => Hf,
  TELUGU_INDIA: () => _c,
  THAI: () => Pf,
  THAI_THAILAND: () => Ec,
  TSOGA: () => wf,
  TSWANA: () => xf,
  TSWANA_SOUTH_AFRICA: () => mc,
  TURKISH: () => vf,
  TURKISH_TURKEY: () => Ic,
  UKRAINIAN: () => Gf,
  UKRAINIAN_UKRAINE: () => Nc,
  UPPER_SORBIAN: () => Tf,
  UPPER_SORBIAN_GERMANY: () => rc,
  URDU: () => $f,
  URDU_ISLAMIC_REPUBLIC_OF_PAKISTAN: () => gc,
  UZBEK_LATIN: () => Bf,
  UZBEK_LATIN_UZBEKISTAN: () => Tc,
  VENDA: () => Ff,
  VENDA_SOUTH_AFRICA: () => yc,
  VIETNAMESE: () => Kf,
  VIETNAMESE_VIET_NAM: () => Rc,
  WELSH: () => Ip,
  WELSH_UNITED_KINGDOM: () => oa,
  XHOSA: () => Yf,
  XHOSA_SOUTH_AFRICA: () => Sc,
  YIDDISH: () => Jf,
  YIDDISH_WORLD: () => $c,
  YORUBA: () => Xf,
  YORUBA_NIGERIA: () => Gc,
  ZULU: () => zf,
  ZULU_SOUTH_AFRICA: () => Hc,
  locales_exports: () => Ln
});
a();

// node_modules/@intlayer/types/dist/esm/_virtual/_rolldown/runtime.mjs
a();
var Pi = Object.defineProperty;
var Ui = (e, t) => {
  let r = {};
  for (var n in e) {
    Pi(r, n, {
      get: e[n],
      enumerable: true
    });
  }
  if (!t) {
    Pi(r, Symbol.toStringTag, { value: "Module" });
  }
  return r;
};

// node_modules/@intlayer/types/dist/esm/locales.mjs
var Ln = Ui({
  AFRIKAANS: () => "af",
  AFRIKAANS_SOUTH_AFRICA: () => xi,
  ALBANIAN: () => "sq",
  ALBANIAN_ALBANIA: () => ic,
  AMHARIC: () => "am",
  AMHARIC_ETHIOPIA: () => Bc,
  ARABIC: () => "ar",
  ARABIC_ALGERIA: () => wi,
  ARABIC_BAHRAIN: () => ki,
  ARABIC_CHAD: () => Iu,
  ARABIC_COMOROS: () => hu,
  ARABIC_DJIBOUTI: () => Au,
  ARABIC_EGYPT: () => Gi,
  ARABIC_IRAQ: () => $i,
  ARABIC_JORDAN: () => Bi,
  ARABIC_KUWAIT: () => Ki,
  ARABIC_LEBANON: () => Fi,
  ARABIC_LIBYA: () => Yi,
  ARABIC_MAURITANIA: () => fu,
  ARABIC_MOROCCO: () => Wi,
  ARABIC_OMAN: () => zi,
  ARABIC_PALESTINE: () => _u,
  ARABIC_QATAR: () => ji,
  ARABIC_SAUDI_ARABIA: () => Vi,
  ARABIC_SOMALIA: () => mu,
  ARABIC_SUDAN: () => Eu,
  ARABIC_SYRIA: () => Zi,
  ARABIC_TUNISIA: () => qi,
  ARABIC_UNITED_ARAB_EMIRATES: () => vi,
  ARABIC_YEMEN: () => Xi,
  ARMENIAN: () => "hy",
  ARMENIAN_ARMENIA: () => dl,
  AZERI_LATIN: () => "az",
  AZERI_LATIN_AZERBAIJAN: () => Ji,
  BASQUE: () => "eu",
  BASQUE_SPAIN: () => za,
  BELARUSIAN: () => "be",
  BELARUSIAN_BELARUS: () => Qi,
  BENGALI: () => "bn",
  BENGALI_BANGLADESH: () => Pc,
  BENGALI_INDIA: () => Uc,
  BENGALI_MYANMAR: () => xc,
  BOSNIAN: () => "bs",
  BOSNIAN_BOSNIA_AND_HERZEGOVINA: () => ta,
  BULGARIAN: () => "bg",
  BULGARIAN_BULGARIA: () => ea,
  BURMESE: () => "my",
  BURMESE_MYANMAR: () => vc,
  CATALAN: () => "ca",
  CATALAN_SPAIN: () => ra,
  CHINESE: () => "zh",
  CHINESE_HONG_KONG: () => Cc,
  CHINESE_MACAU: () => Dc,
  CHINESE_SIMPLIFIED: () => Lc,
  CHINESE_SIMPLIFIED_CHINA: () => Oc,
  CHINESE_SINGAPORE: () => Mc,
  CHINESE_TAIWAN: () => pu,
  CHINESE_TRADITIONAL: () => bc,
  CROATIAN: () => "hr",
  CROATIAN_BOSNIA_AND_HERZEGOVINA: () => ll,
  CROATIAN_CROATIA: () => cl,
  CZECH: () => "cs",
  CZECH_CZECH_REPUBLIC: () => na,
  DANISH: () => "da",
  DANISH_DENMARK: () => sa,
  DIVEHI: () => "dv",
  DIVEHI_MALDIVES: () => da,
  DUTCH: () => "nl",
  DUTCH_BELGIUM: () => xl,
  DUTCH_NETHERLANDS: () => vl,
  ENGLISH: () => "en",
  ENGLISH_AUSTRALIA: () => fa,
  ENGLISH_BELIZE: () => _a,
  ENGLISH_BOTSWANA: () => Qc,
  ENGLISH_CANADA: () => Ea,
  ENGLISH_CARIBBEAN: () => Aa,
  ENGLISH_GHANA: () => ru,
  ENGLISH_HONG_KONG: () => Zc,
  ENGLISH_INDIA: () => jc,
  ENGLISH_IRELAND: () => Ia,
  ENGLISH_JAMAICA: () => ha,
  ENGLISH_KENYA: () => eu,
  ENGLISH_MALAYSIA: () => Jc,
  ENGLISH_NEW_ZEALAND: () => Na,
  ENGLISH_NIGERIA: () => qc,
  ENGLISH_PAKISTAN: () => Xc,
  ENGLISH_PHILIPPINES: () => ga,
  ENGLISH_SINGAPORE: () => Vc,
  ENGLISH_SOUTH_AFRICA: () => ya,
  ENGLISH_TANZANIA: () => tu,
  ENGLISH_TRINIDAD_AND_TOBAGO: () => Ta,
  ENGLISH_UGANDA: () => nu,
  ENGLISH_UNITED_KINGDOM: () => ma,
  ENGLISH_UNITED_STATES: () => Ra,
  ENGLISH_ZIMBABWE: () => Sa,
  ESPERANTO: () => "eo",
  ESTONIAN: () => "et",
  ESTONIAN_ESTONIA: () => Wa,
  FAROESE: () => "fo",
  FAROESE_FAROE_ISLANDS: () => Za,
  FARSI: () => "fa",
  FARSI_IRAN: () => ja,
  FINNISH: () => "fi",
  FINNISH_FINLAND: () => Va,
  FRENCH: () => "fr",
  FRENCH_BELGIUM: () => qa,
  FRENCH_CANADA: () => Xa,
  FRENCH_FRANCE: () => Qa,
  FRENCH_LUXEMBOURG: () => el,
  FRENCH_PRINCIPALITY_OF_MONACO: () => tl,
  FRENCH_SWITZERLAND: () => Ja,
  FYRO_MACEDONIAN: () => "mk",
  FYRO_MACEDONIAN_MACEDONIA: () => Ol,
  GALICIAN: () => "gl",
  GALICIAN_SPAIN: () => ol,
  GEORGIAN: () => "ka",
  GEORGIAN_GEORGIA: () => ml,
  GERMAN: () => "de",
  GERMAN_AUSTRIA: () => ia,
  GERMAN_GERMANY: () => la,
  GERMAN_LIECHTENSTEIN: () => ca,
  GERMAN_LUXEMBOURG: () => ua,
  GERMAN_SWITZERLAND: () => aa,
  GREEK: () => "el",
  GREEK_GREECE: () => pa,
  GUJARATI: () => "gu",
  GUJARATI_INDIA: () => sl,
  HEBREW: () => "he",
  HEBREW_ISRAEL: () => il,
  HINDI: () => "hi",
  HINDI_INDIA: () => al,
  HUNGARIAN: () => "hu",
  HUNGARIAN_HUNGARY: () => ul,
  ICELANDIC: () => "is",
  ICELANDIC_ICELAND: () => fl,
  INDONESIAN: () => "id",
  INDONESIAN_INDONESIA: () => pl,
  IRISH: () => "ga",
  IRISH_IRELAND: () => rl,
  ITALIAN: () => "it",
  ITALIAN_ITALY: () => El,
  ITALIAN_SWITZERLAND: () => _l,
  JAPANESE: () => "ja",
  JAPANESE_JAPAN: () => Al,
  KANNADA: () => "kn",
  KANNADA_INDIA: () => hl,
  KAZAKH: () => "kk",
  KAZAKH_KAZAKHSTAN: () => Il,
  KHMER: () => "km",
  KHMER_CAMBODIA: () => kc,
  KONKANI: () => "kok",
  KONKANI_INDIA: () => gl,
  KOREAN: () => "ko",
  KOREAN_KOREA: () => Nl,
  KURDISH: () => "ku",
  KURDISH_TURKEY: () => Tl,
  KYRGYZ: () => "ky",
  KYRGYZ_KYRGYZSTAN: () => Rl,
  LAO: () => "lo",
  LAO_LAOS: () => wc,
  LATVIAN: () => "lv",
  LATVIAN_LATVIA: () => Sl,
  LITHUANIAN: () => "lt",
  LITHUANIAN_LITHUANIA: () => yl,
  LOWER_SORBIAN: () => "dsb",
  LOWER_SORBIAN_GERMANY: () => nc,
  MALAGASY_MADAGASCAR: () => Nu,
  MALAY: () => "ms",
  MALAYALAM: () => "ml",
  MALAYALAM_INDIA: () => Pl,
  MALAY_BRUNEI_DARUSSALAM: () => Ml,
  MALAY_MALAYSIA: () => bl,
  MALTESE: () => "mt",
  MALTESE_MALTA: () => Hl,
  MAORI: () => "mi",
  MAORI_NEW_ZEALAND: () => Ll,
  MARATHI: () => "mr",
  MARATHI_INDIA: () => Dl,
  MONGOLIAN: () => "mn",
  MONGOLIAN_MONGOLIA: () => Cl,
  NEPALI: () => "ne",
  NEPALI_NEPAL: () => Kc,
  NORTHERN_SOTHO: () => "ns",
  NORTHERN_SOTHO_SOUTH_AFRICA: () => wl,
  NORWEGIAN: () => "no",
  NORWEGIAN_BOKMAL: () => "nb",
  NORWEGIAN_BOKMAL_NORWAY: () => Ul,
  NORWEGIAN_NYNORSK: () => "nn",
  NORWEGIAN_NYNORSK_NORWAY: () => kl,
  PASHTO: () => "ps",
  PASHTO_AFGHANISTAN: () => Bl,
  POLISH: () => "pl",
  POLISH_POLAND: () => $l,
  PORTUGUESE: () => "pt",
  PORTUGUESE_BRAZIL: () => Kl,
  PORTUGUESE_CAPE_VERDE: () => cu,
  PORTUGUESE_GUINEA_BISSAU: () => iu,
  PORTUGUESE_MACAU: () => du,
  PORTUGUESE_MOZAMBIQUE: () => au,
  PORTUGUESE_PORTUGAL: () => Fl,
  PORTUGUESE_SAO_TOME_AND_PRINCIPE: () => lu,
  PORTUGUESE_TIMOR_LESTE: () => uu,
  PUNJABI: () => "pa",
  PUNJABI_INDIA: () => Gl,
  QUECHUA: () => "qu",
  QUECHUA_BOLIVIA: () => Yl,
  QUECHUA_ECUADOR: () => Wl,
  QUECHUA_PERU: () => zl,
  ROMANIAN: () => "ro",
  ROMANIAN_MOLDOVA: () => Vl,
  ROMANIAN_ROMANIA: () => jl,
  ROMANSH: () => "rm",
  ROMANSH_SWITZERLAND: () => Zl,
  RUSSIAN: () => "ru",
  RUSSIAN_MOLDOVA: () => Xl,
  RUSSIAN_RUSSIA: () => ql,
  SAMI_NORTHERN: () => "se",
  SAMI_NORTHERN_FINLAND: () => Ql,
  SAMI_NORTHERN_NORWAY: () => ec,
  SAMI_NORTHERN_SWEDEN: () => tc,
  SANSKRIT: () => "sa",
  SANSKRIT_INDIA: () => Jl,
  SCOTTISH_GAELIC: () => "gd",
  SCOTTISH_GAELIC_UNITED_KINGDOM: () => nl,
  SERBIAN_CYRILLIC: () => Yc,
  SERBIAN_CYRILLIC_BOSNIA_AND_HERZEGOVINA: () => zc,
  SERBIAN_CYRILLIC_SERBIA: () => Wc,
  SERBIAN_LATIN: () => "sr",
  SERBIAN_LATIN_BOSNIA_AND_HERZEGOVINA: () => ac,
  SERBIAN_LATIN_SERBIA_AND_MONTENEGRO: () => lc,
  SINHALA: () => "si",
  SINHALA_SRI_LANKA: () => Fc,
  SLOVAK: () => "sk",
  SLOVAK_SLOVAKIA: () => oc,
  SLOVENIAN: () => "sl",
  SLOVENIAN_SLOVENIA: () => sc,
  SPANISH: () => "es",
  SPANISH_ARGENTINA: () => La,
  SPANISH_BOLIVIA: () => Oa,
  SPANISH_CHILE: () => Ca,
  SPANISH_COLOMBIA: () => Da,
  SPANISH_COSTA_RICA: () => Ma,
  SPANISH_CUBA: () => ou,
  SPANISH_DOMINICAN_REPUBLIC: () => ba,
  SPANISH_ECUADOR: () => Ha,
  SPANISH_EL_SALVADOR: () => Ka,
  SPANISH_GUATEMALA: () => Ua,
  SPANISH_HONDURAS: () => xa,
  SPANISH_MEXICO: () => va,
  SPANISH_NICARAGUA: () => ka,
  SPANISH_PANAMA: () => wa,
  SPANISH_PARAGUAY: () => Ba,
  SPANISH_PERU: () => Ga,
  SPANISH_PUERTO_RICO: () => $a,
  SPANISH_SPAIN: () => Pa,
  SPANISH_UNITED_STATES: () => su,
  SPANISH_URUGUAY: () => Fa,
  SPANISH_VENEZUELA: () => Ya,
  SWAHILI: () => "sw",
  SWAHILI_KENYA: () => dc,
  SWEDISH: () => "sv",
  SWEDISH_FINLAND: () => cc,
  SWEDISH_SWEDEN: () => uc,
  SYRIAC: () => "syr",
  SYRIAC_SYRIA: () => pc,
  TAGALOG: () => "tl",
  TAGALOG_PHILIPPINES: () => Ac,
  TAMIL: () => "ta",
  TAMIL_INDIA: () => fc,
  TATAR: () => "tt",
  TATAR_RUSSIA: () => hc,
  TELUGU: () => "te",
  TELUGU_INDIA: () => _c,
  THAI: () => "th",
  THAI_THAILAND: () => Ec,
  TSOGA: () => "ts",
  TSWANA: () => "tn",
  TSWANA_SOUTH_AFRICA: () => mc,
  TURKISH: () => "tr",
  TURKISH_TURKEY: () => Ic,
  UKRAINIAN: () => "uk",
  UKRAINIAN_UKRAINE: () => Nc,
  UPPER_SORBIAN: () => "hsb",
  UPPER_SORBIAN_GERMANY: () => rc,
  URDU: () => "ur",
  URDU_ISLAMIC_REPUBLIC_OF_PAKISTAN: () => gc,
  UZBEK_LATIN: () => "uz",
  UZBEK_LATIN_UZBEKISTAN: () => Tc,
  VENDA: () => "ve",
  VENDA_SOUTH_AFRICA: () => yc,
  VIETNAMESE: () => "vi",
  VIETNAMESE_VIET_NAM: () => Rc,
  WELSH: () => "cy",
  WELSH_UNITED_KINGDOM: () => oa,
  XHOSA: () => "xh",
  XHOSA_SOUTH_AFRICA: () => Sc,
  YIDDISH: () => "yi",
  YIDDISH_WORLD: () => $c,
  YORUBA: () => "yo",
  YORUBA_NIGERIA: () => Gc,
  ZULU: () => "zu",
  ZULU_SOUTH_AFRICA: () => Hc
});
var up = "af";
var xi = "af-ZA";
var dp = "ar";
var vi = "ar-AE";
var ki = "ar-BH";
var wi = "ar-DZ";
var Gi = "ar-EG";
var $i = "ar-IQ";
var Bi = "ar-JO";
var Ki = "ar-KW";
var Fi = "ar-LB";
var Yi = "ar-LY";
var Wi = "ar-MA";
var zi = "ar-OM";
var ji = "ar-QA";
var Vi = "ar-SA";
var Zi = "ar-SY";
var qi = "ar-TN";
var Xi = "ar-YE";
var pp = "az";
var Ji = "az-AZ";
var fp = "be";
var Qi = "be-BY";
var _p = "bg";
var ea = "bg-BG";
var Ep = "bs";
var ta = "bs-BA";
var Ap = "ca";
var ra = "ca-ES";
var mp = "cs";
var na = "cs-CZ";
var Ip = "cy";
var oa = "cy-GB";
var hp = "da";
var sa = "da-DK";
var Np = "de";
var ia = "de-AT";
var aa = "de-CH";
var la = "de-DE";
var ca = "de-LI";
var ua = "de-LU";
var gp = "dv";
var da = "dv-MV";
var Tp = "el";
var pa = "el-GR";
var ze = "en";
var fa = "en-AU";
var _a = "en-BZ";
var Ea = "en-CA";
var Aa = "en-CB";
var ma = "en-GB";
var Ia = "en-IE";
var ha = "en-JM";
var Na = "en-NZ";
var ga = "en-PH";
var Ta = "en-TT";
var Ra = "en-US";
var ya = "en-ZA";
var Sa = "en-ZW";
var Rp = "eo";
var yp = "es";
var La = "es-AR";
var Oa = "es-BO";
var Ca = "es-CL";
var Da = "es-CO";
var Ma = "es-CR";
var ba = "es-DO";
var Ha = "es-EC";
var Pa = "es-ES";
var Ua = "es-GT";
var xa = "es-HN";
var va = "es-MX";
var ka = "es-NI";
var wa = "es-PA";
var Ga = "es-PE";
var $a = "es-PR";
var Ba = "es-PY";
var Ka = "es-SV";
var Fa = "es-UY";
var Ya = "es-VE";
var Sp = "et";
var Wa = "et-EE";
var Lp = "eu";
var za = "eu-ES";
var Op = "fa";
var ja = "fa-IR";
var Cp = "fi";
var Va = "fi-FI";
var Dp = "fo";
var Za = "fo-FO";
var Mp = "fr";
var qa = "fr-BE";
var Xa = "fr-CA";
var Ja = "fr-CH";
var Qa = "fr-FR";
var el = "fr-LU";
var tl = "fr-MC";
var bp = "ga";
var rl = "ga-IE";
var Hp = "gd";
var nl = "gd-GB";
var Pp = "gl";
var ol = "gl-ES";
var Up = "gu";
var sl = "gu-IN";
var xp = "he";
var il = "he-IL";
var vp = "hi";
var al = "hi-IN";
var kp = "hr";
var ll = "hr-BA";
var cl = "hr-HR";
var wp = "hu";
var ul = "hu-HU";
var Gp = "hy";
var dl = "hy-AM";
var $p = "id";
var pl = "id-ID";
var Bp = "is";
var fl = "is-IS";
var Kp = "it";
var _l = "it-CH";
var El = "it-IT";
var Fp = "ja";
var Al = "ja-JP";
var Yp = "ka";
var ml = "ka-GE";
var Wp = "kk";
var Il = "kk-KZ";
var zp = "kn";
var hl = "kn-IN";
var jp = "ko";
var Nl = "ko-KR";
var Vp = "kok";
var gl = "kok-IN";
var Zp = "ku";
var Tl = "ku-TR";
var qp = "ky";
var Rl = "ky-KG";
var Xp = "lt";
var yl = "lt-LT";
var Jp = "lv";
var Sl = "lv-LV";
var Qp = "mi";
var Ll = "mi-NZ";
var ef = "mk";
var Ol = "mk-MK";
var tf = "mn";
var Cl = "mn-MN";
var rf = "mr";
var Dl = "mr-IN";
var nf = "ms";
var Ml = "ms-BN";
var bl = "ms-MY";
var of = "mt";
var Hl = "mt-MT";
var sf = "ml";
var Pl = "ml-IN";
var af = "no";
var lf = "nb";
var Ul = "nb-NO";
var cf = "nl";
var xl = "nl-BE";
var vl = "nl-NL";
var uf = "nn";
var kl = "nn-NO";
var df = "ns";
var wl = "ns-ZA";
var pf = "pa";
var Gl = "pa-IN";
var ff = "pl";
var $l = "pl-PL";
var _f = "ps";
var Bl = "ps-AR";
var Ef = "pt";
var Kl = "pt-BR";
var Fl = "pt-PT";
var Af = "qu";
var Yl = "qu-BO";
var Wl = "qu-EC";
var zl = "qu-PE";
var mf = "ro";
var jl = "ro-RO";
var Vl = "ro-MD";
var If = "rm";
var Zl = "rm-CH";
var hf = "ru";
var ql = "ru-RU";
var Xl = "ru-MD";
var Nf = "sa";
var Jl = "sa-IN";
var gf = "se";
var Ql = "se-FI";
var ec = "se-NO";
var tc = "se-SE";
var Tf = "hsb";
var rc = "hsb-DE";
var Rf = "dsb";
var nc = "dsb-DE";
var yf = "sk";
var oc = "sk-SK";
var Sf = "sl";
var sc = "sl-SI";
var Lf = "sq";
var ic = "sq-AL";
var Of = "sr";
var ac = "sr-BA";
var lc = "sr-SP";
var Cf = "sv";
var cc = "sv-FI";
var uc = "sv-SE";
var Df = "sw";
var dc = "sw-KE";
var Mf = "syr";
var pc = "syr-SY";
var bf = "ta";
var fc = "ta-IN";
var Hf = "te";
var _c = "te-IN";
var Pf = "th";
var Ec = "th-TH";
var Uf = "tl";
var Ac = "tl-PH";
var xf = "tn";
var mc = "tn-ZA";
var vf = "tr";
var Ic = "tr-TR";
var kf = "tt";
var hc = "tt-RU";
var wf = "ts";
var Gf = "uk";
var Nc = "uk-UA";
var $f = "ur";
var gc = "ur-PK";
var Bf = "uz";
var Tc = "uz-UZ";
var Kf = "vi";
var Rc = "vi-VN";
var Ff = "ve";
var yc = "ve-ZA";
var Yf = "xh";
var Sc = "xh-ZA";
var Wf = "zh";
var Lc = "zh-Hans";
var Oc = "zh-CN";
var Cc = "zh-HK";
var Dc = "zh-MO";
var Mc = "zh-SG";
var bc = "zh-Hant";
var zf = "zu";
var Hc = "zu-ZA";
var jf = "bn";
var Pc = "bn-BD";
var Uc = "bn-IN";
var xc = "bn-MM";
var Vf = "my";
var vc = "my-MM";
var Zf = "km";
var kc = "km-KH";
var qf = "lo";
var wc = "lo-LA";
var Xf = "yo";
var Gc = "yo-NG";
var Jf = "yi";
var $c = "yi-001";
var Qf = "am";
var Bc = "am-ET";
var e_ = "ne";
var Kc = "ne-NP";
var t_ = "si";
var Fc = "si-LK";
var Yc = "sr-Cyrl";
var Wc = "sr-RS";
var zc = "sr-BA";
var jc = "en-IN";
var Vc = "en-SG";
var Zc = "en-HK";
var qc = "en-NG";
var Xc = "en-PK";
var Jc = "en-MY";
var Qc = "en-BW";
var eu = "en-KE";
var tu = "en-TZ";
var ru = "en-GH";
var nu = "en-UG";
var ou = "es-CU";
var su = "es-US";
var iu = "pt-GW";
var au = "pt-MZ";
var lu = "pt-ST";
var cu = "pt-CV";
var uu = "pt-TL";
var du = "pt-MO";
var pu = "zh-TW";
var fu = "ar-MR";
var _u = "ar-PS";
var Eu = "ar-SD";
var Au = "ar-DJ";
var mu = "ar-SO";
var Iu = "ar-TD";
var hu = "ar-KM";
var Nu = "mg-MG";

// node_modules/@intlayer/types/dist/esm/allLocales.mjs
var gu = { ...Ln };

// node_modules/intlayer/dist/esm/index.mjs
M();

// node_modules/@intlayer/core/dist/esm/transpiler/file/fileBrowser.mjs
a();
var Tu = (e) => {
  throw new Error("file is not available in browser");
};

// node_modules/@intlayer/core/dist/esm/formatters/index.mjs
a();
Q();

// node_modules/@intlayer/core/dist/esm/formatters/compact.mjs
a();
Q();
M();
var Cn = (e, t) => U(Intl.NumberFormat, t?.locale ?? T?.defaultLocale, {
  ...t,
  notation: "compact"
}).format(Number(e));

// node_modules/@intlayer/core/dist/esm/formatters/currency.mjs
a();
Q();
M();
var Dn = (e, t) => U(Intl.NumberFormat, t?.locale ?? T?.defaultLocale, {
  style: "currency",
  currency: t?.currency ?? "USD",
  currencyDisplay: t?.currencyDisplay ?? "symbol",
  minimumFractionDigits: t?.minimumFractionDigits ?? 2,
  maximumFractionDigits: t?.maximumFractionDigits ?? 2,
  ...t
}).format(Number(e));

// node_modules/@intlayer/core/dist/esm/formatters/date.mjs
a();
Q();
M();
var yu = {
  short: {
    year: "2-digit",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit"
  },
  long: {
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "numeric",
    minute: "numeric"
  },
  full: {
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "numeric",
    minute: "numeric",
    hour12: false
  },
  dateOnly: {
    year: "numeric",
    month: "short",
    day: "numeric"
  },
  timeOnly: {
    hour: "numeric",
    minute: "numeric",
    second: "numeric"
  }
};
var Mn = (e, t) => {
  const r = new Date(e);
  const n = typeof t === "string" ? yu[t] ?? {} : t;
  const o = (typeof t === "object" ? t?.locale : void 0) ?? T?.defaultLocale;
  return U(Intl.DateTimeFormat, o, n).format(r);
};

// node_modules/@intlayer/core/dist/esm/formatters/list.mjs
a();
Q();
M();

// node_modules/@intlayer/core/dist/esm/formatters/number.mjs
a();
Q();
M();
var bn = (e, { locale: t, ...r } = {}) => U(Intl.NumberFormat, t ?? T?.defaultLocale, r).format(Number(e));

// node_modules/@intlayer/core/dist/esm/formatters/percentage.mjs
a();
Q();
M();
var Hn = (e, { locale: t, ...r } = {}) => {
  let n = Number(e);
  if (n > 1) n /= 100;
  return U(Intl.NumberFormat, t ?? T?.defaultLocale, {
    style: "percent",
    ...r
  }).format(Number(n));
};

// node_modules/@intlayer/core/dist/esm/formatters/relativeTime.mjs
a();
Q();
M();
var s_ = (e, t, r) => {
  const n = (t.getTime() - e.getTime()) / 1e3;
  switch (r) {
    case "second":
      return n;
    case "minute":
      return n / 60;
    case "hour":
      return n / 3600;
    case "day":
      return n / 86400;
    case "month":
      return n / (30 * 86400);
    case "quarter":
      return n / (90 * 86400);
    case "year":
      return n / (365 * 86400);
    default:
      return n;
  }
};
var Pn = (e, t = /* @__PURE__ */ new Date(), r) => {
  const n = new Date(e);
  const o = new Date(t);
  const s = r?.unit ?? "second";
  const i = s_(n, o, s);
  return U(Intl.RelativeTimeFormat, r?.locale ?? T?.defaultLocale, r).format(Math.round(i), s);
};

// node_modules/@intlayer/core/dist/esm/formatters/units.mjs
a();
Q();
M();
var Un = (e, t) => U(Intl.NumberFormat, t?.locale ?? T?.defaultLocale, {
  style: "unit",
  unit: t?.unit ?? "day",
  unitDisplay: t?.unitDisplay ?? "short",
  useGrouping: t?.useGrouping ?? false
}).format(Number(e));

// node_modules/intlayer/dist/esm/index.mjs
Je();

// node_modules/@intlayer/core/dist/esm/localization/index.mjs
a();

// node_modules/@intlayer/core/dist/esm/localization/getPathWithoutLocale.mjs
a();
Ct();
M();
var g_ = false;
var T_ = true;
var Dt = (e, t = T?.locales) => {
  const r = Ue(e);
  let n = e;
  if (e?.endsWith("/")) n = e.slice(0, -1);
  const o = r ? new URL(n) : new URL(n, "http://example.com");
  const s = o.pathname;
  if (!s.startsWith("/")) o.pathname = `/${s}`;
  if (!g_) {
    const i = s.split("/");
    const l = i[1];
    if (t?.includes(l)) {
      i.splice(1, 1);
      o.pathname = i.join("/") ?? "/";
    }
  }
  if (!T_) {
    const i = new URLSearchParams(o.search);
    if (i.has("locale")) {
      i.delete("locale");
      o.search = i.toString();
    }
  }
  if (r) return o.toString();
  return o.toString().replace("http://example.com", "");
};

// node_modules/@intlayer/core/dist/esm/localization/getPrefix.mjs
a();
M();

// node_modules/@intlayer/config/dist/esm/defaultValues/index.mjs
a();

// node_modules/@intlayer/config/dist/esm/defaultValues/build.mjs
a();

// node_modules/@intlayer/config/dist/esm/defaultValues/compiler.mjs
a();

// node_modules/@intlayer/config/dist/esm/defaultValues/content.mjs
a();

// node_modules/@intlayer/config/dist/esm/defaultValues/dictionary.mjs
a();

// node_modules/@intlayer/config/dist/esm/defaultValues/system.mjs
a();

// node_modules/@intlayer/config/dist/esm/defaultValues/routing.mjs
a();
var Ir = "prefix-no-default";

// node_modules/@intlayer/config/dist/esm/defaultValues/editor.mjs
a();

// node_modules/@intlayer/config/dist/esm/defaultValues/internationalization.mjs
a();
var Qe = [ze];
var ce = ze;

// node_modules/@intlayer/config/dist/esm/defaultValues/log.mjs
a();
_r();
var zu = `${Mu}[intlayer] ${Ze}`;

// node_modules/@intlayer/core/dist/esm/localization/getPrefix.mjs
var $_ = false;
var ee = (e = {}) => ({
  defaultLocale: T?.defaultLocale ?? ce,
  mode: K?.mode ?? Ir,
  locales: T?.locales ?? Qe,
  rewrite: K?.rewrite,
  ...e
});
var ae = (e, t = {}) => {
  const { defaultLocale: r, mode: n, locales: o } = ee(t);
  if ($_ || !e || !o.includes(e)) return {
    prefix: "",
    localePrefix: void 0
  };
  if (n === "prefix-all" || n === "prefix-no-default" && r !== e) return {
    prefix: `${e}/`,
    localePrefix: e
  };
  return {
    prefix: "",
    localePrefix: void 0
  };
};

// node_modules/@intlayer/core/dist/esm/localization/rewriteUtils.mjs
a();
var hr = true;
var et = (e, t = "url") => {
  if (!e || hr) return void 0;
  if ("url" in e) return e[t];
  return { rules: Object.entries(e).map(([r, n]) => ({
    canonical: r.startsWith("/") ? r.replace(/\[([^\]]+)\]/g, ":$1") : `/${r.replace(/\[([^\]]+)\]/g, ":$1")}`,
    localized: Object.fromEntries(Object.entries(n).map(([o, s]) => {
      return [o, s?.startsWith("/") ? s.replace(/\[([^\]]+)\]/g, ":$1") : `/${(s || "").replace(/\[([^\]]+)\]/g, ":$1")}`];
    }))
  })) };
};
var B_ = (e) => {
  const t = e.replace(/\//g, "\\/").replace(/\\\/:(?:[^/\\*+?]+)\*/g, "(?:\\/(.*))?").replace(/\\\/:(?:[^/\\*+?]+)\?/g, "(?:\\/([^\\/]+))?").replace(/:([^/\\*+?]+)\*/g, "(.*)").replace(/:([^/\\*+?]+)\?/g, "([^\\/]*)").replace(/:([^/\\*+?]+)\+/g, "(.+)").replace(/:([^/\\*+?]+)/g, "([^\\/]+)");
  return new RegExp(`^${t}$`);
};
var ju = (e, t) => {
  let r = 0;
  return e.replace(/:([^/\\*+?]+)[*+?]?/g, () => t[r++] ?? "").replace(/\/+/g, "/").replace(/\/$/, "") || "/";
};
var Vu = (e, t) => {
  const r = B_(t);
  const n = e.match(r);
  return n ? n.slice(1) : null;
};
var xe = (e, t, r) => {
  if (!r || hr) return e;
  for (const n of r.rules) {
    const { canonical: o, localized: s } = n;
    const i = t ? [t] : Object.keys(s);
    for (const l of i) {
      const u = s[l];
      if (!u) continue;
      const p = Vu(e, u);
      if (p) return ju(o, p);
    }
  }
  return e;
};
var ve = (e, t, r) => {
  if (!r || hr) return {
    path: e,
    isRewritten: false
  };
  for (const n of r.rules) {
    const { canonical: o, localized: s } = n;
    const i = Vu(e, o);
    if (i) {
      const l = s[t];
      if (l) return {
        path: ju(l, i),
        isRewritten: true
      };
    }
  }
  return {
    path: e,
    isRewritten: false
  };
};
var Zn = (e, t, r) => {
  if (hr) return void 0;
  const n = et(r, "url");
  if (!n) return void 0;
  const { path: o, isRewritten: s } = ve(xe(e, void 0, n), t, n);
  if (s && o !== e) return o;
};

// node_modules/@intlayer/core/dist/esm/localization/getLocalizedUrl.mjs
a();
Ct();
M();
var K_ = true;
var F_ = true;
var Mt = (e, t = T?.defaultLocale, r = {}) => {
  const { defaultLocale: n, mode: o, locales: s, rewrite: i } = ee(r);
  const l = Dt(e, s);
  const u = et(i, "url");
  if (!K_ && o === "no-prefix") return ve(xe(l, void 0, u), t, u).path;
  const p = Ue(l);
  const _ = p ? new URL(l) : new URL(l, "http://example.com");
  const A = ve(xe(_.pathname, void 0, u), t, u).path;
  const h = p ? `${_.protocol}//${_.host}` : "";
  if (!F_ && o === "search-params") {
    const E = new URLSearchParams(_.search);
    E.set("locale", t.toString());
    const N = E.toString();
    return `${h}${N ? `${A}?${N}` : A}${_.hash}`;
  }
  const { prefix: c } = ae(t, {
    defaultLocale: n,
    mode: o,
    locales: s
  });
  let f = `/${c}${A}`.replace(/\/+/g, "/");
  if (f.length > 1 && f.endsWith("/")) f = f.slice(0, -1);
  return `${h}${f}${_.search}${_.hash}`;
};

// node_modules/@intlayer/core/dist/esm/localization/getMultilingualUrls.mjs
a();
var bt = (e, t = {}) => {
  const r = ee(t);
  return Object.fromEntries((r.locales ?? []).map((n) => [n, Mt(e, n, r)]));
};

// node_modules/@intlayer/core/dist/esm/localization/generateSitemap.mjs
a();
var Zu = (e, t) => t && e !== "no-prefix";
var Nr = (e, t) => {
  const { siteUrl: r, changefreq: n, priority: o, lastmod: s, xhtmlLinks: i = true, ...l } = t;
  const u = ee(l);
  const p = `${r}${e}`;
  const _ = [
    "  <url>",
    `    <loc>${p}</loc>`,
    s ? `    <lastmod>${s}</lastmod>` : null,
    n ? `    <changefreq>${n}</changefreq>` : null,
    o !== void 0 ? `    <priority>${o}</priority>` : null
  ];
  if (Zu(u.mode, i)) {
    const A = bt(e, l);
    for (const [h, c] of Object.entries(A)) _.push(`    <xhtml:link rel="alternate" hrefLang="${h}" href="${r}${c}"/>`);
    _.push(`    <xhtml:link rel="alternate" hrefLang="x-default" href="${p}"/>`);
  }
  _.push("  </url>");
  return _.filter(Boolean).join("\n");
};
var qn = (e, t) => {
  const { siteUrl: r, xhtmlLinks: n = true, ...o } = t;
  const s = Zu(ee(o).mode, n);
  const i = e.map((l) => Nr(l.path, {
    ...l,
    siteUrl: r,
    xhtmlLinks: n,
    ...o
  }));
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset
  xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"${s ? '\n  xmlns:xhtml="http://www.w3.org/1999/xhtml"' : ""}
>
${i.join("\n")}
</urlset>`;
};

// node_modules/@intlayer/core/dist/esm/localization/localeResolver.mjs
a();
M();
var ke = (e, t = T?.locales, r = T?.defaultLocale) => {
  const n = [e].flat();
  const o = (s) => s.trim().toLowerCase();
  try {
    for (const s of n) {
      const i = o(s);
      const l = t.find((_) => o(_) === i);
      if (l) return l;
      const [u] = i.split("-");
      const p = t.find((_) => o(_).split("-")[0] === u);
      if (p) return p;
    }
  } catch {
  }
  return r;
};

// node_modules/@intlayer/core/dist/esm/localization/localeDetector.mjs
a();
var Y_ = /^\s*([^\s\-;]+)(?:-([^\s;]+))?\s*(?:;(.*))?$/;
var W_ = 1;
var Ht = (function(e) {
  e[e["None"] = 0] = "None";
  e[e["Broad"] = 1] = "Broad";
  e[e["Prefix"] = 2] = "Prefix";
  e[e["Exact"] = 4] = "Exact";
  return e;
})(Ht || {});
var qu = (e, t) => {
  const r = Y_.exec(e);
  if (!r) return null;
  const n = r[1];
  const o = r[2];
  const s = r[3];
  const i = o ? `${n}-${o}` : n;
  let l = W_;
  if (s) {
    const u = s.split(";");
    for (const p of u) {
      const [_, A] = p.split("=");
      if (_ === "q") l = parseFloat(A);
    }
  }
  return {
    languageCode: n,
    regionCode: o,
    qualityScore: l,
    originalIndex: t,
    fullLocale: i
  };
};
var z_ = (e) => {
  const t = e.split(",");
  const r = [];
  for (let n = 0; n < t.length; n++) {
    const o = qu(t[n].trim(), n);
    if (o) r.push(o);
  }
  return r;
};
var j_ = (e, t, r) => {
  const n = qu(e, r);
  if (!n) return null;
  let o = Ht.None;
  const s = t.fullLocale.toLowerCase();
  const i = t.languageCode.toLowerCase();
  const l = n.fullLocale.toLowerCase();
  const u = n.languageCode.toLowerCase();
  if (s === l) o |= Ht.Exact;
  else if (i === l) o |= Ht.Prefix;
  else if (s === u) o |= Ht.Broad;
  else if (t.fullLocale !== "*") return null;
  return {
    providedIndex: r,
    headerIndex: t.originalIndex,
    qualityScore: t.qualityScore,
    specificityScore: o
  };
};
var V_ = (e, t, r) => {
  let n = {
    headerIndex: -1,
    qualityScore: 0,
    specificityScore: 0,
    providedIndex: r
  };
  for (const o of t) {
    const s = j_(e, o, r);
    if (s) {
      if ((n.specificityScore - s.specificityScore || n.qualityScore - s.qualityScore || n.headerIndex - s.headerIndex) < 0) n = s;
    }
  }
  return n;
};
var Z_ = (e, t) => {
  return t.qualityScore - e.qualityScore || t.specificityScore - e.specificityScore || e.headerIndex - t.headerIndex || e.providedIndex - t.providedIndex || 0;
};
var Xn = (e, t) => {
  const r = z_(e === void 0 ? "*" : e || "");
  if (!t) return r.filter((n) => n.qualityScore > 0).sort((n, o) => o.qualityScore - n.qualityScore).map((n) => n.fullLocale);
  return t.map((n, o) => V_(n, r, o)).filter((n) => n.qualityScore > 0).sort(Z_).map((n) => t[n.providedIndex]);
};
var tt = (e, t, r) => {
  const n = e["accept-language"];
  return ke(Xn(n, t), t, r);
};

// node_modules/@intlayer/core/dist/esm/localization/getBrowserLocale.mjs
a();
Sr();
M();
var te = (function(e) {
  e["Querystring"] = "querystring";
  e["Storage"] = "storage";
  e["Navigator"] = "navigator";
  e["HtmlTag"] = "htmlTag";
  return e;
})({});
var xt = {
  getCookie: (e) => document.cookie.split(";").find((t) => t.trim().startsWith(`${e}=`))?.split("=")[1],
  getLocaleStorage: (e) => localStorage.getItem(e),
  getSessionStorage: (e) => sessionStorage.getItem(e),
  isCookieEnabled: true,
  setCookieStore: (e, t, r) => cookieStore.set({
    name: e,
    value: t,
    path: r.path,
    domain: r.domain,
    expires: r.expires,
    sameSite: r.sameSite
  }),
  setCookieString: (e, t) => {
    document.cookie = t;
  },
  setSessionStorage: (e, t) => sessionStorage.setItem(e, t),
  setLocaleStorage: (e, t) => localStorage.setItem(e, t)
};
var q_ = () => {
  return {
    order: [
      te.Querystring,
      te.Storage,
      te.Navigator,
      te.HtmlTag
    ],
    lookupQuerystring: "locale",
    htmlTag: typeof document !== "undefined" ? document.documentElement : null
  };
};
var X_ = (e, t) => {
  const r = {};
  const n = () => {
    if (typeof window === "undefined") return;
    const u = window.location.search || "";
    const p = new URLSearchParams(u).get(t.lookupQuerystring ?? "");
    if (p) r[te.Querystring] = p;
  };
  const o = () => {
    if (typeof window === "undefined") return;
    const u = ge({
      getCookie: (p) => {
        try {
          const _ = document.cookie.split(";");
          const A = `${p}=`;
          const h = _.find((c) => c.trim().startsWith(A));
          if (h) return h.split("=")[1].trim();
        } catch {
        }
      },
      getSessionStorage: (p) => {
        try {
          return window.sessionStorage.getItem(p) ?? void 0;
        } catch {
        }
      },
      getLocaleStorage: (p) => {
        try {
          return window.localStorage.getItem(p) ?? void 0;
        } catch {
        }
      }
    });
    if (u) r[te.Storage] = u;
  };
  const s = () => {
    if (typeof navigator === "undefined") return;
    const u = navigator.languages ?? [navigator.language];
    const p = tt({ "accept-language": u.join(",") }, T.locales, T.defaultLocale);
    if (p) r[te.Navigator] = p;
  };
  const i = () => {
    const u = t.htmlTag;
    if (u && typeof u.getAttribute === "function") {
      const p = u.getAttribute("lang");
      if (p) {
        const _ = tt({ "accept-language": p }, T.locales, T.defaultLocale);
        r[te.HtmlTag] = _;
      }
    }
  };
  const l = {
    [te.Querystring]: n,
    [te.Storage]: o,
    [te.Navigator]: s,
    [te.HtmlTag]: i
  };
  e.forEach((u) => {
    l[u]?.();
  });
  return r;
};
var J_ = (e, t) => {
  for (const r of t) {
    const n = e[r];
    if (n && T.locales.includes(n)) return n;
  }
  return T?.defaultLocale ?? ze;
};
var no = (e = {}) => {
  const t = {
    ...q_(),
    ...e
  };
  return J_(X_(t.order ?? [], t), t.order ?? []);
};

// node_modules/@intlayer/core/dist/esm/localization/getHTMLTextDir.mjs
a();
var oo = (e) => {
  if (!e) return "ltr";
  try {
    const t = new Intl.Locale(e);
    if ("getTextInfo" in t) return t.getTextInfo().direction;
    if ("textInfo" in t) return t.textInfo.direction;
    const r = t.maximize();
    return [
      "Arab",
      "Hebr",
      "Thaa",
      "Syrc",
      "Mand",
      "Adlm",
      "Rohg",
      "Nkoo"
    ].includes(r.script ?? "") ? "rtl" : "ltr";
  } catch {
    return "ltr";
  }
};

// node_modules/@intlayer/core/dist/esm/localization/getLocale.mjs
a();
Sr();
M();
var so = async (e = {}) => {
  const t = T?.defaultLocale ?? ce;
  const r = T?.locales ?? Qe;
  const n = ot({
    getCookie: e.getCookie,
    getHeader: e.getHeader
  });
  if (n) return n;
  const o = e.getHeader?.("accept-language");
  if (!o) return t;
  const s = ke(Xn(o, r), r, t);
  if (s) return s;
  return t;
};

// node_modules/@intlayer/core/dist/esm/localization/getLocaleFromPath.mjs
a();
Ct();
var io = (e = "/", t) => {
  const { defaultLocale: r, locales: n, mode: o } = ee(t);
  if (!r || !n) return r;
  const s = Ue(e);
  const i = e?.endsWith("/") && e.length > 1 ? e.slice(0, -1) : e;
  const l = s ? new URL(i) : new URL(i, "http://example.com");
  if (o === "search-params") {
    const p = l.searchParams.get("locale");
    if (p && n.includes(p)) return p;
    return r;
  }
  if (o === "no-prefix") return r;
  const u = l.pathname.split("/")[1];
  if (u && n.includes(u)) return u;
  if (o === "prefix-no-default") return r;
};

// node_modules/@intlayer/core/dist/esm/localization/getLocaleLang.mjs
a();
var ao = (e) => e?.split("-")[0] ?? "";

// node_modules/@intlayer/core/dist/esm/localization/getLocaleName.mjs
a();
Q();
var lo = (e, t = e) => {
  return new je.DisplayNames(t, { type: "language" }).of(e) ?? "Unknown locale";
};

// node_modules/@intlayer/core/dist/esm/localization/localeMapper.mjs
a();
M();
var co = (e, t = T.locales ?? [], r = T.defaultLocale ?? ce, n = K?.mode ?? "prefix-no-default") => (t ?? []).map((o) => e({
  locale: o,
  defaultLocale: r,
  locales: t,
  isDefault: o === r,
  urlPrefix: ae(o, {
    defaultLocale: r,
    mode: n,
    locales: t
  }).localePrefix ? `/${o}` : ""
}));
var uo = (e, t = T.locales ?? [], r = T.defaultLocale ?? ce, n = K?.mode ?? "prefix-no-default") => t.flatMap((o) => e({
  locale: o,
  defaultLocale: r,
  locales: t,
  isDefault: o === r,
  urlPrefix: ae(o, {
    defaultLocale: r,
    mode: n,
    locales: t
  }).localePrefix ? `/${o}` : ""
}));
var po = (e, t = T.locales ?? [], r = T.defaultLocale ?? ce, n = K?.mode ?? "prefix-no-default") => (t ?? []).reduce((o, s) => {
  o[s] = e({
    locale: s,
    defaultLocale: r,
    locales: t,
    isDefault: s === r,
    urlPrefix: ae(s, {
      defaultLocale: r,
      mode: n,
      locales: t
    }).localePrefix ? `/${s}` : ""
  });
  return o;
}, {});

// node_modules/@intlayer/core/dist/esm/localization/validatePrefix.mjs
a();
var Q_ = true;
var eE = true;
var fo = (e, t) => {
  const { defaultLocale: r, mode: n, locales: o } = ee(t);
  if (!Q_ && n === "no-prefix" || !eE && n === "search-params") return {
    isValid: true,
    localePrefix: void 0
  };
  const { localePrefix: s } = ae(e || r, {
    mode: n,
    locales: o,
    defaultLocale: r
  });
  if (s === e && e === void 0) return {
    isValid: true,
    localePrefix: void 0
  };
  return {
    isValid: o.some((i) => i === e),
    localePrefix: s
  };
};

// node_modules/@intlayer/core/dist/esm/markdown/index.mjs
a();

// node_modules/@intlayer/core/dist/esm/transpiler/markdown/getMarkdownMetadata.mjs
a();
Eo();
var Te = (e) => {
  try {
    const t = e.split(/\r?\n/);
    const r = t.find((o) => o.trim() !== "");
    if (!r || r.trim() !== "---") return {};
    let n = -1;
    for (let o = 1; o < t.length; o++) if (t[o].trim() === "---") {
      n = o;
      break;
    }
    if (n === -1) return {};
    return _o(t.slice(1, n).join("\n")) ?? {};
  } catch {
    return {};
  }
};

// node_modules/@intlayer/core/dist/esm/transpiler/markdown/validateMarkdown.mjs
a();

// node_modules/@intlayer/core/dist/esm/transpiler/html/validateHTML.mjs
a();
var Xu = /* @__PURE__ */ new Set([
  "area",
  "base",
  "br",
  "col",
  "embed",
  "hr",
  "img",
  "input",
  "link",
  "meta",
  "source",
  "track",
  "wbr"
]);
var rE = /<(\/)?([a-zA-Z][a-zA-Z0-9.-]*)\s*((?:[^\n]|\n(?!\n))*?)(\/?)>/g;
var vt = (e) => {
  const t = [];
  const r = [];
  for (const n of e.matchAll(rE)) {
    const o = !!n[1];
    const s = n[2];
    const i = n[3];
    const l = !!n[4];
    if (i.trimStart().startsWith("://") || i.trimStart().startsWith(":")) continue;
    if (o) if (r.length === 0) t.push({
      type: "error",
      message: `Closing tag </${s}> has no matching opening tag`
    });
    else {
      const u = r[r.length - 1];
      if (u.tag.toLowerCase() !== s.toLowerCase()) t.push({
        type: "error",
        message: `Mismatched closing tag: expected </${u.tag}> but found </${s}>`
      });
      r.pop();
    }
    else {
      const u = Xu.has(s.toLowerCase());
      if (!l && !u) r.push({ tag: s });
    }
  }
  for (const n of r) t.push({
    type: "error",
    message: `Unclosed HTML tag: <${n.tag}>`
  });
  return {
    valid: t.filter((n) => n.type === "error").length === 0,
    issues: t
  };
};

// node_modules/@intlayer/core/dist/esm/transpiler/markdown/validateMarkdown.mjs
var nE = (e) => {
  const t = e.split("\n");
  const r = [];
  let n = false;
  let o = null;
  for (const s of t) {
    const i = s.match(/^[\s>]*(`{3,}|~{3,})/);
    if (!n) if (i) {
      n = true;
      o = i[1];
      r.push("");
    } else r.push(s.replace(/`[^`\n]+`/g, (l) => " ".repeat(l.length)));
    else {
      if (i && i[1][0] === o[0] && i[1].length >= o.length) {
        n = false;
        o = null;
      }
      r.push("");
    }
  }
  return r.join("\n");
};
var oE = (e) => {
  const t = [];
  const r = e.split("\n");
  let n = false;
  let o = null;
  let s = -1;
  for (let i = 0; i < r.length; i++) {
    const l = r[i].match(/^[\s>]*(`{3,}|~{3,})/);
    if (!n) {
      if (l) {
        n = true;
        o = l[1];
        s = i + 1;
      }
    } else if (l && l[1][0] === o[0] && l[1].length >= o.length) {
      n = false;
      o = null;
    }
  }
  if (n) t.push({
    type: "error",
    message: `Unclosed code block (opened at line ${s})`
  });
  return t;
};
var Lr = (e) => {
  const t = oE(e);
  const r = vt(nE(e)).issues;
  const n = [...t, ...r];
  return {
    valid: n.filter((o) => o.type === "error").length === 0,
    issues: n
  };
};

// node_modules/@intlayer/core/dist/esm/transpiler/markdown/markdown.mjs
a();
mr();

// node_modules/@intlayer/core/dist/esm/transpiler/html/getHTMLCustomComponents.mjs
a();
var sE = (e) => {
  const t = {};
  if (!e?.trim()) return t;
  [...e.matchAll(/([a-zA-Z0-9-:_@]+)(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^>\s]+))?/g)].forEach((r) => {
    const n = r[1];
    t[n] = "string";
  });
  return t;
};
var ue = (e) => {
  if (typeof e !== "string") throw new Error("content must be a string");
  const t = [...e.matchAll(/<(\/)?([a-zA-Z0-9.-]+)\s*([\s\S]*?)(\/?)>/g)];
  const r = {};
  t.forEach((n) => {
    const o = !!n[1];
    const s = n[2];
    const i = n[3];
    const l = !!n[4];
    if (/^[a-z][a-z0-9]*$/.test(s)) {
      r[s] = true;
      return;
    }
    if (!r[s]) r[s] = {};
    if (r[s] === true) return;
    if (o) return;
    const u = sE(i);
    const p = r[s];
    Object.assign(p, u);
    if (!l) p.children = "string";
  });
  return r;
};

// node_modules/@intlayer/core/dist/esm/transpiler/markdown/markdown.mjs
v();
var iE = async (e) => {
  if (typeof e === "string" || typeof e === "object") return e;
  if (typeof e === "function") return e();
  if (typeof e.then === "function") return await e;
};
var Or = (e, t) => {
  const r = async () => {
    const o = Pe(await iE(e), {
      dictionaryKey: "",
      keyPath: []
    });
    if (typeof o === "string") {
      {
        const { issues: s } = Lr(o);
        for (const i of s) if (i.type === "error") console.error(`[intlayer/markdown] ${i.message}`);
        else console.warn(`[intlayer/markdown] ${i.message}`);
      }
      return Te(o);
    }
  };
  const n = () => {
    if (t) return t;
    if (typeof e === "string") return ue(e);
    let o;
    if (typeof e === "function") o = e();
    else if (typeof e.then === "function") o = async () => ue(await e);
    if (typeof o === "string") return ue(o);
    try {
      return ue(JSON.stringify(e));
    } catch (s) {
      return [];
    }
  };
  return W(B, e, {
    metadata: r,
    tags: n()
  });
};

// node_modules/@intlayer/core/dist/esm/markdown/constants.mjs
a();
var S = {
  blockQuote: "0",
  breakLine: "1",
  breakThematic: "2",
  codeBlock: "3",
  codeFenced: "4",
  codeInline: "5",
  footnote: "6",
  footnoteReference: "7",
  gfmTask: "8",
  heading: "9",
  headingSetext: "10",
  htmlBlock: "11",
  htmlComment: "12",
  htmlSelfClosing: "13",
  customComponent: "34",
  image: "14",
  link: "15",
  linkAngleBraceStyleDetector: "16",
  linkBareUrlDetector: "17",
  newlineCoalescer: "19",
  orderedList: "20",
  paragraph: "21",
  ref: "22",
  refImage: "23",
  refLink: "24",
  table: "25",
  tableSeparator: "26",
  text: "27",
  textBolded: "28",
  textEmphasized: "29",
  textEscaped: "30",
  textMarked: "31",
  textStrikethroughed: "32",
  unorderedList: "33"
};
var C = {
  MAX: 0,
  HIGH: 1,
  MED: 2,
  LOW: 3,
  MIN: 4
};
var Cr = [
  "allowFullScreen",
  "allowTransparency",
  "autoComplete",
  "autoFocus",
  "autoPlay",
  "cellPadding",
  "cellSpacing",
  "charSet",
  "classId",
  "colSpan",
  "contentEditable",
  "contextMenu",
  "crossOrigin",
  "encType",
  "formAction",
  "formEncType",
  "formMethod",
  "formNoValidate",
  "formTarget",
  "frameBorder",
  "hrefLang",
  "inputMode",
  "keyParams",
  "keyType",
  "marginHeight",
  "marginWidth",
  "maxLength",
  "mediaGroup",
  "minLength",
  "noValidate",
  "radioGroup",
  "readOnly",
  "rowSpan",
  "spellCheck",
  "srcDoc",
  "srcLang",
  "srcSet",
  "tabIndex",
  "useMap"
].reduce((e, t) => {
  e[t.toLowerCase()] = t;
  return e;
}, {
  class: "className",
  for: "htmlFor"
});
var Dr = {
  amp: "&",
  apos: "'",
  gt: ">",
  lt: "<",
  nbsp: "\xA0",
  quot: "\u201C"
};
var Ao = [
  "style",
  "script",
  "pre"
];
var mo = [
  "src",
  "href",
  "data",
  "formAction",
  "srcDoc",
  "action"
];
var Io = /([-A-Z0-9_:]+)(?:\s*=\s*(?:(?:"((?:\\.|[^"])*)")|(?:'((?:\\.|[^'])*)')|(?:\{((?:\\.|{[^}]*?}|[^}])*)\})))?/gi;
var ho = /\n{2,}$/;
var Mr = /^(\s*>[\s\S]*?)(?=\n\n|$)/;
var No = /^ *> ?/gm;
var go = /^(?:\[!([^\]]*)\]\n)?([\s\S]*)/;
var To = /^ {2,}\n/;
var Ro = /^(?:([-*_])( *\1){2,}) *(?:\n *)+\n/;
var br = /^(?: {1,3})?(`{3,}|~{3,}) *(\S+)? *([^\n]*?)?\n([\s\S]*?)(?:\1\n?|$)/;
var Hr = /^(?: {4}[^\n]+\n*)+(?:\n *)+\n?/;
var yo = /^(`+)((?:\\`|(?!\1)`|[^`])+)\1/;
var So = /^(?:\n *)*\n/;
var Lo = /\r\n?/g;
var Oo = /^\[\^([^\]]+)](:(.*)((\n+ {4,}.*)|(\n(?!\[\^).+))*)/;
var Co = /^\[\^([^\]]+)]/;
var Do = /\f/g;
var Mo = /^---[ \t]*\n(.|\n)*?\n---[ \t]*\n/;
var bo = /^\s*?\[(x|\s)\]/;
var Pr = /^ *(#{1,6}) *([^\n]+?)(?: +#*)?(?:\n *)*(?:\n|$)/;
var Ur = /^ *(#{1,6}) +([^\n]+?)(?: +#*)?(?:\n *)*(?:\n|$)/;
var xr = /^([^\n]+)\n *(=|-)\2{2,} *\n/;
var kt = /^ *(?!<[a-zA-Z][^ >/]* ?\/>)<([a-zA-Z][^ >/]*) ?((?:[^>]*[^/])?)>\n?(\s*(?:<\1[^>]*?>[\s\S]*?<\/\1>|(?!<\1\b)[\s\S])*?)<\/\1>(?!<\/\1>)\n*/i;
var Ho = /&([a-z0-9]+|#[0-9]{1,6}|#x[0-9a-fA-F]{1,6});/gi;
var vr = /^<!--[\s\S]*?(?:-->)/;
var Po = /^(data|aria|x)-[a-z_][a-z\d_.-]*$/;
var wt = /^ *<([a-zA-Z][a-zA-Z0-9:]*)(?:\s+((?:<.*?>|[^>])*))?\/?>(?!<\/\1>)(\s*\n)?/i;
var Gt = /^ *<([A-Z][a-zA-Z0-9]*)(?:\s+((?:<.*?>|[^>])*))?>\n?(\s*(?:<\1[^>]*?>[\s\S]*?<\/\1>|(?!<\1\b)[\s\S])*?)<\/\1>(?!<\/\1>)\n*/;
var Uo = /^\{.*\}$/;
var xo = /^(https?:\/\/[^\s<]+[^<.,:;"')\]\s])/;
var vo = /^<([^ >]+[:@/][^ >]+)>/;
var ko = /-([a-z])?/gi;
var kr = /^(\|.*)\n(?: *(\|? *[-:]+ *\|[-| :]*)\n((?:.*\|.*\n)*))?\n?/;
var wo = /(^ *\||\| *$)/g;
var Go = /^ *:-+: *$/;
var $o = /^ *:-+ *$/;
var Bo = /^ *-+: *$/;
var Ko = /^[^\n]+(?: {2}\n|\n{2,})/;
var Fo = /^\[([^\]]*)\]:\s+<?([^\s>]+)>?\s*("([^"]*)")?/;
var Yo = /^!\[([^\]]*)\] ?\[([^\]]*)\]/;
var Wo = /^\[([^\]]*)\] ?\[([^\]]*)\]/;
var zo = /(\n|^[-*]\s|^#|^ {2,}|^-{2,}|^>\s)/;
var jo = /\t/g;
var $t = /^\n+/;
var wr = /^\n*([ \t]*)/;
var Vo = /(?:^|\n)( *)$/;
var Gr = "(?:\\d+\\.)";
var $r = "(?:[*+-])";
var Zo = /^\\([^0-9A-Za-z\s])/;
var qo = /\\([^0-9A-Za-z\s])/g;
var Xo = /^[\s\S](?:(?! {2}\n|[0-9]\.|http)[^=*_~\-\n:<`\\[!])*/;
var Jo = /^(:[a-zA-Z0-9-_]+:)/;
var Bt = (e) => `(?=[\\s\\S]+?\\1${e ? "\\1" : ""})`;
var Kt = "((?:\\[.*?\\][([].*?[)\\]]|<.*?>(?:.*?<.*?>)?|`.*?`|\\\\[^\\s]|[\\s\\S])+?)";
var Qo = new RegExp(`^([*_])\\1${Bt(1)}${Kt}\\1\\1(?!\\1)`);
var es = new RegExp(`^([*_])${Bt(0)}${Kt}\\1(?!\\1)`);
var ts = new RegExp(`^(==)${Bt(0)}${Kt}\\1`);
var rs = new RegExp(`^(~~)${Bt(0)}${Kt}\\1`);
var ns = (e) => {
  return "( *)(" + (e === 1 ? Gr : $r) + ") +";
};
var os = ns(1);
var ss = ns(2);
var is = (e) => {
  return new RegExp("^" + (e === 1 ? os : ss));
};
var as = is(1);
var ls = is(2);
var cs = (e) => {
  return new RegExp("^" + (e === 1 ? os : ss) + "[^\\n]*(?:\\n(?!\\1" + (e === 1 ? Gr : $r) + " )[^\\n]*)*(\\n|$)", "gm");
};
var us = cs(1);
var ds = cs(2);
var ps = (e) => {
  const t = e === 1 ? Gr : $r;
  return new RegExp("^( *)(" + t + ") [\\s\\S]+?(?:\\n{2,}(?! )(?!\\1" + t + " (?!" + t + " ))\\n*|\\s*\\n*$)");
};
var Br = ps(1);
var Kr = ps(2);

// node_modules/@intlayer/core/dist/esm/markdown/utils.mjs
a();
var Re = (e) => {
  let t = e.length;
  while (t > 0 && e[t - 1] <= " ") t--;
  return e.slice(0, t);
};
var Ft = (e, t) => {
  return e.startsWith(t);
};
var _s = (e) => {
  const t = e[0];
  if ((t === '"' || t === "'") && e.length >= 2 && e[e.length - 1] === t) return e.slice(1, -1);
  return e;
};
var re = (e) => e ? e.replace(qo, "$1") : e;
var Fr = (...e) => e.filter(Boolean).join(" ");
var Yt = (e, t, r) => {
  let n = e;
  const o = t.split(".");
  while (o.length) {
    n = n[o[0]];
    if (n === void 0) break;
    else o.shift();
  }
  return n ?? r;
};
var st = (e) => e.replace(/[ÀÁÂÃÄÅàáâãäåæÆ]/g, "a").replace(/[çÇ]/g, "c").replace(/[ðÐ]/g, "d").replace(/[ÈÉÊËéèêë]/g, "e").replace(/[ÏïÎîÍíÌì]/g, "i").replace(/[Ññ]/g, "n").replace(/[øØœŒÕõÔôÓóÒò]/g, "o").replace(/[ÜüÛûÚúÙù]/g, "u").replace(/[ŸÿÝý]/g, "y").replace(/[^a-z0-9- ]/gi, "").replace(/ /gi, "-").toLowerCase();
var aE = /(javascript|vbscript|data(?!:image)):/i;
var Yr = (e) => {
  try {
    const t = decodeURIComponent(e).replace(/[^A-Za-z0-9/:]/g, "");
    if (aE.test(t)) {
      console.warn("Input contains an unsafe JavaScript/VBScript/data expression, it will not be rendered.", t);
      return null;
    }
  } catch (t) {
    console.warn("Input could not be decoded due to malformed syntax or characters, it will not be rendered.", e);
    return null;
  }
  return e;
};
var Es = (e) => {
  const t = performance.now();
  const r = e.replace(Lo, "\n").replace(Do, "").replace(jo, "    ");
  const n = performance.now() - t;
  if (n > 20) console.log(`normalizeWhitespace: ${n.toFixed(3)}ms, source length: ${e.length}`);
  return r;
};
var Wr = (e, t) => {
  const r = performance.now();
  if (!t) return e;
  const n = e.split("\n");
  let o = false;
  let s = null;
  const i = (_) => _.match(/^\s*(`{3,}|~{3,})/);
  const l = (_) => {
    const A = i(_);
    if (!A) return;
    const h = A[1];
    if (!o) {
      o = true;
      s = h;
    } else if (s && _.includes(s)) {
      o = false;
      s = null;
    }
  };
  const u = n.map((_) => {
    if (i(_)) {
      const A = _.startsWith(t) ? _.slice(t.length) : _;
      l(_);
      return A;
    }
    if (o) return _;
    return _.startsWith(t) ? _.slice(t.length) : _;
  }).join("\n");
  const p = performance.now() - r;
  if (p > 20) console.log(`trimLeadingWhitespaceOutsideFences: ${p.toFixed(3)}ms, text length: ${e.length}, lines count: ${n.length}`);
  return u;
};
var As = (e) => {
  if (e.indexOf("-") !== -1 && e.match(Po) === null) e = e.replace(ko, (t, r) => {
    return r.toUpperCase();
  });
  return e;
};
var Ju = (e) => {
  const t = performance.now();
  const r = [];
  let n = "";
  let o = false;
  let s = false;
  let i = "";
  if (!e) return r;
  for (let p = 0; p < e.length; p++) {
    const _ = e[p];
    if ((_ === '"' || _ === "'") && !o) {
      if (!s) {
        s = true;
        i = _;
      } else if (_ === i) {
        s = false;
        i = "";
      }
    }
    if (_ === "(" && n.endsWith("url")) o = true;
    else if (_ === ")" && o) o = false;
    if (_ === ";" && !s && !o) {
      const A = n.trim();
      if (A) {
        const h = A.indexOf(":");
        if (h > 0) {
          const c = A.slice(0, h).trim();
          const f = A.slice(h + 1).trim();
          r.push([c, f]);
        }
      }
      n = "";
    } else n += _;
  }
  const l = n.trim();
  if (l) {
    const p = l.indexOf(":");
    if (p > 0) {
      const _ = l.slice(0, p).trim();
      const A = l.slice(p + 1).trim();
      r.push([_, A]);
    }
  }
  const u = performance.now() - t;
  if (u > 20) console.log(`parseStyleAttribute: ${u.toFixed(3)}ms, styleString length: ${e.length}, styles count: ${r.length}`);
  return r;
};
var ms = (e, t, r, n) => {
  if (t === "style") return Ju(r).reduce((o, [s, i]) => {
    const l = s.replace(/(-[a-z])/g, (u) => u[1].toUpperCase());
    o[l] = n(i, e, s);
    return o;
  }, {});
  else if (mo.indexOf(t) !== -1) return n(re(r), e, t);
  else if (r.match(Uo)) r = re(r.slice(1, r.length - 1));
  if (r === "true") return true;
  else if (r === "false") return false;
  return r;
};
var Qu = (e) => {
  if (Bo.test(e)) return "right";
  else if (Go.test(e)) return "center";
  else if ($o.test(e)) return "left";
  return "left";
};
var Is = (e) => {
  return e.replace(wo, "").split("|").map(Qu);
};
var zr = (e, t, r, n) => {
  const o = performance.now();
  const s = r.inTable;
  r.inTable = true;
  const i = [[]];
  let l = "";
  const u = () => {
    if (!l) return;
    const _ = i[i.length - 1];
    _.push.apply(_, t(l, r));
    l = "";
  };
  e.trim().split(/(`[^`]*`|\\\||\|)/).filter(Boolean).forEach((_, A, h) => {
    if (_.trim() === "|") {
      u();
      if (n) {
        if (A !== 0 && A !== h.length - 1) i.push([]);
        return;
      }
    }
    l += _;
  });
  u();
  r.inTable = s;
  const p = performance.now() - o;
  if (p > 20) console.log(`parseTableRow: ${p.toFixed(3)}ms, source length: ${e.length}, cells count: ${i.length}`);
  return i;
};
var hs = (e, t, r) => {
  const n = performance.now();
  const o = e.trim().split("\n");
  const s = o.map((l) => zr(l, t, r, true));
  const i = performance.now() - n;
  if (i > 20) console.log(`parseTableCells: ${i.toFixed(3)}ms, source length: ${e.length}, rows count: ${o.length}`);
  return s;
};
var Ns = (e, t, r) => {
  if (Array.isArray(r)) {
    for (let n = 0; n < r.length; n++) if (Ft(e, r[n])) return true;
    return false;
  }
  return r(e, t);
};
var we = (e) => {
  e.inline = 1;
  return e;
};
var ye = (e) => we((t, r) => {
  if (r.inline) return e.exec(t);
  else return null;
});
var de = (e) => we((t, r) => {
  if (r.inline || r.simple) return e.exec(t);
  else return null;
});
var le = (e) => (t, r) => {
  if (r.inline || r.simple) return null;
  else return e.exec(t);
};
var Se = (e) => we((t, r) => {
  if (typeof e === "function") return e(t, r);
  return e.exec(t);
});
var Le = (e, t, r) => {
  const n = performance.now();
  const o = r.inline ?? false;
  const s = r.simple ?? false;
  r.inline = true;
  r.simple = true;
  const i = e(t, r);
  r.inline = o;
  r.simple = s;
  const l = performance.now() - n;
  if (l > 20) console.log(`parseInline: ${l.toFixed(3)}ms, children length: ${t.length}, result count: ${i.length}`);
  return i;
};
var jr = (e, t, r) => {
  const n = performance.now();
  const o = r.inline ?? false;
  const s = r.simple ?? false;
  r.inline = false;
  r.simple = true;
  const i = e(t, r);
  r.inline = o;
  r.simple = s;
  const l = performance.now() - n;
  if (l > 20) console.log(`parseSimpleInline: ${l.toFixed(3)}ms, children length: ${t.length}, result count: ${i.length}`);
  return i;
};
var Wt = (e, t, r = {}) => {
  const n = performance.now();
  const o = r.inline || false;
  r.inline = false;
  const s = Re(t);
  const i = e(/\n\n$/.test(s) === false ? s.endsWith("\n") ? `${s}
` : `${s}

` : s, r);
  r.inline = o;
  const l = performance.now() - n;
  if (l > 20) console.log(`parseBlock: ${l.toFixed(3)}ms, children length: ${t.length}, result count: ${i.length}`);
  return i;
};
var zt = (e, t, r) => {
  return { children: Le(t, e[2], r) };
};
var it = () => ({});
var jt = () => null;
var Vr = (e, t) => {
  for (let r = 0; r < e.length; r++) if (e[r].test(t)) return true;
  return false;
};

// node_modules/@intlayer/core/dist/esm/markdown/parser.mjs
a();
var gs = (e) => {
  const t = performance.now();
  const r = Object.keys(e);
  r.forEach((s) => {
    const i = e[s]._order;
    if (typeof i !== "number" || !Number.isFinite(i)) console.warn(`intlayer: Invalid order for rule \`${s}\`: ${i}`);
  });
  r.sort((s, i) => {
    return e[s]._order - e[i]._order || (s < i ? -1 : 1);
  });
  const n = (s, i = {}) => {
    const l = performance.now();
    const u = [];
    i.prevCapture = i.prevCapture || "";
    if (s.trim()) while (s) {
      let _ = 0;
      while (_ < r.length) {
        const A = r[_];
        const h = e[A];
        if (h._qualify && !Ns(s, i, h._qualify)) {
          _++;
          continue;
        }
        const c = performance.now();
        const f = h._match(s, i);
        const E = performance.now() - c;
        if (E > 1) console.log(`${A}._match: ${E.toFixed(3)}ms, source length: ${s.length}`);
        if (f?.[0]) {
          s = s.substring(f[0].length);
          const N = performance.now();
          const y = h._parse(f, n, i);
          const R = performance.now() - N;
          if (R > 1) console.log(`${A}._parse: ${R.toFixed(3)}ms, capture length: ${f[0].length}`);
          i.prevCapture = (i.prevCapture || "") + f[0];
          if (!y.type) y.type = A;
          u.push(y);
          break;
        }
        _++;
      }
    }
    const p = performance.now() - l;
    if (p > 1) console.log(`nestedParse: ${p.toFixed(3)}ms, source length: ${s.length}, result count: ${u.length}`);
    return u;
  };
  const o = performance.now() - t;
  if (o > 20) console.log(`parserFor: ${o.toFixed(3)}ms, rules count: ${r.length}`);
  return (s, i) => n(Es(s), i);
};

// node_modules/@intlayer/core/dist/esm/markdown/renderer.mjs
a();
var Zr = (e) => (t, r = {}) => {
  const n = performance.now();
  const o = (l, u = {}) => Zr(e)(l, u);
  if (Array.isArray(t)) {
    const l = r.key;
    const u = [];
    let p = false;
    let _ = 0;
    for (let h = 0; h < t.length; h++) {
      const c = o(t[h], {
        ...r,
        key: _
      });
      const f = typeof c === "string";
      if (f && p) u[u.length - 1] = u[u.length - 1] + c;
      else if (c !== null) {
        u.push(c);
        _++;
      }
      p = f;
    }
    r.key = l;
    const A = performance.now() - n;
    if (A > 20) console.log(`renderFor (array): ${A.toFixed(3)}ms, ast length: ${t.length}`);
    return u;
  }
  const s = e(t, o, r);
  const i = performance.now() - n;
  if (i > 20) console.log(`renderFor (single): ${i.toFixed(3)}ms, ast type: ${t.type}`);
  return s;
};
var Ts = (e, t) => (r, n, o) => {
  const s = performance.now();
  const i = e[r.type]?._render;
  const l = t ? t(() => i?.(r, n, o), r, n, o) : i?.(r, n, o);
  const u = performance.now() - s;
  if (u > 20) console.log(`createRenderer: ${u.toFixed(3)}ms, ast type: ${r.type}, hasUserRender: ${!!t}`);
  return l;
};

// node_modules/@intlayer/core/dist/esm/markdown/compiler.mjs
a();
var uE = /^!\[(.*?)\]\( *((?:\([^)]*\)|[^() ])*) *"?([^)"]*)?"?\)/;
var dE = new RegExp(`^\\[((?:\\[[^\\[\\]]*(?:\\[[^\\[\\]]*\\][^\\[\\]]*)*\\]|[^\\[\\]])*)\\]\\(\\s*<?((?:\\([^)]*\\)|[^\\s\\\\]|\\\\.)*?)>?(?:\\s+['"]([\\s\\S]*?)['"])?\\s*\\)`);
var pE = (e, t) => {
  if (typeof e !== "string") return e;
  let r = Yt(t, e);
  if (!r && typeof e === "string") {
    const n = e.toLowerCase();
    const o = Object.keys(t).find((s) => s.toLowerCase() === n);
    if (o) r = Yt(t, o);
  }
  if (!r) return e;
  return r;
};
var fE = (e, t) => {
  const { runtime: r, components: n = {} } = e;
  const o = t.tagfilter ? [
    "title",
    "textarea",
    "style",
    "xmp",
    "iframe",
    "noembed",
    "noframes",
    "script",
    "plaintext"
  ] : [];
  return (s, i, ...l) => {
    if (typeof s === "string" && o.includes(s.toLowerCase())) return null;
    const u = typeof s === "string";
    const p = Fr(i?.className, i?.class);
    const _ = {};
    let A = false;
    if (i) for (const f in i) {
      const E = i[f];
      if (E === void 0 || E === null) continue;
      if (f === "className" || f === "class") {
        if (!A) {
          if (p) _.className = p;
          A = true;
        }
      } else _[f] = E;
    }
    if (!A && p) _.className = p;
    let h = _;
    if (r.normalizeProps && u) h = r.normalizeProps(s, _);
    const c = pE(s, n);
    return r.createElement(c, h, ...l.length === 1 ? [l[0]] : l);
  };
};
var _E = (e, t, r, n, o, s, i, l) => {
  const u = (c) => {
    return t.slugify ? t.slugify(c, st) : st(c);
  };
  const p = t.sanitizer ?? Yr;
  const _ = t.namedCodesToUnicode ? {
    ...Dr,
    ...t.namedCodesToUnicode
  } : Dr;
  const A = (c) => {
    const f = c === 1;
    const E = f ? Br : Kr;
    const N = f ? us : ds;
    const y = f ? as : ls;
    return {
      _qualify: (R) => y.test(R),
      _match: we((R, O) => {
        const m = Vo.exec(O.prevCapture ?? "");
        const g = O.list ?? (!O.inline && !O.simple);
        if (m && g) {
          const L = (m[1] || "") + R;
          return E.exec(L);
        }
        return null;
      }),
      _order: C.HIGH,
      _parse(R, O, m) {
        const g = R[2];
        const L = f ? +g.slice(0, -1) : void 0;
        const D = R[0].replace(ho, "\n").match(N);
        if (!D) return {
          items: [],
          ordered: f,
          start: L
        };
        let b = false;
        return {
          items: D.map((w, Ie) => {
            const bi = y.exec(w);
            const rp = bi ? bi[0].length : 0;
            const np = new RegExp(`^ {1,${rp}}`, "gm");
            const yn = w.replace(np, "").replace(y, "");
            const op = Ie === D.length - 1;
            const Hi = yn.indexOf("\n\n") !== -1 || op && b;
            b = Hi;
            const sp = m.inline;
            const ip = m.list;
            m.list = true;
            let Sn;
            if (Hi) {
              m.inline = false;
              Sn = `${Re(yn)}

`;
            } else {
              m.inline = true;
              Sn = Re(yn);
            }
            const ap = O(Sn, m);
            m.inline = sp;
            m.list = ip;
            return ap;
          }),
          ordered: f,
          start: L
        };
      },
      _render(R, O, m = {}) {
        const g = R.ordered ? "ol" : "ul";
        const L = { key: m.key };
        if (R.ordered && R.start != null) L.start = R.start;
        return e(g, L, ...R.items.map((D, b) => e("li", { key: b }, O(D, m))));
      }
    };
  };
  const h = (c, f) => {
    if (f.inline || f.simple || f.inHTML && c.indexOf("\n\n") === -1 && f.prevCapture?.indexOf("\n\n") === -1) return null;
    let E = 0;
    while (true) {
      const R = c.indexOf("\n", E);
      const O = c.slice(E, R === -1 ? void 0 : R + 1);
      if (Vr(l, O)) break;
      if (R === -1 || !O.trim()) break;
      E = R + 1;
    }
    const N = c.slice(0, E);
    if (N === "") return null;
    const y = Re(N);
    if (y === "") return null;
    return [
      N,
      void 0,
      y
    ];
  };
  return {
    [S.blockQuote]: {
      _qualify: [">"],
      _match: le(Mr),
      _order: C.HIGH,
      _parse(c, f, E) {
        const N = c[0].replace(No, "").match(go);
        const y = N?.[1];
        const R = N?.[2] ?? "";
        return {
          alert: y,
          children: R.indexOf("\n") !== -1 ? Wt(f, R, E) : Le(f, R, E)
        };
      },
      _render(c, f, E = {}) {
        const N = { key: E.key };
        if (c.alert) {
          N.className = `markdown-alert-${u(c.alert.toLowerCase())}`;
          c.children.unshift({
            attrs: {},
            children: [{
              type: S.text,
              text: c.alert
            }],
            noInnerParse: true,
            type: S.htmlBlock,
            tag: "header"
          });
        }
        return e("blockquote", N, f(c.children, E));
      }
    },
    [S.breakLine]: {
      _qualify: ["  "],
      _match: Se(To),
      _order: C.HIGH,
      _parse: it,
      _render(c, f, E = {}) {
        return e("br", { key: E.key });
      }
    },
    [S.breakThematic]: {
      _qualify: [
        "--",
        "__",
        "**",
        "- ",
        "* ",
        "_ "
      ],
      _match: le(Ro),
      _order: C.HIGH,
      _parse: it,
      _render(c, f, E = {}) {
        return e("hr", { key: E.key });
      }
    },
    [S.codeBlock]: {
      _qualify: ["    "],
      _match: le(Hr),
      _order: C.MAX,
      _parse(c) {
        return {
          type: S.codeBlock,
          lang: void 0,
          text: re(Re(c[0].replace(/^ {4}/gm, "")))
        };
      },
      _render(c, f, E = {}) {
        const N = { ...c.attrs ?? {} };
        const y = c.lang ? `lang-${c.lang}` : "lang-plaintext";
        N.className = N.className ? `${N.className} ${y}` : y;
        if (c.lang && !N.lang) N.lang = c.lang;
        return e("pre", { key: E.key }, e("code", N, c.text));
      }
    },
    [S.codeFenced]: {
      _qualify: ["```", "~~~"],
      _match: le(br),
      _order: C.MAX,
      _parse(c) {
        return {
          attrs: s("code", c[3] ?? ""),
          lang: c[2] || void 0,
          text: c[4],
          type: S.codeBlock
        };
      }
    },
    [S.codeInline]: {
      _qualify: ["`"],
      _match: de(yo),
      _order: C.LOW,
      _parse(c) {
        return { text: re(c[2]) };
      },
      _render(c, f, E = {}) {
        return e("code", { key: E.key }, c.text);
      }
    },
    [S.footnote]: {
      _qualify: ["[^"],
      _match: le(Oo),
      _order: C.MAX,
      _parse(c) {
        n.push({
          footnote: c[2],
          identifier: c[1]
        });
        return {};
      },
      _render: jt
    },
    [S.footnoteReference]: {
      _qualify: ["[^"],
      _match: ye(Co),
      _order: C.HIGH,
      _parse(c) {
        return {
          target: `#${u(c[1])}`,
          text: c[1]
        };
      },
      _render(c, f, E = {}) {
        return e("a", {
          key: E.key,
          href: p(c.target, "a", "href") ?? void 0
        }, e("sup", { key: E.key }, c.text));
      }
    },
    [S.gfmTask]: {
      _qualify: ["[ ]", "[x]"],
      _match: ye(bo),
      _order: C.HIGH,
      _parse(c) {
        return { completed: c[1].toLowerCase() === "x" };
      },
      _render(c, f, E = {}) {
        return e("input", {
          checked: c.completed,
          key: E.key,
          readOnly: true,
          type: "checkbox"
        });
      }
    },
    [S.heading]: {
      _qualify: ["#"],
      _match: le(r.enforceAtxHeadings ? Ur : Pr),
      _order: C.HIGH,
      _parse(c, f, E) {
        return {
          children: Le(f, c[2], E),
          id: u(c[2]),
          level: c[1].length
        };
      },
      _render(c, f, E = {}) {
        return e(`h${c.level}`, {
          id: c.id,
          key: E.key
        }, f(c.children, E));
      }
    },
    [S.headingSetext]: {
      _qualify: (c) => {
        const f = c.indexOf("\n");
        return f > 0 && f < c.length - 1 && (c[f + 1] === "=" || c[f + 1] === "-");
      },
      _match: le(xr),
      _order: C.MAX,
      _parse(c, f, E) {
        return {
          children: Le(f, c[1], E),
          level: c[2] === "=" ? 1 : 2,
          type: S.heading
        };
      }
    },
    [S.htmlBlock]: {
      _qualify: (c) => {
        if (r.disableParsingRawHTML) return false;
        const f = c.match(/^ *<([a-z][a-z0-9:-]*)\b/i);
        if (!f) return false;
        const E = f[1];
        return c.toLowerCase().indexOf(`</${E.toLowerCase()}>`) !== -1;
      },
      _match: Se(kt),
      _order: C.HIGH,
      _parse(c, f, E) {
        const N = c[3].match(wr)?.[1] ?? "";
        const y = Wr(c[3], N);
        const R = i(y) ? Wt : Le;
        const O = c[1].trim();
        const m = Ao.indexOf(O.toLowerCase()) !== -1;
        const g = m ? O.toLowerCase() : O;
        const L = {
          attrs: s(g, c[2] ?? ""),
          noInnerParse: m,
          tag: g
        };
        E.inAnchor = E.inAnchor || O.toLowerCase() === "a";
        if (m) L.text = c[3];
        else {
          const D = E.inHTML;
          E.inHTML = true;
          L.children = R(f, y, E);
          E.inHTML = D;
        }
        E.inAnchor = false;
        return L;
      },
      _render(c, f, E = {}) {
        return e(c.tag, {
          key: E.key,
          ...c.attrs ?? {}
        }, c.text ?? (c.children ? f(c.children, E) : ""));
      }
    },
    [S.htmlComment]: {
      _qualify: ["<!"],
      _match: Se(vr),
      _order: C.HIGH,
      _parse: it,
      _render: jt
    },
    [S.htmlSelfClosing]: {
      _qualify: (c) => {
        if (r.disableParsingRawHTML) return false;
        return /^ *<([a-zA-Z][a-zA-Z0-9:]*)[\s>/]/.test(c);
      },
      _match: Se(wt),
      _order: C.HIGH,
      _parse(c) {
        const f = c[1].trim();
        return {
          attrs: s(f, c[2] || ""),
          tag: f
        };
      },
      _render(c, f, E = {}) {
        return e(c.tag, {
          key: E.key,
          ...c.attrs ?? {}
        });
      }
    },
    [S.customComponent]: {
      _qualify: (c) => /^ *<([A-Z][a-zA-Z0-9]*)/.test(c),
      _match: Se(Gt),
      _order: C.MAX,
      _parse(c, f, E) {
        const N = c[3].match(wr)?.[1] ?? "";
        const y = Wr(c[3], N);
        const R = i(y) ? Wt : Le;
        const O = c[1].trim();
        const m = {
          attrs: s(O, c[2] ?? ""),
          noInnerParse: false,
          tag: O
        };
        const g = E.inHTML;
        E.inHTML = true;
        m.children = R(f, y, E);
        E.inHTML = g;
        return m;
      },
      _render(c, f, E = {}) {
        return e(c.tag, {
          key: E.key,
          ...c.attrs ?? {}
        }, c.text ?? (c.children ? f(c.children, E) : ""));
      }
    },
    [S.paragraph]: {
      _match: h,
      _order: C.LOW,
      _parse: zt,
      _render(c, f, E = {}) {
        return e("p", { key: E.key }, f(c.children, E));
      }
    },
    [S.image]: {
      _qualify: ["!["],
      _match: de(uE),
      _order: C.HIGH,
      _parse(c) {
        return {
          alt: re(c[1]),
          target: re(c[2]),
          title: re(c[3])
        };
      },
      _render(c, f, E = {}) {
        return e("img", {
          key: E.key,
          alt: c.alt ?? void 0,
          title: c.title ?? void 0,
          src: p(c.target, "img", "src") ?? void 0
        });
      }
    },
    [S.link]: {
      _qualify: ["["],
      _match: ye(dE),
      _order: C.LOW,
      _parse(c, f, E) {
        return {
          children: jr(f, c[1], E),
          target: re(c[2]),
          title: re(c[3])
        };
      },
      _render(c, f, E = {}) {
        const N = p(c.target, "a", "href");
        return e("a", {
          key: E.key,
          href: N ?? void 0,
          title: c.title ?? void 0
        }, f(c.children, E));
      }
    },
    [S.linkAngleBraceStyleDetector]: {
      _qualify: ["<"],
      _match: ye(vo),
      _order: C.MAX,
      _parse(c) {
        let f = c[1];
        let E = false;
        if (f.indexOf("@") !== -1 && f.indexOf("//") === -1) {
          E = true;
          f = f.replace("mailto:", "");
        }
        return {
          children: [{
            text: f,
            type: S.text
          }],
          target: E ? `mailto:${f}` : f,
          type: S.link
        };
      }
    },
    [S.linkBareUrlDetector]: {
      _qualify: (c, f) => !!(f.inline && !f.inAnchor && !r.disableAutoLink && (Ft(c, "http://") || Ft(c, "https://"))),
      _match: ye(xo),
      _order: C.MAX,
      _parse(c) {
        return {
          children: [{
            text: c[1],
            type: S.text
          }],
          target: c[1],
          type: S.link
        };
      }
    },
    [S.newlineCoalescer]: {
      _match: le(So),
      _order: C.LOW,
      _parse: it,
      _render() {
        return "\n";
      }
    },
    [S.orderedList]: A(1),
    [S.unorderedList]: A(2),
    [S.ref]: {
      _qualify: ["["],
      _match: Se(Fo),
      _order: C.MAX,
      _parse(c) {
        o[c[1]] = {
          target: c[2],
          title: c[4]
        };
        return {};
      },
      _render: jt
    },
    [S.refImage]: {
      _qualify: ["!["],
      _match: de(Yo),
      _order: C.MAX,
      _parse(c) {
        return {
          alt: c[1] ? re(c[1]) : void 0,
          ref: c[2]
        };
      },
      _render(c, f, E = {}) {
        const N = o[c.ref];
        if (!N) return null;
        return e("img", {
          key: E.key,
          alt: c.alt,
          src: p(N.target, "img", "src") ?? void 0,
          title: N.title
        });
      }
    },
    [S.refLink]: {
      _qualify: (c) => c[0] === "[" && c.indexOf("](") === -1,
      _match: ye(Wo),
      _order: C.MAX,
      _parse(c, f, E) {
        return {
          children: jr(f, c[1], E),
          fallbackChildren: c[0],
          ref: c[2]
        };
      },
      _render(c, f, E = {}) {
        const N = o[c.ref];
        if (!N) return e("span", { key: E.key }, c.fallbackChildren);
        return e("a", {
          key: E.key,
          href: p(N.target, "a", "href") ?? void 0,
          title: N.title
        }, f(c.children, E));
      }
    },
    [S.table]: {
      _qualify: ["|"],
      _match: le(kr),
      _order: C.HIGH,
      _parse(c, f, E) {
        E.inline = true;
        const N = c[2] ? Is(c[2]) : [];
        const y = c[3] ? hs(c[3], f, E) : [];
        const R = zr(c[1], f, E, !!y.length);
        E.inline = false;
        return y.length ? {
          align: N,
          cells: y,
          header: R,
          type: S.table
        } : {
          children: R.flat(),
          type: S.paragraph
        };
      },
      _render(c, f, E = {}) {
        const N = c;
        const y = (R) => N.align[R] && N.align[R] !== "left" ? { textAlign: N.align[R] } : {};
        return e("table", { key: E.key }, e("thead", null, e("tr", null, ...N.header.map((R, O) => e("th", {
          key: O,
          style: y(O)
        }, f(R, E))))), e("tbody", null, ...N.cells.map((R, O) => e("tr", { key: O }, ...R.map((m, g) => e("td", {
          key: g,
          style: y(g)
        }, f(m, E)))))));
      }
    },
    [S.tableSeparator]: {
      _match: (c, f) => f.inTable && c[0] === "|" ? /^\|/.exec(c) : null,
      _order: C.HIGH,
      _parse() {
        return { type: S.tableSeparator };
      },
      _render() {
        return " | ";
      }
    },
    [S.text]: {
      _match: we((c, f) => {
        const E = Jo.exec(c);
        if (E) return E;
        return Xo.exec(c) || /^[\s\S]/.exec(c);
      }),
      _order: C.MIN,
      _parse(c) {
        const f = c[0];
        return { text: f.indexOf("&") === -1 ? f : f.replace(Ho, (E, N) => {
          if (N.startsWith("#x")) return String.fromCharCode(parseInt(N.slice(2), 16));
          if (N.startsWith("#")) return String.fromCharCode(parseInt(N.slice(1), 10));
          return _[N] || E;
        }) };
      },
      _render(c) {
        return c.text;
      }
    },
    [S.textBolded]: {
      _qualify: ["**", "__"],
      _match: de(Qo),
      _order: C.MED,
      _parse(c, f, E) {
        return { children: f(c[2], E) };
      },
      _render(c, f, E = {}) {
        return e("strong", { key: E.key }, f(c.children, E));
      }
    },
    [S.textEmphasized]: {
      _qualify: ["*", "_"],
      _match: de(es),
      _order: C.LOW,
      _parse(c, f, E) {
        return { children: f(c[2], E) };
      },
      _render(c, f, E = {}) {
        return e("em", { key: E.key }, f(c.children, E));
      }
    },
    [S.textEscaped]: {
      _qualify: ["\\"],
      _match: de(Zo),
      _order: C.HIGH,
      _parse(c) {
        return {
          text: c[1],
          type: S.text
        };
      }
    },
    [S.textMarked]: {
      _qualify: ["=="],
      _match: de(ts),
      _order: C.LOW,
      _parse: zt,
      _render(c, f, E = {}) {
        return e("mark", { key: E.key }, f(c.children, E));
      }
    },
    [S.textStrikethroughed]: {
      _qualify: ["~~"],
      _match: de(rs),
      _order: C.LOW,
      _parse: zt,
      _render(c, f, E = {}) {
        return e("del", { key: E.key }, f(c.children, E));
      }
    }
  };
};
var ed = (e = "", t, r = {}) => {
  const n = t.components ?? {};
  const o = (y) => {
    return t.slugify ? t.slugify(y, st) : st(y);
  };
  const s = fE(t, r);
  const i = [];
  const l = {};
  const u = (y, R) => {
    if (!R || !R.trim()) return null;
    const O = R.match(Io);
    if (!O) return null;
    return O.reduce((m, g) => {
      const L = g.indexOf("=");
      if (L !== -1) {
        const D = As(g.slice(0, L)).trim();
        const b = _s(g.slice(L + 1).trim());
        const w = Cr[D] ?? D;
        if (w === "ref") return m;
        m[w] = ms(y, D, b, t.sanitizer ?? Yr);
        if (typeof m[w] === "string" && (kt.test(m[w]) || wt.test(m[w]))) m[w] = E(m[w].trim());
      } else if (g !== "style") m[Cr[g] ?? g] = true;
      return m;
    }, {});
  };
  const p = [
    Mr,
    br,
    Hr,
    r.enforceAtxHeadings ? Ur : Pr,
    xr,
    kr,
    Br,
    Kr,
    Gt
  ];
  const _ = (y) => {
    const R = y.replace($t, "");
    const O = R.length > 2048 ? R.slice(0, 2048) : R;
    return Vr(r.disableParsingRawHTML ? p : [
      ...p,
      Ko,
      kt,
      vr,
      wt,
      Gt
    ], O);
  };
  const A = _E(s, t, r, i, l, u, _, p);
  const h = r.disableParsingRawHTML ? Object.keys(A).reduce((y, R) => {
    if (R !== S.htmlBlock && R !== S.htmlSelfClosing) y[R] = A[R];
    return y;
  }, {}) : A;
  const c = gs(h);
  const f = Zr(Ts(h, r.renderRule));
  const E = (y) => {
    const R = r.preserveFrontmatter ? y : y.replace(Mo, "");
    const O = r.forceInline || !r.forceBlock && zo.test(R.replace($t, "")) === false;
    const m = f(c(O ? R : `${Re(R).replace($t, "")}

`, { inline: O }), { inline: O });
    while (typeof m[m.length - 1] === "string" && !m[m.length - 1].trim()) m.pop();
    if (r.wrapper === null) return m;
    const g = r.wrapper ?? (O ? "span" : "div");
    if (m.length > 1 || r.forceWrapper) return s(g, { key: "outer" }, m);
    if (m.length === 1) {
      const L = m[0];
      if (typeof L === "string") {
        const D = { key: "outer" };
        if (!O && n) {
          const b = Yt(n, "p.props", {}) ?? {};
          const w = Fr(D.className, b.className);
          const Ie = {
            ...D,
            ...b
          };
          if (w) Ie.className = w;
          return s("span", Ie, L);
        }
        return s("span", D, L);
      }
      return L;
    }
    return s(g, { key: "outer" }, null);
  };
  if (typeof e !== "string") {
    console.error("intlayer: the first argument must be a string. Received", typeof e);
    throw new Error("intlayer: the first argument must be a string");
  }
  const N = E(e);
  return i.length ? s("div", null, N, s("footer", { key: "footer" }, ...i.map((y) => s("div", {
    id: o(y.identifier),
    key: y.identifier
  }, y.identifier, f(c(y.footnote, { inline: true }), { inline: true }))))) : N;
};
var Rs = (e, t, r = {}) => {
  const { components: n, namedCodesToUnicode: o, sanitizer: s, slugify: i, ...l } = r;
  return ed(e, {
    runtime: t,
    components: n,
    namedCodesToUnicode: o,
    sanitizer: s,
    slugify: i
  }, l);
};

// node_modules/@intlayer/core/dist/esm/transpiler/index.mjs
a();

// node_modules/@intlayer/core/dist/esm/transpiler/condition/condition.mjs
a();
v();
var ys = (e) => W($, e);

// node_modules/@intlayer/core/dist/esm/transpiler/enumeration/enumeration.mjs
a();
v();
var Ss = (e) => W(k, e);

// node_modules/@intlayer/core/dist/esm/transpiler/gender/gender.mjs
a();
v();
var Ls = (e) => W(he, e);

// node_modules/@intlayer/core/dist/esm/transpiler/html/html.mjs
a();
v();
var Os = (e, t) => {
  const r = () => {
    if (t) return t;
    if (typeof e === "string") {
      const { issues: o } = vt(e);
      for (const s of o) if (s.type === "error") console.error(`[intlayer/html] ${s.message}`);
      else console.warn(`[intlayer/html] ${s.message}`);
      return ue(e);
    }
    let n;
    if (typeof e === "function") n = e();
    else if (typeof e.then === "function") n = async () => ue(await e);
    if (typeof n === "string") return ue(n);
    try {
      return ue(JSON.stringify(e));
    } catch (o) {
      return [];
    }
  };
  return W(F, e, { tags: r() });
};

// node_modules/@intlayer/core/dist/esm/transpiler/html/htmlTags.mjs
a();

// node_modules/@intlayer/core/dist/esm/transpiler/insertion/getInsertionValues.mjs
a();
var at = (e) => {
  const t = [...e.matchAll(/{{\s*(.*?)\s*}}/g)];
  if (t.length === 0) return [];
  return [...new Set(t.map((r) => r[1].trim()))].filter(Boolean);
};

// node_modules/@intlayer/core/dist/esm/transpiler/insertion/insertion.mjs
a();
v();
var Cs = (e) => {
  const t = () => {
    if (typeof e === "string") return at(e);
    let r;
    if (typeof e === "function") r = e();
    else if (typeof e.then === "function") r = async () => at(await e);
    if (typeof r === "string") return at(r);
    try {
      return at(JSON.stringify(e));
    } catch (n) {
      return [];
    }
  };
  return W(x, e, { fields: t() });
};

// node_modules/@intlayer/core/dist/esm/transpiler/nesting/nesting.mjs
a();
v();
var Ds = (e, t) => W(ie, {
  dictionaryKey: e,
  path: t
});

// node_modules/@intlayer/core/dist/esm/transpiler/index.mjs
qr();

// node_modules/intlayer/dist/esm/index.mjs
Xr();
var AE = () => fe;
var mE = fe.internationalization.locales;
var IE = fe.internationalization.requiredLocales;
var hE = fe.internationalization.defaultLocale;
var NE = fe.editor;

// node_modules/vanilla-intlayer/dist/esm/index.mjs
var Mi = {};
It(Mi, {
  IntlayerClient: () => dr,
  createIntlayerClient: () => hn,
  getDictionary: () => Oe,
  getIntlayer: () => Zt,
  getIntlayerClient: () => J,
  getPlugins: () => ut,
  htmlPlugin: () => Gs,
  insertionPlugin: () => vs,
  installIntlayer: () => gi,
  intlayerNodePlugins: () => xs,
  localeCookie: () => Si,
  localeInStorage: () => Tn,
  markdownPlugin: () => ws,
  markdownStringPlugin: () => ks,
  setLocaleCookie: () => Li,
  setLocaleInStorage: () => mt,
  useDictionary: () => Ti,
  useDictionaryDynamic: () => Ri,
  useEditor: () => Ni,
  useIntlayer: () => yi,
  useLocale: () => Ci,
  useLocaleCookie: () => Oi,
  useLocaleStorage: () => Rn,
  useRewriteURL: () => Di
});
a();

// node_modules/vanilla-intlayer/dist/esm/plugins.mjs
a();

// node_modules/vanilla-intlayer/dist/esm/renderIntlayerNode.mjs
a();
var lt = ({ value: e, children: t, additionalProps: r = {} }) => {
  let n = e, o = typeof t == "string" && t !== String(e ?? "") ? t : null, s = {
    toString: () => o ?? String(n ?? ""),
    valueOf: () => n,
    [Symbol.toPrimitive]: () => o ?? n,
    toJSON: () => n,
    get raw() {
      return n;
    },
    set raw(i) {
      n = i;
    },
    get value() {
      return n;
    },
    __update(i) {
      n = i?.raw ?? i?.value ?? i;
    },
    ...r
  };
  return Object.setPrototypeOf(s, String.prototype), s;
};

// node_modules/vanilla-intlayer/dist/esm/plugins.mjs
Je();
M();
v();
var gE = d.INTLAYER_NODE_TYPE_INTLAYER_NODE === "false";
var nd = d.INTLAYER_NODE_TYPE_MARKDOWN === "false";
var TE = d.INTLAYER_NODE_TYPE_HTML === "false";
var RE = d.INTLAYER_NODE_TYPE_INSERTION === "false";
var Ps = true;
var ct = (e) => e.replace(/&/g, "&amp;").replace(/"/g, "&quot;");
var Us = (e) => e.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
var xs = gE ? q : {
  id: "intlayer-node-plugin",
  canHandle: (e) => typeof e == "bigint" || typeof e == "string" || typeof e == "number",
  transform: (e, { children: t, keyPath: r, dictionaryKey: n, ...o }) => {
    if (!Ps && ne.enabled) {
      let s = String(t ?? ""), i = JSON.stringify(r ?? []), l = String(n ?? ""), u = `<intlayer-content-selector-wrapper key-path="${ct(i)}" dictionary-key="${ct(l)}">${Us(s)}</intlayer-content-selector-wrapper>`;
      return lt({
        ...o,
        value: t,
        children: u,
        keyPath: r,
        dictionaryKey: n,
        additionalProps: { toElement: () => {
          let p = document.createElement("intlayer-content-selector-wrapper");
          return p.setAttribute("key-path", i), p.setAttribute("dictionary-key", l), p.textContent = s, p;
        } }
      });
    }
    return lt({
      ...o,
      value: t,
      children: t
    });
  }
};
var vs = RE ? q : {
  id: "insertion-plugin",
  canHandle: (e) => typeof e == "object" && e?.nodeType === x,
  transform: (e, t, r) => {
    let n = [...t.keyPath, { type: x }], o = e[x], s = {
      id: "insertion-string-plugin",
      canHandle: (l) => typeof l == "string",
      transform: (l, u, p) => {
        let _ = p(l, {
          ...u,
          children: l,
          plugins: (t.plugins ?? []).filter((A) => A.id !== "intlayer-node-plugin")
        });
        return (A) => {
          let h = Vn(_, A), c = h.isSimple ? h.parts : h.parts.join("");
          return p(c, {
            ...u,
            plugins: t.plugins,
            children: c
          });
        };
      }
    }, i = r(o, {
      ...t,
      children: o,
      keyPath: n,
      plugins: [s, ...t.plugins ?? []]
    });
    return typeof o == "object" && o && "nodeType" in o && [k, $].includes(o.nodeType) ? (l) => (u) => {
      let p = i(u);
      return typeof p == "function" ? p(l) : p;
    } : i;
  }
};
var rd = {
  createElement: (e, t, ...r) => {
    let n = Object.entries(t || {}).filter(([i]) => i !== "children" && i !== "key" && i !== "_innerHTML").map(([i, l]) => `${i}="${l}"`).join(" "), o = t?._innerHTML, s = o === void 0 ? r.flat(Infinity).join("") : o;
    return `<${e}${n ? ` ${n}` : ""}>${s}</${e}>`;
  },
  normalizeProps: (e, t) => {
    let r = {};
    for (let [n, o] of Object.entries(t)) n === "className" ? r.class = o : n === "htmlFor" ? r.for = o : n === "dangerouslySetInnerHTML" && o?.__html ? r._innerHTML = o.__html : r[n] = o;
    return r;
  }
};
var ks = nd ? q : {
  id: "markdown-string-plugin",
  canHandle: (e) => typeof e == "string",
  transform: (e, t, r) => {
    let { plugins: n, ...o } = t, s = r(Te(e) ?? {}, {
      plugins: [{
        id: "markdown-metadata-plugin",
        canHandle: (p) => typeof p == "string" || typeof p == "number" || typeof p == "boolean" || !p,
        transform: (p, _) => lt({
          ..._,
          value: p,
          children: e
        })
      }],
      dictionaryKey: o.dictionaryKey,
      keyPath: []
    }), i = (p = {}) => Rs(e, {
      ...rd,
      createElement: (_, A, ...h) => {
        let c = p[_];
        return typeof c == "function" ? c({
          ...A,
          children: h.join("")
        }) : rd.createElement(_, A, ...h);
      }
    }, {}), l = i(), u = e;
    if (!Ps && ne.enabled) {
      let p = JSON.stringify(t.keyPath ?? []), _ = String(t.dictionaryKey ?? "");
      u = `<intlayer-content-selector-wrapper key-path="${ct(p)}" dictionary-key="${ct(_)}">${Us(l)}</intlayer-content-selector-wrapper>`;
    }
    return lt({
      ...t,
      value: l,
      children: u,
      additionalProps: {
        metadata: s,
        use: (p) => i(p)
      }
    });
  }
};
var ws = nd ? q : {
  id: "markdown-plugin",
  canHandle: (e) => typeof e == "object" && e?.nodeType === B,
  transform: (e, t, r) => {
    let n = [...t.keyPath, { type: B }], o = e[B];
    return r(o, {
      ...t,
      children: o,
      keyPath: n,
      plugins: [ks, ...t.plugins ?? []]
    });
  }
};
var Gs = TE ? q : {
  id: "html-plugin",
  canHandle: (e) => typeof e == "object" && e?.nodeType === F,
  transform: (e, t) => {
    let r = e[F], n = (i = {}) => {
      let l = jn(r, new Proxy(i, { get(u, p) {
        if (typeof p == "string" && p in u) {
          let _ = u[p];
          return (A) => {
            let h = Array.isArray(A.children) ? A.children.join("") : A.children;
            return _({
              ...A,
              children: h
            });
          };
        }
        if (typeof p == "string" && /^[a-z][a-z0-9]*$/.test(p)) return (_) => {
          let A = Object.entries(_).filter(([c]) => c !== "children" && c !== "key").map(([c, f]) => `${c}="${f}"`).join(" "), h = Array.isArray(_.children) ? _.children.join("") : _.children;
          return `<${p}${A ? ` ${A}` : ""}>${h}</${p}>`;
        };
      } }));
      return Array.isArray(l) ? l.join("") : l;
    }, o = n(), s = r;
    if (!Ps && ne.enabled) {
      let i = JSON.stringify(t.keyPath ?? []), l = String(t.dictionaryKey ?? "");
      s = `<intlayer-content-selector-wrapper key-path="${ct(i)}" dictionary-key="${ct(l)}">${Us(o)}</intlayer-content-selector-wrapper>`;
    }
    return lt({
      ...t,
      value: o,
      children: s,
      additionalProps: { use: (i) => n(i) }
    });
  }
};
var ut = (e, t = true) => [
  Xe(e ?? T.defaultLocale, t ? T.defaultLocale : void 0),
  Tt,
  Rt,
  St(e ?? T.defaultLocale),
  Lt,
  yt,
  xs,
  vs,
  ws,
  Gs
].filter(Boolean);

// node_modules/vanilla-intlayer/dist/esm/getDictionary.mjs
a();
Je();
var Oe = (e, t) => He(e, t, ut(t));

// node_modules/vanilla-intlayer/dist/esm/getIntlayer.mjs
a();
Je();
var Zt = (e, t) => be(e, t, ut(t));

// node_modules/vanilla-intlayer/dist/installIntlayer--pc-0t-_.mjs
a();
M();

// node_modules/@intlayer/config/dist/esm/client.mjs
a();

// node_modules/@intlayer/config/dist/esm/utils/normalizePath.mjs
a();

// node_modules/@intlayer/config/dist/esm/utils/extractErrorMessage.mjs
a();

// node_modules/@intlayer/config/dist/esm/utils/logStack.mjs
a();
_r();
Er();

// node_modules/@intlayer/config/dist/esm/utils/setIntlayerIdentifier.mjs
a();
var $s = () => {
  if (typeof window !== "undefined") window.intlayer = { enabled: true };
};

// node_modules/@intlayer/config/dist/esm/utils/stringFormatter/camelCaseToKebabCase.mjs
a();

// node_modules/@intlayer/config/dist/esm/utils/stringFormatter/camelCaseToSentence.mjs
a();

// node_modules/@intlayer/config/dist/esm/utils/stringFormatter/kebabCaseToCamelCase.mjs
a();

// node_modules/@intlayer/config/dist/esm/utils/stringFormatter/toLowerCamelCase.mjs
a();

// node_modules/@intlayer/config/dist/esm/configFile/buildBrowserConfiguration.mjs
a();

// node_modules/@intlayer/config/dist/esm/utils/getStorageAttributes.mjs
a();

// node_modules/@intlayer/editor/dist/esm/isEnabled.mjs
a();
M();
var yE = true;
var od = !yE && ne?.enabled && typeof window !== "undefined" && window.self !== window.top;

// node_modules/vanilla-intlayer/dist/installIntlayer--pc-0t-_.mjs
var ZE = true;
var Ni = () => {
  if (ZE || !od) return () => {
  };
  let e = null, t = false;
  return Promise.resolve().then(() => (hi(), Ii)).then(({ initEditorClient: r }) => {
    if (t) return;
    let n = r(), o = J();
    n.currentLocale.set(o.locale), e = o.subscribe((s) => {
      n.currentLocale.set(s);
    });
  }), () => {
    t = true, e?.(), Promise.resolve().then(() => (hi(), Ii)).then(({ stopEditorClient: r }) => {
      r();
    });
  };
};
var dr = class {
  _locale;
  _listeners = /* @__PURE__ */ new Set();
  isCookieEnabled;
  constructor(e, t = true) {
    let { defaultLocale: r } = T ?? {};
    this._locale = e ?? r, this.isCookieEnabled = t;
  }
  get locale() {
    return this._locale;
  }
  setLocale(e) {
    this._locale = e;
    for (let t of this._listeners) t(e);
  }
  subscribe(e) {
    return this._listeners.add(e), () => {
      this._listeners.delete(e);
    };
  }
  notify() {
    for (let e of this._listeners) e(this._locale);
  }
};
var ur = null;
var hn = (e, t = true) => ur || ($s(), ur = new dr(e, t), ur);
var J = () => (ur ||= new dr(), ur);
var gi = ({ locale: e, isCookieEnabled: t } = {}) => {
  let r = hn(e, t);
  return Ni(), r;
};

// node_modules/vanilla-intlayer/dist/esm/client/useDictionary.mjs
a();
var Ti = (e, t) => {
  let r = J(), n = Oe(e, t ?? r.locale);
  return n.onChange = (o) => (r.subscribe((s) => {
    o(Oe(e, t ?? s));
  }), n), n;
};

// node_modules/vanilla-intlayer/dist/esm/client/useDictionaryDynamic.mjs
a();
M();
var gn = /* @__PURE__ */ new Map();
var Nn = /* @__PURE__ */ new Map();
var ep = (e, t) => {
  if (gn.has(e)) return Promise.resolve();
  if (Nn.has(e)) return Nn.get(e);
  let r = t().then((n) => {
    gn.set(e, n), Nn.delete(e);
  });
  return Nn.set(e, r), r;
};
var Ri = (e, t, r) => {
  let n = J(), o = r ?? n.locale ?? T.defaultLocale, s = `${String(t)}.${o}`, i = e[o], l = gn.get(s);
  if (l) {
    let p = Oe(l, o);
    return p.onChange = (_) => (n.subscribe((A) => {
      let h = `${String(t)}.${A}`, c = e[A];
      c && ep(h, c).then(() => {
        let f = gn.get(h);
        f && _(Oe(f, A));
      });
    }), p), p;
  }
  i && ep(s, i).then(() => {
    n.notify();
  });
  let u = new Proxy(() => {
  }, {
    get: (p, _) => {
      if (_ === Symbol.toPrimitive || _ === "toString" || _ === "valueOf") return () => "";
      if (_ !== "then") return _ === "onChange" ? (A) => u : u;
    },
    apply: () => u
  });
  return u;
};

// node_modules/vanilla-intlayer/dist/esm/client/useIntlayer.mjs
a();
var yi = (e, t) => {
  let r = J(), n = Zt(e, t ?? r.locale);
  return n.onChange = (o) => (r.subscribe((s) => {
    o(Zt(e, t ?? s));
  }), n), n;
};

// node_modules/vanilla-intlayer/dist/esm/client/useLocaleStorage.mjs
a();
Xr();
var Tn = ge(xt);
var Si = Tn;
var mt = (e, t) => nt(e, {
  ...xt,
  isCookieEnabled: t
});
var Li = mt;
var Rn = (e) => {
  let t = Ut({
    ...xt,
    isCookieEnabled: e
  });
  return {
    localeStorage: t.getLocale(),
    setLocaleStorage: t.setLocale
  };
};
var Oi = (e) => {
  let t = Rn(e);
  return {
    localeCookie: t.localeStorage,
    setLocaleCookie: t.setLocaleStorage
  };
};

// node_modules/vanilla-intlayer/dist/esm/client/useLocale.mjs
a();
M();
var Ci = (e = {}) => {
  let t = J(), { defaultLocale: r, locales: n } = T ?? {};
  return {
    locale: t.locale,
    defaultLocale: r,
    availableLocales: n ?? [],
    setLocale: (o) => {
      if (!(n ?? []).map(String).includes(o)) {
        console.error(`Locale "${o}" is not available.`);
        return;
      }
      t.setLocale(o), mt(o, e.isCookieEnabled ?? t.isCookieEnabled ?? true), e.onLocaleChange?.(o);
    },
    subscribe: (o) => t.subscribe(o)
  };
};

// node_modules/vanilla-intlayer/dist/esm/client/useRewriteURL.mjs
a();
M();
var tp = (e) => {
  if (typeof window > "u" || !K?.rewrite) return;
  let t = window.location.pathname, r = Zn(t, e, K?.rewrite);
  r && r !== t && window.history.replaceState(window.history.state, "", r + window.location.search + window.location.hash);
};
var Di = () => {
  let e = J();
  return tp(e.locale), e.subscribe((t) => {
    tp(t);
  });
};

// node_modules/vanilla-intlayer/dist/esm/client/index.mjs
a();

// <stdin>
if (typeof window !== "undefined") {
  window["Intlayer"] = Hs;
}
if (typeof window !== "undefined") {
  window["VanillaIntlayer"] = Mi;
}
/*! Bundled license information:

@lit/reactive-element/css-tag.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/reactive-element/reactive-element.js:
lit-html/lit-html.js:
lit-element/lit-element.js:
@lit/reactive-element/decorators/custom-element.js:
@lit/reactive-element/decorators/property.js:
@lit/reactive-element/decorators/state.js:
@lit/reactive-element/decorators/event-options.js:
@lit/reactive-element/decorators/base.js:
@lit/reactive-element/decorators/query.js:
@lit/reactive-element/decorators/query-all.js:
@lit/reactive-element/decorators/query-async.js:
@lit/reactive-element/decorators/query-assigned-nodes.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/is-server.js:
  (**
   * @license
   * Copyright 2022 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/reactive-element/decorators/query-assigned-elements.js:
  (**
   * @license
   * Copyright 2021 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)
*/
