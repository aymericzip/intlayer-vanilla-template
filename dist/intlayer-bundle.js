var Fc = Object.defineProperty;
var f = (e, t, n) => () => {
  if (n) throw n[0];
  try {
    return e && (t = e(e = 0)), t;
  } catch (r) {
    throw n = [r], r;
  }
};
var ot = (e, t) => {
  for (var n in t)
    Fc(e, n, { get: t[n], enumerable: true });
};

// <define:process.env>
var c;
var o = f(() => {
  c = {};
});

// ../../config/configuration.mjs
var E, T, xe, qn, Gt;
var R = f(() => {
  o();
  E = {
    "locales": [
      "en",
      "fr",
      "es"
    ],
    "requiredLocales": [
      "en",
      "fr",
      "es"
    ],
    "strictMode": "inclusive",
    "defaultLocale": "en"
  };
  T = {
    "mode": "prefix-no-default",
    "storage": {
      "cookies": [
        {
          "name": "INTLAYER_LOCALE",
          "attributes": {
            "path": "/"
          }
        }
      ],
      "headers": [
        {
          "name": "x-intlayer-locale"
        }
      ]
    },
    "basePath": ""
  };
  xe = {
    "enabled": false,
    "url": "http://localhost:8000",
    "port": 8e3
  };
  qn = {
    "enabled": true,
    "url": "https://studio.intlayer.org",
    "backendURL": "https://back.intlayer.org",
    "dictionaryPriorityStrategy": "local_first"
  };
  Gt = {
    "mode": "default",
    "prefix": "\x1B[38;5;239m[intlayer] \x1B[0m"
  };
});

// node_modules/@intlayer/core/dist/esm/utils/cookieExpiry.mjs
var Yt, Xn;
var Ks = f(() => {
  o();
  Yt = (e) => {
    if (typeof e === "number") return Date.now() + e * 1e3;
    if (typeof e === "string") {
      const t = Date.parse(e);
      return Number.isNaN(t) ? void 0 : t;
    }
  };
  Xn = (e, t, n) => {
    const r = [`${e}=${encodeURIComponent(t)}`];
    if (n.path) r.push(`Path=${n.path}`);
    if (n.domain) r.push(`Domain=${n.domain}`);
    const s = Yt(n.expires);
    if (s !== void 0) r.push(`Expires=${new Date(s).toUTCString()}`);
    if (n.secure) r.push("Secure");
    if (n.sameSite) r.push(`SameSite=${n.sameSite}`);
    return r.join("; ");
  };
});

// node_modules/@intlayer/core/dist/esm/utils/localeStorage.mjs
var Vt, Kt, $t, Vs, Ee, re, Qn, $s, st, ke, it, Ue, Wt, Zn;
var He = f(() => {
  o();
  R();
  Ks();
  Vt = false;
  Kt = true;
  $t = true;
  Vs = false;
  Ee = {
    getCookie: (e) => document.cookie.split(";").find((t) => t.trim().startsWith(`${e}=`))?.split("=")[1],
    getLocaleStorage: Kt ? void 0 : (e) => localStorage.getItem(e),
    getSessionStorage: $t ? void 0 : (e) => sessionStorage.getItem(e),
    isCookieEnabled: true,
    setCookieString: (e, t) => {
      document.cookie = t;
    },
    setSessionStorage: $t ? void 0 : (e, t) => sessionStorage.setItem(e, t),
    setLocaleStorage: Kt ? void 0 : (e, t) => localStorage.setItem(e, t)
  };
  re = (e = Ee) => {
    const { locales: t } = E;
    if (e?.isCookieEnabled === false) return void 0;
    const n = (r) => !!r && t.includes(r);
    if (!Vt) for (let r = 0; r < (T.storage.cookies ?? []).length; r++) try {
      const s = e?.getCookie?.(T.storage.cookies[r].name);
      if (n(s)) return s;
    } catch {
    }
    if (!Kt) for (let r = 0; r < (T.storage.localStorage ?? []).length; r++) try {
      const s = e?.getLocaleStorage?.(T.storage.localStorage[r].name);
      if (n(s)) return s;
    } catch {
    }
    if (!$t && T.storage.sessionStorage) for (let r = 0; r < T.storage.sessionStorage.length; r++) try {
      const s = e?.getSessionStorage?.(T.storage.sessionStorage[r].name);
      if (n(s)) return s;
    } catch {
    }
  };
  Qn = false;
  st = () => {
    if (typeof window === "undefined") return re(Ee);
    if (!Qn) {
      $s = re(Ee);
      Qn = true;
    }
    return $s;
  };
  ke = (e, t) => {
    if (t?.isCookieEnabled === false) return;
    Qn = false;
    if (!Vt && T.storage.cookies) for (let n = 0; n < T.storage.cookies.length; n++) {
      const { name: r, attributes: s } = T.storage.cookies[n];
      try {
        if (t?.setCookieStore) {
          t.setCookieStore(r, e, {
            ...s,
            expires: Yt(s.expires)
          });
          continue;
        }
      } catch {
      }
      try {
        t?.setCookieString?.(r, Xn(r, e, s));
      } catch {
      }
    }
    if (!Kt && T.storage.localStorage && t?.setLocaleStorage) for (let n = 0; n < T.storage.localStorage.length; n++) {
      const { name: r } = T.storage.localStorage[n];
      try {
        if (!(t?.overwrite ?? true) && t?.getLocaleStorage) {
          if (t.getLocaleStorage(r)) continue;
        }
        t.setLocaleStorage(r, e);
      } catch {
      }
    }
    if (!$t && T.storage.sessionStorage && t?.setSessionStorage) for (let n = 0; n < T.storage.sessionStorage.length; n++) {
      const { name: r } = T.storage.sessionStorage[n];
      try {
        if (!(t?.overwrite ?? true) && t?.getSessionStorage) {
          if (t.getSessionStorage(r)) continue;
        }
        t.setSessionStorage(r, e);
      } catch {
      }
    }
  };
  it = (e) => ({
    getLocale: () => re(e),
    setLocale: (t) => ke(t, e)
  });
  Ue = (e) => {
    const { locales: t } = E;
    if (e?.isCookieEnabled === false) return void 0;
    const n = (r) => !!r && t.includes(r);
    if (!Vt && T.storage.cookies) for (let r = 0; r < T.storage.cookies.length; r++) try {
      const s = e?.getCookie?.(T.storage.cookies[r].name);
      if (n(s)) return s;
    } catch {
    }
    if (!Vs && T.storage.headers) for (let r = 0; r < T.storage.headers.length; r++) try {
      const s = e?.getHeader?.(T.storage.headers[r].name);
      if (n(s)) return s;
    } catch {
    }
  };
  Wt = (e, t) => {
    if (t?.isCookieEnabled === false) return;
    if (!Vt && T.storage.cookies) for (let n = 0; n < T.storage.cookies.length; n++) {
      const { name: r, attributes: s } = T.storage.cookies[n];
      try {
        if (t?.setCookieStore) t.setCookieStore(r, e, {
          ...s,
          expires: Yt(s.expires)
        });
      } catch {
        try {
          if (t?.setCookieString) t.setCookieString(r, Xn(r, e, s));
        } catch {
        }
      }
    }
    if (!Vs && T.storage.headers && t?.setHeader) for (let n = 0; n < T.storage.headers.length; n++) try {
      t.setHeader(T.storage.headers[n].name, e);
    } catch {
    }
  };
  Zn = (e) => ({
    getLocale: () => Ue(e),
    setLocale: (t) => Wt(t, e)
  });
});

// node_modules/@intlayer/core/dist/esm/interpreter/resolveInterpreterLocale.mjs
var Ws, Gc, Yc, zs, X, at;
var oe = f(() => {
  o();
  R();
  He();
  Ws = (e) => {
    const t = globalThis;
    t[e] ??= /* @__PURE__ */ new Set();
    return t[e];
  };
  Gc = () => Ws(/* @__PURE__ */ Symbol.for("intlayer.ambientLocaleResolvers"));
  Yc = () => Ws(/* @__PURE__ */ Symbol.for("intlayer.asyncAmbientLocaleResolvers"));
  zs = () => {
    for (const e of Gc()) try {
      const t = e();
      if (t) return t;
    } catch {
    }
  };
  X = (e) => e ?? zs() ?? (typeof window === "undefined" ? void 0 : st()) ?? E.defaultLocale;
  at = async (e) => {
    const t = e ?? zs();
    if (t) return t;
    for (const n of Yc()) {
      const r = await n();
      if (r) return r;
    }
    return X();
  };
});

// node_modules/@intlayer/core/dist/esm/utils/intl.mjs
function O(e, t, n) {
  const r = X(t);
  const s = `${r}|${n ? JSON.stringify(n) : ""}`;
  const i = e;
  let a = js.get(i);
  if (!a) {
    a = /* @__PURE__ */ new Map();
    js.set(i, a);
  }
  let l = a.get(s);
  if (!l) {
    const d = typeof e === "string" ? Wc(e) : e;
    if (typeof d !== "function") throw new Error(`[intlayer] \`Intl.${String(e)}\` is not available in this JavaScript engine and has no fallback. Load the matching polyfill before formatting.`);
    if (a.size > Kc) a.clear();
    l = new d(r, n);
    a.set(s, l);
  }
  return l;
}
var Kc, js, qs, $c, Vc, Wc, Fe;
var Q = f(() => {
  o();
  oe();
  Kc = 50;
  js = /* @__PURE__ */ new Map();
  qs = /* @__PURE__ */ new Set();
  $c = (e) => {
    if (false) return;
    if (qs.has(e)) return;
    qs.add(e);
    console.warn(`[intlayer] \`Intl.${e}\` is not available in this JavaScript engine. A degraded fallback is used instead. On React Native, load a polyfill (e.g. \`@formatjs/intl-${e.toLowerCase()}/polyfill\`) before rendering your app.`);
  };
  Vc = {
    DisplayNames: class $T {
      /** Returns the requested code unchanged, since no CLDR data is available. */
      of(t) {
        return t;
      }
    },
    ListFormat: class VT {
      /** Joins the list with a comma, the most neutral separator available. */
      format(t) {
        return Array.from(t).join(", ");
      }
      /** Mirrors `Intl.ListFormat.prototype.formatToParts` shape. */
      formatToParts(t) {
        return Array.from(t).flatMap((n, r) => r === 0 ? [{
          type: "element",
          value: n
        }] : [{
          type: "literal",
          value: ", "
        }, {
          type: "element",
          value: n
        }]);
      }
    },
    Segmenter: class WT {
      /** Segments by code point, the closest approximation without ICU data. */
      segment(t) {
        let n = 0;
        return Array.from(t).map((r) => {
          const s = n;
          n += r.length;
          return {
            segment: r,
            index: s
          };
        });
      }
    }
  };
  Wc = (e) => {
    const t = Intl[e];
    if (typeof t === "function") return t;
    $c(e);
    return Vc[e];
  };
  Fe = {
    Collator: function e(t, n) {
      return O("Collator", t, n);
    },
    DateTimeFormat: function e(t, n) {
      return O("DateTimeFormat", t, n);
    },
    DisplayNames: function e(t, n) {
      return O("DisplayNames", t, n);
    },
    ListFormat: function e(t, n) {
      return O("ListFormat", t, n);
    },
    NumberFormat: function e(t, n) {
      return O("NumberFormat", t, n);
    },
    PluralRules: function e(t, n) {
      return O("PluralRules", t, n);
    },
    RelativeTimeFormat: function e(t, n) {
      return O("RelativeTimeFormat", t, n);
    },
    Segmenter: function e(t, n) {
      return O("Segmenter", t, n);
    }
  };
});

// node_modules/@intlayer/core/dist/esm/interpreter/awaitableContent.mjs
var Xc, Qc, ct, ar, zt;
var cr = f(() => {
  o();
  Xc = /* @__PURE__ */ new WeakMap();
  Qc = /* @__PURE__ */ new WeakMap();
  ct = (e) => typeof e === "object" && e !== null ? e.locale : e;
  ar = (e, t) => typeof e === "object" && e !== null ? {
    ...e,
    locale: t
  } : t;
  zt = (e, t) => {
    if (e === null || typeof e !== "object" && typeof e !== "function" || "then" in e) return e;
    const n = t ? Qc : Xc;
    const r = n.get(e);
    if (r) return r;
    const s = t ?? (() => Promise.resolve(e));
    const i = (l, d) => s().then(l, d);
    const a = new Proxy(e, { get: (l, d) => d === "then" ? i : Reflect.get(l, d, l) });
    n.set(e, a);
    return a;
  };
});

// node_modules/@intlayer/core/dist/esm/interpreter/dictionaryTransformCache.mjs
var jt, qt, Zc, ii, ai, lr, ci, dr, lt, Jc;
var Xt = f(() => {
  o();
  jt = () => ({
    base: /* @__PURE__ */ new Map(),
    byPlugins: /* @__PURE__ */ new WeakMap()
  });
  qt = (e, t, n) => {
    if (!t) return e.base;
    const r = e.byPlugins.get(t);
    if (r || !n) return r;
    const s = /* @__PURE__ */ new Map();
    e.byPlugins.set(t, s);
    return s;
  };
  Zc = 256;
  ii = /* @__PURE__ */ new WeakMap();
  ai = (e) => e !== null && typeof e === "object";
  lr = (e, t) => `${e}_${t}`;
  ci = (e, t, n) => {
    let r = ii.get(e);
    if (!r) {
      if (!n) return void 0;
      r = jt();
      ii.set(e, r);
    }
    return qt(r, t, n);
  };
  dr = (e, t, n) => {
    if (!ai(e)) return { hit: false };
    const r = ci(e, n, false);
    if (!r?.has(t)) return { hit: false };
    return {
      hit: true,
      content: r.get(t)
    };
  };
  lt = (e, t, n, r) => {
    if (!ai(e)) return n;
    const s = ci(e, r, true);
    if (s.size >= Zc) s.clear();
    s.set(t, n);
    Jc?.push({
      dictionary: e,
      cacheKey: t,
      content: n,
      plugins: r
    });
    return n;
  };
  Jc = null;
});

// node_modules/@intlayer/core/dist/esm/interpreter/getCondition.mjs
var Qt;
var ur = f(() => {
  o();
  Qt = (e, t) => {
    const n = Object.keys(e);
    const r = n[n.length - 1];
    return e[`${t}`] ?? e.fallback ?? e[r];
  };
});

// node_modules/@intlayer/types/dist/esm/nodeType.mjs
var S, M, w, B, $, V, ee, te, se, dt, li, di, x, k, fr, pr, mr, G, Y, ui, fi, U;
var C = f(() => {
  o();
  S = "translation";
  M = "enumeration";
  w = "plural";
  B = "condition";
  $ = "insertion";
  V = "file";
  ee = "object";
  te = "array";
  se = "nested";
  dt = "reactNode";
  li = "preactNode";
  di = "solidNode";
  x = "markdown";
  k = "html";
  fr = "text";
  pr = "number";
  mr = "boolean";
  G = "gender";
  Y = "select";
  ui = "null";
  fi = "unknown";
  U = (e, t, n) => ({
    ...n,
    nodeType: e,
    [e]: t
  });
});

// node_modules/@intlayer/core/dist/esm/interpreter/getContent/deepTransform.mjs
var gr, le;
var ut = f(() => {
  o();
  C();
  gr = (e, t, n) => ({
    ...e,
    children: t,
    keyPath: [...e.keyPath, n]
  });
  le = (e, t) => {
    for (const r of t.plugins ?? []) if (r.canHandle(e)) return r.transform(e, t, le);
    if (e === null || typeof e !== "object") return e;
    if (e.$$typeof !== void 0 || e.__v_isVNode !== void 0 || e._isVNode !== void 0 || e.isJSX !== void 0) return e;
    if (Array.isArray(e)) return e.map((r, s) => le(r, gr(t, r, {
      type: te,
      key: s
    })));
    const n = {};
    for (const r in e) {
      const s = {
        type: ee,
        key: r
      };
      if (t.eager) {
        n[r] = le(e[r], gr(t, e[r], s));
        continue;
      }
      Object.defineProperty(n, r, {
        enumerable: true,
        configurable: true,
        get: function() {
          const i = le(e[r], gr(t, e[r], s));
          Object.defineProperty(this, r, {
            value: i,
            enumerable: true,
            configurable: true
          });
          return i;
        }
      });
    }
    return n;
  };
});

// node_modules/@intlayer/core/dist/esm/dictionaryManipulator/getLocalizedMetadata.mjs
var Zt = f(() => {
  o();
  C();
});

// node_modules/@intlayer/core/dist/esm/dictionaryManipulator/qualifiedDictionary.mjs
var en, el, pi, tl, Er, Jt, _r, Be;
var de = f(() => {
  o();
  en = "default";
  el = /[^A-Za-z0-9._&=-]/g;
  pi = /[^A-Za-z0-9._-]/g;
  tl = (e) => `%${e.charCodeAt(0).toString(16).toUpperCase().padStart(4, "0")}`;
  Er = (e, t) => {
    if (e === "") return "%";
    const n = e.replace(t, tl);
    if (n === "." || n === "..") return n.replace(/\./g, "%002E");
    return n;
  };
  Jt = (e) => {
    if (e === void 0) return en;
    if (typeof e === "string") return Er(e, el);
    return Object.keys(e).sort().map((t) => `${Er(t, pi)}=${Er(String(e[t]), pi)}`).join("&");
  };
  _r = (e) => {
    if (!Array.isArray(e)) return [Jt(e)];
    if (e.length === 0) return [en];
    return e.map(Jt);
  };
  Be = (e) => {
    if (!e) return "";
    return Object.keys(e).filter((t) => t !== "locale" && e[t] !== void 0).sort().map((t) => {
      const n = e[t];
      return `${t}:${t === "variant" ? _r(n).join(",") : String(n)}`;
    }).join("|");
  };
});

// node_modules/@intlayer/core/dist/esm/live/liveFetch.mjs
var hr = f(() => {
  o();
});

// node_modules/@intlayer/core/dist/esm/live/liveSyncURL.mjs
var _e = f(() => {
  o();
  R();
});

// node_modules/@intlayer/core/dist/esm/live/liveStore.mjs
var he = f(() => {
  o();
  hr();
  _e();
});

// node_modules/@intlayer/core/dist/esm/live/liveBootSnapshot.mjs
var yr = f(() => {
  o();
  he();
});

// node_modules/@intlayer/core/dist/esm/live/parseEventStream.mjs
var Tr = f(() => {
  o();
});

// node_modules/@intlayer/core/dist/esm/live/liveConnection.mjs
var uI;
var pt = f(() => {
  o();
  yr();
  hr();
  he();
  _e();
  Tr();
  uI = Promise.resolve();
});

// node_modules/@intlayer/core/dist/esm/live/liveTransfer.mjs
var nn = f(() => {
  o();
  pt();
  he();
  _e();
});

// node_modules/@intlayer/core/dist/esm/live/resolveLiveDictionary.mjs
var Ir = f(() => {
  o();
  pt();
  he();
  _e();
  nn();
});

// node_modules/@intlayer/core/dist/esm/transpiler/plural/plural.mjs
var Nr;
var Lr = f(() => {
  o();
  C();
  Nr = (e, t) => U(w, e, t?.variable ? { variable: t.variable } : void 0);
});

// node_modules/@intlayer/core/dist/esm/interpreter/getEnumeration.mjs
var hi, rn;
var Rr = f(() => {
  o();
  hi = (e, t) => {
    const n = Object.keys(e);
    for (const r of n) {
      const s = !r.startsWith(">") && !r.startsWith("<") && !r.startsWith("=") && parseFloat(r) === t || r.startsWith("=") && parseFloat(r.slice(1)) === t;
      const i = r.startsWith(">") && t > parseFloat(r.slice(1));
      const a = r.startsWith(">=") && t >= parseFloat(r.slice(2));
      const l = r.startsWith("<") && t < parseFloat(r.slice(1));
      const d = r.startsWith("<=") && t <= parseFloat(r.slice(2));
      if (s || i || a || l || d) return r;
    }
  };
  rn = (e, t) => {
    return e[hi(e, t) ?? "fallback"];
  };
});

// node_modules/@intlayer/core/dist/esm/interpreter/getGender.mjs
var Sr = f(() => {
  o();
});

// node_modules/@intlayer/core/dist/esm/interpreter/getInsertion.mjs
var mt = f(() => {
  o();
});

// node_modules/@intlayer/config/dist/esm/colors.mjs
var Ge, Cr, Or, yi, vr, Ti;
var gt = f(() => {
  o();
  Ge = "\x1B[0m";
  Cr = "\x1B[38;5;239m";
  Or = "\x1B[34m";
  yi = "\x1B[31m";
  vr = "\x1B[32m";
  Ti = "\x1B[38;5;3m";
});

// node_modules/@intlayer/config/dist/esm/logger.mjs
var Ai, Il, Nl, on, Ye, sn, HI, FI, BI;
var Ke = f(() => {
  o();
  gt();
  Il = (e) => {
    if (typeof Ai !== "undefined") return Ai;
    return e;
  };
  Nl = (e, t) => {
    const n = t?.config ?? {};
    const r = n.mode ?? "default";
    if (r === "disabled" || t?.isVerbose && r !== "verbose") return;
    const s = Il(n.prefix);
    const i = s ? [s, ...[e].flat()] : [e].flat();
    const a = t?.level ?? "info";
    (n[a] ?? console[a] ?? n.log ?? console.log)(...i);
  };
  on = (e, t) => (n, r) => Nl(n, {
    ...r ?? {},
    config: {
      ...e?.log,
      ...t?.config,
      ...r?.config ?? {}
    }
  });
  Ye = (e, t, n) => t && typeof window === "undefined" ? `${t}${e}${n ? typeof n === "boolean" ? Ge : n : Ge}` : e;
  sn = (e, t = Ti, n = Ge) => [e].flat().map((r) => Ye(r, t, n)).join(`, `);
  HI = Ye("\u2717", yi);
  FI = Ye("\u2713", vr);
  BI = Ye("\u23F2", Or);
});

// ../../dictionary/app.json
var Ni;
var Ii = f(() => {
  Ni = { key: "app", content: { nodeType: "translation", translation: { en: { description: "No bundler. Module resolution is handled entirely by the browser via an import map generated from the Intlayer configuration.", langLabel: "Language", title: "Hello from Vanilla JS + Intlayer!" }, fr: { description: "Aucun bundler. La r\xE9solution des modules est enti\xE8rement g\xE9r\xE9e par le navigateur via une import map g\xE9n\xE9r\xE9e depuis la configuration Intlayer.", langLabel: "Langue", title: "Bonjour depuis Vanilla JS + Intlayer !" }, es: { description: "Sin empaquetador. La resoluci\xF3n de m\xF3dulos es completamente manejada por el navegador mediante un mapa de importaciones generado desde la configuraci\xF3n de Intlayer.", langLabel: "Idioma", title: "\xA1Hola desde Vanilla JS + Intlayer!" } } }, localIds: ["app::local::src/app.content.mjs"] };
});

// ../../main/dictionaries.mjs
var Rl, Dr;
var Li = f(() => {
  o();
  Ii();
  Rl = {
    "app": Ni
  };
  Dr = () => Rl;
});

// node_modules/@intlayer/core/dist/esm/interpreter/getIntlayer.mjs
var Sl, Si, Ri, Ci, Et, an, br;
var Pr = f(() => {
  o();
  R();
  Ke();
  Li();
  cr();
  _t();
  oe();
  Sl = /* @__PURE__ */ new Set([
    "hasOwnProperty",
    "isPrototypeOf",
    "propertyIsEnumerable",
    "toLocaleString"
  ]);
  Si = (e = "") => {
    return new Proxy((() => e), { get: (t, n) => {
      if (n === "toJSON" || n === Symbol.toPrimitive || n === "toString" || n === "valueOf") return () => e;
      if (n === "then") return;
      if (Sl.has(n)) return Object.prototype[n].bind(t);
      if (n === Symbol.iterator) return function* () {
        yield e;
      };
      const r = e ? `${e}.${String(n)}` : String(n);
      return Si(r);
    } });
  };
  Ri = /* @__PURE__ */ new Set();
  Ci = (e) => {
    if (!Ri.has(e)) {
      on({ log: Gt })(typeof window === "undefined" ? `Dictionary ${sn(e)} was not found. Using fallback proxy.` : `Dictionary ${e} was not found. Using fallback proxy.`, { level: "warn" });
      Ri.add(e);
    }
    return Si(e);
  };
  Et = (e, t, n) => {
    const r = Dr()[e];
    if (!r && true) return Ci(e);
    return Z(r, t, n);
  };
  an = (e, t, n) => {
    const r = Dr()[e];
    if (!r && true) return Ci(e);
    const s = ct(t);
    const i = Z(r, t, n(s));
    if (s) return zt(i);
    return zt(i, async () => {
      const a = await at();
      return Z(r, ar(t, a), n(a));
    });
  };
  br = (e, t, n) => an(e, t, () => n);
});

// node_modules/@intlayer/core/dist/esm/interpreter/getNesting.mjs
var cn;
var Mr = f(() => {
  o();
  Pr();
  cn = (e, t, n) => {
    const r = Et(e, n?.locale, n?.plugins);
    if (typeof t === "string") {
      const s = t.split(".");
      let i = r;
      for (const a of s) {
        i = i?.[a];
        if (i === void 0) return r;
      }
      return i;
    }
    return r;
  };
});

// node_modules/@intlayer/core/dist/esm/interpreter/getNesting.optimized.mjs
var Oi = f(() => {
  o();
  _t();
});

// node_modules/@intlayer/core/dist/esm/interpreter/getPlural.mjs
var wr = f(() => {
  o();
  Q();
});

// node_modules/@intlayer/core/dist/esm/interpreter/getSelect.mjs
var xr = f(() => {
  o();
});

// node_modules/@intlayer/core/dist/esm/interpreter/getTranslation.mjs
var Cl, vi, Di, ht;
var kr = f(() => {
  o();
  C();
  Cl = /* @__PURE__ */ new Set([
    M,
    w,
    B,
    G,
    Y
  ]);
  vi = (e) => {
    if (e === null || typeof e !== "object") return false;
    if (typeof e.then === "function") return false;
    if (e.$$typeof !== void 0 || e.__v_isVNode !== void 0 || e._isVNode !== void 0 || e.isJSX !== void 0) return false;
    const t = Object.getPrototypeOf(e);
    return t === Object.prototype || t === null || Array.isArray(e);
  };
  Di = (e, t) => {
    if (e === void 0) return t;
    if (t === void 0) return e;
    if (Array.isArray(e)) return e;
    if (!vi(e) || !vi(t)) return e;
    if (Cl.has(e.nodeType)) return e;
    let n = e;
    for (const r of Object.keys(t)) {
      const s = t[r];
      if (r === "__proto__" || r === "constructor" || s === void 0) continue;
      const i = e[r];
      const a = i === void 0 ? s : typeof i === "object" ? Di(i, s) : i;
      if (a === i) continue;
      if (n === e) n = { ...e };
      n[r] = a;
    }
    return n;
  };
  ht = (e, t, n) => {
    const r = (l) => e[l];
    const s = r(t);
    if (typeof s === "string") return s;
    if (s !== void 0 && (n === void 0 || n === t) && !t.includes("-")) return s;
    const i = [
      t,
      t.split("-")[0],
      n,
      n?.split("-")[0]
    ];
    const a = [];
    for (let l = 0; l < i.length; l++) {
      const d = i[l];
      if (!d || i.indexOf(d) < l) continue;
      const u = r(d);
      if (u === void 0) continue;
      if (typeof u === "string") {
        if (a.length === 0) return u;
        continue;
      }
      a.push(u);
    }
    if (a.length === 0) return void 0;
    if (a.length === 1) return a[0];
    if (Array.isArray(a[0])) return a[0];
    return a.reduce((l, d) => Di(l, d));
  };
});

// node_modules/@intlayer/core/dist/esm/interpreter/interpolableNode.mjs
var Ur = f(() => {
  o();
  C();
  mt();
});

// node_modules/@intlayer/core/dist/esm/interpreter/getContent/plugins.mjs
var W, dn, Hr, Fr, Br, Gr, Yr, Kr, $r, Vr;
var un = f(() => {
  o();
  C();
  Lr();
  ur();
  Rr();
  Sr();
  mt();
  Mr();
  Oi();
  wr();
  xr();
  kr();
  Ur();
  W = {
    id: "fallback-plugin",
    canHandle: () => false,
    transform: (e) => e
  };
  dn = (e, t) => c.INTLAYER_NODE_TYPE_TRANSLATION === "false" ? W : {
    id: "translation-plugin",
    canHandle: (n) => typeof n === "object" && n?.nodeType === S,
    transform: (n, r, s) => {
      const i = ht(n[S] ?? {}, e, t);
      return s(i, {
        ...r,
        children: i,
        keyPath: [...r.keyPath, {
          type: S,
          key: e
        }]
      });
    }
  };
  Hr = true ? W : {
    id: "enumeration-plugin",
    canHandle: (e) => typeof e === "object" && e?.nodeType === M,
    transform: (e, t, n) => {
      const r = e[M];
      const s = {};
      for (const i in r) {
        const a = r[i];
        s[i] = n(a, {
          ...t,
          children: a,
          keyPath: [...t.keyPath, {
            type: M,
            key: i
          }]
        });
      }
      return (i) => {
        const a = typeof i === "number" ? i : i.count;
        const l = rn(s, a);
        if (isAwaitingValues(l) && typeof i === "object") return l(i);
        return l;
      };
    }
  };
  Fr = (e) => true ? W : {
    id: "plural-plugin",
    canHandle: (t) => typeof t === "object" && t?.nodeType === w,
    transform: (t, n, r) => {
      const s = t[w];
      const i = {};
      const a = t.variable ?? "count";
      const l = (n.plugins ?? []).filter((p) => p.id !== "insertion-string-plugin" && p.id !== "plural-string-plugin");
      const d = {
        id: "plural-string-plugin",
        canHandle: (p) => typeof p === "string" || Pl(p),
        transform: (p, m, A) => {
          if (m.keyPath.slice(n.keyPath.length).some((D) => D.type === $)) return A(p, {
            ...m,
            plugins: m.plugins?.filter((D) => D.id !== "plural-string-plugin")
          });
          if (Pl(p)) return (D) => Ml(p, D, m, l, A);
          const y = A(p, {
            ...m,
            children: p,
            plugins: l.filter((D) => D.id !== "intlayer-node-plugin")
          });
          return (D) => {
            const N = ln(y, D);
            return A(N, {
              ...m,
              plugins: l,
              children: N
            });
          };
        }
      };
      for (const p in s) {
        const m = s[p];
        i[p] = r(m, {
          ...n,
          children: m,
          keyPath: [...n.keyPath, {
            type: w,
            key: p
          }],
          plugins: [d, ...l]
        });
      }
      const u = String(e ?? n.locale ?? "en");
      return (p) => {
        const m = typeof p === "number" ? { [a]: p } : p;
        const A = Number(m[a]);
        const y = Dl(i, A, u);
        if (isAwaitingValues(y)) return y(m);
        return y;
      };
    }
  };
  Br = true ? W : {
    id: "condition-plugin",
    canHandle: (e) => typeof e === "object" && e?.nodeType === B,
    transform: (e, t, n) => {
      const r = e[B];
      const s = {};
      for (const i in r) {
        const a = r[i];
        s[i] = n(a, {
          ...t,
          children: a,
          keyPath: [...t.keyPath, {
            type: B,
            key: i
          }]
        });
      }
      return (i) => {
        const a = typeof i === "boolean" ? i : i.value;
        const l = Qt(s, a);
        if (isAwaitingValues(l) && typeof i === "object") return l(i);
        return l;
      };
    }
  };
  Gr = true ? W : ld(ln);
  Yr = true ? W : {
    id: "gender-plugin",
    canHandle: (e) => typeof e === "object" && e?.nodeType === G,
    transform: (e, t, n) => {
      const r = e[G];
      const s = {};
      for (const i in r) {
        const a = r[i];
        s[i] = n(a, {
          ...t,
          children: a,
          keyPath: [...t.keyPath, {
            type: G,
            key: i
          }]
        });
      }
      return (i) => {
        const a = typeof i === "object" && i !== null;
        const l = vl(s, a ? i.gender : i);
        if (isAwaitingValues(l) && a) return l(i);
        return l;
      };
    }
  };
  Kr = true ? W : {
    id: "select-plugin",
    canHandle: (e) => typeof e === "object" && e?.nodeType === Y,
    transform: (e, t, n) => {
      const r = e[Y];
      const s = {};
      for (const a in r) {
        const l = r[a];
        s[a] = n(l, {
          ...t,
          children: l,
          keyPath: [...t.keyPath, {
            type: Y,
            key: a
          }]
        });
      }
      const i = e.variable;
      return (a) => {
        const l = typeof a === "string" ? a : (i !== void 0 ? a?.[i] : void 0) ?? a?.value;
        const d = bl(s, l);
        if (isAwaitingValues(d) && typeof a === "object") return d(a);
        return d;
      };
    }
  };
  $r = (e) => true ? W : {
    id: "nested-plugin",
    canHandle: (t) => typeof t === "object" && (t?.nodeType === se || t?.nodeType === "n"),
    transform: (t, n) => resolveNesting(t[se].dictionaryKey, t[se].path, {
      ...n,
      locale: e ?? n.locale
    })
  };
  Vr = true ? W : {
    id: "file-plugin",
    canHandle: (e) => typeof e === "object" && e?.nodeType === V,
    transform: (e, t, n) => n(e.content, {
      ...t,
      children: e.content
    })
  };
});

// node_modules/@intlayer/core/dist/esm/interpreter/getContent/getContent.mjs
var bi, Pi, Wr, zr, yt;
var fn = f(() => {
  o();
  R();
  oe();
  ut();
  un();
  bi = (e, t) => [
    dn(e, t ? E.defaultLocale : void 0),
    Hr,
    Fr(e),
    Br,
    $r(e),
    Vr,
    Yr,
    Kr
  ];
  Pi = (e) => e !== W;
  Wr = (e = E.defaultLocale, t = true) => [...bi(e, t), Gr].filter(Pi);
  zr = (e, t) => {
    const n = /* @__PURE__ */ new Map();
    return (r, s = true, i = "") => {
      const a = X(r);
      const l = `${a}_${s}_${i}`;
      const d = n.get(l);
      if (d) return d;
      const u = [
        e,
        ...bi(a, s),
        ...t
      ].filter(Pi);
      n.set(l, u);
      return u;
    };
  };
  yt = (e, t, n = []) => le(e, {
    ...t,
    plugins: n
  });
});

// node_modules/@intlayer/core/dist/esm/interpreter/getDictionary.mjs
var jr, Z;
var _t = f(() => {
  o();
  R();
  Zt();
  de();
  Ir();
  Xt();
  fn();
  oe();
  jr = /* @__PURE__ */ new WeakSet();
  Z = (e, t, n) => {
    const { locale: r, selector: s } = false ? pn(t) : {
      locale: t,
      selector: void 0
    };
    const i = X(r);
    const a = false ? xl(e, i) : e;
    const l = lr(i, false ? Be(s) : "");
    const d = dr(a, l, n);
    if (d.hit) return d.content;
    const u = n ?? Wr(i);
    const p = false ? wl(a, s) : a;
    const m = (A) => {
      if (false) return Mi(A.metadata, i, E.defaultLocale);
      const y = {
        dictionaryKey: A.key,
        dictionaryPath: A.filePath,
        keyPath: [],
        plugins: u,
        nestedDictionaries: A.nestedDictionaries,
        eager: !jr.has(A)
      };
      jr.add(A);
      try {
        return yt(A.content, y, u);
      } finally {
        if (y.eager) jr.delete(A);
      }
    };
    if (p === null) return lt(a, l, null, n);
    if (Array.isArray(p)) return lt(a, l, p.map(m), n);
    return lt(a, l, m(p), n);
  };
});

// node_modules/@intlayer/core/dist/esm/live/readForRender.mjs
var qr = f(() => {
  o();
  he();
  _e();
});

// node_modules/@intlayer/config/dist/esm/defaultValues/analytics.mjs
var Xr = f(() => {
  o();
});

// node_modules/@intlayer/config/dist/esm/defaultValues/auth.mjs
var Qr = f(() => {
  o();
});

// node_modules/@intlayer/config/dist/esm/defaultValues/content.mjs
var mn, Ul;
var Zr = f(() => {
  o();
  mn = [
    "node_modules",
    "dist",
    "build",
    "out",
    ".intlayer",
    ".next",
    ".open-next",
    ".nuxt",
    ".nitro",
    ".output",
    ".expo",
    ".vercel",
    ".netlify",
    ".wrangler",
    ".turbo",
    ".tanstack",
    ".vinxi",
    ".react-router",
    ".svelte-kit",
    ".angular",
    ".astro",
    ".docusaurus",
    "storybook-static",
    ".cache",
    ".parcel-cache",
    ".git"
  ];
  Ul = [
    ...mn.map((e) => `**/${e}/**`),
    "**/*.test.*",
    "**/*.spec.*"
  ];
});

// node_modules/@intlayer/config/dist/esm/defaultValues/build.mjs
var Hl;
var wi = f(() => {
  o();
  Zr();
  Hl = [
    "**/*.{tsx,ts,js,mjs,cjs,jsx,vue,svelte,astro}",
    ...mn.map((e) => `!**/${e}/**`),
    "!**/*.config.*",
    "!**/*.test.*",
    "!**/*.spec.*",
    "!**/*.stories.*",
    "!**/*.d.ts",
    "!**/*.d.ts.map",
    "!**/*.map"
  ];
});

// node_modules/@intlayer/config/dist/esm/defaultValues/studio.mjs
var Jr = f(() => {
  o();
});

// node_modules/@intlayer/config/dist/esm/defaultValues/compiler.mjs
var xi = f(() => {
  o();
});

// node_modules/@intlayer/config/dist/esm/defaultValues/dictionary.mjs
var Tt;
var eo = f(() => {
  o();
  Tt = "__intlayerPreloaded";
});

// node_modules/@intlayer/config/dist/esm/defaultValues/editor.mjs
var to = f(() => {
  o();
});

// node_modules/@intlayer/config/dist/esm/defaultValues/internationalization.mjs
var $e, ne;
var no = f(() => {
  o();
  $e = ["en"];
  ne = "en";
});

// node_modules/@intlayer/config/dist/esm/defaultValues/liveContent.mjs
var ro = f(() => {
  o();
});

// node_modules/@intlayer/config/dist/esm/defaultValues/log.mjs
var ki;
var oo = f(() => {
  o();
  gt();
  ki = `${Cr}[intlayer] ${Ge}`;
});

// node_modules/@intlayer/config/dist/esm/defaultValues/routing.mjs
var so;
var io = f(() => {
  o();
  so = "prefix-no-default";
});

// node_modules/@intlayer/config/dist/esm/defaultValues/system.mjs
var Ui = f(() => {
  o();
});

// node_modules/@intlayer/config/dist/esm/defaultValues/index.mjs
var ye = f(() => {
  o();
  Xr();
  Qr();
  wi();
  Jr();
  xi();
  Zr();
  eo();
  to();
  no();
  ro();
  oo();
  io();
  Ui();
});

// node_modules/@intlayer/core/dist/esm/dictionaryManipulator/preloadedDynamicLoader.mjs
var ao;
var En = f(() => {
  o();
  ye();
  ao = (e, t) => {
    if (typeof e !== "object" || e === null) return void 0;
    const n = e[Tt];
    if (!n || n.locale !== t) return void 0;
    return n.dictionary;
  };
});

// node_modules/@intlayer/core/dist/esm/dictionaryManipulator/qualifiedDynamicLoader.mjs
var At = f(() => {
  o();
  ye();
  de();
});

// node_modules/@intlayer/core/dist/esm/dictionaryManipulator/plainDynamicLoader.mjs
var td, lo;
var uo = f(() => {
  o();
  R();
  En();
  At();
  td = (e) => {
    const t = [];
    const n = (r) => {
      if (r && !t.includes(r)) t.push(r);
    };
    n(e);
    n(e.split("-")[0]);
    n(E.defaultLocale);
    n(E.defaultLocale?.split("-")[0]);
    return t;
  };
  lo = (e, t) => {
    for (const n of td(t)) {
      const r = e[n];
      if (typeof r === "function") return {
        locale: n,
        loader: r
      };
    }
  };
});

// node_modules/@intlayer/core/dist/esm/dictionaryManipulator/dynamicDictionary.mjs
var hn, Bi, Gi, Yi, Ki, It, po, Nt;
var mo = f(() => {
  o();
  oe();
  qr();
  uo();
  En();
  de();
  At();
  hn = (e) => {
    const t = e.localeOrSelector ?? void 0;
    const { locale: n, selector: r } = false ? pn(_n({
      ...e,
      localeOrSelector: t
    })) : {
      locale: t ?? e.contextLocale,
      selector: void 0
    };
    return {
      locale: X(n),
      selector: r
    };
  };
  Bi = (e, t) => false ? {
    locale: e,
    metadataOnly: true
  } : e;
  Gi = (e, t, n, r) => {
    if (false) return rd(e, t, n, r);
    const s = lo(e, n);
    if (!s) return {
      itemAxisOpen: false,
      missed: true,
      chunks: []
    };
    return {
      itemAxisOpen: false,
      missed: false,
      chunks: [{
        cacheKey: `${t}.${s.locale}`,
        loader: s.loader,
        preloaded: ao(e, s.locale)
      }]
    };
  };
  Yi = (e, t, n) => {
    const { loaderMap: r, locale: s, selector: i, transform: a } = e;
    if (false) return od(n[0], r[gn], i);
    const l = Bi(s, i);
    const d = (p) => a(p, l);
    if (t.itemAxisOpen) return n.map(d);
    const [u] = n;
    return u ? d(u) : null;
  };
  Ki = (e) => e.itemAxisOpen ? [] : null;
  It = async (e) => {
    const { loaderMap: t, key: n, locale: r, selector: s } = e;
    const i = Gi(t, n, r, s);
    if (i.missed) return Ki(i);
    const a = await Promise.all(i.chunks.map((l) => l.preloaded ?? l.loader()));
    return Yi(e, i, a);
  };
  po = (e) => {
    const t = /* @__PURE__ */ new WeakMap();
    const n = ({ locale: l, selector: d, liveVersion: u }) => {
      const p = false ? `${l}|${Be(d)}` : l;
      return u === void 0 ? p : `${p}|${u}`;
    };
    const r = ({ liveVersion: l, resolveLiveDictionary: d }) => true ? e : (u, p) => nd(() => e(u, p), l, d);
    const s = (l) => {
      const d = l.resolveLiveDictionary ? void 0 : t.get(l.loaderMap)?.get(n(l))?.settled;
      if (d) return d;
      const u = Gi(l.loaderMap, l.key, l.locale, l.selector);
      if (u.missed) return { content: Ki(u) };
      if (!u.chunks.every((p) => p.preloaded)) return void 0;
      return { content: Yi({
        ...l,
        transform: r(l)
      }, u, u.chunks.map((p) => p.preloaded)) };
    };
    const i = (l) => {
      if (l.resolveLiveDictionary) return It({
        ...l,
        transform: r(l)
      });
      const d = t.get(l.loaderMap) ?? /* @__PURE__ */ new Map();
      t.set(l.loaderMap, d);
      const u = n(l);
      const p = d.get(u);
      if (p) return p.promise;
      const m = { promise: It({
        ...l,
        transform: r(l)
      }) };
      d.set(u, m);
      m.promise.then((A) => {
        m.settled = { content: A };
      }, () => d.delete(u));
      return m.promise;
    };
    const a = (l, d) => {
      let u;
      return (p, m, A) => {
        const y = {
          loaderMap: l,
          key: d,
          liveVersion: p.liveVersion,
          resolveLiveDictionary: p.resolveLiveDictionary,
          ...hn({
            ...p,
            dictionaryKey: d
          })
        };
        u = y;
        const D = s(y);
        if (D) return D;
        i(y).then((N) => {
          if (u === y) m(N);
        }, (N) => {
          if (u !== y) return;
          if (!A) throw N;
          A(N);
        });
      };
    };
    return {
      peek: s,
      load: i,
      createReader: a
    };
  };
  Nt = new Proxy(function e() {
  }, {
    get: (e, t) => {
      if (t === Symbol.toPrimitive || t === "toString" || t === "valueOf") return () => "";
      if (t === Symbol.iterator) return () => [][Symbol.iterator]();
      if (t === "then" || t === "nodeType" || typeof t === "string" && t.startsWith("_$")) return;
      return Nt;
    },
    apply: () => Nt,
    construct: () => ({})
  });
});

// node_modules/@intlayer/core/dist/esm/utils/checkIsURLAbsolute.mjs
var j;
var Te = f(() => {
  o();
  j = (e) => /^[a-zA-Z][a-zA-Z\d+\-.]*:/.test(e);
});

// node_modules/@intlayer/core/dist/esm/utils/getCookie.mjs
var ze;
var Rn = f(() => {
  o();
  ze = (e, t) => {
    try {
      const n = t ?? (typeof document !== "undefined" ? document.cookie : "");
      if (!n) return void 0;
      const r = n.split(";");
      for (let s = 0; s < r.length; s++) {
        const i = r[s]?.trim();
        if (!i) continue;
        const a = i.indexOf("=");
        if ((a >= 0 ? i.substring(0, a) : i) === e) {
          const l = a >= 0 ? i.substring(a + 1) : "";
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

// node_modules/@intlayer/core/dist/esm/utils/parseYaml.mjs
var jd, Bo;
var Go = f(() => {
  o();
  jd = /* @__PURE__ */ new Set([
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
  Bo = (e) => {
    const t = e.trim();
    if (!t) return null;
    let n = 0;
    const r = () => t[n];
    const s = () => t[n++];
    const i = () => n >= t.length;
    const a = () => {
      while (!i() && " \n	\r".includes(r())) n++;
    };
    const l = (h) => {
      s();
      let g = "";
      while (!i()) {
        const I = s();
        if (I === h) return g;
        if (I === "\\" && !i()) g += s();
        else g += I;
      }
      throw new SyntaxError("Unterminated string");
    };
    const d = (h) => {
      const g = n;
      while (!i() && !h.includes(r())) n++;
      return t.slice(g, n).trim();
    };
    const u = (h) => {
      if (jd.has(h) || /^0x[0-9a-fA-F]+$/.test(h) || h.startsWith("#")) return h;
      if (/^-?\d+(?:\.\d+)?(?:e[+-]?\d+)?$/i.test(h)) {
        if (h === "3.14159265359") return Math.PI;
        return Number(h);
      }
      return h;
    };
    const p = (h) => {
      a();
      if (i()) throw new SyntaxError("Unexpected end of input");
      const g = r();
      if (g === "[") return m();
      if (g === "{") return P();
      if (g === '"' || g === "'") return l(g);
      const I = d(h);
      if (!I) throw new SyntaxError("Empty token");
      return u(I);
    };
    const m = () => {
      s();
      const h = [];
      a();
      if (r() === "]") {
        s();
        return h;
      }
      while (true) {
        a();
        h.push(p(",]"));
        a();
        const g = s();
        if (g === "]") break;
        if (g !== ",") throw new SyntaxError("Expected ',' or ']' after array element");
        a();
        if (r() === "]") throw new SyntaxError("Trailing comma in array");
      }
      return h;
    };
    const A = () => {
      const h = y();
      s();
      a();
      const g = r();
      if (g === "{") return P();
      if (g === '"' || g === "'") return l(g);
      const I = t.indexOf("\n", n);
      const v = t.slice(n, I === -1 ? t.length : I);
      if (/:/.test(v)) return D(h);
      return u(d("\n"));
    };
    const y = () => {
      const h = t.lastIndexOf("\n", n - 1) + 1;
      let g = 0;
      for (let I = h; I < n && t[I] === " "; I++) g++;
      return g;
    };
    const D = (h = y()) => {
      const g = {};
      while (!i()) {
        const I = n;
        const v = I === 0 || t[I - 1] === "\n";
        a();
        const b = y();
        if (v && b <= h) {
          n = I;
          break;
        }
        if (r() === "-" || i()) {
          n = I;
          break;
        }
        const ge = r();
        const we = ge === '"' || ge === "'" ? l(ge) : d(":");
        if (i() || s() !== ":") break;
        a();
        if (r() === "\n") {
          s();
          const rt = n;
          a();
          const Ft = y();
          if (r() === "-") {
            g[we] = N();
            continue;
          } else if (Ft > b) {
            const Bt = t.indexOf("\n", n);
            const Hc = t.slice(n, Bt === -1 ? t.length : Bt);
            if (/:/.test(Hc)) {
              g[we] = D(b);
              continue;
            }
          }
          n = rt;
          g[we] = "";
          continue;
        }
        g[we] = u(d("\n"));
        if (r() === "\n") s();
      }
      return g;
    };
    const N = () => {
      const h = [];
      const g = y();
      while (!i()) {
        while (!i() && " \n	\r".includes(r()) && r() !== "-") s();
        if (i() || y() < g || r() !== "-") break;
        h.push(A());
      }
      return h;
    };
    const L = (h) => {
      const g = {};
      a();
      while (!i() && !h.includes(r())) {
        const I = r();
        const v = I === '"' || I === "'" ? l(I) : d(`:
${h}`);
        if (!v) return g;
        if (i() || s() !== ":") throw new SyntaxError("Expected ':' after key");
        if (r() === " ") s();
        while (!i() && " 	".includes(r())) s();
        if (i()) {
          g[v] = "";
          return g;
        }
        if (r() === "\n") {
          s();
          const ge = n;
          a();
          const we = y();
          if (r() === "-") {
            g[v] = N();
            a();
            continue;
          } else if (h === "" && we > 0) {
            const Ft = t.indexOf("\n", n);
            const Bt = t.slice(n, Ft === -1 ? t.length : Ft);
            if (/:/.test(Bt)) {
              g[v] = D(0);
              a();
              continue;
            }
          }
          n = ge;
          a();
          const rt = r();
          g[v] = "";
          if (rt && !h.includes(rt) && rt !== "-") continue;
          return g;
        }
        g[v] = p(h.includes("}") ? `,
${h}` : `
${h}`);
        if (i()) return g;
        const b = r();
        if (b === "," || b === "\n") {
          s();
          a();
          continue;
        }
        if (" 	".includes(b)) {
          while (!i() && " 	".includes(r())) s();
          if (r() === "\n") {
            s();
            a();
            continue;
          }
          if (i() || h.includes(r())) return g;
          continue;
        }
        if (h.includes(b)) return g;
      }
      return g;
    };
    const P = () => {
      s();
      a();
      if (r() === "}") {
        s();
        return {};
      }
      const h = L("}");
      if (r() !== "}") throw new SyntaxError("Expected '}' at end of object");
      s();
      return h;
    };
    const _ = (h) => {
      let g = 0;
      let I = null;
      for (let v = 0; v < h.length; v++) {
        const b = h[v];
        if (I) {
          if (b === "\\") v++;
          else if (b === I) I = null;
        } else if (b === '"' || b === "'") I = b;
        else if (b === "[" || b === "{") g++;
        else if (b === "]" || b === "}") g = Math.max(0, g - 1);
        else if (g === 0 && b === ":") {
          const ge = h[v + 1];
          if (!ge || " \n".includes(ge)) return true;
        }
      }
      return false;
    };
    if (t.startsWith("]") || t.startsWith("}")) throw new SyntaxError("Unexpected closing bracket");
    const F = t.startsWith("[") ? m() : t.startsWith("{") ? P() : _(t) ? L("") : p("");
    a();
    if (!i()) throw new SyntaxError("Unexpected trailing characters");
    return F;
  };
});

// node_modules/@intlayer/core/dist/esm/transpiler/translation/translation.mjs
var bt;
var Mn = f(() => {
  o();
  C();
  bt = (e) => U(S, e);
});

// node_modules/@intlayer/core/dist/esm/utils/defineLazyProperty.mjs
var Aa = f(() => {
  o();
});

// node_modules/@intlayer/core/dist/esm/utils/intlayerNodePrototype.mjs
var Ia, kf, os;
var Na = f(() => {
  o();
  Ia = /* @__PURE__ */ new Map();
  kf = (e, t) => Object.create(new Proxy(e, {
    get: (n, r, s) => {
      if (typeof r !== "string" || r === "constructor" || r in n) return Reflect.get(n, r, s);
      const { value: i } = s;
      if (i === null || i === void 0) return void 0;
      const a = Object(i)[r];
      return typeof a === "function" ? a.bind(i) : a;
    },
    has: (n, r) => r in n || typeof r === "string" && r !== "constructor" && t !== null && r in t
  }), {
    toString: { value() {
      return String(this.value ?? "");
    } },
    valueOf: { value() {
      return this.value;
    } },
    [Symbol.toPrimitive]: { value() {
      return this.value ?? "";
    } }
  });
  os = (e, t = Object.prototype) => {
    const n = typeof e;
    const r = e === null || e === void 0 ? null : n === "object" || n === "function" ? Object.getPrototypeOf(e) : n;
    let s = Ia.get(t);
    if (!s) {
      s = /* @__PURE__ */ new Map();
      Ia.set(t, s);
    }
    let i = s.get(r);
    if (!i) {
      i = kf(t, r === null ? null : Object.getPrototypeOf(Object(e)));
      s.set(r, i);
    }
    return i;
  };
});

// node_modules/@intlayer/core/dist/esm/utils/isSameKeyPath.mjs
var wn;
var La = f(() => {
  o();
  wn = (e, t) => e.every((n, r) => t[r] && t[r].key === n.key && t[r].type === n.type);
});

// node_modules/@intlayer/core/dist/esm/utils/isValidReactElement.mjs
var ss = f(() => {
  o();
});

// node_modules/@intlayer/core/dist/esm/utils/stringifyYaml.mjs
var Ra = f(() => {
  o();
});

// node_modules/@intlayer/core/dist/esm/utils/index.mjs
var qe = f(() => {
  o();
  Te();
  Aa();
  Rn();
  Q();
  Na();
  La();
  ss();
  He();
  Go();
  Ra();
});

// ../../main/flags.mjs
var va = f(() => {
  o();
});

// node_modules/@intlayer/core/dist/esm/flags/createFlagStore.mjs
var ls = f(() => {
  o();
});

// node_modules/@intlayer/core/dist/esm/flags/evaluateFlag.mjs
var ds = f(() => {
  o();
});

// node_modules/@intlayer/core/dist/esm/flags/flagContext.mjs
var Da;
var us = f(() => {
  o();
  oe();
  Rn();
  Da = Object.freeze({});
});

// node_modules/@intlayer/core/dist/esm/flags/getFlag.mjs
var X0;
var fs = f(() => {
  o();
  va();
  pt();
  he();
  _e();
  nn();
  ls();
  ds();
  us();
  X0 = Object.freeze({});
});

// node_modules/@intlayer/core/dist/esm/dictionaryManipulator/clientDictionaryChunks.mjs
var ba = f(() => {
  o();
  ye();
  fs();
  de();
  At();
});

// node_modules/@intlayer/core/dist/esm/dictionaryManipulator/dictionaryLocaleLoader.mjs
var By, Mt;
var Pa = f(() => {
  o();
  Mt = () => By;
});

// node_modules/@intlayer/core/dist/esm/dictionaryManipulator/editDictionaryByKeyPath.mjs
var kn;
var Ma = f(() => {
  o();
  C();
  kn = (e, t, n) => {
    let r = e;
    let s = null;
    let i = [];
    if (t.length === 0) return n;
    try {
      for (let a = 0; a < t.length; a++) {
        const l = t[a];
        s = r;
        if (l?.type === ee || l?.type === te) {
          i = [l.key];
          if (!r[l.key] || typeof r[l.key] !== "object") r[l.key] = {};
          r = r[l.key];
        }
        if (l?.type === S || l?.type === M || l?.type === w || l?.type === G || l?.type === Y) {
          i = [l.type, l.key];
          if (!r[l.type] || typeof r[l.type] !== "object") r[l.type] = {};
          if (!r[l.type][l.key] || typeof r[l.type][l.key] !== "object") r[l.type][l.key] = {};
          r = r[l.type][l.key];
        }
        if (l?.type === M || l?.type === w || l?.type === B) {
          if (l.type !== M && l.type !== w) {
            i = [l.type, l.key];
            r = r[l.type][l.key];
          }
        }
        if (l?.type === x || l?.type === k || l?.type === $) {
          i = [l.type];
          if (r[l.type] == null) r[l.type] = "";
          r = r[l.type];
        }
        if (l?.type === V) {
          i = ["content"];
          r = r.content;
        }
        const d = i[i.length - 1];
        if (a === t.length - 1 && s && d !== void 0) {
          let u = s;
          for (const p of i.slice(0, -1)) u = u[p];
          if (typeof n === "undefined") {
            if (Array.isArray(u)) {
              const p = Number(d);
              if (!Number.isNaN(p) && p >= 0 && p < u.length) u.splice(p, 1);
            } else delete u[d];
          } else u[d] = n;
        }
      }
      return e;
    } catch (a) {
      console.error("Cannot edit dictionary by key path", {
        dictionaryContent: e,
        keyPath: t,
        newValue: n
      }, a);
      return e;
    }
  };
});

// node_modules/@intlayer/core/dist/esm/dictionaryManipulator/getContentNodeByKeyPath.mjs
var Qe;
var wa = f(() => {
  o();
  C();
  Qe = (e, t, n) => {
    let r = e;
    for (const s of t) {
      while (r?.nodeType === S && s.type !== S) {
        const i = r[S];
        if (!i) break;
        r = (n && i[n]) ?? Object.values(i)[0];
      }
      if (s.type === ee || s.type === te) r = r?.[s.key];
      if (s.type === S || s.type === B || s.type === M || s.type === w || s.type === G || s.type === Y) r = r?.[s.type]?.[s.key];
      if (s.type === x || s.type === k || s.type === $ || s.type === V) r = r?.[s.type];
    }
    return structuredClone(r);
  };
});

// node_modules/@intlayer/core/dist/esm/dictionaryManipulator/getDefaultNode.mjs
var xa = f(() => {
  o();
  C();
});

// node_modules/@intlayer/core/dist/esm/dictionaryManipulator/getEmptyNode.mjs
var ka = f(() => {
  o();
  C();
});

// node_modules/@intlayer/core/dist/esm/dictionaryManipulator/getNestedDictionaryReferences.mjs
var Ua = f(() => {
  o();
  C();
});

// node_modules/@intlayer/core/dist/esm/dictionaryManipulator/getNodeChildren.mjs
var Ha = f(() => {
  o();
  C();
});

// node_modules/@intlayer/core/dist/esm/dictionaryManipulator/getNodeType.mjs
var Aw;
var ps = f(() => {
  o();
  C();
  ss();
  Aw = {
    [S]: true,
    [M]: true,
    [w]: true,
    [B]: true,
    [$]: true,
    [V]: true,
    [ee]: true,
    [te]: true,
    [se]: true,
    [dt]: true,
    [li]: true,
    [di]: true,
    [x]: true,
    [k]: true,
    [fr]: true,
    [pr]: true,
    [mr]: true,
    [G]: true,
    [Y]: true,
    [ui]: true,
    [fi]: true
  };
});

// node_modules/@intlayer/core/dist/esm/deepTransformPlugins/getMultilingualDictionary.mjs
var Fa = f(() => {
  o();
  ut();
  Mn();
});

// node_modules/@intlayer/core/dist/esm/dictionaryManipulator/mergeDictionaries.mjs
var ms = f(() => {
  o();
  R();
  Ke();
  Fa();
  ps();
});

// node_modules/@intlayer/core/dist/esm/dictionaryManipulator/qualifiedDictionaryDeclaration.mjs
var gs = f(() => {
  o();
  de();
});

// node_modules/@intlayer/core/dist/esm/dictionaryManipulator/mergeQualifiedDictionaries.mjs
var Ba = f(() => {
  o();
  R();
  Ke();
  ms();
  de();
  gs();
});

// node_modules/@intlayer/core/dist/esm/deepTransformPlugins/getLocalizedContent.mjs
var Ga = f(() => {
  o();
  Zt();
  un();
  ut();
});

// node_modules/@intlayer/core/dist/esm/dictionaryManipulator/orderDictionaries.mjs
var Es = f(() => {
  o();
  R();
});

// node_modules/@intlayer/core/dist/esm/dictionaryManipulator/normalizeDictionary.mjs
var Ya = f(() => {
  o();
  Ga();
  Mn();
  Es();
});

// node_modules/@intlayer/core/dist/esm/dictionaryManipulator/readMaybeGetter.mjs
var be;
var Ka = f(() => {
  o();
  be = (e) => typeof e === "function" ? e() : e;
});

// node_modules/@intlayer/core/dist/esm/dictionaryManipulator/removeContentNodeByKeyPath.mjs
var $a = f(() => {
  o();
  C();
});

// node_modules/@intlayer/core/dist/esm/dictionaryManipulator/renameContentNodeByKeyPath.mjs
var _s;
var Va = f(() => {
  o();
  C();
  _s = (e, t, n) => {
    let r = e;
    let s = null;
    let i = null;
    for (const a of n) {
      s = r;
      if (a.type === ee || a.type === te) {
        i = a.key;
        r = r[a.key];
      }
      if (a.type === S || a.type === M || a.type === w || a.type === B || a.type === G || a.type === Y) {
        i = a.type;
        r = r[a.type][a.key];
      }
      if (a.type === x || a.type === dt || a.type === k || a.type === $ || a.type === V) {
        i = a.type;
        r = r[a.type];
      }
    }
    if (s && i !== null) {
      if (Array.isArray(s)) s[i] = r;
      else {
        const a = {};
        for (const l of Object.keys(s)) if (l === i && typeof t !== "undefined") a[t] = r;
        else a[l] = s[l];
        Object.keys(s).forEach((l) => {
          delete s[l];
        });
        Object.assign(s, a);
      }
    }
    return e;
  };
});

// node_modules/@intlayer/core/dist/esm/dictionaryManipulator/toBuiltDictionary.mjs
var Wa = f(() => {
  o();
});

// node_modules/@intlayer/core/dist/esm/dictionaryManipulator/updateNodeChildren.mjs
var za = f(() => {
  o();
  C();
});

// node_modules/@intlayer/core/dist/esm/dictionaryManipulator/index.mjs
var Ze = f(() => {
  o();
  ba();
  Pa();
  mo();
  Ma();
  wa();
  xa();
  ka();
  Zt();
  Ua();
  Ha();
  ps();
  ms();
  Ba();
  Ya();
  Es();
  uo();
  En();
  de();
  gs();
  At();
  Ka();
  $a();
  Va();
  Wa();
  za();
});

// node_modules/@intlayer/editor/dist/esm/core/globalManager.mjs
var Za, ys, Ja, q, wt, Je;
var xt = f(() => {
  o();
  Za = "__intlayer_editor_manager__";
  ys = "__intlayer_editor_manager_events__";
  Ja = () => {
    if (typeof window === "undefined") return new EventTarget();
    const e = window;
    if (!e[ys]) e[ys] = new EventTarget();
    return e[ys];
  };
  q = () => {
    if (typeof window === "undefined") return null;
    return window[Za] ?? null;
  };
  wt = (e) => {
    if (typeof window !== "undefined") {
      const t = window;
      t[Za] = e;
    }
    Ja().dispatchEvent(new CustomEvent("change", { detail: e }));
  };
  Je = (e) => {
    const t = Ja();
    const n = (r) => {
      e(r.detail);
    };
    t.addEventListener("change", n);
    return () => {
      t.removeEventListener("change", n);
    };
  };
});

// node_modules/@intlayer/editor/dist/esm/messageKey.mjs
var et;
var tt = f(() => {
  o();
  et = (function(e) {
    e["INTLAYER_CLIENT_READY"] = "INTLAYER_CLIENT_READY";
    e["INTLAYER_ARE_YOU_THERE"] = "INTLAYER_ARE_YOU_THERE";
    e["INTLAYER_EDITOR_ACTIVATE"] = "INTLAYER_EDITOR_ACTIVATE";
    e["INTLAYER_EDITOR_ENABLED"] = "INTLAYER_EDITOR_ENABLED";
    e["INTLAYER_CONFIGURATION"] = "INTLAYER_CONFIGURATION";
    e["INTLAYER_CURRENT_LOCALE"] = "INTLAYER_CURRENT_LOCALE";
    e["INTLAYER_URL_CHANGE"] = "INTLAYER_URL_CHANGE";
    e["INTLAYER_LOCALE_CHANGE_REQUESTED"] = "INTLAYER_LOCALE_CHANGE_REQUESTED";
    e["INTLAYER_LOCALE_DICTIONARIES_CHANGED"] = "INTLAYER_LOCALE_DICTIONARIES_CHANGED";
    e["INTLAYER_DISTANT_DICTIONARIES_CHANGED"] = "INTLAYER_DISTANT_DICTIONARIES_CHANGED";
    e["INTLAYER_HOVERED_CONTENT_CHANGED"] = "INTLAYER_HOVERED_CONTENT_CHANGED";
    e["INTLAYER_FOCUSED_CONTENT_CHANGED"] = "INTLAYER_FOCUSED_CONTENT_CHANGED";
    e["INTLAYER_EDITED_CONTENT_CHANGED"] = "INTLAYER_EDITED_CONTENT_CHANGED";
    e["INTLAYER_IFRAME_CLICKED"] = "INTLAYER_IFRAME_CLICKED";
    e["INTLAYER_DISPLAYED_DICTIONARY_KEYS"] = "INTLAYER_DISPLAYED_DICTIONARY_KEYS";
    e["INTLAYER_HOST_THEME_CHANGED"] = "INTLAYER_HOST_THEME_CHANGED";
    return e;
  })({});
});

// node_modules/@intlayer/editor/dist/esm/components/ContentSelectorWrapper.mjs
var zy, ec, jy, qy, Xy, Qy, Pe, Zy, Jy, eT, tT, Ts, Fn;
var As = f(() => {
  o();
  qe();
  C();
  xt();
  tt();
  zy = 0.3;
  ec = [
    "mouseup",
    "touchend",
    "touchcancel"
  ];
  jy = (e) => {
    const t = e.focusedContent.value;
    const n = () => {
      for (const r of ec) document.removeEventListener(r, n, true);
      setTimeout(() => {
        if (e.focusedContent.value === t) e.focusedContent.set(null);
      });
    };
    for (const r of ec) document.addEventListener(r, n, true);
  };
  qy = (e) => e.parentElement ?? e.getRootNode().host ?? null;
  Xy = (e) => {
    const t = e.transform && e.transform !== "none" ? new DOMMatrixReadOnly(e.transform).m42 : 0;
    const n = Number.parseFloat(e.translate?.split(" ")[1] ?? "");
    return t + (Number.isNaN(n) ? 0 : n);
  };
  Qy = (e) => {
    let t = 0;
    for (let n = e; n; n = qy(n)) {
      const r = getComputedStyle(n);
      if (Number.parseFloat(r.opacity) < 1) t += Xy(r);
    }
    return t;
  };
  Pe = /* @__PURE__ */ new Map();
  Zy = (e, t) => {
    const n = t.compareDocumentPosition(e);
    if (n & Node.DOCUMENT_POSITION_DISCONNECTED) return true;
    return Boolean(n & Node.DOCUMENT_POSITION_FOLLOWING);
  };
  Jy = () => {
    let e = null;
    for (const n of Pe.keys()) {
      if (!n.isConnected) continue;
      if (!e || !Zy(n, e)) e = n;
    }
    const t = e ? Pe.get(e) : void 0;
    Pe.clear();
    t?.();
  };
  eT = (e, t) => {
    if (Pe.size === 0) queueMicrotask(Jy);
    Pe.set(e, t);
  };
  tT = typeof HTMLElement !== "undefined" ? HTMLElement : class {
  };
  Ts = class extends tT {
    _keyPathJson = "[]";
    _dictionaryKey = "";
    _editorEnabled = false;
    _isInIframe = false;
    _isSelected = false;
    _editedValue = void 0;
    _renderState = null;
    _selector = null;
    _unsubManager = null;
    /** Removes the listeners attached to the current manager's states */
    _unsubManagerState = null;
    static get observedAttributes() {
      return ["key-path", "dictionary-key"];
    }
    get dictionaryKey() {
      return this._dictionaryKey;
    }
    get filteredKeyPath() {
      return this._getFilteredKeyPath();
    }
    constructor() {
      super();
      const e = this.attachShadow({ mode: "open" });
      const t = document.createElement("style");
      t.textContent = ":host { display: contents; }";
      e.appendChild(t);
    }
    attributeChangedCallback(e, t, n) {
      if (e === "key-path") this._keyPathJson = n ?? "[]";
      else this._dictionaryKey = n ?? "";
      const r = q();
      if (r) this._updateEditedValue(r);
    }
    connectedCallback() {
      if (typeof window !== "undefined") this._isInIframe = window.self !== window.top;
      this._subscribeToManager();
      this._render();
    }
    disconnectedCallback() {
      this._unsubManager?.();
      this._unsubManager = null;
      this._unsubManagerState?.();
      this._unsubManagerState = null;
    }
    _getRawKeyPath() {
      try {
        return JSON.parse(this._keyPathJson);
      } catch {
        return [];
      }
    }
    _getFilteredKeyPath() {
      return this._getRawKeyPath().filter((e) => e.type !== S);
    }
    _updateEditedValue(e) {
      const t = this._getFilteredKeyPath();
      if (!this._dictionaryKey || t.length === 0) {
        this._editedValue = void 0;
        this._render();
        return;
      }
      const n = this._getRawKeyPath();
      const r = n[n.length - 1]?.type;
      if (r === x || r === k || r === $ || r === V) {
        this._editedValue = void 0;
        this._render();
        return;
      }
      let s = e.getContentValue(this._dictionaryKey, t);
      if (s !== null && s !== void 0 && typeof s === "object" && s.nodeType === S) {
        const i = e.currentLocale.value;
        s = i ? s[S][i] : void 0;
      }
      this._editedValue = s;
      this._render();
    }
    _updateIsSelected(e) {
      if (!e) {
        this._isSelected = false;
        Pe.delete(this);
        this._updateSelectorAttr();
        return;
      }
      const t = this._getFilteredKeyPath();
      const n = this._isSelected;
      this._isSelected = e.dictionaryKey === this._dictionaryKey && (e.keyPath?.length ?? 0) > 0 && wn(e.keyPath ?? [], t);
      this._updateSelectorAttr();
      if (this._isSelected && !n) eT(this, () => this._scrollIntoViewIfNeeded());
      else if (!this._isSelected) Pe.delete(this);
    }
    /**
    * Scrolls the selected content to 30vh, unless it is already fully visible
    * in this frame's viewport.
    */
    _scrollIntoViewIfNeeded() {
      const e = this._selector?.shadowRoot?.querySelector(".wrapper");
      if (!e) return;
      const t = e.getBoundingClientRect();
      const n = t.top - Qy(e);
      const r = n + t.height;
      if (n >= 0 && r <= window.innerHeight && !this._isCoveredAt((t.left + t.right) / 2, n + 1)) return;
      window.scrollBy({
        top: n - window.innerHeight * zy,
        behavior: "smooth"
      });
    }
    /**
    * Whether another element (a fixed navbar, a sticky header…) is painted over
    * this content at the given viewport point.
    */
    _isCoveredAt(e, t) {
      const n = this.getRootNode();
      if (typeof n.elementFromPoint !== "function") return false;
      const r = n.elementFromPoint(e, t);
      return Boolean(r) && !this.contains(r);
    }
    _updateSelectorAttr() {
      if (!this._selector) return;
      if (this._isSelected) this._selector.setAttribute("is-selecting", "");
      else this._selector.removeAttribute("is-selecting");
    }
    _subscribeToManager() {
      const e = q();
      if (e) this._setupManagerSubscriptions(e);
      this._unsubManager = Je((t) => {
        this._unsubManagerState?.();
        this._unsubManagerState = null;
        if (t) this._setupManagerSubscriptions(t);
        else {
          this._editorEnabled = false;
          this._isSelected = false;
          this._editedValue = void 0;
          this._render();
        }
      });
    }
    _setupManagerSubscriptions(e) {
      this._editorEnabled = e.editorEnabled.value ?? false;
      this._updateIsSelected(e.focusedContent.value);
      this._updateEditedValue(e);
      const t = (s) => {
        this._editorEnabled = s.detail;
        this._render();
      };
      const n = (s) => {
        this._updateIsSelected(s.detail);
      };
      const r = () => {
        this._updateEditedValue(e);
      };
      e.editorEnabled.addEventListener("change", t);
      e.focusedContent.addEventListener("change", n);
      e.editedContent.addEventListener("change", r);
      this._unsubManagerState = () => {
        e.editorEnabled.removeEventListener("change", t);
        e.focusedContent.removeEventListener("change", n);
        e.editedContent.removeEventListener("change", r);
      };
    }
    _handlePress(e) {
      e.stopPropagation();
      const t = q();
      if (!t) return;
      t.focusedContent.set({
        dictionaryKey: this._dictionaryKey,
        keyPath: this._getFilteredKeyPath()
      });
    }
    _handleHover(e) {
      e.stopPropagation();
      q()?.messenger.send(`${"INTLAYER_HOVERED_CONTENT_CHANGED"}/post`, {
        dictionaryKey: this._dictionaryKey,
        keyPath: this._getFilteredKeyPath()
      });
    }
    _handleUnhover(e) {
      e.stopPropagation();
      q()?.messenger.send(`${"INTLAYER_HOVERED_CONTENT_CHANGED"}/post`, null);
    }
    _handleClickOutside(e) {
      e.stopPropagation();
      if (e.target !== this._selector) return;
      if (!this._isSelected) return;
      const t = q();
      if (!t) return;
      const n = (e.detail?.originalEvent?.composedPath() ?? []).filter((r) => r instanceof HTMLElement && r.tagName === "INTLAYER-CONTENT-SELECTOR-WRAPPER");
      if (n.some((r) => r.dictionaryKey === this._dictionaryKey && wn(r.filteredKeyPath, this._getFilteredKeyPath()))) {
        this._selector?.setAttribute("is-selecting", "");
        return;
      }
      if (n.length > 0) {
        jy(t);
        return;
      }
      t.focusedContent.set(null);
    }
    _render() {
      const e = this._isInIframe && this._editorEnabled;
      const t = this._editedValue;
      const n = !e ? "simple" : typeof t === "string" || typeof t === "number" || typeof t === "boolean" ? "wrapped-text" : "wrapped-slot";
      if (this._renderState !== n) {
        this._rebuildContent(n);
        return;
      }
      if (n !== "simple" && this._selector) {
        this._updateSelectorAttr();
        if (n === "wrapped-text" && this._selector.firstChild?.nodeType === Node.TEXT_NODE) this._selector.firstChild.data = String(t);
      }
    }
    _rebuildContent(e) {
      const t = this.shadowRoot;
      while (t.childNodes.length > 1) t.removeChild(t.lastChild);
      this._selector = null;
      if (e === "simple") t.appendChild(document.createElement("slot"));
      else {
        const n = document.createElement("intlayer-content-selector");
        this._selector = n;
        if (this._isSelected) n.setAttribute("is-selecting", "");
        n.addEventListener("intlayer:press", (r) => this._handlePress(r));
        n.addEventListener("intlayer:hover", (r) => this._handleHover(r));
        n.addEventListener("intlayer:unhover", (r) => this._handleUnhover(r));
        n.addEventListener("intlayer:click-outside", (r) => this._handleClickOutside(r));
        if (e === "wrapped-text") n.appendChild(document.createTextNode(String(this._editedValue)));
        else n.appendChild(document.createElement("slot"));
        t.appendChild(n);
      }
      this._renderState = e;
    }
  };
  Fn = () => {
    if (typeof customElements === "undefined") return;
    if (!customElements.get("intlayer-content-selector-wrapper")) customElements.define("intlayer-content-selector-wrapper", Ts);
  };
});

// node_modules/@intlayer/editor/dist/esm/core/selectionClick.mjs
var tc, nc, Bn;
var Is = f(() => {
  o();
  tc = /* @__PURE__ */ new WeakSet();
  nc = (e) => {
    tc.add(e);
  };
  Bn = (e) => tc.has(e);
});

// node_modules/@intlayer/editor/dist/esm/components/isInteractiveClickTarget.mjs
var nT, rc, oc, sc;
var ic = f(() => {
  o();
  nT = [
    "a[href]",
    "button",
    "input",
    "select",
    "textarea",
    "label",
    "summary",
    "option",
    "video[controls]",
    "audio[controls]",
    '[contenteditable=""]',
    '[contenteditable="true"]',
    "[onclick]",
    ...[
      "button",
      "link",
      "checkbox",
      "radio",
      "switch",
      "tab",
      "menuitem",
      "menuitemcheckbox",
      "menuitemradio",
      "option",
      "combobox",
      "slider",
      "spinbutton",
      "textbox"
    ].map((e) => `[role="${e}"]`)
  ].join(",");
  rc = "intlayer-";
  oc = (e) => {
    if (e.localName.startsWith(rc)) return true;
    const t = e.getRootNode();
    return t instanceof ShadowRoot && t.host.localName.startsWith(rc);
  };
  sc = (e) => {
    const t = e.composedPath().filter((r) => r instanceof Element);
    const n = t.findLastIndex(oc);
    return t.some((r, s) => {
      if (oc(r)) return false;
      if (r.matches(nT)) return true;
      return s > n && getComputedStyle(r).cursor === "pointer";
    });
  };
});

// node_modules/@intlayer/editor/dist/esm/components/ContentSelector.mjs
var ac, rT, oT, sT, Ns, Gn;
var Ls = f(() => {
  o();
  Is();
  As();
  ic();
  ac = 250;
  rT = `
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

  /*
   * Text content lays out inline, so the outline follows its line fragments
   * instead of framing the whole block.
   */
  .wrapper[data-text] {
    display: inline;
  }

  .wrapper[data-text][data-active] {
    outline: 2px solid currentColor;
  }
`;
  oT = (e) => {
    const t = e.assignedNodes({ flatten: true });
    return t.length > 0 && t.every((n) => n.nodeType === Node.TEXT_NODE);
  };
  sT = typeof HTMLElement !== "undefined" ? HTMLElement : class {
  };
  Ns = class extends sT {
    _isSelecting = false;
    _pressDuration = ac;
    _isHovered = false;
    _isSelectingState = false;
    _wrapper;
    _pressTimer = null;
    _clickOutsideHandler = null;
    static get observedAttributes() {
      return ["is-selecting", "press-duration"];
    }
    get isSelecting() {
      return this._isSelecting;
    }
    set isSelecting(e) {
      this._isSelecting = e;
      this._updateActiveState();
    }
    get pressDuration() {
      return this._pressDuration;
    }
    set pressDuration(e) {
      this._pressDuration = e;
    }
    constructor() {
      super();
      const e = this.attachShadow({ mode: "open" });
      const t = document.createElement("style");
      t.textContent = rT;
      e.appendChild(t);
      const n = document.createElement("span");
      n.className = "wrapper";
      n.setAttribute("role", "button");
      n.setAttribute("tabindex", "0");
      const r = document.createElement("slot");
      n.appendChild(r);
      e.appendChild(n);
      this._wrapper = n;
      r.addEventListener("slotchange", () => n.toggleAttribute("data-text", oT(r)));
      n.addEventListener("mousedown", () => this._handleMouseDown());
      n.addEventListener("mouseup", () => this._handleMouseUpOrLeave());
      n.addEventListener("mouseleave", () => this._handleMouseUpOrLeave());
      n.addEventListener("mouseenter", () => this._handleMouseEnter());
      n.addEventListener("click", (s) => this._handleClick(s));
      n.addEventListener("touchstart", () => this._handleMouseDown());
      n.addEventListener("touchend", () => this._handleMouseUpOrLeave());
      n.addEventListener("touchcancel", () => this._handleMouseUpOrLeave());
      n.addEventListener("blur", () => this._handleBlur());
    }
    attributeChangedCallback(e, t, n) {
      if (e === "is-selecting") {
        this._isSelecting = n !== null;
        this._updateActiveState();
      } else if (e === "press-duration") this._pressDuration = n !== null ? parseInt(n, 10) : ac;
    }
    connectedCallback() {
      this._clickOutsideHandler = (e) => {
        if (!this._isSelecting && !this._isSelectingState) return;
        if (!e.composedPath().includes(this)) {
          this._clearPressTimer();
          this._isSelectingState = false;
          this._isSelecting = false;
          this.removeAttribute("is-selecting");
          this._dispatch("intlayer:click-outside", { originalEvent: e });
          this._updateActiveState();
        }
      };
      document.addEventListener("mousedown", this._clickOutsideHandler);
      document.addEventListener("touchstart", this._clickOutsideHandler);
    }
    disconnectedCallback() {
      if (this._clickOutsideHandler) {
        document.removeEventListener("mousedown", this._clickOutsideHandler);
        document.removeEventListener("touchstart", this._clickOutsideHandler);
        this._clickOutsideHandler = null;
      }
      this._clearPressTimer();
    }
    _updateActiveState() {
      if (this._isSelecting || this._isSelectingState || this._isHovered) this._wrapper.setAttribute("data-active", "");
      else this._wrapper.removeAttribute("data-active");
    }
    _clearPressTimer() {
      if (this._pressTimer !== null) {
        clearTimeout(this._pressTimer);
        this._pressTimer = null;
      }
    }
    _dispatch(e, t) {
      this.dispatchEvent(new CustomEvent(e, {
        detail: t,
        bubbles: true,
        composed: true
      }));
    }
    _select() {
      this._clearPressTimer();
      this._isSelectingState = true;
      this._updateActiveState();
      this._dispatch("intlayer:press");
    }
    _handleMouseDown() {
      this._clearPressTimer();
      this._pressTimer = setTimeout(() => this._select(), this._pressDuration);
    }
    _handleMouseEnter() {
      this._isHovered = true;
      this._updateActiveState();
      this._dispatch("intlayer:hover");
    }
    _handleMouseUpOrLeave() {
      if (this._isHovered) {
        this._isHovered = false;
        this._dispatch("intlayer:unhover");
      }
      this._clearPressTimer();
      this._updateActiveState();
    }
    _handleClick(e) {
      if (Bn(e)) return;
      const t = e.metaKey || e.ctrlKey;
      if (this._isSelecting || this._isSelectingState || t) {
        e.preventDefault();
        e.stopPropagation();
        if (t) this._select();
        return;
      }
      if (sc(e)) return;
      nc(e);
      this._select();
    }
    _handleBlur() {
      this._isSelectingState = false;
      this._updateActiveState();
    }
  };
  Gn = () => {
    if (typeof customElements === "undefined") return;
    if (!customElements.get("intlayer-content-selector")) customElements.define("intlayer-content-selector", Ns);
    Fn();
  };
});

// node_modules/@intlayer/editor/dist/esm/compareUrls.mjs
var cc;
var lc = f(() => {
  o();
  cc = (e, t) => {
    try {
      const n = new URL(e);
      const r = new URL(t);
      if (n.protocol !== r.protocol || n.hostname !== r.hostname || n.port !== r.port) return false;
      const s = n.pathname.replace(/\/$/, "");
      const i = r.pathname.replace(/\/$/, "");
      if (s !== "" && i !== "" && s !== i) return false;
      return true;
    } catch (n) {
      console.error("Invalid URL(s)", n, {
        url1: e,
        url2: t
      });
      return false;
    }
  };
});

// node_modules/@intlayer/editor/dist/esm/core/CrossFrameMessenger.mjs
var dc, Yn;
var Rs = f(() => {
  o();
  lc();
  dc = () => Math.random().toString(36).slice(2);
  Yn = class {
    senderId;
    _config;
    _subscribers = /* @__PURE__ */ new Map();
    _windowHandler = null;
    /** Tracks recently processed messageIds to discard duplicates (same payload sent to multiple origins) */
    _seenMessageIds = /* @__PURE__ */ new Set();
    /** Origins already reported as rejected, to warn only once per origin */
    _warnedRejectedOrigins = /* @__PURE__ */ new Set();
    constructor(e) {
      this._config = e;
      this.senderId = dc();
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
      const n = {
        type: e,
        data: t,
        senderId: this.senderId,
        messageId: dc()
      };
      for (const r of this._config.allowedOrigins) if (r) this._config.postMessageFn(n, r);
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
      const { type: n, data: r, senderId: s, messageId: i } = t;
      if (!n || typeof n !== "string") return;
      if (s === this.senderId) return;
      if (i) {
        if (this._seenMessageIds.has(i)) return;
        this._seenMessageIds.add(i);
        if (this._seenMessageIds.size > 200) this._seenMessageIds.clear();
      }
      const { allowedOrigins: a } = this._config;
      if (!(!a || a.length === 0 || a.includes("*") || a.filter((d) => Boolean(d) && d !== "").some((d) => cc(d, e.origin)))) {
        if (n.startsWith("INTLAYER") && !this._warnedRejectedOrigins.has(e.origin)) {
          this._warnedRejectedOrigins.add(e.origin);
          console.warn(`[intlayer] Ignored editor message "${n}" from origin "${e.origin}" \u2014 not in allowed origins [${a.join(", ")}]. Check the editor.url / studio.url configuration.`);
        }
        return;
      }
      const l = this._subscribers.get(n);
      if (l) for (const d of l) d(r, s);
    }
  };
});

// node_modules/@intlayer/editor/dist/esm/core/CrossFrameStateManager.mjs
var ae;
var Ss = f(() => {
  o();
  ae = class extends EventTarget {
    _value;
    _key;
    _messenger;
    _options;
    _unsubscribers = [];
    constructor(e, t, n = {}) {
      super();
      this._key = e;
      this._messenger = t;
      this._options = {
        emit: n.emit ?? true,
        receive: n.receive ?? true
      };
      if (n.initialValue !== void 0) this._value = n.initialValue;
    }
    get value() {
      return this._value;
    }
    /**
    * Update the value locally and broadcast it to other frames if emit is enabled.
    *
    * Accepts either a concrete value or an updater function. An updater is applied
    * against the current value first, so the function itself is never handed to
    * `postMessage` — doing so throws `DataCloneError`, since functions are not
    * structured-cloneable.
    */
    set(e) {
      const t = typeof e === "function" ? e(this._value) : e;
      this._value = t;
      this.dispatchEvent(new CustomEvent("change", { detail: t }));
      if (this._options.emit) this._messenger.send(`${this._key}/post`, t);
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
        const e = this._messenger.subscribe(`${this._key}/get`, (t, n) => {
          if (n === this._messenger.senderId) return;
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
var iT, Kn;
var Cs = f(() => {
  o();
  tt();
  Is();
  iT = () => {
    for (const e of ["mousedown", "click"]) window.dispatchEvent(new MouseEvent(e, {
      bubbles: true,
      cancelable: true,
      view: window
    }));
  };
  Kn = class {
    _messenger;
    _clickHandler = null;
    _unsubscribeMerge = null;
    constructor(e) {
      this._messenger = e;
    }
    startInterceptor() {
      if (typeof window === "undefined") return;
      this._clickHandler = (e) => {
        if (Bn(e)) return;
        this._messenger.send("INTLAYER_IFRAME_CLICKED");
      };
      window.addEventListener("click", this._clickHandler);
    }
    startMerger() {
      this._unsubscribeMerge = this._messenger.subscribe("INTLAYER_IFRAME_CLICKED", iT);
    }
    stopInterceptor() {
      if (this._clickHandler) {
        window.removeEventListener("click", this._clickHandler);
        this._clickHandler = null;
      }
    }
    stopMerger() {
      this._unsubscribeMerge?.();
      this._unsubscribeMerge = null;
    }
  };
});

// node_modules/@intlayer/editor/dist/esm/core/sharedWindowState.mjs
var kt;
var Os = f(() => {
  o();
  kt = (e) => {
    const t = `__intlayer_shared_${e}__`;
    const n = () => {
      const r = {
        isSet: false,
        value: void 0,
        eventTarget: new EventTarget()
      };
      if (typeof window === "undefined") return r;
      const s = window;
      s[t] ??= r;
      return s[t];
    };
    return {
      get: () => {
        const r = n();
        return r.isSet ? r.value : void 0;
      },
      set: (r, s) => {
        const i = n();
        i.isSet = true;
        i.value = r;
        i.eventTarget.dispatchEvent(new CustomEvent("change", { detail: {
          value: r,
          sourceId: s
        } }));
      },
      subscribe: (r) => {
        const { eventTarget: s } = n();
        const i = (a) => {
          const { value: l, sourceId: d } = a.detail;
          r(l, d);
        };
        s.addEventListener("change", i);
        return () => s.removeEventListener("change", i);
      }
    };
  };
});

// node_modules/@intlayer/editor/dist/esm/core/UrlStateManager.mjs
var $n;
var vs = f(() => {
  o();
  tt();
  $n = class {
    _messenger;
    _originalPushState = null;
    _originalReplaceState = null;
    _listeners = [];
    constructor(e) {
      this._messenger = e;
    }
    start() {
      if (typeof window === "undefined") return;
      const e = () => {
        this._messenger.send(`${"INTLAYER_URL_CHANGE"}/post`, window.location.pathname);
      };
      this._originalPushState = history.pushState;
      this._originalReplaceState = history.replaceState;
      const t = (n) => function(...r) {
        n.apply(this, r);
        window.dispatchEvent(new Event("locationchange"));
      };
      history.pushState = t(this._originalPushState);
      history.replaceState = t(this._originalReplaceState);
      for (const n of [
        "locationchange",
        "popstate",
        "hashchange",
        "load"
      ]) {
        const r = e;
        window.addEventListener(n, r);
        this._listeners.push([n, r]);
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

// ../../unmerged_dictionary/app.json
var fc;
var uc = f(() => {
  fc = [{ key: "app", content: { description: { nodeType: "translation", translation: { en: "No bundler. Module resolution is handled entirely by the browser via an import map generated from the Intlayer configuration.", es: "Sin empaquetador. La resoluci\xF3n de m\xF3dulos es completamente manejada por el navegador mediante un mapa de importaciones generado desde la configuraci\xF3n de Intlayer.", fr: "Aucun bundler. La r\xE9solution des modules est enti\xE8rement g\xE9r\xE9e par le navigateur via une import map g\xE9n\xE9r\xE9e depuis la configuration Intlayer." } }, langLabel: { nodeType: "translation", translation: { en: "Language", es: "Idioma", fr: "Langue" } }, title: { nodeType: "translation", translation: { en: "Hello from Vanilla JS + Intlayer!", es: "\xA1Hola desde Vanilla JS + Intlayer!", fr: "Bonjour depuis Vanilla JS + Intlayer !" } } }, location: "hybrid", localId: "app::local::src/app.content.mjs", filePath: "src/app.content.mjs" }];
});

// ../../main/unmerged_dictionaries.mjs
var mc = {};
ot(mc, {
  default: () => lT,
  getUnmergedDictionaries: () => cT
});
var pc, cT, lT;
var gc = f(() => {
  o();
  uc();
  pc = {
    "app": fc
  };
  cT = () => pc;
  lT = pc;
});

// node_modules/@intlayer/editor/dist/esm/core/EditorStateManager.mjs
var Ds, bs, dT, uT, fT, Vn;
var Ps = f(() => {
  o();
  Ze();
  C();
  tt();
  Rs();
  Ss();
  Cs();
  Os();
  vs();
  Ds = 3e3;
  bs = 1e4;
  dT = (e) => typeof e === "object" && e !== null && typeof e.isActivated === "boolean";
  uT = kt("edited_content");
  fT = kt("focused_content");
  Vn = class {
    messenger;
    editorEnabled;
    focusedContent;
    localeDictionaries;
    editedContent;
    configuration;
    currentLocale;
    displayedDictionaryKeys;
    _urlManager;
    _iframeInterceptor;
    _mode;
    _configuration;
    _unsubAreYouThere = null;
    _unsubActivate = null;
    _unsubClientReady = null;
    _clientHeartbeatTimer = null;
    _lastClientReadyAt = 0;
    _displayedKeysObserver = null;
    _displayedKeysTimer = null;
    _displayedKeysListeners = [];
    _unsubDisplayedKeysGet = null;
    _stopSharedStateSyncs = [];
    constructor(e) {
      this._mode = e.mode;
      this._configuration = e.configuration;
      this.messenger = new Yn(e.messenger);
      this.editorEnabled = new ae("INTLAYER_EDITOR_ENABLED", this.messenger, {
        emit: false,
        receive: true,
        initialValue: false
      });
      this.focusedContent = new ae("INTLAYER_FOCUSED_CONTENT_CHANGED", this.messenger, {
        emit: true,
        receive: true,
        initialValue: null
      });
      this.localeDictionaries = new ae("INTLAYER_LOCALE_DICTIONARIES_CHANGED", this.messenger);
      this.editedContent = new ae("INTLAYER_EDITED_CONTENT_CHANGED", this.messenger);
      this.configuration = new ae("INTLAYER_CONFIGURATION", this.messenger, {
        emit: true,
        receive: false,
        ...e.configuration ? { initialValue: e.configuration } : {}
      });
      this.currentLocale = new ae("INTLAYER_CURRENT_LOCALE", this.messenger, {
        emit: e.mode === "client",
        receive: e.mode === "editor"
      });
      this.displayedDictionaryKeys = new ae("INTLAYER_DISPLAYED_DICTIONARY_KEYS", this.messenger, {
        emit: e.mode === "client",
        receive: e.mode === "editor",
        initialValue: e.mode === "client" ? [] : void 0
      });
      this._urlManager = new $n(this.messenger);
      this._iframeInterceptor = new Kn(this.messenger);
    }
    start() {
      this.messenger.start();
      this.editorEnabled.start();
      this.focusedContent.start();
      this.localeDictionaries.start();
      this.editedContent.start();
      this.configuration.start();
      this.currentLocale.start();
      this.displayedDictionaryKeys.start();
      this._stopSharedStateSyncs = [this._syncWithSharedState(this.editedContent, uT, (e) => Object.keys(e).length > 0), this._syncWithSharedState(this.focusedContent, fT)];
      if (this._mode === "client") {
        this._urlManager.start();
        this._iframeInterceptor.startInterceptor();
        this._loadDictionaries();
        this._startDisplayedDictionariesTracking();
        this.messenger.send(`${"INTLAYER_EDITED_CONTENT_CHANGED"}/get`);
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
      this._stopClientHeartbeat();
      this.messenger.stop();
      this.editorEnabled.stop();
      this.focusedContent.stop();
      this.localeDictionaries.stop();
      this.editedContent.stop();
      this.configuration.stop();
      this.currentLocale.stop();
      this.displayedDictionaryKeys.stop();
      this._stopDisplayedDictionariesTracking();
      for (const e of this._stopSharedStateSyncs) e();
      this._stopSharedStateSyncs = [];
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
      this.messenger.send("INTLAYER_ARE_YOU_THERE");
      this.messenger.send(`${"INTLAYER_EDITOR_ENABLED"}/post`, true);
    }
    /**
    * EDITOR mode: asks the client to switch locale. Covers applications whose
    * locale is held in memory or storage only (no locale segment in the URL).
    */
    requestLocaleChange(e) {
      if (this._mode !== "editor") return;
      this.messenger.send("INTLAYER_LOCALE_CHANGE_REQUESTED", e);
    }
    /**
    * CLIENT mode: subscribes to the locale changes requested by the editor.
    * Returns an unsubscribe function.
    */
    onLocaleChangeRequested(e) {
      if (this._mode !== "client") return () => {
      };
      return this.messenger.subscribe("INTLAYER_LOCALE_CHANGE_REQUESTED", e);
    }
    setFocusedContentKeyPath(e) {
      const t = this.focusedContent.value;
      if (!t) return;
      this.focusedContent.set({
        ...t,
        keyPath: e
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
      const n = this.editedContent.value ?? {};
      this.editedContent.set({
        ...n,
        [e]: {
          ...n[e],
          content: t
        }
      });
    }
    addContent(e, t, n = [], r = true) {
      const s = this.editedContent.value ?? {};
      const i = (this.localeDictionaries.value ?? {})[e]?.content;
      const a = structuredClone(s[e]?.content ?? i);
      let l = n;
      if (!r) {
        let u = 0;
        const p = n.slice(0, -1);
        const m = n[n.length - 1];
        let A = m.key;
        while (typeof Qe(a, l) !== "undefined") {
          u++;
          A = u === 0 ? m.key : `${m.key} (${u})`;
          l = [...p, {
            ...m,
            key: A
          }];
        }
      }
      const d = kn(a, l, t);
      this.editedContent.set({
        ...s,
        [e]: {
          ...s[e],
          content: d
        }
      });
    }
    renameContent(e, t, n = []) {
      const r = this.editedContent.value ?? {};
      const s = (this.localeDictionaries.value ?? {})[e]?.content;
      const i = structuredClone(r[e]?.content ?? s);
      const a = _s(i, t, n);
      this.editedContent.set({
        ...r,
        [e]: {
          ...r[e],
          content: a
        }
      });
    }
    removeContent(e, t) {
      const n = this.editedContent.value ?? {};
      const r = (this.localeDictionaries.value ?? {})[e]?.content;
      const s = structuredClone(n[e]?.content ?? r);
      const i = Qe(r, t);
      const a = kn(s, t, i);
      this.editedContent.set({
        ...n,
        [e]: {
          ...n[e],
          content: a
        }
      });
    }
    restoreContent(e) {
      const { [e]: t, ...n } = this.editedContent.value ?? {};
      this.editedContent.set(n);
    }
    getContentValue(e, t) {
      const n = this.editedContent.value;
      if (!n) return void 0;
      const r = t.filter((a) => a.type !== S);
      const s = this.localeDictionaries.value;
      if (e.includes(":local:") || e.includes(":remote:")) {
        if (s && !(e in s)) return;
        const a = n[e]?.content ?? {};
        return Qe(a, r, this.currentLocale.value);
      }
      const i = Object.keys(n).filter((a) => a.startsWith(`${e}:`) && (!s || a in s));
      for (const a of i) {
        const l = n[a]?.content ?? {};
        const d = Qe(l, r, this.currentLocale.value);
        if (d) return d;
      }
    }
    /**
    * Mirrors a state with the managers of the same window, seeding it with the
    * shared value when there is one. Returns a function stopping the sync.
    */
    _syncWithSharedState(e, t, n = () => true) {
      let r = false;
      const s = (d) => {
        r = true;
        e.set(d);
        r = false;
      };
      const i = (d) => {
        if (r) return;
        t.set(d.detail, this.messenger.senderId);
      };
      e.addEventListener("change", i);
      const a = t.subscribe((d, u) => {
        if (u !== this.messenger.senderId) s(d);
      });
      const l = t.get();
      if (l !== void 0 && n(l)) s(l);
      return () => {
        e.removeEventListener("change", i);
        a();
      };
    }
    _scanDisplayedDictionaryKeys() {
      if (typeof document === "undefined") return;
      const e = document.querySelectorAll("intlayer-content-selector-wrapper[dictionary-key]");
      const t = Array.from(new Set(Array.from(e).map((n) => n.getAttribute("dictionary-key") ?? "").filter(Boolean)));
      this.displayedDictionaryKeys.set(t);
    }
    _startDisplayedDictionariesTracking() {
      if (typeof document === "undefined" || typeof MutationObserver === "undefined") return;
      const e = () => {
        if (this._displayedKeysTimer) clearTimeout(this._displayedKeysTimer);
        this._displayedKeysTimer = setTimeout(() => this._scanDisplayedDictionaryKeys(), 100);
      };
      this._displayedKeysObserver = new MutationObserver(e);
      this._displayedKeysObserver.observe(document.body, {
        childList: true,
        subtree: true
      });
      for (const t of ["locationchange", "popstate"]) {
        const n = e;
        window.addEventListener(t, n);
        this._displayedKeysListeners.push([t, n]);
      }
      this._unsubDisplayedKeysGet = this.messenger.subscribe(`${"INTLAYER_DISPLAYED_DICTIONARY_KEYS"}/get`, () => {
        this._scanDisplayedDictionaryKeys();
      });
      this._scanDisplayedDictionaryKeys();
    }
    _stopDisplayedDictionariesTracking() {
      this._displayedKeysObserver?.disconnect();
      this._displayedKeysObserver = null;
      if (this._displayedKeysTimer) {
        clearTimeout(this._displayedKeysTimer);
        this._displayedKeysTimer = null;
      }
      for (const [e, t] of this._displayedKeysListeners) window.removeEventListener(e, t);
      this._displayedKeysListeners = [];
      this._unsubDisplayedKeysGet?.();
      this._unsubDisplayedKeysGet = null;
    }
    /**
    * EDITOR mode: listen for CLIENT_READY and respond with EDITOR_ACTIVATE.
    * Also pings the client immediately in case it loaded before the editor.
    */
    _setupEditorHandshake() {
      this._unsubClientReady = this.messenger.subscribe("INTLAYER_CLIENT_READY", (e) => {
        if (!dT(e)) {
          this.editorEnabled.set(true);
          this.messenger.send("INTLAYER_EDITOR_ACTIVATE");
          return;
        }
        const t = e.isActivated && this.editorEnabled.value;
        this._lastClientReadyAt = Date.now();
        this._startClientHeartbeat();
        this.editorEnabled.set(true);
        if (!t) this.messenger.send("INTLAYER_EDITOR_ACTIVATE");
      });
      this.messenger.send("INTLAYER_ARE_YOU_THERE");
    }
    /**
    * EDITOR mode: keeps pinging the client. A client that stopped answering
    * (dev server restart, reloaded frame, re-evaluated client module) is marked
    * disconnected, then activated again on its next answer.
    */
    _startClientHeartbeat() {
      if (this._clientHeartbeatTimer) return;
      this._clientHeartbeatTimer = setInterval(() => {
        const e = Date.now() - this._lastClientReadyAt > bs;
        if (this.editorEnabled.value && e) this.editorEnabled.set(false);
        this.messenger.send("INTLAYER_ARE_YOU_THERE");
      }, Ds);
    }
    _stopClientHeartbeat() {
      if (this._clientHeartbeatTimer) clearInterval(this._clientHeartbeatTimer);
      this._clientHeartbeatTimer = null;
    }
    _setupActivationHandshake() {
      const e = () => this.messenger.send("INTLAYER_CLIENT_READY", { isActivated: this.editorEnabled.value === true });
      e();
      this._unsubAreYouThere = this.messenger.subscribe("INTLAYER_ARE_YOU_THERE", e);
      this._unsubActivate = this.messenger.subscribe("INTLAYER_EDITOR_ACTIVATE", () => {
        this.editorEnabled.set(true);
        this._scanDisplayedDictionaryKeys();
        this._broadcastData();
      });
    }
    _broadcastData() {
      const e = this.configuration.value;
      if (e) this.messenger.send(`${"INTLAYER_CONFIGURATION"}/post`, e);
      const t = this.currentLocale.value;
      if (t) this.messenger.send(`${"INTLAYER_CURRENT_LOCALE"}/post`, t);
      const n = this.localeDictionaries.value;
      if (n) this.messenger.send(`${"INTLAYER_LOCALE_DICTIONARIES_CHANGED"}/post`, n);
      const r = this.displayedDictionaryKeys.value;
      if (r) this.messenger.send(`${"INTLAYER_DISPLAYED_DICTIONARY_KEYS"}/post`, r);
    }
    async _loadDictionaries() {
      try {
        const e = (await Promise.resolve().then(() => (gc(), mc))).getUnmergedDictionaries();
        const t = Object.fromEntries(Object.values(e).flat().map((n) => [n.localId, n]));
        this.localeDictionaries.set(t);
        if (this.editorEnabled.value) this._broadcastData();
      } catch (e) {
        console.warn("[intlayer] Failed to load unmerged dictionaries:", e);
      }
    }
  };
});

// node_modules/@intlayer/editor/dist/esm/core/editedContentSource.mjs
var Ms, Ec;
var _c = f(() => {
  o();
  C();
  xt();
  Ms = (e, t) => {
    let n = e;
    while (n && typeof n === "object") {
      const r = n;
      if (r.nodeType === S) {
        const s = r[S];
        n = t ? s?.[t] : void 0;
      } else if (r.nodeType === x || r.nodeType === k) n = r[r.nodeType];
      else if (r.nodeType === V) n = r.content;
      else return;
    }
    return typeof n === "string" ? n : void 0;
  };
  Ec = (e, t, n) => {
    let r;
    let s = null;
    const i = (d) => {
      if (d === r) return;
      r = d;
      n(d);
    };
    const a = (d) => {
      s?.();
      s = null;
      if (!d) {
        i(void 0);
        return;
      }
      const u = () => i(Ms(d.getContentValue(e, t), d.currentLocale.value));
      u();
      d.editedContent.addEventListener("change", u);
      d.currentLocale.addEventListener("change", u);
      s = () => {
        d.editedContent.removeEventListener("change", u);
        d.currentLocale.removeEventListener("change", u);
      };
    };
    a(q());
    const l = Je(a);
    return () => {
      l();
      s?.();
    };
  };
});

// node_modules/@intlayer/editor/dist/esm/core/getLocalEditorParentOrigin.mjs
var pT, hc, yc;
var Tc = f(() => {
  o();
  pT = /* @__PURE__ */ new Set([
    "localhost",
    "127.0.0.1",
    "[::1]"
  ]);
  hc = (e) => {
    try {
      return pT.has(new URL(e).hostname);
    } catch {
      return false;
    }
  };
  yc = (e, t) => {
    if (!e || !t) return void 0;
    if (!hc(e) || !hc(t)) return;
    return new URL(t).origin;
  };
});

// node_modules/@intlayer/editor/dist/esm/core/initEditorClient.mjs
var mT, Wn, Ac, Ic;
var Nc = f(() => {
  o();
  R();
  Ls();
  Ps();
  Tc();
  xt();
  mT = () => {
    const e = typeof window !== "undefined" ? window.location.origin : void 0;
    const t = typeof window !== "undefined" ? yc(xe?.url, window.location.ancestorOrigins?.[0]) : void 0;
    return {
      allowedOrigins: [...new Set([
        xe?.url,
        qn?.url,
        e,
        t
      ].filter(Boolean))],
      postMessageFn: (n, r) => {
        if (typeof window === "undefined") return;
        if (!(window.self !== window.top)) return;
        window.parent?.postMessage(n, r);
      }
    };
  };
  Wn = 0;
  Ac = () => {
    Wn++;
    const e = q();
    if (e) return e;
    const t = new Vn({
      mode: "client",
      messenger: mT(),
      configuration: { editor: xe }
    });
    wt(t);
    Gn();
    t.start();
    return t;
  };
  Ic = () => {
    Wn = Math.max(0, Wn - 1);
    if (Wn > 0) return;
    q()?.stop();
    wt(null);
  };
});

// node_modules/@intlayer/editor/dist/esm/index.mjs
var ws = {};
ot(ws, {
  CLIENT_HEARTBEAT_INTERVAL_MS: () => Ds,
  CLIENT_HEARTBEAT_TIMEOUT_MS: () => bs,
  CrossFrameMessenger: () => Yn,
  CrossFrameStateManager: () => ae,
  EditorStateManager: () => Vn,
  IframeClickInterceptor: () => Kn,
  IntlayerContentSelectorElement: () => Ns,
  IntlayerContentSelectorWrapperElement: () => Ts,
  MessageKey: () => et,
  UrlStateManager: () => $n,
  createSharedWindowState: () => kt,
  defineIntlayerContentSelectorWrapper: () => Fn,
  defineIntlayerElements: () => Gn,
  getGlobalEditorManager: () => q,
  initEditorClient: () => Ac,
  onGlobalEditorManagerChange: () => Je,
  resolveEditedSource: () => Ms,
  setGlobalEditorManager: () => wt,
  stopEditorClient: () => Ic,
  subscribeToEditedContentSource: () => Ec
});
var xs = f(() => {
  o();
  xt();
  tt();
  As();
  Ls();
  Rs();
  Ss();
  Cs();
  Os();
  vs();
  Ps();
  _c();
  Nc();
});

// <stdin>
o();

// node_modules/intlayer/dist/esm/index.mjs
var is = {};
ot(is, {
  ALL_LOCALES: () => Sa,
  Intl: () => ei,
  LocaleStorageClient: () => it,
  LocaleStorageServer: () => Zn,
  Locales: () => Pt,
  compact: () => Qs,
  comparePaths: () => _o,
  cond: () => Qo,
  currency: () => Zs,
  date: () => Js,
  defaultLocale: () => Ny,
  enu: () => Zo,
  file: () => Ys,
  gender: () => Jo,
  generateSitemap: () => Ao,
  generateSitemapUrl: () => Ln,
  getBrowserLocale: () => No,
  getCanonicalPath: () => Se,
  getCondition: () => Qt,
  getCookie: () => ze,
  getDictionary: () => Z,
  getDictionaryAsync: () => go,
  getEnumeration: () => rn,
  getHTMLTextDir: () => Lo,
  getIntlayer: () => br,
  getLocale: () => Ct,
  getLocaleFromPath: () => We,
  getLocaleFromRequest: () => Ro,
  getLocaleFromStorageClient: () => re,
  getLocaleFromStorageServer: () => Ue,
  getLocaleLang: () => So,
  getLocaleName: () => Co,
  getLocalizedPath: () => Rt,
  getLocalizedUrl: () => Ce,
  getMarkdownMetadata: () => De,
  getMultilingualUrls: () => St,
  getNesting: () => cn,
  getPathWithoutLocale: () => ue,
  getPrefix: () => J,
  getRewriteRules: () => fe,
  getTranslation: () => ht,
  html: () => es,
  insert: () => ts,
  isDeclaredLocale: () => pe,
  list: () => ti,
  localeDetector: () => Ve,
  localeFlatMap: () => vo,
  localeMap: () => Oo,
  localeRecord: () => Do,
  localeResolver: () => Oe,
  locales: () => Ay,
  localize: () => Ho,
  localizeHref: () => me,
  md: () => On,
  nest: () => ns,
  normalizePath: () => Lt,
  number: () => ni,
  percentage: () => ri,
  plural: () => Nr,
  relativeTime: () => oi,
  requiredLocales: () => Iy,
  select: () => rs,
  setLocaleInStorageClient: () => ke,
  setLocaleInStorageServer: () => Wt,
  t: () => bt,
  units: () => si,
  validatePrefix: () => Fo
});
o();
R();

// node_modules/@intlayer/core/dist/esm/transpiler/file/fileBrowser.mjs
o();
var Ys = (e) => {
  throw new Error("file is not available in browser");
};

// node_modules/intlayer/dist/esm/deprecatedFormatters.mjs
o();

// node_modules/@intlayer/core/dist/esm/formatters/index.mjs
o();
Q();

// node_modules/@intlayer/core/dist/esm/formatters/compact.mjs
o();
Q();
var Jn = (e, t) => O("NumberFormat", t?.locale, {
  ...t,
  notation: "compact"
}).format(Number(e));

// node_modules/@intlayer/core/dist/esm/formatters/currency.mjs
o();
Q();
var er = (e, t) => O("NumberFormat", t?.locale, {
  style: "currency",
  currency: t?.currency ?? "USD",
  currencyDisplay: t?.currencyDisplay ?? "symbol",
  minimumFractionDigits: t?.minimumFractionDigits ?? 2,
  maximumFractionDigits: t?.maximumFractionDigits ?? 2,
  ...t
}).format(Number(e));

// node_modules/@intlayer/core/dist/esm/formatters/date.mjs
o();
Q();
var Xs = {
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
var tr = (e, t) => {
  const n = new Date(e);
  const r = typeof t === "string" ? Xs[t] ?? {} : t;
  const s = typeof t === "object" ? t?.locale : void 0;
  return O("DateTimeFormat", s, r).format(n);
};

// node_modules/@intlayer/core/dist/esm/formatters/list.mjs
o();
Q();
var nr = (e, t) => O("ListFormat", t?.locale, {
  type: t?.type ?? "conjunction",
  style: t?.style ?? "long",
  ...t
}).format(e.map(String));

// node_modules/@intlayer/core/dist/esm/formatters/number.mjs
o();
Q();
var rr = (e, { locale: t, ...n } = {}) => O("NumberFormat", t, n).format(Number(e));

// node_modules/@intlayer/core/dist/esm/formatters/percentage.mjs
o();
Q();
var or = (e, { locale: t, ...n } = {}) => {
  let r = Number(e);
  if (r > 1) r /= 100;
  return O("NumberFormat", t, {
    style: "percent",
    ...n
  }).format(Number(r));
};

// node_modules/@intlayer/core/dist/esm/formatters/relativeTime.mjs
o();
Q();
var zc = (e, t, n) => {
  const r = (t.getTime() - e.getTime()) / 1e3;
  switch (n) {
    case "second":
      return r;
    case "minute":
      return r / 60;
    case "hour":
      return r / 3600;
    case "day":
      return r / 86400;
    case "month":
      return r / 2592e3;
    case "quarter":
      return r / 7776e3;
    case "year":
      return r / 31536e3;
    default:
      return r;
  }
};
var sr = (e, t = /* @__PURE__ */ new Date(), n) => {
  const r = new Date(e);
  const s = new Date(t);
  const i = n?.unit ?? "second";
  const a = zc(r, s, i);
  return O("RelativeTimeFormat", n?.locale, n).format(Math.round(a), i);
};

// node_modules/@intlayer/core/dist/esm/formatters/units.mjs
o();
Q();
var ir = (e, t) => O("NumberFormat", t?.locale, {
  style: "unit",
  unit: t?.unit ?? "day",
  unitDisplay: t?.unitDisplay ?? "short",
  useGrouping: t?.useGrouping ?? false
}).format(Number(e));

// node_modules/intlayer/dist/esm/deprecatedFormatters.mjs
var Qs = Jn;
var Zs = er;
var Js = tr;
var ei = Fe;
var ti = nr;
var ni = rr;
var ri = or;
var oi = sr;
var si = ir;

// node_modules/@intlayer/core/dist/esm/interpreter/index.mjs
o();
cr();
Xt();
ur();
ut();
_t();

// node_modules/@intlayer/core/dist/esm/interpreter/getDictionaryAsync.mjs
o();
mo();
de();
Xt();
_t();
oe();
var sd = jt();
var id = (e) => typeof e === "object" && e !== null && "content" in e;
var yn = async (e, t, n, r) => {
  let s;
  let i;
  if (false) {
    const A = pn(n);
    s = A.locale;
    i = A.selector;
  } else s = n;
  const a = s ?? await at();
  const l = r(a);
  if (id(e)) return Z(e, false ? {
    ...i,
    locale: a
  } : a, l);
  const d = `${t}_${a}_${false ? Be(i) : ""}`;
  const u = qt(sd, l, true);
  const p = u.get(d);
  if (p) return p;
  const m = It({
    loaderMap: e,
    key: t,
    locale: a,
    selector: i,
    transform: (A, y) => Z(A, y, l)
  });
  u.set(d, m);
  m.catch(() => u.delete(d));
  return m;
};
var go = (e, t, n, r) => yn(e, t, n, () => r);

// node_modules/@intlayer/core/dist/esm/interpreter/index.mjs
Rr();
Sr();

// node_modules/@intlayer/core/dist/esm/interpreter/getHTML.mjs
o();

// node_modules/@intlayer/core/dist/esm/interpreter/index.mjs
mt();
Pr();
Mr();
wr();
xr();
kr();
un();
fn();
Ur();
oe();

// node_modules/@intlayer/core/dist/esm/interpreter/splitAndJoinInsertion.mjs
o();
mt();

// node_modules/@intlayer/core/dist/esm/localization/index.mjs
o();

// node_modules/@intlayer/core/dist/esm/localization/basePath.mjs
o();
R();
var Eo = (e) => {
  const t = e?.replace(/^\/+|\/+$/g, "");
  return t ? `/${t}` : "";
};
var Ie = (e, t) => {
  if (true) return {
    basePath: "",
    pathname: e
  };
  const n = Eo(t ?? T?.basePath);
  if (n && (e === n || e.startsWith(`${n}/`))) return {
    basePath: n,
    pathname: e.slice(n.length) || "/"
  };
  return {
    basePath: "",
    pathname: e
  };
};
var Ne = (e, t) => true ? e : Ie(e, t).pathname;
var Le = (e, t) => true ? t : e && t === "/" ? e : `${e}${t}`;

// node_modules/@intlayer/core/dist/esm/localization/comparePaths.mjs
o();
Te();

// node_modules/@intlayer/core/dist/esm/localization/getPathWithoutLocale.mjs
o();
R();
Te();
var ud = false;
var fd = true;
var ue = (e, t = E?.locales) => {
  const n = j(e);
  let r = e;
  if (e?.endsWith("/")) r = e.slice(0, -1);
  const s = n ? new URL(r) : new URL(r, "http://e.com");
  const i = s.pathname;
  if (!i.startsWith("/")) s.pathname = `/${i}`;
  if (!ud) {
    const { basePath: a, pathname: l } = false ? Ie(i) : {
      basePath: "",
      pathname: i
    };
    const d = l.split("/");
    const u = d[1];
    if (t?.includes(u)) {
      d.splice(1, 1);
      const p = d.join("/") || "/";
      s.pathname = false ? Le(a, p) : p;
    }
  }
  if (!fd) {
    const a = new URLSearchParams(s.search);
    if (a.has("locale")) {
      a.delete("locale");
      s.search = a.toString();
    }
  }
  if (n) return s.toString();
  return s.toString().replace("http://e.com", "");
};

// node_modules/@intlayer/core/dist/esm/localization/comparePaths.mjs
var Lt = (e, t) => {
  const n = ue(e || "/", t);
  const r = j(n) ? new URL(n) : new URL(n, "http://e.com");
  const s = Ne(r.pathname);
  if (s.length > 1 && s.endsWith("/")) return s.slice(0, -1);
  return s || "/";
};
var _o = (e, t, n) => Lt(e, n) === Lt(t, n);

// node_modules/@intlayer/core/dist/esm/localization/domainUtils.mjs
o();
var Re = (e) => {
  try {
    return /^https?:\/\//.test(e) ? new URL(e).hostname : e;
  } catch {
    return e;
  }
};
var ho = (e) => /^https?:\/\//.test(e) ? e : `https://${e}`;

// node_modules/@intlayer/core/dist/esm/localization/generateSitemap.mjs
o();
Te();

// node_modules/@intlayer/core/dist/esm/localization/getMultilingualUrls.mjs
o();

// node_modules/@intlayer/core/dist/esm/localization/getLocalizedUrl.mjs
o();
R();
Te();

// node_modules/@intlayer/core/dist/esm/localization/getLocalizedPath.mjs
o();
R();

// node_modules/@intlayer/core/dist/esm/localization/getCanonicalPath.mjs
o();
R();

// node_modules/@intlayer/core/dist/esm/localization/rewriteMatch.mjs
o();
var fe = (e, t = "url") => {
  if (!e || true) return void 0;
  if (Array.isArray(e.rules)) return e;
  if ("url" in e) return e[t];
  return { rules: Object.entries(e).map(([n, r]) => ({
    canonical: n.startsWith("/") ? n.replace(/\[([^\]]+)\]/g, ":$1") : `/${n.replace(/\[([^\]]+)\]/g, ":$1")}`,
    localized: Object.fromEntries(Object.entries(r).map(([s, i]) => {
      return [s, i?.startsWith("/") ? i.replace(/\[([^\]]+)\]/g, ":$1") : `/${(i || "").replace(/\[([^\]]+)\]/g, ":$1")}`];
    }))
  })) };
};
var $i = /* @__PURE__ */ new Map();
var pd = (e) => {
  const t = $i.get(e);
  if (t) return t;
  const n = e.replace(/\//g, "\\/").replace(/\\\/:(?:[^/\\*+?]+)\*/g, "(?:\\/(.*))?").replace(/\\\/:(?:[^/\\*+?]+)\?/g, "(?:\\/([^\\/]+))?").replace(/:([^/\\*+?]+)\*/g, "(.*)").replace(/:([^/\\*+?]+)\?/g, "([^\\/]*)").replace(/:([^/\\*+?]+)\+/g, "(.+)").replace(/:([^/\\*+?]+)/g, "([^\\/]+)");
  const r = new RegExp(`^${n}$`);
  $i.set(e, r);
  return r;
};
var Tn = (e, t) => {
  let n = 0;
  return e.replace(/:([^/\\*+?]+)[*+?]?/g, () => t[n++] ?? "").replace(/\/+/g, "/").replace(/\/$/, "") || "/";
};
var An = (e, t) => {
  const n = pd(t);
  const r = e.match(n);
  return r ? r.slice(1) : null;
};

// node_modules/@intlayer/core/dist/esm/localization/getCanonicalPath.mjs
var md = (e) => {
  if (!e.includes("%")) return e;
  try {
    return decodeURI(e);
  } catch {
    return e;
  }
};
var Se = (e, t, n) => {
  const r = fe(n ?? T?.rewrite, "url");
  if (!r || true) return e;
  const s = md(e);
  for (const i of r.rules) {
    const { canonical: a, localized: l } = i;
    const d = t ? [t] : Object.keys(l);
    for (const u of d) {
      const p = l[u];
      if (!p) continue;
      const m = An(s, p);
      if (m) return Tn(a, m);
    }
  }
  return e;
};

// node_modules/@intlayer/core/dist/esm/localization/getPrefix.mjs
o();
R();
ye();
var H = (e = {}) => ({
  ...e,
  defaultLocale: e.defaultLocale ?? E?.defaultLocale ?? ne,
  mode: e.mode ?? T?.mode ?? so,
  locales: e.locales ?? E?.locales ?? $e,
  rewrite: e.rewrite ?? T?.rewrite,
  domains: e.domains ?? T?.domains,
  basePath: e.basePath ?? T?.basePath
});
var pe = (e, t) => !!e && (t ?? E.locales).includes(e);
var J = (e, t = {}) => {
  const { defaultLocale: n, mode: r, locales: s, domains: i } = H(t);
  if (!e || !pe(e, s)) return {
    prefix: "",
    localePrefix: void 0
  };
  if (false) return {
    prefix: "",
    localePrefix: void 0
  };
  if (r === "prefix-all" || r === "prefix-no-default" && n !== e) return {
    prefix: `${e}/`,
    localePrefix: e
  };
  return {
    prefix: "",
    localePrefix: void 0
  };
};

// node_modules/@intlayer/core/dist/esm/localization/rewriteUtils.mjs
o();
R();
var In = (e, t, n) => {
  if (!n || true) return {
    path: e,
    isRewritten: false
  };
  for (const r of n.rules) {
    const { canonical: s, localized: i } = r;
    const a = An(e, s);
    if (a) {
      const l = i[t ?? E.defaultLocale];
      if (l) return {
        path: Tn(l, a),
        isRewritten: true
      };
    }
  }
  return {
    path: e,
    isRewritten: false
  };
};
var yo = (e, t, n) => {
  if (true) return void 0;
  const r = fe(n, "url");
  if (!r) return void 0;
  const { basePath: s, pathname: i } = Ie(e);
  const a = Se(i, void 0, r);
  const { path: l, isRewritten: d } = In(a, t, r);
  if (d && l !== i) return Le(s, l);
};

// node_modules/@intlayer/core/dist/esm/localization/getLocalizedPath.mjs
var Ed = 1e3;
var Nn = /* @__PURE__ */ new Map();
var Vi = (e, t, n) => {
  const { defaultLocale: r, mode: s, locales: i, rewrite: a, domains: l, basePath: d } = H(n);
  const u = fe(a, "url");
  const p = new URL(e, "http://e.com");
  const { basePath: m, pathname: A } = Ie(p.pathname, d);
  const y = new URL(ue(`${A}${p.search}${p.hash}`, i), "http://e.com");
  const D = In(Se(y.pathname, void 0, u), t, u).path;
  if (false) return `${Le(m, D)}${y.search}${y.hash}`;
  if (false) {
    const P = new URLSearchParams(y.search);
    P.set("locale", t.toString());
    const _ = P.toString();
    return `${Le(m, D)}${_ ? `?${_}` : ""}${y.hash}`;
  }
  const { prefix: N } = J(t, {
    defaultLocale: r,
    mode: s,
    locales: i,
    domains: l
  });
  let L = `/${N}${D}`.replace(/\/+/g, "/");
  if (L.length > 1 && L.endsWith("/")) L = L.slice(0, -1);
  return `${Le(m, L)}${y.search}${y.hash}`;
};
var Rt = (e, t = E?.defaultLocale, n = {}) => {
  for (const i in n) if (i !== "currentDomain" && n[i] !== void 0) return Vi(e, t, n);
  const r = `${t} ${e}`;
  let s = Nn.get(r);
  if (s === void 0) {
    if (Nn.size >= Ed) Nn.clear();
    s = Vi(e, t, n);
    Nn.set(r, s);
  }
  return s;
};

// node_modules/@intlayer/core/dist/esm/localization/getLocalizedUrl.mjs
var Ce = (e, t = E?.defaultLocale, n = {}) => {
  const { domains: r, currentDomain: s, basePath: i } = H(n);
  const a = j(e);
  const l = a ? new URL(e) : new URL(e, "http://e.com");
  const d = false ? Re(s ?? (a ? l.hostname : void 0) ?? (typeof window !== "undefined" ? window?.location?.hostname : void 0) ?? "") || null : null;
  const u = false ? r?.[t] : void 0;
  const p = u ? Re(u) : null;
  const m = p !== null && (d === null || p !== d) && u ? ho(u) : null;
  const A = m ? m : a ? `${l.protocol}//${l.host}` : "";
  const y = Rt(`${l.pathname}${l.search}${l.hash}`, t, n);
  if (false) return `${A}${Le(Eo(i), y)}`;
  return `${A}${y}`;
};

// node_modules/@intlayer/core/dist/esm/localization/getMultilingualUrls.mjs
var St = (e, t = {}) => {
  const n = H(t);
  return Object.fromEntries((n.locales ?? []).map((r) => [r, Ce(e, r, n)]));
};

// node_modules/@intlayer/core/dist/esm/localization/generateSitemap.mjs
var Wi = (e, t, n) => t && (e !== "no-prefix" || _d(n));
var _d = (e) => Object.values(e ?? {}).some((t) => typeof t === "string" && t.length > 0);
var To = (e, t, n) => {
  const { lastmod: r, changefreq: s, priority: i } = t;
  return [
    "  <url>",
    `    <loc>${e}</loc>`,
    r ? `    <lastmod>${r}</lastmod>` : null,
    s ? `    <changefreq>${s}</changefreq>` : null,
    i !== void 0 ? `    <priority>${i}</priority>` : null,
    ...n,
    "  </url>"
  ].filter(Boolean).join("\n");
};
var Ln = (e, t) => {
  const { siteUrl: n, changefreq: r, priority: s, lastmod: i, xhtmlLinks: a = true, entryPerLocale: l = false, ...d } = t;
  const u = H(d);
  const p = `${n}${e}`;
  const m = {
    changefreq: r,
    priority: s,
    lastmod: i
  };
  const A = /\.[a-z0-9]+$/i.test(e);
  if (!(Wi(u.mode, a, u.domains) && !A)) return To(p, m, []);
  const y = St(e, d);
  const D = (L) => j(L) ? L : `${n}${L}`;
  const N = [...Object.entries(y).map(([L, P]) => `    <xhtml:link rel="alternate" hreflang="${L}" href="${D(P)}"/>`), `    <xhtml:link rel="alternate" hreflang="x-default" href="${p}"/>`];
  if (!l) return To(p, m, N);
  return Object.values(y).map(D).filter((L) => L.startsWith(n)).filter((L, P, _) => _.indexOf(L) === P).map((L) => To(L, m, N)).join("\n");
};
var Ao = (e, t) => {
  const { siteUrl: n, xhtmlLinks: r = true, entryPerLocale: s = false, ...i } = t;
  const a = H(i);
  const l = Wi(a.mode, r, a.domains);
  const d = e.map((u) => Ln(u.path, {
    ...u,
    siteUrl: n,
    xhtmlLinks: r,
    entryPerLocale: s,
    ...i
  }));
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset
  xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"${l ? '\n  xmlns:xhtml="http://www.w3.org/1999/xhtml"' : ""}
>
${d.join("\n")}
</urlset>`;
};

// node_modules/@intlayer/core/dist/esm/localization/getBrowserLocale.mjs
o();
R();
ye();
He();

// node_modules/@intlayer/core/dist/esm/localization/localeDetector.mjs
o();

// node_modules/@intlayer/core/dist/esm/localization/localeResolver.mjs
o();
R();
var Oe = (e, t = E?.locales, n = E?.defaultLocale) => {
  if (t?.includes(e)) return e;
  const r = [e].flat();
  const s = (i) => i.trim().toLowerCase();
  try {
    for (const i of r) {
      const a = s(i);
      const l = t.find((p) => s(p) === a);
      if (l) return l;
      const [d] = a.split("-");
      const u = t.find((p) => s(p).split("-")[0] === d);
      if (u) return u;
    }
  } catch {
  }
  return n;
};

// node_modules/@intlayer/core/dist/esm/localization/localeDetector.mjs
var hd = /^\s*([^\s\-;]+)(?:-([^\s;]+))?\s*(?:;(.*))?$/;
var yd = 1;
var Td = 512;
var Ad = 128;
var qi = (e, t, n) => {
  if (e.size >= Td) e.delete(e.keys().next().value);
  e.set(t, n);
  return n;
};
var Xi = (e, t) => {
  const n = hd.exec(e);
  if (!n) return null;
  const r = n[1];
  const s = n[2];
  const i = n[3];
  const a = s ? `${r}-${s}` : r;
  let l = yd;
  if (i) {
    const d = i.split(";");
    for (const u of d) {
      const [p, m] = u.split("=");
      if (p === "q") l = parseFloat(m);
    }
  }
  return {
    languageCode: r,
    regionCode: s,
    qualityScore: l,
    originalIndex: t,
    fullLocale: a,
    fullLocaleLower: a.toLowerCase(),
    languageCodeLower: r.toLowerCase()
  };
};
var zi = /* @__PURE__ */ new Map();
var Id = (e) => {
  const t = zi.get(e);
  if (t !== void 0) return t;
  return qi(zi, e, Xi(e, 0));
};
var Nd = (e) => {
  const t = e.split(",");
  const n = [];
  for (let r = 0; r < t.length; r++) {
    const s = t[r]?.trim();
    if (s) {
      const i = Xi(s, r);
      if (i) n.push(i);
    }
  }
  return n;
};
var Ld = (e, t, n) => {
  let r = 0;
  if (t.fullLocaleLower === e.fullLocaleLower) r |= 4;
  else if (t.languageCodeLower === e.fullLocaleLower) r |= 2;
  else if (t.fullLocaleLower === e.languageCodeLower) r |= 1;
  else if (t.fullLocale !== "*") return null;
  return {
    providedIndex: n,
    headerIndex: t.originalIndex,
    qualityScore: t.qualityScore,
    specificityScore: r
  };
};
var Rd = (e, t, n) => {
  let r = {
    headerIndex: -1,
    qualityScore: 0,
    specificityScore: 0,
    providedIndex: n
  };
  const s = Id(e);
  if (!s) return r;
  for (const i of t) {
    const a = Ld(s, i, n);
    if (a) {
      if ((r.specificityScore - a.specificityScore || r.qualityScore - a.qualityScore || r.headerIndex - a.headerIndex) < 0) r = a;
    }
  }
  return r;
};
var Sd = (e, t) => {
  return t.qualityScore - e.qualityScore || t.specificityScore - e.specificityScore || e.headerIndex - t.headerIndex || e.providedIndex - t.providedIndex || 0;
};
var Io = (e, t) => {
  const n = Nd(e === void 0 ? "*" : e || "");
  if (!t) return n.filter((r) => r.qualityScore > 0).sort((r, s) => s.qualityScore - r.qualityScore).map((r) => r.fullLocale);
  return t.map((r, s) => Rd(r, n, s)).filter((r) => r.qualityScore > 0).sort(Sd).map((r) => t[r.providedIndex]);
};
var ji = /* @__PURE__ */ new Map();
var Cd = (e, t) => {
  if (!e || !t || e[0] === t || !e.includes(t)) return e;
  return [t, ...e.filter((n) => n !== t)];
};
var Ve = (e, t, n) => {
  const r = e["accept-language"];
  const s = (r?.length ?? 0) <= Ad ? `${r === void 0 ? "\0" : `=${r}`}${t?.join(",") ?? "\0"}${n ?? "\0"}` : void 0;
  if (s !== void 0) {
    const l = ji.get(s);
    if (l !== void 0) return l;
  }
  const i = Io(r, Cd(t, n));
  const a = Oe(i, t, n);
  if (s !== void 0) qi(ji, s, a);
  return a;
};

// node_modules/@intlayer/core/dist/esm/localization/getBrowserLocale.mjs
var VC = (function(e) {
  e["Querystring"] = "querystring";
  e["Storage"] = "storage";
  e["Navigator"] = "navigator";
  e["HtmlTag"] = "htmlTag";
  return e;
})({});
var Od = () => {
  return {
    order: [
      "querystring",
      "storage",
      "navigator",
      "htmlTag"
    ],
    lookupQuerystring: "locale",
    htmlTag: typeof document !== "undefined" ? document.documentElement : null
  };
};
var vd = (e, t) => {
  const n = {};
  const r = () => {
    if (typeof window === "undefined" || !window.location) return;
    const d = window.location.search || "";
    const u = new URLSearchParams(d).get(t.lookupQuerystring ?? "");
    if (u) n["querystring"] = u;
  };
  const s = () => {
    if (typeof window === "undefined") return;
    const d = re({
      getCookie: (u) => {
        try {
          const p = document.cookie.split(";");
          const m = `${u}=`;
          const A = p.find((y) => y.trim().startsWith(m));
          if (A) return A.split("=")[1]?.trim();
        } catch {
        }
      },
      getSessionStorage: (u) => {
        try {
          return window.sessionStorage.getItem(u) ?? void 0;
        } catch {
        }
      },
      getLocaleStorage: (u) => {
        try {
          return window.localStorage.getItem(u) ?? void 0;
        } catch {
        }
      }
    });
    if (d) n["storage"] = d;
  };
  const i = () => {
    if (typeof navigator === "undefined") return;
    const d = navigator.languages ?? [navigator.language];
    const u = Ve({ "accept-language": d.join(",") }, E.locales, E.defaultLocale);
    if (u) n["navigator"] = u;
  };
  const a = () => {
    const d = t.htmlTag;
    if (d && typeof d.getAttribute === "function") {
      const u = d.getAttribute("lang");
      if (u) {
        const p = Ve({ "accept-language": u }, E.locales, E.defaultLocale);
        n["htmlTag"] = p;
      }
    }
  };
  const l = {
    ["querystring"]: r,
    ["storage"]: s,
    ["navigator"]: i,
    ["htmlTag"]: a
  };
  e.forEach((d) => {
    l[d]?.();
  });
  return n;
};
var Dd = (e, t) => {
  for (const n of t) {
    const r = e[n];
    if (r && E.locales.includes(r)) return r;
  }
  return E?.defaultLocale ?? ne;
};
var No = (e = {}) => {
  const t = {
    ...Od(),
    ...e
  };
  const n = vd(t.order ?? [], t);
  return Dd(n, t.order ?? []);
};

// node_modules/@intlayer/core/dist/esm/localization/getHTMLTextDir.mjs
o();
var bd = [
  "Arab",
  "Hebr",
  "Thaa",
  "Syrc",
  "Mand",
  "Adlm",
  "Rohg",
  "Nkoo"
];
var Lo = (e) => {
  if (!e) return "ltr";
  try {
    const t = new Intl.Locale(e);
    if ("getTextInfo" in t) return t.getTextInfo().direction;
    if ("textInfo" in t) return t.textInfo.direction;
    const n = t.maximize();
    return bd.includes(n.script ?? "") ? "rtl" : "ltr";
  } catch {
    return "ltr";
  }
};

// node_modules/@intlayer/core/dist/esm/localization/getLocale.mjs
o();
R();
ye();
He();
var Ct = async (e = {}) => {
  const t = E?.defaultLocale ?? ne;
  const n = E?.locales ?? $e;
  const r = Ue({
    getCookie: e.getCookie,
    getHeader: e.getHeader
  });
  if (r) return r;
  const s = e.getHeader?.("accept-language");
  if (!s) return t;
  const i = Io(s, n);
  const a = Oe(i, n, t);
  if (a) return a;
  return t;
};

// node_modules/@intlayer/core/dist/esm/localization/getLocaleFromPath.mjs
o();
Te();
var We = (e = "/", t) => {
  const { defaultLocale: n, locales: r, mode: s, basePath: i } = H(t);
  if (!n || !r) return n;
  const a = j(e);
  const l = e?.endsWith("/") && e.length > 1 ? e.slice(0, -1) : e;
  const d = a ? new URL(l) : new URL(l, "http://e.com");
  if (false) {
    const p = d.searchParams.get("locale");
    if (pe(p, r)) return p;
    return n;
  }
  if (s === "no-prefix") return n;
  const u = Ne(d.pathname, i).split("/")[1];
  if (pe(u, r)) return u;
  if (s === "prefix-no-default") return n;
};

// node_modules/@intlayer/core/dist/esm/localization/getLocaleFromRequest.mjs
o();
R();
Rn();
var Pd = true;
var Md = true;
var wd = false;
var Qi = (e) => {
  if (!Pd && T?.mode === "no-prefix") return void 0;
  if (!Md && T?.mode === "search-params") {
    const t = new URL(e.toString(), "http://localhost").searchParams.get("locale");
    return pe(t) ? t : void 0;
  }
  if (!wd) return We(e.toString());
};
var Ro = async ({ url: e, headers: t }) => {
  const n = Qi(e);
  if (n) return n;
  return Ct({
    getHeader: (r) => t.get(r),
    getCookie: (r) => ze(r, t.get("cookie") ?? void 0)
  });
};

// node_modules/@intlayer/core/dist/esm/localization/getLocaleLang.mjs
o();
var So = (e) => e?.split("-")[0] ?? "";

// node_modules/@intlayer/core/dist/esm/localization/getLocaleName.mjs
o();
Q();
var xd = (e, t) => e.charAt(0).toLocaleUpperCase(t) + e.slice(1);
var Co = (e, t = e) => {
  const n = new Fe.DisplayNames(t, { type: "language" }).of(e);
  if (!n) return "Unknown locale";
  if (n === e) return n;
  return xd(n, t);
};

// node_modules/@intlayer/core/dist/esm/localization/localeMapper.mjs
o();
R();
ye();
var Oo = (e, t = E.locales ?? [], n = E.defaultLocale ?? ne, r = T?.mode ?? "prefix-no-default") => (t ?? []).map((s) => e({
  locale: s,
  defaultLocale: n,
  locales: t,
  isDefault: s === n,
  urlPrefix: J(s, {
    defaultLocale: n,
    mode: r,
    locales: t
  }).localePrefix ? `/${s}` : ""
}));
var vo = (e, t = E.locales ?? [], n = E.defaultLocale ?? ne, r = T?.mode ?? "prefix-no-default") => t.flatMap((s) => e({
  locale: s,
  defaultLocale: n,
  locales: t,
  isDefault: s === n,
  urlPrefix: J(s, {
    defaultLocale: n,
    mode: r,
    locales: t
  }).localePrefix ? `/${s}` : ""
}));
var Do = (e, t = E.locales ?? [], n = E.defaultLocale ?? ne, r = T?.mode ?? "prefix-no-default") => (t ?? []).reduce((s, i) => {
  s[i] = e({
    locale: i,
    defaultLocale: n,
    locales: t,
    isDefault: i === n,
    urlPrefix: J(i, {
      defaultLocale: n,
      mode: r,
      locales: t
    }).localePrefix ? `/${i}` : ""
  });
  return s;
}, {});

// node_modules/@intlayer/core/dist/esm/localization/localizeAnchorHref.mjs
o();

// node_modules/@intlayer/core/dist/esm/localization/localizeHref.mjs
o();
R();
Te();
var kd = /\.(?:avif|css|csv|gif|ico|jpe?g|json|mp3|mp4|ogg|pdf|png|svg|txt|vtt|wav|webm|webmanifest|webp|woff2?|xml|zip)$/i;
var bo = (e) => {
  const t = e.search(/[?#]/);
  return kd.test(t === -1 ? e : e.slice(0, t));
};
var Ud = (e, t) => {
  if (!/^https?:\/\//i.test(e)) return false;
  const { domains: n, currentDomain: r } = H(t);
  const s = Re(e);
  const i = r ?? (typeof window !== "undefined" ? window?.location?.hostname : void 0);
  if (i && Re(i) === s) return true;
  return Object.values(n ?? {}).some((a) => typeof a === "string" && Re(a) === s);
};
var Zi = (e, t, n) => {
  if (e === "" || e.startsWith("//")) return e;
  if (j(e)) {
    if (!Ud(e, n)) return e;
  } else if (!e.startsWith("/")) return e;
  if (bo(e)) return e;
  return Ce(e, t, n);
};
var Hd = (e, t) => {
  const n = Object.fromEntries(t);
  if (typeof e.query === "object" && e.query !== null) return { query: {
    ...e.query,
    ...n
  } };
  if (typeof e.search === "object" && e.search !== null) return { search: {
    ...e.search,
    ...n
  } };
  const r = new URLSearchParams(typeof e.search === "string" ? e.search : "");
  for (const [s, i] of t) r.set(s, i);
  return { search: `?${r.toString()}` };
};
var Fd = (e, t, n) => {
  const r = typeof e.pathname === "string" ? "pathname" : typeof e.path === "string" ? "path" : void 0;
  if (!r) return e;
  const s = e[r];
  const i = Zi(s, t, n);
  if (i === s) return e;
  const a = new URL(i, "http://e.com");
  const l = j(i) ? a.origin : "";
  return {
    ...e,
    [r]: `${l}${a.pathname}`,
    ...a.search ? Hd(e, a.searchParams) : void 0
  };
};
var me = (e, t = E?.defaultLocale, n = {}) => {
  if (typeof e === "string") return Zi(e, t, n);
  if (typeof e === "object" && e !== null) return Fd(e, t, n);
  return e;
};

// node_modules/@intlayer/core/dist/esm/localization/localize.mjs
o();
R();

// node_modules/@intlayer/core/dist/esm/localization/localizeDestination.mjs
o();
R();
var Mo = ["to", "href"];
var ve = (e) => {
  if (typeof e !== "object" || e === null) return false;
  const t = Object.getPrototypeOf(e);
  return t === Object.prototype || t === null;
};
var Po = (e, t) => {
  if (!t) return { ...e };
  const { locale: n, ...r } = e;
  return r;
};
var Ot = ({ keys: e = Mo, routing: t = {}, routePattern: n } = {}) => {
  const r = (a, l) => {
    const d = a;
    if (!n || typeof d.pathname !== "string" || n.toPattern(d.pathname) !== d.pathname) return me(a, l, t);
    const { localeKey: u } = n;
    const p = n.setLocaleParam(d[u], l);
    return p === d[u] ? a : {
      ...d,
      [u]: p
    };
  };
  const s = (a, l) => {
    const d = "locale" in a;
    const u = (d ? a.locale : void 0) ?? l;
    let p;
    let m = false;
    for (const A of e) {
      const y = a[A];
      if (y === void 0 || y === null) continue;
      m = true;
      const D = typeof y === "string" ? n?.toPattern(y) : void 0;
      if (D !== void 0 && n) {
        const { localeKey: L } = n;
        const P = n.setLocaleParam(a[L], u);
        if (D !== y || P !== a[L]) {
          p ??= Po(a, d);
          p[A] = D;
          p[L] = P;
        }
        continue;
      }
      if (typeof y !== "string" && !ve(y)) continue;
      const N = r(y, u);
      if (N !== y) {
        p ??= Po(a, d);
        p[A] = N;
      }
    }
    if (!m && (typeof a.pathname === "string" || typeof a.path === "string")) return r(a, l);
    return p ?? (d ? Po(a, true) : a);
  };
  const i = (a, l) => {
    const d = l ?? E?.defaultLocale;
    if (typeof a === "string") return n?.toPattern(a) ?? me(a, d, t);
    return ve(a) ? s(a, d) : a;
  };
  return Object.assign(i, { keys: e });
};
var Ji = Ot();

// node_modules/@intlayer/core/dist/esm/localization/localizeNavigation.mjs
o();
oe();

// node_modules/@intlayer/core/dist/esm/localization/nativeTarget.mjs
o();
var ea = /* @__PURE__ */ new WeakMap();
var wo = (e) => typeof e === "object" && e !== null || typeof e === "function";
var Sn = (e, t) => {
  if (wo(e) && e !== t) ea.set(e, t);
  return e;
};
var xo = (e) => wo(e) ? ea.get(e) ?? e : e;

// node_modules/@intlayer/core/dist/esm/localization/localizeNavigation.mjs
var ko = () => X();
var ta = (e, t) => {
  const n = Reflect.getOwnPropertyDescriptor(e, t);
  return Boolean(n && !n.configurable && n.writable === false);
};
var na = () => {
  const e = /* @__PURE__ */ new WeakMap();
  return (t, n, r) => {
    let s = e.get(t);
    if (!s) {
      s = /* @__PURE__ */ new WeakMap();
      e.set(t, s);
    }
    let i = s.get(n);
    if (i === void 0) {
      i = r();
      s.set(n, i);
    }
    return i;
  };
};

// node_modules/@intlayer/core/dist/esm/localization/routePattern.mjs
o();
var Bd = (e) => e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
var ra = (e) => {
  const t = /[$:]([A-Za-z_]\w*)|\[{1,2}(?:\.{3})?([A-Za-z_]\w*)/.exec(e);
  return t?.[1] ?? t?.[2];
};
var Gd = (e) => {
  const t = Bd(e);
  return new RegExp(`(^|/)(\\{-?\\$${t}\\}|\\$${t}|:${t}\\??|\\[\\[?${t}\\]\\]?)(?=/|$|[?#])`);
};
var Uo = ({ prefix: e, localeParam: t, routing: n = {} } = {}) => {
  const r = t ?? (e ? ra(e) : void 0) ?? "locale";
  const s = Gd(r);
  const { mode: i, locales: a } = H(n);
  const l = i === "search-params";
  const d = i === "prefix-all" || i === "prefix-no-default";
  const u = l ? "locale" : r;
  const p = /* @__PURE__ */ new Map();
  const m = new Set(a);
  const A = (N) => {
    const L = N.slice(1).search(/[/?#]/);
    const P = L === -1 ? N.slice(1) : N.slice(1, L + 1);
    if (!m.has(P)) return N;
    const _ = N.slice(P.length + 1);
    return _.startsWith("/") ? _ : `/${_}`;
  };
  const y = (N) => {
    if (s.test(N)) return N;
    if (!e || !N.startsWith("/") || N.startsWith("//") || bo(N)) return;
    if (!d) return N;
    const L = A(N);
    return `/${e}${L.length === 1 || L[1] === "?" || L[1] === "#" ? L.slice(1) : L}`;
  };
  const D = (N, L) => {
    if (!l && !d) return N;
    if (!p.has(L)) p.set(L, l ? L : J(L, n).localePrefix);
    const P = p.get(L);
    if (typeof N === "function" || N === true) return (_) => ({
      ...N === true ? _ : N(_),
      [u]: P
    });
    if (ve(N)) return u in N ? N : {
      ...N,
      [u]: P
    };
    return { [u]: P };
  };
  return {
    toPattern: y,
    localeKey: l ? "search" : "params",
    setLocaleParam: D
  };
};

// node_modules/@intlayer/core/dist/esm/localization/localize.mjs
var Yd = (e) => {
  if (typeof e === "function") return true;
  if (typeof e !== "object" || e === null) return false;
  if (Object.prototype.toString.call(e) !== "[object Object]") return false;
  if (typeof e.then === "function") return false;
  return !("$$typeof" in e || "__v_isVNode" in e || "__v_isRef" in e);
};
var Kd = [
  "locales",
  "defaultLocale",
  "mode",
  "rewrite",
  "domains",
  "currentDomain"
];
var $d = (e = {}) => {
  const { keys: t = Mo, localeParam: n, locale: r, prefix: s, map: i, ...a } = typeof e === "function" ? { map: e } : e;
  const l = Object.fromEntries(Kd.filter((d) => a[d] !== void 0).map((d) => [d, a[d]]));
  return {
    locale: r,
    map: i,
    routing: l,
    localizeDestination: Ot({
      keys: t,
      routing: l,
      routePattern: Uo({
        prefix: s,
        localeParam: n,
        routing: l
      })
    })
  };
};
var oa = (e = {}) => {
  const t = e.getLocale ?? ko;
  const n = (r, s) => {
    const i = xo(r);
    const a = $d(s);
    const l = na();
    const d = /* @__PURE__ */ new WeakMap();
    const u = (_) => a.locale ?? _() ?? E?.defaultLocale;
    const p = (_, F) => {
      const { map: h } = a;
      if (h) {
        const I = ve(_) && _.locale || u(F);
        return h(_, {
          locale: I,
          localizeHref: (v) => me(v, I, a.routing)
        });
      }
      const { localizeDestination: g } = a;
      if (typeof _ === "string") return g(_, u(F));
      if (Array.isArray(_)) {
        const [I, ...v] = _;
        if (typeof I !== "string") return _;
        const b = g(I, u(F));
        return b === I ? _ : [b, ...v];
      }
      if (!ve(_)) return _;
      return e.viewObject ? e.viewObject(_, g.keys, (I) => g(I, u(F))) : g(_, u(F));
    };
    const m = (_, F) => {
      if (_[0] !== void 0 && _[0] !== null) _[0] = p(_[0], F);
      return _;
    };
    const A = (_) => typeof _ === "object" && _ !== null && d.get(_) || _;
    const y = (_, F) => Yd(_) ? l(_, F, () => D(_, F)) : _;
    const D = (_, F) => {
      if (typeof _ === "function") return new Proxy(_, { apply: (g, I, v) => y(Reflect.apply(g, A(I), m(v, F)), F) });
      const h = new Proxy(_, { get: (g, I) => {
        const v = Reflect.get(g, I);
        return typeof v === "function" && !ta(g, I) ? y(v, F) : v;
      } });
      d.set(h, _);
      return h;
    };
    const N = (_) => new Proxy(_, { apply: (F, h, g) => {
      const I = (a.locale === void 0 ? e.useLocaleGetter?.() : void 0) ?? t;
      return y(Reflect.apply(F, A(h), m(g, I)), I);
    } });
    const L = {
      wrapFunction: N,
      localize: (_) => n(_, s),
      localizeValue: p
    };
    const P = (_) => Sn(_, i);
    if (typeof i === "object" && i !== null) return P(e.wrapComponent?.(i, L) ?? y(i, t));
    if (typeof i === "function") return P(e.wrapComponent?.(i, L) ?? N(i));
    return p(i, t);
  };
  return n;
};
var Ho = oa();

// node_modules/@intlayer/core/dist/esm/localization/proxyMode.mjs
o();
gt();
Ke();

// node_modules/@intlayer/core/dist/esm/localization/resolveBrowserLocale.mjs
o();
He();

// node_modules/@intlayer/core/dist/esm/localization/validatePrefix.mjs
o();
var Wd = true;
var zd = true;
var Fo = (e, t) => {
  const { defaultLocale: n, mode: r, locales: s } = H(t);
  if (!Wd && r === "no-prefix" || !zd && r === "search-params") return {
    isValid: true,
    localePrefix: void 0
  };
  const { localePrefix: i } = J(e || n, {
    mode: r,
    locales: s,
    defaultLocale: n
  });
  if (i === e && e === void 0) return {
    isValid: true,
    localePrefix: void 0
  };
  if (e && !/^[a-z]{2,3}(-[a-zA-Z]{2,4})?$/.test(e)) return {
    isValid: true,
    localePrefix: void 0
  };
  return {
    isValid: s.some((a) => a === e),
    localePrefix: i
  };
};

// node_modules/@intlayer/core/dist/esm/markdown/index.mjs
o();

// node_modules/@intlayer/core/dist/esm/transpiler/markdown/getMarkdownMetadata.mjs
o();
Go();
var qd = (e) => {
  let t = 0;
  let n = false;
  let r = 0;
  while (t <= e.length) {
    const s = e.indexOf("\n", t);
    const i = s === -1 ? e.length : s;
    const a = e.slice(t, i).trim();
    if (n) {
      if (a === "---") return e.slice(r, t).replace(/\r?\n$/, "").replace(/\r\n/g, "\n");
    } else if (a !== "") {
      if (a !== "---") return void 0;
      n = true;
      r = i + 1;
    }
    if (s === -1) return void 0;
    t = s + 1;
  }
};
var De = (e) => {
  try {
    const t = qd(e);
    if (t === void 0) return {};
    return Bo(t) ?? {};
  } catch {
    return {};
  }
};

// node_modules/@intlayer/core/dist/esm/transpiler/markdown/validateMarkdown.mjs
o();

// node_modules/@intlayer/core/dist/esm/transpiler/html/validateHTML.mjs
o();
var Yo = /* @__PURE__ */ new Set([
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
var Xd = /<(\/)?([a-zA-Z][a-zA-Z0-9.-]*)\s*((?:[^\n]|\n(?!\n))*?)(\/?)>/g;
var vt = (e) => {
  const t = [];
  const n = [];
  for (const r of e.matchAll(Xd)) {
    const [, s, i = "", a = "", l] = r;
    const d = !!s;
    const u = !!l;
    if (a.trimStart().startsWith(":")) continue;
    if (d) {
      const p = n.pop();
      if (!p) t.push({
        type: "error",
        message: `Closing tag </${i}> has no matching opening tag`
      });
      else if (p.tag.toLowerCase() !== i.toLowerCase()) t.push({
        type: "error",
        message: `Mismatched closing tag: expected </${p.tag}> but found </${i}>`
      });
    } else {
      const p = Yo.has(i.toLowerCase());
      if (!u && !p) n.push({ tag: i });
    }
  }
  for (const r of n) t.push({
    type: "error",
    message: `Unclosed HTML tag: <${r.tag}>`
  });
  return {
    valid: t.filter((r) => r.type === "error").length === 0,
    issues: t
  };
};

// node_modules/@intlayer/core/dist/esm/transpiler/markdown/validateMarkdown.mjs
var Qd = (e) => {
  const t = e.split("\n");
  const n = [];
  let r = false;
  let s = null;
  for (const i of t) {
    const a = i.match(/^[\s>]*(`{3,}|~{3,})/);
    if (!r) {
      if (a?.[1]) {
        r = true;
        s = a[1];
        n.push("");
      } else n.push(i.replace(/(`+)(?:(?!\1).)+?\1/g, (l) => " ".repeat(l.length)));
    } else {
      if (a?.[1]?.[0] && a[1][0] === s[0] && a[1].length >= s.length) {
        r = false;
        s = null;
      }
      n.push("");
    }
  }
  return n.join("\n");
};
var Zd = (e) => {
  const t = [];
  const n = e.split("\n");
  let r = false;
  let s = null;
  let i = -1;
  for (let a = 0; a < n.length; a++) {
    const l = n[a]?.match(/^[\s>]*(`{3,}|~{3,})/);
    if (!r) {
      if (l?.[1]) {
        r = true;
        s = l[1];
        i = a + 1;
      }
    } else if (l?.[1] && l[1][0] === s[0] && l[1].length >= s.length) {
      r = false;
      s = null;
    }
  }
  if (r) t.push({
    type: "error",
    message: `Unclosed code block (opened at line ${i})`
  });
  return t;
};
var Cn = (e) => {
  const t = Zd(e);
  const n = vt(Qd(e)).issues;
  const r = [...t, ...n];
  return {
    valid: r.filter((s) => s.type === "error").length === 0,
    issues: r
  };
};

// node_modules/@intlayer/core/dist/esm/transpiler/markdown/markdown.mjs
o();
C();
fn();

// node_modules/@intlayer/core/dist/esm/transpiler/html/getHTMLCustomComponents.mjs
o();
var Jd = (e) => {
  const t = {};
  if (!e?.trim()) return t;
  [...e.matchAll(/([a-zA-Z0-9-:_@]+)(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^>\s]+))?/g)].forEach(([, n = ""]) => {
    t[n] = "string";
  });
  return t;
};
var ie = (e) => {
  if (typeof e !== "string") throw new Error("content must be a string");
  const t = [...e.matchAll(/<(\/)?([a-zA-Z0-9.-]+)\s*([\s\S]*?)(\/?)>/g)];
  const n = {};
  t.forEach((r) => {
    const [, s, i = "", a = "", l] = r;
    const d = !!s;
    const u = !!l;
    if (/^[a-z][a-z0-9]*$/.test(i)) {
      n[i] = true;
      return;
    }
    if (!n[i]) n[i] = {};
    if (n[i] === true) return;
    if (d) return;
    const p = Jd(a);
    const m = n[i];
    Object.assign(m, p);
    if (!u) m.children = "string";
  });
  return n;
};

// node_modules/@intlayer/core/dist/esm/transpiler/markdown/markdown.mjs
var eu = async (e) => {
  if (typeof e === "string" || typeof e === "object") return e;
  if (typeof e === "function") return e();
  if (typeof e.then === "function") return await e;
};
var On = (e, t) => {
  const n = async () => {
    const s = await eu(e);
    const i = yt(s, {
      dictionaryKey: "",
      keyPath: []
    });
    if (typeof i === "string") {
      if (true) {
        const { issues: a } = Cn(i);
        for (const l of a) if (l.type === "error") console.error(`[intlayer/markdown] ${l.message}`);
        else console.warn(`[intlayer/markdown] ${l.message}`);
      }
      return De(i);
    }
  };
  const r = () => {
    if (t) return t;
    if (typeof e === "string") return ie(e);
    let s;
    if (typeof e === "function") s = e();
    else if (typeof e.then === "function") s = async () => ie(await e);
    if (typeof s === "string") return ie(s);
    try {
      return ie(JSON.stringify(e));
    } catch (i) {
      return [];
    }
  };
  return U(x, e, {
    metadata: n,
    tags: r()
  });
};

// node_modules/@intlayer/core/dist/esm/markdown/compiler.mjs
o();

// node_modules/@intlayer/core/dist/esm/markdown/constants.mjs
o();
if (false) Object.keys(_a).forEach((e) => {
  _a[e] = e;
});
var vn = {
  BLOCK: 1,
  INLINE: 2,
  BOTH: 3
};
var Ko = vn.BLOCK;
var $o = vn.INLINE;
var sa = vn.BOTH;
var ia = [
  "allowFullScreen",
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
var Dn = "(?:\\d+\\.)";
var bn = "(?:[*+-])";
var Dt = (e) => `(?=[\\s\\S]+?\\1${e ? "\\1" : ""})`;
var tu = (e) => {
  const t = `(?=[\\s\\S]*?${e})`;
  const n = "(?=(\\[.*?\\][([].*?[)\\]]))\\3";
  const r = "<[^>\\n\\r\\u2028\\u2029]*>";
  return `((?:(?:${n}|${r}${`[^<\\n\\r\\u2028\\u2029]*${r}`}|${r}|\`[^\`\\n\\r\\u2028\\u2029]*\`|\\\\[^\\s])${t}|[\\s\\S])+?)`;
};
var Pn = (e, t, n) => new RegExp(`^${e}${t}${tu(n)}${n}`);
var aa = Pn("([*_])\\1", Dt(1), "\\1\\1(?!\\1)");
var ca = Pn("([*_])", Dt(0), "\\1(?!\\1)");
var la = Pn("(==)", Dt(0), "\\1");
var da = Pn("(~~)", Dt(0), "\\1");
var Vo = (e) => {
  return `( *)(${e === 1 ? Dn : bn}) +`;
};
var Wo = Vo(1);
var zo = Vo(2);
var jo = (e) => {
  return new RegExp(`^${e === 1 ? Wo : zo}`);
};
var ua = jo(1);
var fa = jo(2);
var qo = (e) => {
  return new RegExp(`^${e === 1 ? Wo : zo}[^\\n]*(?:\\n(?!\\1${e === 1 ? Dn : bn} )[^\\n]*)*(\\n|$)`, "gm");
};
var pa = qo(1);
var ma = qo(2);
var Xo = (e) => {
  const t = e === 1 ? Dn : bn;
  return new RegExp(`^( *)(${t}) (?=[\\s\\S])(?:[^\\n]*(?:\\n|$))+?(?:\\n+(?! )(?!\\1${t} (?!${t} ))\\n*|\\s*$)`);
};
var ga = Xo(1);
var Ea = Xo(2);

// node_modules/@intlayer/core/dist/esm/markdown/elementScanner.mjs
o();

// node_modules/@intlayer/core/dist/esm/markdown/parser.mjs
o();

// node_modules/@intlayer/core/dist/esm/markdown/utils.mjs
o();

// node_modules/@intlayer/core/dist/esm/markdown/renderer.mjs
o();

// node_modules/@intlayer/core/dist/esm/markdown/compiler.mjs
var bf = "(?:\\[[^\\[\\]]*(?:\\[[^\\[\\]]*\\][^\\[\\]]*)*\\]|[^\\[\\]])*";
var Ta = (e) => `>?(?:\\s+['"]${e}['"])?\\s*\\)`;
var ha = `(?=${Ta("[\\s\\S]*?")})`;
var ya = "(?:\\([^)]*\\)|[^\\s\\\\(]|\\\\.)";
var Pf = `${ya}*?${ha}|${ya}*\\((?:[^\\s\\\\)]|\\\\(?!\\)).)*?${ha}`;
var nb = new RegExp(`^\\[(${bf})\\]\\(\\s*<?(${Pf})${Ta("([\\s\\S]*?)")}`);

// node_modules/@intlayer/core/dist/esm/transpiler/index.mjs
o();
Lr();

// node_modules/@intlayer/core/dist/esm/transpiler/condition/condition.mjs
o();
C();
var Qo = (e) => U(B, e);

// node_modules/@intlayer/core/dist/esm/transpiler/enumeration/enumeration.mjs
o();
C();
var Zo = (e) => U(M, e);

// node_modules/@intlayer/core/dist/esm/transpiler/gender/gender.mjs
o();
C();
var Jo = (e) => U(G, e);

// node_modules/@intlayer/core/dist/esm/transpiler/html/html.mjs
o();
C();
var es = (e, t) => {
  const n = () => {
    if (t) return t;
    if (typeof e === "string") {
      const { issues: s } = vt(e);
      for (const i of s) if (i.type === "error") console.error(`[intlayer/html] ${i.message}`);
      else console.warn(`[intlayer/html] ${i.message}`);
      return ie(e);
    }
    let r;
    if (typeof e === "function") r = e();
    else if (typeof e.then === "function") r = async () => ie(await e);
    if (typeof r === "string") return ie(r);
    try {
      return ie(JSON.stringify(e));
    } catch (s) {
      return [];
    }
  };
  return U(k, e, { tags: n() });
};

// node_modules/@intlayer/core/dist/esm/transpiler/html/htmlTags.mjs
o();

// node_modules/@intlayer/core/dist/esm/transpiler/insertion/getInsertionValues.mjs
o();
var je = (e) => {
  const t = [...e.matchAll(/{{\s*(.*?)\s*}}/g)];
  if (t.length === 0) return [];
  return [...new Set(t.map(([, n = ""]) => n.trim()))].filter(Boolean);
};

// node_modules/@intlayer/core/dist/esm/transpiler/insertion/insertion.mjs
o();
C();
var ts = (e) => {
  const t = () => {
    if (typeof e === "string") return je(e);
    let n;
    if (typeof e === "function") n = e();
    else if (typeof e.then === "function") n = async () => je(await e);
    if (typeof n === "string") return je(n);
    try {
      return je(JSON.stringify(e));
    } catch (r) {
      return [];
    }
  };
  return U($, e, { fields: t() });
};

// node_modules/@intlayer/core/dist/esm/transpiler/nesting/nesting.mjs
o();
C();
var ns = (e, t) => U(se, {
  dictionaryKey: e,
  path: t
});

// node_modules/@intlayer/core/dist/esm/transpiler/select/select.mjs
o();
C();
var rs = (e, t) => U(Y, e, { variable: t });

// node_modules/@intlayer/core/dist/esm/transpiler/index.mjs
Mn();

// node_modules/intlayer/dist/esm/index.mjs
qe();

// node_modules/@intlayer/types/dist/esm/allLocales.mjs
o();

// node_modules/@intlayer/types/dist/esm/locales.mjs
var Pt = {};
ot(Pt, {
  AFRIKAANS: () => Ff,
  AFRIKAANS_SOUTH_AFRICA: () => Bf,
  ALBANIAN: () => Gf,
  ALBANIAN_ALBANIA: () => Yf,
  AMHARIC: () => Kf,
  AMHARIC_ETHIOPIA: () => $f,
  ARABIC: () => Vf,
  ARABIC_ALGERIA: () => Wf,
  ARABIC_BAHRAIN: () => zf,
  ARABIC_CHAD: () => jf,
  ARABIC_COMOROS: () => qf,
  ARABIC_DJIBOUTI: () => Xf,
  ARABIC_EGYPT: () => Qf,
  ARABIC_IRAQ: () => Zf,
  ARABIC_JORDAN: () => Jf,
  ARABIC_KUWAIT: () => ep,
  ARABIC_LEBANON: () => tp,
  ARABIC_LIBYA: () => np,
  ARABIC_MAURITANIA: () => rp,
  ARABIC_MOROCCO: () => op,
  ARABIC_OMAN: () => sp,
  ARABIC_PALESTINE: () => ip,
  ARABIC_QATAR: () => ap,
  ARABIC_SAUDI_ARABIA: () => cp,
  ARABIC_SOMALIA: () => lp,
  ARABIC_SUDAN: () => dp,
  ARABIC_SYRIA: () => up,
  ARABIC_TUNISIA: () => fp,
  ARABIC_UNITED_ARAB_EMIRATES: () => pp,
  ARABIC_WORLD: () => mp,
  ARABIC_YEMEN: () => gp,
  ARMENIAN: () => Ep,
  ARMENIAN_ARMENIA: () => _p,
  ASSAMESE: () => hp,
  ASSAMESE_INDIA: () => yp,
  AZERI_LATIN: () => Tp,
  AZERI_LATIN_AZERBAIJAN: () => Ap,
  BASQUE: () => Ip,
  BASQUE_SPAIN: () => Np,
  BELARUSIAN: () => Lp,
  BELARUSIAN_BELARUS: () => Rp,
  BENGALI: () => Sp,
  BENGALI_BANGLADESH: () => Cp,
  BENGALI_INDIA: () => Op,
  BENGALI_MYANMAR: () => vp,
  BOSNIAN: () => Dp,
  BOSNIAN_BOSNIA_AND_HERZEGOVINA: () => bp,
  BRETON: () => Pp,
  BRETON_FRANCE: () => Mp,
  BULGARIAN: () => wp,
  BULGARIAN_BULGARIA: () => xp,
  BURMESE: () => kp,
  BURMESE_MYANMAR: () => Up,
  CANTONESE: () => Hp,
  CANTONESE_HONG_KONG: () => Fp,
  CATALAN: () => Bp,
  CATALAN_SPAIN: () => Gp,
  CENTRAL_KURDISH: () => Yp,
  CENTRAL_KURDISH_IRAQ: () => Kp,
  CHEROKEE: () => $p,
  CHEROKEE_UNITED_STATES: () => Vp,
  CHINESE: () => Wp,
  CHINESE_HONG_KONG: () => zp,
  CHINESE_MACAU: () => jp,
  CHINESE_SIMPLIFIED: () => qp,
  CHINESE_SIMPLIFIED_CHINA: () => Xp,
  CHINESE_SINGAPORE: () => Qp,
  CHINESE_TAIWAN: () => Zp,
  CHINESE_TRADITIONAL: () => Jp,
  CHINESE_TRADITIONAL_HONG_KONG: () => em,
  CHINESE_TRADITIONAL_TAIWAN: () => tm,
  CROATIAN: () => nm,
  CROATIAN_BOSNIA_AND_HERZEGOVINA: () => rm,
  CROATIAN_CROATIA: () => om,
  CZECH: () => sm,
  CZECH_CZECH_REPUBLIC: () => im,
  DANISH: () => am,
  DANISH_DENMARK: () => cm,
  DIVEHI: () => lm,
  DIVEHI_MALDIVES: () => dm,
  DUTCH: () => um,
  DUTCH_BELGIUM: () => fm,
  DUTCH_NETHERLANDS: () => pm,
  ENGLISH: () => mm,
  ENGLISH_AUSTRALIA: () => gm,
  ENGLISH_BELIZE: () => Em,
  ENGLISH_BOTSWANA: () => _m,
  ENGLISH_CANADA: () => hm,
  ENGLISH_CARIBBEAN: () => ym,
  ENGLISH_GHANA: () => Tm,
  ENGLISH_HONG_KONG: () => Am,
  ENGLISH_INDIA: () => Im,
  ENGLISH_IRELAND: () => Nm,
  ENGLISH_JAMAICA: () => Lm,
  ENGLISH_KENYA: () => Rm,
  ENGLISH_MALAYSIA: () => Sm,
  ENGLISH_NEW_ZEALAND: () => Cm,
  ENGLISH_NIGERIA: () => Om,
  ENGLISH_PAKISTAN: () => vm,
  ENGLISH_PHILIPPINES: () => Dm,
  ENGLISH_SINGAPORE: () => bm,
  ENGLISH_SOUTH_AFRICA: () => Pm,
  ENGLISH_TANZANIA: () => Mm,
  ENGLISH_TRINIDAD_AND_TOBAGO: () => wm,
  ENGLISH_UGANDA: () => xm,
  ENGLISH_UNITED_KINGDOM: () => km,
  ENGLISH_UNITED_STATES: () => Um,
  ENGLISH_ZIMBABWE: () => Hm,
  ESPERANTO: () => Fm,
  ESTONIAN: () => Bm,
  ESTONIAN_ESTONIA: () => Gm,
  FAROESE: () => Ym,
  FAROESE_FAROE_ISLANDS: () => Km,
  FARSI: () => $m,
  FARSI_IRAN: () => Vm,
  FILIPINO: () => Wm,
  FILIPINO_PHILIPPINES: () => zm,
  FINNISH: () => jm,
  FINNISH_FINLAND: () => qm,
  FRENCH: () => Xm,
  FRENCH_ALGERIA: () => Qm,
  FRENCH_BELGIUM: () => Zm,
  FRENCH_CAMEROON: () => Jm,
  FRENCH_CANADA: () => eg,
  FRENCH_COTE_D_IVOIRE: () => tg,
  FRENCH_DEMOCRATIC_REPUBLIC_OF_THE_CONGO: () => ng,
  FRENCH_FRANCE: () => rg,
  FRENCH_HAITI: () => og,
  FRENCH_LUXEMBOURG: () => sg,
  FRENCH_MOROCCO: () => ig,
  FRENCH_PRINCIPALITY_OF_MONACO: () => ag,
  FRENCH_SENEGAL: () => cg,
  FRENCH_SWITZERLAND: () => lg,
  FRENCH_TUNISIA: () => dg,
  FYRO_MACEDONIAN: () => ug,
  FYRO_MACEDONIAN_MACEDONIA: () => fg,
  GALICIAN: () => pg,
  GALICIAN_SPAIN: () => mg,
  GEORGIAN: () => gg,
  GEORGIAN_GEORGIA: () => Eg,
  GERMAN: () => _g,
  GERMAN_AUSTRIA: () => hg,
  GERMAN_GERMANY: () => yg,
  GERMAN_LIECHTENSTEIN: () => Tg,
  GERMAN_LUXEMBOURG: () => Ag,
  GERMAN_SWITZERLAND: () => Ig,
  GREEK: () => Ng,
  GREEK_GREECE: () => Lg,
  GUJARATI: () => Rg,
  GUJARATI_INDIA: () => Sg,
  HAITIAN_CREOLE: () => Cg,
  HAITIAN_CREOLE_HAITI: () => Og,
  HAUSA: () => vg,
  HAUSA_NIGERIA: () => Dg,
  HEBREW: () => bg,
  HEBREW_ISRAEL: () => Pg,
  HINDI: () => Mg,
  HINDI_INDIA: () => wg,
  HUNGARIAN: () => xg,
  HUNGARIAN_HUNGARY: () => kg,
  ICELANDIC: () => Ug,
  ICELANDIC_ICELAND: () => Hg,
  IGBO: () => Fg,
  IGBO_NIGERIA: () => Bg,
  INDONESIAN: () => Gg,
  INDONESIAN_INDONESIA: () => Yg,
  IRISH: () => Kg,
  IRISH_IRELAND: () => $g,
  ITALIAN: () => Vg,
  ITALIAN_ITALY: () => Wg,
  ITALIAN_SWITZERLAND: () => zg,
  JAPANESE: () => jg,
  JAPANESE_JAPAN: () => qg,
  JAVANESE: () => Xg,
  JAVANESE_INDONESIA: () => Qg,
  KANNADA: () => Zg,
  KANNADA_INDIA: () => Jg,
  KAZAKH: () => eE,
  KAZAKH_KAZAKHSTAN: () => tE,
  KHMER: () => nE,
  KHMER_CAMBODIA: () => rE,
  KONKANI: () => oE,
  KONKANI_INDIA: () => sE,
  KOREAN: () => iE,
  KOREAN_KOREA: () => aE,
  KURDISH: () => cE,
  KURDISH_TURKEY: () => lE,
  KYRGYZ: () => dE,
  KYRGYZ_KYRGYZSTAN: () => uE,
  LAO: () => fE,
  LAO_LAOS: () => pE,
  LATVIAN: () => mE,
  LATVIAN_LATVIA: () => gE,
  LITHUANIAN: () => EE,
  LITHUANIAN_LITHUANIA: () => _E,
  LOWER_SORBIAN: () => hE,
  LOWER_SORBIAN_GERMANY: () => yE,
  LUXEMBOURGISH: () => TE,
  LUXEMBOURGISH_LUXEMBOURG: () => AE,
  MALAGASY: () => IE,
  MALAGASY_MADAGASCAR: () => NE,
  MALAY: () => LE,
  MALAYALAM: () => CE,
  MALAYALAM_INDIA: () => OE,
  MALAY_BRUNEI_DARUSSALAM: () => RE,
  MALAY_MALAYSIA: () => SE,
  MALTESE: () => vE,
  MALTESE_MALTA: () => DE,
  MAORI: () => bE,
  MAORI_NEW_ZEALAND: () => PE,
  MARATHI: () => ME,
  MARATHI_INDIA: () => wE,
  MONGOLIAN: () => xE,
  MONGOLIAN_MONGOLIA: () => kE,
  NEPALI: () => UE,
  NEPALI_NEPAL: () => HE,
  NORTHERN_SOTHO: () => FE,
  NORTHERN_SOTHO_SOUTH_AFRICA: () => BE,
  NORWEGIAN: () => GE,
  NORWEGIAN_BOKMAL: () => YE,
  NORWEGIAN_BOKMAL_NORWAY: () => KE,
  NORWEGIAN_NYNORSK: () => $E,
  NORWEGIAN_NYNORSK_NORWAY: () => VE,
  ODIA: () => WE,
  ODIA_INDIA: () => zE,
  PASHTO: () => jE,
  PASHTO_AFGHANISTAN: () => qE,
  POLISH: () => XE,
  POLISH_POLAND: () => QE,
  PORTUGUESE: () => ZE,
  PORTUGUESE_ANGOLA: () => JE,
  PORTUGUESE_BRAZIL: () => e_,
  PORTUGUESE_CAPE_VERDE: () => t_,
  PORTUGUESE_GUINEA_BISSAU: () => n_,
  PORTUGUESE_MACAU: () => r_,
  PORTUGUESE_MOZAMBIQUE: () => o_,
  PORTUGUESE_PORTUGAL: () => s_,
  PORTUGUESE_SAO_TOME_AND_PRINCIPE: () => i_,
  PORTUGUESE_TIMOR_LESTE: () => a_,
  PUNJABI: () => c_,
  PUNJABI_INDIA: () => l_,
  QUECHUA: () => d_,
  QUECHUA_BOLIVIA: () => u_,
  QUECHUA_ECUADOR: () => f_,
  QUECHUA_PERU: () => p_,
  ROMANIAN: () => m_,
  ROMANIAN_MOLDOVA: () => g_,
  ROMANIAN_ROMANIA: () => E_,
  ROMANSH: () => __,
  ROMANSH_SWITZERLAND: () => h_,
  RUSSIAN: () => y_,
  RUSSIAN_MOLDOVA: () => T_,
  RUSSIAN_RUSSIA: () => A_,
  SAMI_NORTHERN: () => I_,
  SAMI_NORTHERN_FINLAND: () => N_,
  SAMI_NORTHERN_NORWAY: () => L_,
  SAMI_NORTHERN_SWEDEN: () => R_,
  SANSKRIT: () => S_,
  SANSKRIT_INDIA: () => C_,
  SCOTTISH_GAELIC: () => O_,
  SCOTTISH_GAELIC_UNITED_KINGDOM: () => v_,
  SERBIAN_CYRILLIC: () => D_,
  SERBIAN_CYRILLIC_BOSNIA_AND_HERZEGOVINA: () => b_,
  SERBIAN_CYRILLIC_SERBIA: () => P_,
  SERBIAN_LATIN: () => M_,
  SERBIAN_LATIN_BOSNIA_AND_HERZEGOVINA: () => w_,
  SERBIAN_LATIN_MONTENEGRO: () => x_,
  SERBIAN_LATIN_SERBIA: () => k_,
  SINDHI: () => U_,
  SINDHI_PAKISTAN: () => H_,
  SINHALA: () => F_,
  SINHALA_SRI_LANKA: () => B_,
  SLOVAK: () => G_,
  SLOVAK_SLOVAKIA: () => Y_,
  SLOVENIAN: () => K_,
  SLOVENIAN_SLOVENIA: () => $_,
  SOMALI: () => V_,
  SOMALI_SOMALIA: () => W_,
  SPANISH: () => z_,
  SPANISH_ARGENTINA: () => j_,
  SPANISH_BOLIVIA: () => q_,
  SPANISH_CHILE: () => X_,
  SPANISH_COLOMBIA: () => Q_,
  SPANISH_COSTA_RICA: () => Z_,
  SPANISH_CUBA: () => J_,
  SPANISH_DOMINICAN_REPUBLIC: () => eh,
  SPANISH_ECUADOR: () => th,
  SPANISH_EL_SALVADOR: () => nh,
  SPANISH_GUATEMALA: () => rh,
  SPANISH_HONDURAS: () => oh,
  SPANISH_LATIN_AMERICA: () => sh,
  SPANISH_MEXICO: () => ih,
  SPANISH_NICARAGUA: () => ah,
  SPANISH_PANAMA: () => ch,
  SPANISH_PARAGUAY: () => lh,
  SPANISH_PERU: () => dh,
  SPANISH_PUERTO_RICO: () => uh,
  SPANISH_SPAIN: () => fh,
  SPANISH_UNITED_STATES: () => ph,
  SPANISH_URUGUAY: () => mh,
  SPANISH_VENEZUELA: () => gh,
  SWAHILI: () => Eh,
  SWAHILI_KENYA: () => _h,
  SWAHILI_TANZANIA: () => hh,
  SWEDISH: () => yh,
  SWEDISH_FINLAND: () => Th,
  SWEDISH_SWEDEN: () => Ah,
  SYRIAC: () => Ih,
  SYRIAC_SYRIA: () => Nh,
  TAGALOG: () => Lh,
  TAGALOG_PHILIPPINES: () => Rh,
  TAJIK: () => Sh,
  TAJIK_TAJIKISTAN: () => Ch,
  TAMIL: () => Oh,
  TAMIL_INDIA: () => vh,
  TATAR: () => Dh,
  TATAR_RUSSIA: () => bh,
  TELUGU: () => Ph,
  TELUGU_INDIA: () => Mh,
  THAI: () => wh,
  THAI_THAILAND: () => xh,
  TIGRINYA: () => kh,
  TIGRINYA_ERITREA: () => Uh,
  TIGRINYA_ETHIOPIA: () => Hh,
  TSONGA: () => Fh,
  TSONGA_SOUTH_AFRICA: () => Bh,
  TSWANA: () => Gh,
  TSWANA_SOUTH_AFRICA: () => Yh,
  TURKISH: () => Kh,
  TURKISH_TURKEY: () => $h,
  TURKMEN: () => Vh,
  TURKMEN_TURKMENISTAN: () => Wh,
  UKRAINIAN: () => zh,
  UKRAINIAN_UKRAINE: () => jh,
  UPPER_SORBIAN: () => qh,
  UPPER_SORBIAN_GERMANY: () => Xh,
  URDU: () => Qh,
  URDU_ISLAMIC_REPUBLIC_OF_PAKISTAN: () => Zh,
  UYGHUR: () => Jh,
  UYGHUR_CHINA: () => ey,
  UZBEK_LATIN: () => ty,
  UZBEK_LATIN_UZBEKISTAN: () => ny,
  VENDA: () => ry,
  VENDA_SOUTH_AFRICA: () => oy,
  VIETNAMESE: () => sy,
  VIETNAMESE_VIET_NAM: () => iy,
  WELSH: () => ay,
  WELSH_UNITED_KINGDOM: () => cy,
  WESTERN_FRISIAN: () => ly,
  WESTERN_FRISIAN_NETHERLANDS: () => dy,
  WOLOF: () => uy,
  WOLOF_SENEGAL: () => fy,
  XHOSA: () => py,
  XHOSA_SOUTH_AFRICA: () => my,
  YIDDISH: () => gy,
  YIDDISH_WORLD: () => Ey,
  YORUBA: () => _y,
  YORUBA_NIGERIA: () => hy,
  ZULU: () => yy,
  ZULU_SOUTH_AFRICA: () => Ty
});
o();
var Ff = "af";
var Bf = "af-ZA";
var Gf = "sq";
var Yf = "sq-AL";
var Kf = "am";
var $f = "am-ET";
var Vf = "ar";
var Wf = "ar-DZ";
var zf = "ar-BH";
var jf = "ar-TD";
var qf = "ar-KM";
var Xf = "ar-DJ";
var Qf = "ar-EG";
var Zf = "ar-IQ";
var Jf = "ar-JO";
var ep = "ar-KW";
var tp = "ar-LB";
var np = "ar-LY";
var rp = "ar-MR";
var op = "ar-MA";
var sp = "ar-OM";
var ip = "ar-PS";
var ap = "ar-QA";
var cp = "ar-SA";
var lp = "ar-SO";
var dp = "ar-SD";
var up = "ar-SY";
var fp = "ar-TN";
var pp = "ar-AE";
var mp = "ar-001";
var gp = "ar-YE";
var Ep = "hy";
var _p = "hy-AM";
var hp = "as";
var yp = "as-IN";
var Tp = "az";
var Ap = "az-AZ";
var Ip = "eu";
var Np = "eu-ES";
var Lp = "be";
var Rp = "be-BY";
var Sp = "bn";
var Cp = "bn-BD";
var Op = "bn-IN";
var vp = "bn-MM";
var Dp = "bs";
var bp = "bs-BA";
var Pp = "br";
var Mp = "br-FR";
var wp = "bg";
var xp = "bg-BG";
var kp = "my";
var Up = "my-MM";
var Hp = "yue";
var Fp = "yue-HK";
var Bp = "ca";
var Gp = "ca-ES";
var Yp = "ckb";
var Kp = "ckb-IQ";
var $p = "chr";
var Vp = "chr-US";
var Wp = "zh";
var zp = "zh-HK";
var jp = "zh-MO";
var qp = "zh-Hans";
var Xp = "zh-CN";
var Qp = "zh-SG";
var Zp = "zh-TW";
var Jp = "zh-Hant";
var em = "zh-Hant-HK";
var tm = "zh-Hant-TW";
var nm = "hr";
var rm = "hr-BA";
var om = "hr-HR";
var sm = "cs";
var im = "cs-CZ";
var am = "da";
var cm = "da-DK";
var lm = "dv";
var dm = "dv-MV";
var um = "nl";
var fm = "nl-BE";
var pm = "nl-NL";
var mm = "en";
var gm = "en-AU";
var Em = "en-BZ";
var _m = "en-BW";
var hm = "en-CA";
var ym = "en-029";
var Tm = "en-GH";
var Am = "en-HK";
var Im = "en-IN";
var Nm = "en-IE";
var Lm = "en-JM";
var Rm = "en-KE";
var Sm = "en-MY";
var Cm = "en-NZ";
var Om = "en-NG";
var vm = "en-PK";
var Dm = "en-PH";
var bm = "en-SG";
var Pm = "en-ZA";
var Mm = "en-TZ";
var wm = "en-TT";
var xm = "en-UG";
var km = "en-GB";
var Um = "en-US";
var Hm = "en-ZW";
var Fm = "eo";
var Bm = "et";
var Gm = "et-EE";
var Ym = "fo";
var Km = "fo-FO";
var $m = "fa";
var Vm = "fa-IR";
var Wm = "fil";
var zm = "fil-PH";
var jm = "fi";
var qm = "fi-FI";
var Xm = "fr";
var Qm = "fr-DZ";
var Zm = "fr-BE";
var Jm = "fr-CM";
var eg = "fr-CA";
var tg = "fr-CI";
var ng = "fr-CD";
var rg = "fr-FR";
var og = "fr-HT";
var sg = "fr-LU";
var ig = "fr-MA";
var ag = "fr-MC";
var cg = "fr-SN";
var lg = "fr-CH";
var dg = "fr-TN";
var ug = "mk";
var fg = "mk-MK";
var pg = "gl";
var mg = "gl-ES";
var gg = "ka";
var Eg = "ka-GE";
var _g = "de";
var hg = "de-AT";
var yg = "de-DE";
var Tg = "de-LI";
var Ag = "de-LU";
var Ig = "de-CH";
var Ng = "el";
var Lg = "el-GR";
var Rg = "gu";
var Sg = "gu-IN";
var Cg = "ht";
var Og = "ht-HT";
var vg = "ha";
var Dg = "ha-NG";
var bg = "he";
var Pg = "he-IL";
var Mg = "hi";
var wg = "hi-IN";
var xg = "hu";
var kg = "hu-HU";
var Ug = "is";
var Hg = "is-IS";
var Fg = "ig";
var Bg = "ig-NG";
var Gg = "id";
var Yg = "id-ID";
var Kg = "ga";
var $g = "ga-IE";
var Vg = "it";
var Wg = "it-IT";
var zg = "it-CH";
var jg = "ja";
var qg = "ja-JP";
var Xg = "jv";
var Qg = "jv-ID";
var Zg = "kn";
var Jg = "kn-IN";
var eE = "kk";
var tE = "kk-KZ";
var nE = "km";
var rE = "km-KH";
var oE = "kok";
var sE = "kok-IN";
var iE = "ko";
var aE = "ko-KR";
var cE = "ku";
var lE = "ku-TR";
var dE = "ky";
var uE = "ky-KG";
var fE = "lo";
var pE = "lo-LA";
var mE = "lv";
var gE = "lv-LV";
var EE = "lt";
var _E = "lt-LT";
var hE = "dsb";
var yE = "dsb-DE";
var TE = "lb";
var AE = "lb-LU";
var IE = "mg";
var NE = "mg-MG";
var LE = "ms";
var RE = "ms-BN";
var SE = "ms-MY";
var CE = "ml";
var OE = "ml-IN";
var vE = "mt";
var DE = "mt-MT";
var bE = "mi";
var PE = "mi-NZ";
var ME = "mr";
var wE = "mr-IN";
var xE = "mn";
var kE = "mn-MN";
var UE = "ne";
var HE = "ne-NP";
var FE = "nso";
var BE = "nso-ZA";
var GE = "no";
var YE = "nb";
var KE = "nb-NO";
var $E = "nn";
var VE = "nn-NO";
var WE = "or";
var zE = "or-IN";
var jE = "ps";
var qE = "ps-AF";
var XE = "pl";
var QE = "pl-PL";
var ZE = "pt";
var JE = "pt-AO";
var e_ = "pt-BR";
var t_ = "pt-CV";
var n_ = "pt-GW";
var r_ = "pt-MO";
var o_ = "pt-MZ";
var s_ = "pt-PT";
var i_ = "pt-ST";
var a_ = "pt-TL";
var c_ = "pa";
var l_ = "pa-IN";
var d_ = "qu";
var u_ = "qu-BO";
var f_ = "qu-EC";
var p_ = "qu-PE";
var m_ = "ro";
var g_ = "ro-MD";
var E_ = "ro-RO";
var __ = "rm";
var h_ = "rm-CH";
var y_ = "ru";
var T_ = "ru-MD";
var A_ = "ru-RU";
var I_ = "se";
var N_ = "se-FI";
var L_ = "se-NO";
var R_ = "se-SE";
var S_ = "sa";
var C_ = "sa-IN";
var O_ = "gd";
var v_ = "gd-GB";
var D_ = "sr-Cyrl";
var b_ = "sr-Cyrl-BA";
var P_ = "sr-RS";
var M_ = "sr";
var w_ = "sr-Latn-BA";
var x_ = "sr-Latn-ME";
var k_ = "sr-Latn-RS";
var U_ = "sd";
var H_ = "sd-PK";
var F_ = "si";
var B_ = "si-LK";
var G_ = "sk";
var Y_ = "sk-SK";
var K_ = "sl";
var $_ = "sl-SI";
var V_ = "so";
var W_ = "so-SO";
var z_ = "es";
var j_ = "es-AR";
var q_ = "es-BO";
var X_ = "es-CL";
var Q_ = "es-CO";
var Z_ = "es-CR";
var J_ = "es-CU";
var eh = "es-DO";
var th = "es-EC";
var nh = "es-SV";
var rh = "es-GT";
var oh = "es-HN";
var sh = "es-419";
var ih = "es-MX";
var ah = "es-NI";
var ch = "es-PA";
var lh = "es-PY";
var dh = "es-PE";
var uh = "es-PR";
var fh = "es-ES";
var ph = "es-US";
var mh = "es-UY";
var gh = "es-VE";
var Eh = "sw";
var _h = "sw-KE";
var hh = "sw-TZ";
var yh = "sv";
var Th = "sv-FI";
var Ah = "sv-SE";
var Ih = "syr";
var Nh = "syr-SY";
var Lh = "tl";
var Rh = "tl-PH";
var Sh = "tg";
var Ch = "tg-TJ";
var Oh = "ta";
var vh = "ta-IN";
var Dh = "tt";
var bh = "tt-RU";
var Ph = "te";
var Mh = "te-IN";
var wh = "th";
var xh = "th-TH";
var kh = "ti";
var Uh = "ti-ER";
var Hh = "ti-ET";
var Fh = "ts";
var Bh = "ts-ZA";
var Gh = "tn";
var Yh = "tn-ZA";
var Kh = "tr";
var $h = "tr-TR";
var Vh = "tk";
var Wh = "tk-TM";
var zh = "uk";
var jh = "uk-UA";
var qh = "hsb";
var Xh = "hsb-DE";
var Qh = "ur";
var Zh = "ur-PK";
var Jh = "ug";
var ey = "ug-CN";
var ty = "uz";
var ny = "uz-UZ";
var ry = "ve";
var oy = "ve-ZA";
var sy = "vi";
var iy = "vi-VN";
var ay = "cy";
var cy = "cy-GB";
var ly = "fy";
var dy = "fy-NL";
var uy = "wo";
var fy = "wo-SN";
var py = "xh";
var my = "xh-ZA";
var gy = "yi";
var Ey = "yi-001";
var _y = "yo";
var hy = "yo-NG";
var yy = "zu";
var Ty = "zu-ZA";

// node_modules/@intlayer/types/dist/esm/allLocales.mjs
var Sa = { ...Pt };

// node_modules/intlayer/dist/esm/index.mjs
var Ay = E.locales;
var Iy = E.requiredLocales;
var Ny = E.defaultLocale;

// node_modules/vanilla-intlayer/dist/esm/index.mjs
var Gs = {};
ot(Gs, {
  IntlayerClient: () => Un,
  attachOnChange: () => Me,
  createIntlayerClient: () => hs,
  getDictionary: () => nt,
  getDictionaryAsync: () => Cc,
  getIntlayer: () => Uc,
  getIntlayerClient: () => z,
  getLocaleInStorage: () => xn,
  getPlugins: () => ce,
  htmlPlugin: () => Fs,
  insertionPlugin: () => Us,
  installIntlayer: () => Qa,
  intlayerNodePlugins: () => ks,
  localeInStorage: () => Ca,
  markdownPlugin: () => Hs,
  markdownStringPlugin: () => Sc,
  setLocaleInStorage: () => Xe,
  subscribeContentChanges: () => Ut,
  useDictionary: () => Oc,
  useDictionaryDynamic: () => vc,
  useEditor: () => Hn,
  useIntlayer: () => bc,
  useLocale: () => Mc,
  useLocaleStorage: () => Oa,
  usePathname: () => wc,
  useRewriteURL: () => kc,
  withUnsubscribe: () => Ht
});
o();

// node_modules/vanilla-intlayer/dist/esm/client/useLocaleStorage.mjs
o();
qe();
var xn = st;
var Ca = re(Ee);
var Xe = (e, t) => ke(e, {
  ...Ee,
  isCookieEnabled: t
});
var Oa = (e) => {
  const t = it({
    ...Ee,
    isCookieEnabled: e
  });
  return {
    localeStorage: t.getLocale(),
    setLocaleStorage: t.setLocale
  };
};

// node_modules/vanilla-intlayer/dist/esm/editor/useEditor.mjs
o();

// node_modules/@intlayer/core/dist/esm/editor/index.mjs
o();

// node_modules/@intlayer/core/dist/esm/editor/isEnabled.mjs
o();
R();
var Ly = true;
var as = !Ly && xe?.enabled && typeof window !== "undefined" && window.self !== window.top;

// node_modules/vanilla-intlayer/dist/esm/client/installIntlayer.mjs
o();
R();

// node_modules/@intlayer/config/dist/esm/client.mjs
o();

// node_modules/@intlayer/config/dist/esm/configFile/buildBrowserConfiguration.mjs
o();
Xr();
Qr();
to();
no();
ro();
oo();
io();
Jr();

// node_modules/@intlayer/config/dist/esm/utils/getStorageAttributes.mjs
o();

// node_modules/@intlayer/config/dist/esm/utils/chunkArray.mjs
o();

// node_modules/@intlayer/config/dist/esm/utils/extractErrorMessage.mjs
o();

// node_modules/@intlayer/config/dist/esm/utils/getPushableDictionaries.mjs
o();
eo();

// node_modules/@intlayer/config/dist/esm/utils/logStack.mjs
o();
gt();
Ke();

// node_modules/@intlayer/config/dist/esm/utils/normalizePath.mjs
o();

// node_modules/@intlayer/config/dist/esm/utils/parallelize.mjs
o();

// node_modules/@intlayer/config/dist/esm/utils/pLimit.mjs
o();

// node_modules/@intlayer/config/dist/esm/utils/stringFormatter/camelCaseToKebabCase.mjs
o();

// node_modules/@intlayer/config/dist/esm/utils/stringFormatter/camelCaseToSentence.mjs
o();

// node_modules/@intlayer/config/dist/esm/utils/stringFormatter/kebabCaseToCamelCase.mjs
o();

// node_modules/@intlayer/config/dist/esm/utils/stringFormatter/toLowerCamelCase.mjs
o();

// node_modules/@intlayer/config/dist/esm/utils/setIntlayerIdentifier.mjs
o();
var cs = () => {
  if (typeof window !== "undefined") window.intlayer = { enabled: true };
};

// node_modules/vanilla-intlayer/dist/esm/client/localeContentLoads.mjs
o();
Ze();
var ja = /* @__PURE__ */ new Map();
var qa = (e, t) => {
  ja.set(e, t);
};
var Xa = (e) => {
  if (typeof window === "undefined") return void 0;
  const t = [Mt(), ...ja.values()].map((n) => n?.(e)).filter((n) => n !== void 0);
  return t.length > 0 ? Promise.allSettled(t) : void 0;
};

// node_modules/vanilla-intlayer/dist/esm/client/installIntlayer.mjs
var Un = class {
  _locale;
  _variant;
  _listeners = /* @__PURE__ */ new Set();
  _localeSwitch = 0;
  isCookieEnabled;
  constructor(e, t = true, n) {
    const { defaultLocale: r } = E ?? {};
    cs();
    this._locale = e ?? xn() ?? r;
    this._variant = n;
    this.isCookieEnabled = t;
  }
  get locale() {
    return this._locale;
  }
  /**
  * Ambient variant applied to every dictionary read, the same way `locale` is.
  * Overridden per call by an explicit selector.
  */
  get variant() {
    return this._variant;
  }
  /**
  * Switches the locale and notifies the listeners. When dictionaries of the
  * page still have to load for it (`importMode: 'dynamic'`), the previous
  * locale stays current until they are in memory, so the page switches at once.
  */
  setLocale(e) {
    this._localeSwitch += 1;
    const t = this._localeSwitch;
    const n = () => {
      if (t !== this._localeSwitch) return;
      this._locale = e;
      this.notify();
    };
    const r = Xa(e);
    if (r) r.then(n, n);
    else n();
  }
  setVariant(e) {
    this._variant = e;
    this.notify();
  }
  subscribe(e) {
    this._listeners.add(e);
    return () => {
      this._listeners.delete(e);
    };
  }
  /**
  * Fire all listeners with the current locale without changing it.
  * Used to trigger re-renders after async data loads.
  */
  notify() {
    for (const e of this._listeners) e(this._locale);
  }
};
var Ae = null;
var hs = (e, t = true, n) => {
  if (Ae) return Ae;
  Ae = new Un(e, t, n);
  return Ae;
};
var z = () => {
  if (!Ae) Ae = new Un();
  return Ae;
};
var Qa = ({ locale: e, isCookieEnabled: t, variant: n } = {}) => {
  const r = Ae !== null;
  const s = hs(e, t, n);
  if (r && e && s.locale !== e) s.setLocale(e);
  Hn();
  if (false) null.then(({ useAnalytics: i }) => {
    i();
  }).catch(() => {
  });
  return s;
};

// node_modules/vanilla-intlayer/dist/esm/editor/useEditor.mjs
var Hn = () => {
  if (true) return () => {
  };
  let e = null;
  let t = null;
  let n = false;
  Promise.resolve().then(() => (xs(), ws)).then(({ initEditorClient: r }) => {
    if (n) return;
    const s = r();
    const i = z();
    s.currentLocale.set(i.locale);
    e = i.subscribe((a) => {
      s.currentLocale.set(a);
    });
    t = s.onLocaleChangeRequested((a) => {
      i.setLocale(a);
      Xe(a, i.isCookieEnabled);
    });
  }).catch(() => {
  });
  return () => {
    n = true;
    e?.();
    t?.();
    Promise.resolve().then(() => (xs(), ws)).then(({ stopEditorClient: r }) => {
      r();
    }).catch(() => {
    });
  };
};

// node_modules/vanilla-intlayer/dist/esm/getDictionary.mjs
o();

// node_modules/vanilla-intlayer/dist/esm/plugins.mjs
o();
qe();
C();

// node_modules/vanilla-intlayer/dist/esm/analytics/exposureSink.mjs
o();

// node_modules/vanilla-intlayer/dist/esm/editor/contentSelectorHTML.mjs
o();

// node_modules/vanilla-intlayer/dist/esm/utils/escapeHTML.mjs
o();
var Lc = (e) => e.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

// node_modules/vanilla-intlayer/dist/esm/html/installIntlayerHTML.mjs
o();

// node_modules/vanilla-intlayer/dist/esm/html/renderHTML.mjs
o();

// node_modules/vanilla-intlayer/dist/esm/markdown/compiler.mjs
o();

// node_modules/vanilla-intlayer/dist/esm/markdown/runtime.mjs
o();

// node_modules/vanilla-intlayer/dist/esm/markdown/installIntlayerMarkdown.mjs
o();

// node_modules/vanilla-intlayer/dist/esm/renderIntlayerNode.mjs
o();
qe();
var Rc = ({ value: e, children: t, wrapHTML: n, additionalProps: r = {} }) => {
  let s = e;
  const i = typeof t === "string" && t !== String(e ?? "") ? t : null;
  return {
    __proto__: os(e),
    toString: () => i ?? String(s ?? ""),
    valueOf: () => s,
    [Symbol.toPrimitive]: () => i ?? s,
    toJSON: () => s,
    toHTML: () => {
      const a = Lc(i ?? String(s ?? ""));
      return n ? n(a) : a;
    },
    get raw() {
      return s;
    },
    set raw(a) {
      s = a;
    },
    get value() {
      return s;
    },
    __update(a) {
      s = a?.raw ?? a?.value ?? a;
    },
    ...r
  };
};

// node_modules/vanilla-intlayer/dist/esm/plugins.mjs
var hT = (e) => false ? (t) => xH(t, e.keyPath, e.dictionaryKey) : void 0;
var ks = {
  id: "intlayer-node-plugin",
  canHandle: (e) => typeof e === "bigint" || typeof e === "string" || typeof e === "number",
  transform: (e, t) => {
    if (false) wH({
      dictionaryKey: t.dictionaryKey,
      keyPath: t.keyPath,
      locale: t.locale,
      nodeType: "text"
    });
    return Rc({
      value: t.children,
      children: t.children,
      wrapHTML: hT(t)
    });
  }
};
var Us = true ? W : ld(ln);
var Sc = true ? W : {
  id: "markdown-string-plugin",
  canHandle: (e) => typeof e === "string",
  transform: (e, t, n) => {
    const { plugins: r, ...s } = t;
    const i = {
      id: "markdown-metadata-plugin",
      canHandle: (u) => typeof u === "string" || typeof u === "number" || typeof u === "boolean" || !u,
      transform: (u) => Rc({ value: u })
    };
    const a = () => n(De(e) ?? {}, {
      plugins: [i],
      dictionaryKey: s.dictionaryKey,
      keyPath: []
    });
    const l = hT(t);
    const d = (u) => {
      const p = UH();
      const m = {
        ...p.components,
        ...u
      };
      const A = p.renderMarkdown(e, void 0, m);
      return typeof A === "string" ? A : _T(e, { components: m });
    };
    return Uf(HH({
      getValue: () => d(),
      children: e,
      wrapHTML: l,
      additionalProps: { use: (u) => {
        const p = d(u);
        return l ? l(p) : p;
      } }
    }), "metadata", a);
  }
};
var Hs = true ? W : {
  id: "markdown-plugin",
  canHandle: (e) => typeof e === "object" && e?.nodeType === x,
  transform: (e, t, n) => {
    const r = [...t.keyPath, { type: x }];
    const s = e[x];
    return n(s, {
      ...t,
      children: s,
      keyPath: r,
      plugins: [Sc, ...t.plugins ?? []]
    });
  }
};
var Fs = true ? W : {
  id: "html-plugin",
  canHandle: (e) => typeof e === "object" && e?.nodeType === k,
  transform: (e, t) => {
    const n = e[k];
    const r = hT(t);
    const s = (i) => ET(n, { components: {
      ...kH().components,
      ...i
    } });
    return HH({
      getValue: () => s(),
      children: n,
      wrapHTML: r,
      additionalProps: { use: (i) => {
        const a = s(i);
        return r ? r(a) : a;
      } }
    });
  }
};
var ce = zr(ks, [
  Us,
  Hs,
  Fs
]);

// node_modules/vanilla-intlayer/dist/esm/getDictionary.mjs
var nt = (e, t) => {
  const n = typeof t === "object" && t !== null ? t.locale : t;
  return Z(e, t, ce(n));
};

// node_modules/vanilla-intlayer/dist/esm/getDictionaryAsync.mjs
o();
var Cc = (e, t, n) => yn(e, t, n, ce);

// node_modules/vanilla-intlayer/dist/esm/client/useDictionary.mjs
o();
Ze();

// node_modules/@intlayer/core/dist/esm/flags/index.mjs
o();
ls();
ds();
us();
fs();

// node_modules/@intlayer/core/dist/esm/flags/resolveFlagValues.mjs
o();

// node_modules/@intlayer/core/dist/esm/live/index.mjs
o();
yr();
pt();
he();
_e();
nn();
Tr();
qr();
Ir();

// node_modules/vanilla-intlayer/dist/esm/client/dictionaryFlagVariant.mjs
o();
var zn = (e, t) => true ? void 0 : TT(e, { locale: t });

// node_modules/vanilla-intlayer/dist/esm/client/useDictionary.mjs
var Ut = (e, t, n) => {
  const r = z();
  const s = [r.subscribe((i) => e(i, t))];
  if (false) s.push(NT(n, () => e(r.locale, t)));
  if (false) s.push(yT().subscribe(() => e(r.locale, t)));
  return () => {
    for (const i of s.splice(0)) i();
  };
};
var Ht = (e, t) => new Proxy(e, { get: (n, r) => r === "unsubscribe" ? t : Reflect.get(n, r) });
var Me = (e, t, n) => {
  if (e != null && typeof e === "object") {
    const r = e;
    r.onChange = (s) => Ht(r, Ut(t, s, n));
  }
  return e;
};
var Oc = (e, t) => {
  const n = z();
  const r = (s) => false ? nt(e, _n({
    localeOrSelector: be(t),
    contextLocale: s,
    contextVariant: n.variant,
    flagVariant: zn(e.key, s),
    dictionaryKey: e.key
  })) : nt(e, be(t) ?? s);
  return Me(r(n.locale), (s, i) => i(r(s)), e.key);
};

// node_modules/vanilla-intlayer/dist/esm/client/useDictionaryDynamic.mjs
o();
Ze();
var jn = po((e, t) => nt(e, t));
var Bs = false;
var LT = () => {
  if (Bs) return;
  Bs = true;
  queueMicrotask(() => {
    Bs = false;
    z().notify();
  });
};
var RT = (e, t) => {
  const n = new Proxy(Nt, { get: (r, s, i) => s === "onChange" ? (a) => Ht(n, Ut(e, a, t)) : Reflect.get(r, s, i) });
  return n;
};
var vc = (e, t, n) => {
  const r = z();
  const s = jn.createReader(e, String(t));
  const i = (u) => ({
    localeOrSelector: be(n),
    contextLocale: u,
    contextVariant: r.variant,
    flagVariant: zn(String(t), u),
    liveVersion: false ? IT(String(t)) : void 0
  });
  const a = /* @__PURE__ */ new WeakMap();
  const l = (u, p) => {
    let m = a.get(p);
    if (!m) {
      m = jn.createReader(e, String(t));
      a.set(p, m);
    }
    const A = m(i(u), p);
    if (A) p(A.content);
  };
  if (!Mt() || false) {
    const u = (m) => ({
      loaderMap: e,
      key: String(t),
      liveVersion: i(m).liveVersion,
      ...hn({
        ...i(m),
        dictionaryKey: String(t)
      })
    });
    const { selector: p } = u(r.locale);
    qa(`${String(t)}|${Be(p)}`, (m) => {
      const A = u(m);
      return jn.peek(A) ? void 0 : jn.load(A);
    });
  }
  const d = s(i(r.locale), LT);
  if (!d) return RT(l, String(t));
  return Me(d.content, l, String(t));
};

// node_modules/vanilla-intlayer/dist/esm/client/useIntlayer.mjs
o();
Ze();

// node_modules/vanilla-intlayer/dist/esm/readIntlayer.mjs
o();
var Dc = (e, t) => Et(e, t, ce(ct(t)));

// node_modules/vanilla-intlayer/dist/esm/client/useIntlayer.mjs
var bc = (e, t) => {
  const n = z();
  const r = (s) => false ? Dc(e, _n({
    localeOrSelector: be(t),
    contextLocale: s,
    contextVariant: n.variant,
    flagVariant: zn(e, s),
    dictionaryKey: e
  })) : Dc(e, be(t) ?? s);
  return Me(r(n.locale), (s, i) => i(r(s)), e);
};

// node_modules/vanilla-intlayer/dist/esm/client/useLocale.mjs
o();
R();
var { defaultLocale: ST, locales: Pc } = E ?? {};
var Mc = (e = {}) => {
  const t = z();
  const n = (r) => {
    if (!(Pc ?? []).map(String).includes(r)) {
      console.error(`Locale "${r}" is not available.`);
      return;
    }
    Xe(r, e.isCookieEnabled ?? t.isCookieEnabled ?? true);
    t.setLocale(r);
    e.onLocaleChange?.(r);
  };
  return {
    locale: t.locale,
    defaultLocale: ST,
    availableLocales: Pc ?? [],
    setLocale: n,
    subscribe: (r) => t.subscribe(r)
  };
};

// node_modules/vanilla-intlayer/dist/esm/client/usePathname.mjs
o();
var wc = () => {
  const e = () => typeof window !== "undefined" ? ue(Ne(window.location.pathname)) : "";
  const t = (n) => {
    const r = () => n(e());
    window.addEventListener("popstate", r);
    return () => window.removeEventListener("popstate", r);
  };
  return {
    pathname: e(),
    subscribe: t
  };
};

// node_modules/vanilla-intlayer/dist/esm/client/useRewriteURL.mjs
o();
R();
var xc = (e) => {
  if (typeof window === "undefined" || !T?.rewrite) return;
  const t = window.location.pathname;
  const n = yo(t, e, T?.rewrite);
  if (n && n !== t) window.history.replaceState(window.history.state, "", n + window.location.search + window.location.hash);
};
var kc = () => {
  const e = z();
  xc(e.locale);
  return e.subscribe((t) => {
    xc(t);
  });
};

// node_modules/vanilla-intlayer/dist/esm/getIntlayer.mjs
o();
var Uc = (e, t) => an(e, t, ce);

// <stdin>
if (typeof window !== "undefined") {
  window["Intlayer"] = is;
}
if (typeof window !== "undefined") {
  window["VanillaIntlayer"] = Gs;
}
