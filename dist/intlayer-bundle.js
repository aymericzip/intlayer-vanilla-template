var gl = Object.defineProperty;
var f = (e, t, n) => () => {
  if (n) throw n[0];
  try {
    return e && (t = e(e = 0)), t;
  } catch (r) {
    throw n = [r], r;
  }
};
var _t = (e, t) => {
  for (var n in t)
    gl(e, n, { get: t[n], enumerable: true });
};

// <define:process.env>
var c;
var o = f(() => {
  c = {};
});

// ../../config/configuration.mjs
var g, T, ht, fr, en;
var S = f(() => {
  o();
  g = {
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
  ht = {
    "enabled": false,
    "url": "http://localhost:8000",
    "port": 8e3
  };
  fr = {
    "enabled": true,
    "url": "https://studio.intlayer.org",
    "backendURL": "https://back.intlayer.org",
    "dictionaryPriorityStrategy": "local_first"
  };
  en = {
    "mode": "default",
    "prefix": "\x1B[38;5;239m[intlayer] \x1B[0m"
  };
});

// node_modules/@intlayer/core/dist/esm/utils/cookieExpiry.mjs
var tn, pr;
var ci = f(() => {
  o();
  tn = (e) => {
    if (typeof e === "number") return Date.now() + e * 1e3;
    if (typeof e === "string") {
      const t = Date.parse(e);
      return Number.isNaN(t) ? void 0 : t;
    }
  };
  pr = (e, t, n) => {
    const r = [`${e}=${encodeURIComponent(t)}`];
    if (n.path) r.push(`Path=${n.path}`);
    if (n.domain) r.push(`Domain=${n.domain}`);
    const s = tn(n.expires);
    if (s !== void 0) r.push(`Expires=${new Date(s).toUTCString()}`);
    if (n.secure) r.push("Secure");
    if (n.sameSite) r.push(`SameSite=${n.sameSite}`);
    return r.join("; ");
  };
});

// node_modules/@intlayer/core/dist/esm/utils/localeStorage.mjs
var on, nn, rn, di, Le, le, mr, li, yt, ze, Tt, qe, sn, gr;
var Xe = f(() => {
  o();
  S();
  ci();
  on = false;
  nn = true;
  rn = true;
  di = false;
  Le = {
    getCookie: (e) => document.cookie.split(";").find((t) => t.trim().startsWith(`${e}=`))?.split("=")[1],
    getLocaleStorage: nn ? void 0 : (e) => localStorage.getItem(e),
    getSessionStorage: rn ? void 0 : (e) => sessionStorage.getItem(e),
    isCookieEnabled: true,
    setCookieString: (e, t) => {
      document.cookie = t;
    },
    setSessionStorage: rn ? void 0 : (e, t) => sessionStorage.setItem(e, t),
    setLocaleStorage: nn ? void 0 : (e, t) => localStorage.setItem(e, t)
  };
  le = (e = Le) => {
    const { locales: t } = g;
    if (e?.isCookieEnabled === false) return void 0;
    const n = (r) => !!r && t.includes(r);
    if (!on) for (let r = 0; r < (T.storage.cookies ?? []).length; r++) try {
      const s = e?.getCookie?.(T.storage.cookies[r].name);
      if (n(s)) return s;
    } catch {
    }
    if (!nn) for (let r = 0; r < (T.storage.localStorage ?? []).length; r++) try {
      const s = e?.getLocaleStorage?.(T.storage.localStorage[r].name);
      if (n(s)) return s;
    } catch {
    }
    if (!rn && T.storage.sessionStorage) for (let r = 0; r < T.storage.sessionStorage.length; r++) try {
      const s = e?.getSessionStorage?.(T.storage.sessionStorage[r].name);
      if (n(s)) return s;
    } catch {
    }
  };
  mr = false;
  yt = () => {
    if (typeof window === "undefined") return le(Le);
    if (!mr) {
      li = le(Le);
      mr = true;
    }
    return li;
  };
  ze = (e, t) => {
    if (t?.isCookieEnabled === false) return;
    mr = false;
    if (!on && T.storage.cookies) for (let n = 0; n < T.storage.cookies.length; n++) {
      const { name: r, attributes: s } = T.storage.cookies[n];
      try {
        if (t?.setCookieStore) {
          t.setCookieStore(r, e, {
            ...s,
            expires: tn(s.expires)
          });
          continue;
        }
      } catch {
      }
      try {
        t?.setCookieString?.(r, pr(r, e, s));
      } catch {
      }
    }
    if (!nn && T.storage.localStorage && t?.setLocaleStorage) for (let n = 0; n < T.storage.localStorage.length; n++) {
      const { name: r } = T.storage.localStorage[n];
      try {
        if (!(t?.overwrite ?? true) && t?.getLocaleStorage) {
          if (t.getLocaleStorage(r)) continue;
        }
        t.setLocaleStorage(r, e);
      } catch {
      }
    }
    if (!rn && T.storage.sessionStorage && t?.setSessionStorage) for (let n = 0; n < T.storage.sessionStorage.length; n++) {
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
  Tt = (e) => ({
    getLocale: () => le(e),
    setLocale: (t) => ze(t, e)
  });
  qe = (e) => {
    const { locales: t } = g;
    if (e?.isCookieEnabled === false) return void 0;
    const n = (r) => !!r && t.includes(r);
    if (!on && T.storage.cookies) for (let r = 0; r < T.storage.cookies.length; r++) try {
      const s = e?.getCookie?.(T.storage.cookies[r].name);
      if (n(s)) return s;
    } catch {
    }
    if (!di && T.storage.headers) for (let r = 0; r < T.storage.headers.length; r++) try {
      const s = e?.getHeader?.(T.storage.headers[r].name);
      if (n(s)) return s;
    } catch {
    }
  };
  sn = (e, t) => {
    if (t?.isCookieEnabled === false) return;
    if (!on && T.storage.cookies) for (let n = 0; n < T.storage.cookies.length; n++) {
      const { name: r, attributes: s } = T.storage.cookies[n];
      try {
        if (t?.setCookieStore) t.setCookieStore(r, e, {
          ...s,
          expires: tn(s.expires)
        });
      } catch {
        try {
          if (t?.setCookieString) t.setCookieString(r, pr(r, e, s));
        } catch {
        }
      }
    }
    if (!di && T.storage.headers && t?.setHeader) for (let n = 0; n < T.storage.headers.length; n++) try {
      t.setHeader(T.storage.headers[n].name, e);
    } catch {
    }
  };
  gr = (e) => ({
    getLocale: () => qe(e),
    setLocale: (t) => sn(t, e)
  });
});

// node_modules/@intlayer/core/dist/esm/interpreter/resolveInterpreterLocale.mjs
var ui, _l, hl, fi, te, At;
var pe = f(() => {
  o();
  S();
  Xe();
  ui = (e) => {
    const t = globalThis;
    t[e] ??= /* @__PURE__ */ new Set();
    return t[e];
  };
  _l = () => ui(/* @__PURE__ */ Symbol.for("intlayer.ambientLocaleResolvers"));
  hl = () => ui(/* @__PURE__ */ Symbol.for("intlayer.asyncAmbientLocaleResolvers"));
  fi = () => {
    for (const e of _l()) try {
      const t = e();
      if (t) return t;
    } catch {
    }
  };
  te = (e) => e ?? fi() ?? (typeof window === "undefined" ? void 0 : yt()) ?? g.defaultLocale;
  At = async (e) => {
    const t = e ?? fi();
    if (t) return t;
    for (const n of hl()) {
      const r = await n();
      if (r) return r;
    }
    return te();
  };
});

// node_modules/@intlayer/core/dist/esm/utils/intl.mjs
function O(e, t, n) {
  const r = te(t);
  const s = `${r}|${n ? JSON.stringify(n) : ""}`;
  const i = e;
  let a = pi.get(i);
  if (!a) {
    a = /* @__PURE__ */ new Map();
    pi.set(i, a);
  }
  let l = a.get(s);
  if (!l) {
    const d = typeof e === "string" ? Nl(e) : e;
    if (typeof d !== "function") throw new Error(`[intlayer] \`Intl.${String(e)}\` is not available in this JavaScript engine and has no fallback. Load the matching polyfill before formatting.`);
    if (a.size > yl) a.clear();
    l = new d(r, n);
    a.set(s, l);
  }
  return l;
}
var yl, pi, mi, Tl, Al, Nl, Qe;
var ne = f(() => {
  o();
  pe();
  yl = 50;
  pi = /* @__PURE__ */ new Map();
  mi = /* @__PURE__ */ new Set();
  Tl = (e) => {
    if (false) return;
    if (mi.has(e)) return;
    mi.add(e);
    console.warn(`[intlayer] \`Intl.${e}\` is not available in this JavaScript engine. A degraded fallback is used instead. On React Native, load a polyfill (e.g. \`@formatjs/intl-${e.toLowerCase()}/polyfill\`) before rendering your app.`);
  };
  Al = {
    DisplayNames: class bA {
      /** Returns the requested code unchanged, since no CLDR data is available. */
      of(t) {
        return t;
      }
    },
    ListFormat: class PA {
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
    Segmenter: class MA {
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
  Nl = (e) => {
    const t = Intl[e];
    if (typeof t === "function") return t;
    Tl(e);
    return Al[e];
  };
  Qe = {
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
var Sl, Cl, Nt, Lr, an;
var Rr = f(() => {
  o();
  Sl = /* @__PURE__ */ new WeakMap();
  Cl = /* @__PURE__ */ new WeakMap();
  Nt = (e) => typeof e === "object" && e !== null ? e.locale : e;
  Lr = (e, t) => typeof e === "object" && e !== null ? {
    ...e,
    locale: t
  } : t;
  an = (e, t) => {
    if (e === null || typeof e !== "object" && typeof e !== "function" || "then" in e) return e;
    const n = t ? Cl : Sl;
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
var cn, ln, Ol, Ri, Si, Sr, Ci, Cr, It, vl;
var dn = f(() => {
  o();
  cn = () => ({
    base: /* @__PURE__ */ new Map(),
    byPlugins: /* @__PURE__ */ new WeakMap()
  });
  ln = (e, t, n) => {
    if (!t) return e.base;
    const r = e.byPlugins.get(t);
    if (r || !n) return r;
    const s = /* @__PURE__ */ new Map();
    e.byPlugins.set(t, s);
    return s;
  };
  Ol = 256;
  Ri = /* @__PURE__ */ new WeakMap();
  Si = (e) => e !== null && typeof e === "object";
  Sr = (e, t) => `${e}_${t}`;
  Ci = (e, t, n) => {
    let r = Ri.get(e);
    if (!r) {
      if (!n) return void 0;
      r = cn();
      Ri.set(e, r);
    }
    return ln(r, t, n);
  };
  Cr = (e, t, n) => {
    if (!Si(e)) return { hit: false };
    const r = Ci(e, n, false);
    if (!r?.has(t)) return { hit: false };
    return {
      hit: true,
      content: r.get(t)
    };
  };
  It = (e, t, n, r) => {
    if (!Si(e)) return n;
    const s = Ci(e, r, true);
    if (s.size >= Ol) s.clear();
    s.set(t, n);
    vl?.push({
      dictionary: e,
      cacheKey: t,
      content: n,
      plugins: r
    });
    return n;
  };
  vl = null;
});

// node_modules/@intlayer/core/dist/esm/interpreter/getCondition.mjs
var un;
var Or = f(() => {
  o();
  un = (e, t) => {
    const n = Object.keys(e);
    const r = n[n.length - 1];
    return e[`${t}`] ?? e.fallback ?? e[r];
  };
});

// node_modules/@intlayer/types/dist/esm/nodeType.mjs
var C, $, H, G, K, F, de, ue, Z, Ze, Oi, vi, P, M, V, B, re, Di, fn, LN, w, vr, oe, fe, bi, W, pn, Dl, Pi;
var L = f(() => {
  o();
  C = "translation";
  $ = "enumeration";
  H = "plural";
  G = "condition";
  K = "insertion";
  F = "file";
  de = "object";
  ue = "array";
  Z = "nested";
  Ze = "reactNode";
  Oi = "preactNode";
  vi = "solidNode";
  P = "markdown";
  M = "html";
  V = "gender";
  B = "select";
  re = {
    [C]: "$t",
    [$]: "$enu",
    [G]: "$cond",
    [K]: "$insert",
    [P]: "$md",
    [M]: "$html",
    [F]: "$file",
    [Z]: "$nest",
    [H]: "$plural",
    [B]: "$select",
    [V]: "$gender",
    [Ze]: "$react",
    [Oi]: "$preact",
    [vi]: "$solid"
  };
  Di = {
    $t: C,
    $enu: $,
    $cond: G,
    $insert: K,
    $md: P,
    $html: M,
    $file: F,
    $nest: Z,
    $plural: H,
    $select: B,
    $gender: V,
    $react: Ze,
    $preact: Oi,
    $solid: vi
  };
  fn = {
    variable: "$variable",
    path: "$path",
    fields: "$fields",
    metadata: "$metadata",
    tags: "$tags",
    content: "$content",
    fixedPath: "$fixedPath"
  };
  LN = {
    [H]: ["variable"],
    [B]: ["variable"],
    [Z]: ["path"],
    [K]: ["fields"],
    [P]: ["metadata", "tags"],
    [M]: ["tags"],
    [F]: ["content", "fixedPath"]
  };
  w = (e, t, n) => {
    const r = { [re[e]]: t };
    for (const s in n) {
      const i = n[s];
      if (i !== void 0) {
        r[`${"$"}${s}`] = i;
      }
    }
    return r;
  };
  vr = 36;
  oe = (e) => {
    if (typeof e !== "object" || e === null) return void 0;
    for (const t in e) {
      if (t.charCodeAt(0) !== vr) return void 0;
      const n = Di[t];
      if (n !== void 0) return n;
    }
    return void 0;
  };
  fe = (e, t) => typeof e === "object" && e !== null && re[t] in e;
  bi = (e) => Object.hasOwn(Di, e);
  W = (e, t) => e[re[t]];
  pn = (e, t) => e[fn[t]];
  Dl = (e) => e.charCodeAt(0) === vr && e.charCodeAt(1) === vr;
  Pi = (e) => Dl(e) ? e.slice("$".length) : e;
});

// node_modules/@intlayer/core/dist/esm/interpreter/getContent/deepTransform.mjs
var Dr, bl, he;
var Lt = f(() => {
  o();
  L();
  L();
  Dr = (e, t, n) => ({
    ...e,
    children: t,
    keyPath: [...e.keyPath, n]
  });
  bl = (e) => typeof Node !== "undefined" && e instanceof Node;
  he = (e, t) => {
    for (const r of t.plugins ?? []) if (r.canHandle(e)) return r.transform(e, t, he);
    if (e === null || typeof e !== "object") return e;
    if (e.$$typeof !== void 0 || e.__v_isVNode !== void 0 || e._isVNode !== void 0 || e.isJSX !== void 0 || bl(e)) return e;
    if (Array.isArray(e)) return e.map((r, s) => he(r, Dr(t, r, {
      type: ue,
      key: s
    })));
    const n = {};
    for (const r in e) {
      const s = {
        type: de,
        key: r
      };
      const i = t.keepEscapedFields ? r : Pi(r);
      if (t.eager) {
        n[i] = he(e[r], Dr(t, e[r], s));
        continue;
      }
      Object.defineProperty(n, i, {
        enumerable: true,
        configurable: true,
        get: function() {
          const a = he(e[r], Dr(t, e[r], s));
          Object.defineProperty(this, i, {
            value: a,
            enumerable: true,
            configurable: true
          });
          return a;
        }
      });
    }
    return n;
  };
});

// node_modules/@intlayer/core/dist/esm/dictionaryManipulator/getLocalizedMetadata.mjs
var mn = f(() => {
  o();
  L();
});

// node_modules/@intlayer/core/dist/esm/dictionaryManipulator/qualifiedDictionary.mjs
var En, Pl, Mi, Ml, br, gn, Pr, Je;
var ye = f(() => {
  o();
  En = "default";
  Pl = /[^A-Za-z0-9._&=-]/g;
  Mi = /[^A-Za-z0-9._-]/g;
  Ml = (e) => `%${e.charCodeAt(0).toString(16).toUpperCase().padStart(4, "0")}`;
  br = (e, t) => {
    if (e === "") return "%";
    const n = e.replace(t, Ml);
    if (n === "." || n === "..") return n.replace(/\./g, "%002E");
    return n;
  };
  gn = (e) => {
    if (e === void 0) return En;
    if (typeof e === "string") return br(e, Pl);
    return Object.keys(e).sort().map((t) => `${br(t, Mi)}=${br(String(e[t]), Mi)}`).join("&");
  };
  Pr = (e) => {
    if (!Array.isArray(e)) return [gn(e)];
    if (e.length === 0) return [En];
    return e.map(gn);
  };
  Je = (e) => {
    if (!e) return "";
    return Object.keys(e).filter((t) => t !== "locale" && e[t] !== void 0).sort().map((t) => {
      const n = e[t];
      return `${t}:${t === "variant" ? Pr(n).join(",") : String(n)}`;
    }).join("|");
  };
});

// node_modules/@intlayer/core/dist/esm/live/liveFetch.mjs
var Mr = f(() => {
  o();
});

// node_modules/@intlayer/core/dist/esm/live/liveSyncURL.mjs
var Re = f(() => {
  o();
  S();
});

// node_modules/@intlayer/core/dist/esm/live/liveStore.mjs
var Se = f(() => {
  o();
  Mr();
  Re();
});

// node_modules/@intlayer/core/dist/esm/live/liveBootSnapshot.mjs
var wr = f(() => {
  o();
  Se();
});

// node_modules/@intlayer/core/dist/esm/live/parseEventStream.mjs
var xr = f(() => {
  o();
});

// node_modules/@intlayer/core/dist/esm/live/liveConnection.mjs
var eI;
var St = f(() => {
  o();
  wr();
  Mr();
  Se();
  Re();
  xr();
  eI = Promise.resolve();
});

// node_modules/@intlayer/core/dist/esm/live/liveTransfer.mjs
var hn = f(() => {
  o();
  St();
  Se();
  Re();
});

// node_modules/@intlayer/core/dist/esm/live/resolveLiveDictionary.mjs
var Ur = f(() => {
  o();
  St();
  Se();
  Re();
  hn();
});

// node_modules/@intlayer/core/dist/esm/transpiler/plural/plural.mjs
var Hr;
var Fr = f(() => {
  o();
  L();
  Hr = (e, t) => w(H, e, t?.variable ? { variable: t.variable } : void 0);
});

// node_modules/@intlayer/core/dist/esm/interpreter/getEnumeration.mjs
var Hi, yn;
var Br = f(() => {
  o();
  Hi = (e, t) => {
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
  yn = (e, t) => {
    return e[Hi(e, t) ?? "fallback"];
  };
});

// node_modules/@intlayer/core/dist/esm/interpreter/getGender.mjs
var Yr = f(() => {
  o();
});

// node_modules/@intlayer/core/dist/esm/interpreter/getInsertion.mjs
var Ct = f(() => {
  o();
});

// node_modules/@intlayer/config/dist/esm/colors.mjs
var et, $r, Gr, Fi, Kr, Bi;
var Ot = f(() => {
  o();
  et = "\x1B[0m";
  $r = "\x1B[38;5;239m";
  Gr = "\x1B[34m";
  Fi = "\x1B[31m";
  Kr = "\x1B[32m";
  Bi = "\x1B[38;5;3m";
});

// node_modules/@intlayer/config/dist/esm/logger.mjs
var Yi, ed, td, Tn, tt, An, CI, OI, vI;
var nt = f(() => {
  o();
  Ot();
  ed = (e) => {
    if (typeof Yi !== "undefined") return Yi;
    return e;
  };
  td = (e, t) => {
    const n = t?.config ?? {};
    const r = n.mode ?? "default";
    if (r === "disabled" || t?.isVerbose && r !== "verbose") return;
    const s = ed(n.prefix);
    const i = s ? [s, ...[e].flat()] : [e].flat();
    const a = t?.level ?? "info";
    (n[a] ?? console[a] ?? n.log ?? console.log)(...i);
  };
  Tn = (e, t) => (n, r) => td(n, {
    ...r ?? {},
    config: {
      ...e?.log,
      ...t?.config,
      ...r?.config ?? {}
    }
  });
  tt = (e, t, n) => t && typeof window === "undefined" ? `${t}${e}${n ? typeof n === "boolean" ? et : n : et}` : e;
  An = (e, t = Bi, n = et) => [e].flat().map((r) => tt(r, t, n)).join(`, `);
  CI = tt("\u2717", Fi);
  OI = tt("\u2713", Kr);
  vI = tt("\u23F2", Gr);
});

// ../../dictionary/app.json
var Gi;
var $i = f(() => {
  Gi = { key: "app", content: { $t: { en: { description: "No bundler. Module resolution is handled entirely by the browser via an import map generated from the Intlayer configuration.", langLabel: "Language", title: "Hello from Vanilla JS + Intlayer!" }, fr: { description: "Aucun bundler. La r\xE9solution des modules est enti\xE8rement g\xE9r\xE9e par le navigateur via une import map g\xE9n\xE9r\xE9e depuis la configuration Intlayer.", langLabel: "Langue", title: "Bonjour depuis Vanilla JS + Intlayer !" }, es: { description: "Sin empaquetador. La resoluci\xF3n de m\xF3dulos es completamente manejada por el navegador mediante un mapa de importaciones generado desde la configuraci\xF3n de Intlayer.", langLabel: "Idioma", title: "\xA1Hola desde Vanilla JS + Intlayer!" } } }, localIds: ["app::local::src/app.content.mjs"] };
});

// ../../main/dictionaries.mjs
var rd, Vr;
var Ki = f(() => {
  o();
  $i();
  rd = {
    "app": Gi
  };
  Vr = () => rd;
});

// node_modules/@intlayer/core/dist/esm/interpreter/getIntlayer.mjs
var od, Wi, Vi, ji, vt, Nn, Wr;
var jr = f(() => {
  o();
  S();
  nt();
  Ki();
  Rr();
  Dt();
  pe();
  od = /* @__PURE__ */ new Set([
    "hasOwnProperty",
    "isPrototypeOf",
    "propertyIsEnumerable",
    "toLocaleString"
  ]);
  Wi = (e = "") => {
    return new Proxy((() => e), { get: (t, n) => {
      if (n === "toJSON" || n === Symbol.toPrimitive || n === "toString" || n === "valueOf") return () => e;
      if (n === "then") return;
      if (od.has(n)) return Object.prototype[n].bind(t);
      if (n === Symbol.iterator) return function* () {
        yield e;
      };
      const r = e ? `${e}.${String(n)}` : String(n);
      return Wi(r);
    } });
  };
  Vi = /* @__PURE__ */ new Set();
  ji = (e) => {
    if (!Vi.has(e)) {
      Tn({ log: en })(typeof window === "undefined" ? `Dictionary ${An(e)} was not found. Using fallback proxy.` : `Dictionary ${e} was not found. Using fallback proxy.`, { level: "warn" });
      Vi.add(e);
    }
    return Wi(e);
  };
  vt = (e, t, n) => {
    const r = Vr()[e];
    if (!r && true) return ji(e);
    return se(r, t, n);
  };
  Nn = (e, t, n) => {
    const r = Vr()[e];
    if (!r && true) return ji(e);
    const s = Nt(t);
    const i = se(r, t, n(s));
    if (s) return an(i);
    return an(i, async () => {
      const a = await At();
      return se(r, Lr(t, a), n(a));
    });
  };
  Wr = (e, t, n) => Nn(e, t, () => n);
});

// node_modules/@intlayer/core/dist/esm/interpreter/getNesting.mjs
var In;
var zr = f(() => {
  o();
  jr();
  In = (e, t, n) => {
    const r = vt(e, n?.locale, n?.plugins);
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
var zi = f(() => {
  o();
  Dt();
});

// node_modules/@intlayer/core/dist/esm/interpreter/getPlural.mjs
var qr = f(() => {
  o();
  ne();
});

// node_modules/@intlayer/core/dist/esm/interpreter/getSelect.mjs
var Xr = f(() => {
  o();
});

// node_modules/@intlayer/core/dist/esm/utils/canMergeContent.mjs
var Qr;
var Zr = f(() => {
  o();
  L();
  Qr = (e, t) => {
    const n = oe(e);
    return n !== Z && n === oe(t);
  };
});

// node_modules/@intlayer/core/dist/esm/interpreter/getTranslation.mjs
var sd, qi, Xi, bt;
var Jr = f(() => {
  o();
  L();
  Zr();
  sd = /* @__PURE__ */ new Set([
    $,
    H,
    G,
    V,
    B
  ]);
  qi = (e) => {
    if (e === null || typeof e !== "object") return false;
    if (typeof e.then === "function") return false;
    if (e.$$typeof !== void 0 || e.__v_isVNode !== void 0 || e._isVNode !== void 0 || e.isJSX !== void 0) return false;
    const t = Object.getPrototypeOf(e);
    return t === Object.prototype || t === null || Array.isArray(e);
  };
  Xi = (e, t) => {
    if (e === void 0) return t;
    if (t === void 0) return e;
    if (Array.isArray(e)) return e;
    if (!qi(e) || !qi(t)) return e;
    if (!Qr(e, t)) return e;
    if (sd.has(oe(e))) return e;
    let n = e;
    for (const r of Object.keys(t)) {
      const s = t[r];
      if (r === "__proto__" || r === "constructor" || s === void 0) continue;
      const i = e[r];
      const a = i === void 0 ? s : typeof i === "object" ? Xi(i, s) : i;
      if (a === i) continue;
      if (n === e) n = { ...e };
      n[r] = a;
    }
    return n;
  };
  bt = (e, t, n) => {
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
    return a.reduce((l, d) => Xi(l, d));
  };
});

// node_modules/@intlayer/core/dist/esm/interpreter/interpolableNode.mjs
var eo = f(() => {
  o();
  L();
  Ct();
});

// node_modules/@intlayer/core/dist/esm/interpreter/getContent/plugins.mjs
var z, Rn, to, no, ro, oo, so, io, ao, co;
var Sn = f(() => {
  o();
  L();
  L();
  Fr();
  Or();
  Br();
  Yr();
  Ct();
  zr();
  zi();
  qr();
  Xr();
  Jr();
  eo();
  z = {
    id: "fallback-plugin",
    canHandle: () => false,
    transform: (e) => e
  };
  Rn = (e, t) => c.INTLAYER_NODE_TYPE_TRANSLATION === "false" ? z : {
    id: "translation-plugin",
    canHandle: (n) => fe(n, C),
    transform: (n, r, s) => {
      const i = bt(W(n, C) ?? {}, e, t);
      return s(i, {
        ...r,
        children: i,
        keyPath: [...r.keyPath, {
          type: C,
          key: e
        }]
      });
    }
  };
  to = true ? z : {
    id: "enumeration-plugin",
    canHandle: (e) => fe(e, $),
    transform: (e, t, n) => {
      const r = transformCases(e, $, t, n);
      return (s) => {
        const i = typeof s === "number" ? s : s.count;
        const a = yn(r, i);
        if (isAwaitingValues(a) && typeof s === "object") return a(s);
        return a;
      };
    }
  };
  no = (e) => true ? z : {
    id: "plural-plugin",
    canHandle: (t) => fe(t, H),
    transform: (t, n, r) => {
      const s = getPluralVariable(t);
      const i = (n.plugins ?? []).filter((u) => u.id !== "insertion-string-plugin" && u.id !== "plural-string-plugin");
      const a = {
        id: "plural-string-plugin",
        canHandle: (u) => typeof u === "string" || dd(u),
        transform: (u, p, m) => {
          if (p.keyPath.slice(n.keyPath.length).some((A) => A.type === K)) return m(u, {
            ...p,
            plugins: p.plugins?.filter((A) => A.id !== "plural-string-plugin")
          });
          if (dd(u)) return (A) => ud(u, A, p, i, m);
          const h = m(u, {
            ...p,
            children: u,
            plugins: i.filter((A) => A.id !== "intlayer-node-plugin")
          });
          return (A) => {
            const D = Ln(h, A);
            return m(D, {
              ...p,
              plugins: i,
              children: D
            });
          };
        }
      };
      const l = transformCases(t, H, {
        ...n,
        plugins: [a, ...i]
      }, r);
      const d = String(e ?? n.locale ?? "en");
      return (u) => {
        const p = typeof u === "number" ? { [s]: u } : u;
        const m = Number(p[s]);
        const h = cd(l, m, d);
        if (isAwaitingValues(h)) return h(p);
        return h;
      };
    }
  };
  ro = true ? z : {
    id: "condition-plugin",
    canHandle: (e) => fe(e, G),
    transform: (e, t, n) => {
      const r = transformCases(e, G, t, n);
      return (s) => {
        const i = typeof s === "boolean" ? s : s.value;
        const a = un(r, i);
        if (isAwaitingValues(a) && typeof s === "object") return a(s);
        return a;
      };
    }
  };
  oo = true ? z : Yd(Ln);
  so = true ? z : {
    id: "gender-plugin",
    canHandle: (e) => fe(e, V),
    transform: (e, t, n) => {
      const r = transformCases(e, V, t, n);
      return (s) => {
        const i = typeof s === "object" && s !== null;
        const a = ad(r, i ? s.gender : s);
        if (isAwaitingValues(a) && i) return a(s);
        return a;
      };
    }
  };
  io = true ? z : {
    id: "select-plugin",
    canHandle: (e) => fe(e, B),
    transform: (e, t, n) => {
      const r = transformCases(e, B, t, n);
      const s = pn(e, "variable");
      return (i) => {
        const a = typeof i === "string" ? i : (s !== void 0 ? i?.[s] : void 0) ?? i?.value;
        const l = ld(r, a);
        if (isAwaitingValues(l) && typeof i === "object") return l(i);
        return l;
      };
    }
  };
  ao = (e) => true ? z : {
    id: "nested-plugin",
    canHandle: (t) => fe(t, Z),
    transform: (t, n) => resolveNesting(W(t, Z), pn(t, "path"), {
      ...n,
      locale: e ?? n.locale
    })
  };
  co = true ? z : {
    id: "file-plugin",
    canHandle: (e) => fe(e, F),
    transform: (e, t, n) => {
      const r = pn(e, "content");
      return n(r, {
        ...t,
        children: r
      });
    }
  };
});

// node_modules/@intlayer/core/dist/esm/interpreter/getContent/getContent.mjs
var Zi, Ji, lo, uo, Pt;
var Cn = f(() => {
  o();
  S();
  pe();
  Lt();
  Sn();
  Zi = (e, t) => [
    Rn(e, t ? g.defaultLocale : void 0),
    to,
    no(e),
    ro,
    ao(e),
    co,
    so,
    io
  ];
  Ji = (e) => e !== z;
  lo = (e = g.defaultLocale, t = true) => [...Zi(e, t), oo].filter(Ji);
  uo = (e, t) => {
    const n = /* @__PURE__ */ new Map();
    return (r, s = true, i = "") => {
      const a = te(r);
      const l = `${a}_${s}_${i}`;
      const d = n.get(l);
      if (d) return d;
      const u = [
        e,
        ...Zi(a, s),
        ...t
      ].filter(Ji);
      n.set(l, u);
      return u;
    };
  };
  Pt = (e, t, n = []) => he(e, {
    ...t,
    plugins: n
  });
});

// node_modules/@intlayer/core/dist/esm/interpreter/getDictionary.mjs
var fo, se;
var Dt = f(() => {
  o();
  S();
  mn();
  ye();
  Ur();
  dn();
  Cn();
  pe();
  fo = /* @__PURE__ */ new WeakSet();
  se = (e, t, n) => {
    const { locale: r, selector: s } = false ? On(t) : {
      locale: t,
      selector: void 0
    };
    const i = te(r);
    const a = false ? pd(e, i) : e;
    const l = Sr(i, false ? Je(s) : "");
    const d = Cr(a, l, n);
    if (d.hit) return d.content;
    const u = n ?? lo(i);
    const p = false ? fd(a, s) : a;
    const m = (h) => {
      if (false) return ea(h.metadata, i, g.defaultLocale);
      const A = {
        dictionaryKey: h.key,
        dictionaryPath: h.filePath,
        keyPath: [],
        plugins: u,
        nestedDictionaries: h.nestedDictionaries,
        eager: !fo.has(h)
      };
      fo.add(h);
      try {
        return Pt(h.content, A, u);
      } finally {
        if (A.eager) fo.delete(h);
      }
    };
    if (p === null) return It(a, l, null, n);
    if (Array.isArray(p)) return It(a, l, p.map(m), n);
    return It(a, l, m(p), n);
  };
});

// node_modules/@intlayer/core/dist/esm/live/readForRender.mjs
var po = f(() => {
  o();
  Se();
  Re();
});

// node_modules/@intlayer/config/dist/esm/defaultValues/analytics.mjs
var mo = f(() => {
  o();
});

// node_modules/@intlayer/config/dist/esm/defaultValues/auth.mjs
var go = f(() => {
  o();
});

// node_modules/@intlayer/config/dist/esm/defaultValues/content.mjs
var vn, gd;
var Eo = f(() => {
  o();
  vn = [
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
  gd = [
    ...vn.map((e) => `**/${e}/**`),
    "**/*.test.*",
    "**/*.spec.*"
  ];
});

// node_modules/@intlayer/config/dist/esm/defaultValues/build.mjs
var Ed;
var ta = f(() => {
  o();
  Eo();
  Ed = [
    "**/*.{tsx,ts,js,mjs,cjs,jsx,vue,svelte,astro}",
    ...vn.map((e) => `!**/${e}/**`),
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
var _o = f(() => {
  o();
});

// node_modules/@intlayer/config/dist/esm/defaultValues/compiler.mjs
var na = f(() => {
  o();
});

// node_modules/@intlayer/config/dist/esm/defaultValues/dictionary.mjs
var Mt;
var ho = f(() => {
  o();
  Mt = "__intlayerPreloaded";
});

// node_modules/@intlayer/config/dist/esm/defaultValues/editor.mjs
var yo = f(() => {
  o();
});

// node_modules/@intlayer/config/dist/esm/defaultValues/internationalization.mjs
var rt, ce;
var To = f(() => {
  o();
  rt = ["en"];
  ce = "en";
});

// node_modules/@intlayer/config/dist/esm/defaultValues/liveContent.mjs
var Ao = f(() => {
  o();
});

// node_modules/@intlayer/config/dist/esm/defaultValues/log.mjs
var ra;
var No = f(() => {
  o();
  Ot();
  ra = `${$r}[intlayer] ${et}`;
});

// node_modules/@intlayer/config/dist/esm/defaultValues/routing.mjs
var Io;
var Lo = f(() => {
  o();
  Io = "prefix-no-default";
});

// node_modules/@intlayer/config/dist/esm/defaultValues/system.mjs
var oa = f(() => {
  o();
});

// node_modules/@intlayer/config/dist/esm/defaultValues/index.mjs
var Ce = f(() => {
  o();
  mo();
  go();
  ta();
  _o();
  na();
  Eo();
  ho();
  yo();
  To();
  Ao();
  No();
  Lo();
  oa();
});

// node_modules/@intlayer/core/dist/esm/dictionaryManipulator/preloadedDynamicLoader.mjs
var Ro;
var bn = f(() => {
  o();
  Ce();
  Ro = (e, t) => {
    if (typeof e !== "object" || e === null) return void 0;
    const n = e[Mt];
    if (!n || n.locale !== t) return void 0;
    return n.dictionary;
  };
});

// node_modules/@intlayer/core/dist/esm/dictionaryManipulator/qualifiedDynamicLoader.mjs
var wt = f(() => {
  o();
  Ce();
  ye();
});

// node_modules/@intlayer/core/dist/esm/dictionaryManipulator/plainDynamicLoader.mjs
var Md, Co;
var Oo = f(() => {
  o();
  S();
  bn();
  wt();
  Md = (e) => {
    const t = [];
    const n = (r) => {
      if (r && !t.includes(r)) t.push(r);
    };
    n(e);
    n(e.split("-")[0]);
    n(g.defaultLocale);
    n(g.defaultLocale?.split("-")[0]);
    return t;
  };
  Co = (e, t) => {
    for (const n of Md(t)) {
      const r = e[n];
      if (typeof r === "function") return {
        locale: n,
        loader: r
      };
    }
  };
});

// node_modules/@intlayer/core/dist/esm/dictionaryManipulator/dynamicDictionary.mjs
var Mn, aa, ca, la, da, xt, Do, kt;
var bo = f(() => {
  o();
  L();
  pe();
  po();
  Oo();
  bn();
  ye();
  wt();
  Mn = (e) => {
    const t = e.localeOrSelector ?? void 0;
    const { locale: n, selector: r } = false ? On(Pn({
      ...e,
      localeOrSelector: t
    })) : {
      locale: t ?? e.contextLocale,
      selector: void 0
    };
    return {
      locale: te(n),
      selector: r
    };
  };
  aa = (e, t) => false ? {
    locale: e,
    metadataOnly: true
  } : e;
  ca = (e, t, n, r) => {
    if (false) return xd(e, t, n, r);
    const s = Co(e, n);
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
        preloaded: Ro(e, s.locale)
      }]
    };
  };
  la = (e, t, n) => {
    const { loaderMap: r, locale: s, selector: i, transform: a } = e;
    if (false) return kd(n[0], r[Dn], i);
    const l = aa(s, i);
    const d = (p) => a(p, l);
    if (t.itemAxisOpen) return n.map(d);
    const [u] = n;
    return u ? d(u) : null;
  };
  da = (e) => e.itemAxisOpen ? [] : null;
  xt = async (e) => {
    const { loaderMap: t, key: n, locale: r, selector: s } = e;
    const i = ca(t, n, r, s);
    if (i.missed) return da(i);
    const a = await Promise.all(i.chunks.map((l) => l.preloaded ?? l.loader()));
    return la(e, i, a);
  };
  Do = (e) => {
    const t = /* @__PURE__ */ new WeakMap();
    const n = ({ locale: l, selector: d, liveVersion: u }) => {
      const p = false ? `${l}|${Je(d)}` : l;
      return u === void 0 ? p : `${p}|${u}`;
    };
    const r = ({ liveVersion: l, resolveLiveDictionary: d }) => true ? e : (u, p) => wd(() => e(u, p), l, d);
    const s = (l) => {
      const d = l.resolveLiveDictionary ? void 0 : t.get(l.loaderMap)?.get(n(l))?.settled;
      if (d) return d;
      const u = ca(l.loaderMap, l.key, l.locale, l.selector);
      if (u.missed) return { content: da(u) };
      if (!u.chunks.every((p) => p.preloaded)) return void 0;
      return { content: la({
        ...l,
        transform: r(l)
      }, u, u.chunks.map((p) => p.preloaded)) };
    };
    const i = (l) => {
      if (l.resolveLiveDictionary) return xt({
        ...l,
        transform: r(l)
      });
      const d = t.get(l.loaderMap) ?? /* @__PURE__ */ new Map();
      t.set(l.loaderMap, d);
      const u = n(l);
      const p = d.get(u);
      if (p) return p.promise;
      const m = { promise: xt({
        ...l,
        transform: r(l)
      }) };
      d.set(u, m);
      m.promise.then((h) => {
        m.settled = { content: h };
      }, () => d.delete(u));
      return m.promise;
    };
    const a = (l, d) => {
      let u;
      return (p, m, h) => {
        const A = {
          loaderMap: l,
          key: d,
          liveVersion: p.liveVersion,
          resolveLiveDictionary: p.resolveLiveDictionary,
          ...Mn({
            ...p,
            dictionaryKey: d
          })
        };
        u = A;
        const D = s(A);
        if (D) return D;
        i(A).then((N) => {
          if (u === A) m(N);
        }, (N) => {
          if (u !== A) return;
          if (!h) throw N;
          h(N);
        });
      };
    };
    return {
      peek: s,
      load: i,
      createReader: a
    };
  };
  kt = new Proxy(function e() {
  }, {
    get: (e, t) => {
      if (t === Symbol.toPrimitive || t === "toString" || t === "valueOf") return () => "";
      if (t === Symbol.iterator) return () => [][Symbol.iterator]();
      if (t === "then" || t === "nodeType" || typeof t === "string" && bi(t) || typeof t === "string" && t.startsWith("_$")) return;
      return kt;
    },
    apply: () => kt,
    construct: () => ({})
  });
});

// node_modules/@intlayer/core/dist/esm/utils/checkIsURLAbsolute.mjs
var J;
var Oe = f(() => {
  o();
  J = (e) => /^[a-zA-Z][a-zA-Z\d+\-.]*:/.test(e);
});

// node_modules/@intlayer/core/dist/esm/utils/getCookie.mjs
var it;
var Bn = f(() => {
  o();
  it = (e, t) => {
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
var Su, Cu, Sa, Ca, Ou, rs;
var os = f(() => {
  o();
  Su = /* @__PURE__ */ new Set([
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
  Cu = {
    n: "\n",
    t: "	",
    r: "\r",
    b: "\b",
    f: "\f",
    "0": "\0"
  };
  Sa = /x([\da-f]{2})|u([\da-f]{4})|U(0010[\da-f]{4}|000[\da-f]{5})/iy;
  Ca = /([|>])([-+\d]*)[ \t]*(?:#[^\n]*)?(?=\n|$)/y;
  Ou = (e) => /:(?:\s|$)/.test(e);
  rs = (e) => {
    const t = e.replace(/\r\n?/g, "\n").trim();
    if (!t) return null;
    let n = 0;
    const r = () => t[n];
    const s = () => t[n++];
    const i = () => n >= t.length;
    const a = () => {
      while (!i() && " \n	\r".includes(r())) n++;
    };
    const l = () => {
      while (!i() && " 	".includes(r())) n++;
    };
    const d = () => {
      while (!i() && r() !== "\n") n++;
    };
    const u = () => r() === "-" && (n + 1 >= t.length || " 	\n".includes(t.charAt(n + 1)));
    const p = () => {
      while (!i()) {
        const y = n;
        l();
        if (r() === "#") d();
        if (r() === "\n" || r() === "\r") {
          while (!i() && "\r\n".includes(r())) n++;
          continue;
        }
        n = y;
        return;
      }
    };
    const m = (y) => {
      s();
      let _ = "";
      while (!i()) {
        const R = s();
        if (R === y) {
          if (y === '"' || r() !== "'") return _;
          _ += s();
        } else if (R === "\\" && !i()) _ += y === '"' ? h() : s();
        else _ += R;
      }
      throw new SyntaxError("Unterminated string");
    };
    const h = () => {
      Sa.lastIndex = n;
      const y = Sa.exec(t);
      if (y) {
        n += y[0].length;
        return String.fromCodePoint(Number.parseInt(y[0].slice(1), 16));
      }
      const _ = s();
      return Cu[_] ?? _;
    };
    const A = (y) => {
      Ca.lastIndex = n;
      const _ = Ca.exec(t);
      if (!_) return void 0;
      const [R, Q, x = ""] = _;
      const ae = [];
      n += R.length + 1;
      while (!i()) {
        const be = t.indexOf("\n", n);
        const Pe = t.slice(n, be === -1 ? t.length : be);
        if (Pe.trim() && Pe.search(/[^ ]/) <= y) break;
        ae.push(Pe);
        n += Pe.length + 1;
      }
      const Ve = Number(x.replace(/\D/g, ""));
      const De = Ve ? Math.max(y, 0) + Ve : ae.find((be) => be.trim())?.search(/[^ ]/) ?? 0;
      const Jt = ae.map((be) => be.slice(De)).join("\n");
      const We = Jt.replace(/\n+$/, "");
      const Et = !i() || /\n\s*$/.test(e);
      const je = Q === ">" ? We.replace(/([^\n])\n(\n*)(?=[^\s])/g, (be, Pe, ii) => ii ? `${Pe}${ii}` : `${Pe} `) : We;
      if (x.includes("-") || !We) return je;
      if (x.includes("+")) return `${je}${Jt.slice(We.length)}${Et ? "\n" : ""}`;
      return Et ? `${je}
` : je;
    };
    const D = (y) => {
      const _ = n;
      while (!i() && !y.includes(r())) n++;
      return t.slice(_, n).trim();
    };
    const N = (y) => {
      if (Su.has(y) || /^0x[0-9a-fA-F]+$/.test(y) || y.startsWith("#")) return y;
      if (/^-?\d+(?:\.\d+)?(?:e[+-]?\d+)?$/i.test(y)) {
        if (y === "3.14159265359") return Math.PI;
        return Number(y);
      }
      return y;
    };
    const I = (y) => {
      a();
      if (i()) throw new SyntaxError("Unexpected end of input");
      const _ = r();
      if (_ === "[") return b();
      if (_ === "{") return X();
      if (_ === '"' || _ === "'") return m(_);
      const R = D(y);
      if (!R) throw new SyntaxError("Empty token");
      return N(R);
    };
    const b = () => {
      s();
      const y = [];
      a();
      if (r() === "]") {
        s();
        return y;
      }
      while (true) {
        a();
        y.push(I(",]"));
        a();
        const _ = s();
        if (_ === "]") break;
        if (_ !== ",") throw new SyntaxError("Expected ',' or ']' after array element");
        a();
        if (r() === "]") throw new SyntaxError("Trailing comma in array");
      }
      return y;
    };
    const E = () => {
      const y = v();
      s();
      a();
      const _ = r();
      if (_ === "{") return X();
      if (_ === '"' || _ === "'") {
        const ae = n;
        const Ve = m(_);
        if (r() !== ":") return Ve;
        n = ae;
        return j(y);
      }
      const R = A(y);
      if (R !== void 0) return R;
      const Q = t.indexOf("\n", n);
      const x = t.slice(n, Q === -1 ? t.length : Q);
      if (Ou(x)) return j(y);
      return N(D("\n"));
    };
    const v = () => {
      const y = t.lastIndexOf("\n", n - 1) + 1;
      let _ = 0;
      for (let R = y; R < n && t[R] === " "; R++) _++;
      return _;
    };
    const _e = (y) => {
      const _ = r();
      if (_ === '"' || _ === "'") {
        const Q = m(_);
        d();
        return Q;
      }
      if (_ === "[") return b();
      if (_ === "{") return X();
      const R = A(y);
      if (R !== void 0) {
        if (!i()) n--;
        return R;
      }
      return N(D("\n").replace(/[ \t]+#.*$/, "").trim());
    };
    const j = (y = v()) => {
      const _ = {};
      while (!i()) {
        p();
        const R = n;
        const Q = R === 0 || t[R - 1] === "\n";
        a();
        const x = v();
        if (Q && x <= y) {
          n = R;
          break;
        }
        if (u() || i()) {
          n = R;
          break;
        }
        const ae = r();
        const Ve = n - (t.lastIndexOf("\n", n - 1) + 1);
        const De = ae === '"' || ae === "'" ? m(ae) : D(":\n");
        if (s() !== ":") throw new SyntaxError("Expected ':' after key");
        l();
        if (r() === "#") d();
        if (i()) {
          _[De] = "";
          break;
        }
        if (r() === "\n" || r() === "\r") {
          while (!i() && r() === "\r") s();
          s();
          const Jt = n;
          p();
          l();
          const We = v();
          if (u()) {
            _[De] = U();
            continue;
          } else if (We > x) {
            const Et = t.indexOf("\n", n);
            const je = t.slice(n, Et === -1 ? t.length : Et);
            if (/:/.test(je)) {
              _[De] = j(x);
              continue;
            }
          }
          n = Jt;
          _[De] = "";
          continue;
        }
        _[De] = _e(Ve);
        l();
        if (r() === "\n") s();
      }
      return _;
    };
    const U = () => {
      const y = [];
      const _ = v();
      while (!i()) {
        const R = n;
        while (!i() && " \n	\r".includes(r()) && r() !== "-") s();
        if (i() || v() < _ || r() !== "-") {
          n = R;
          break;
        }
        y.push(E());
      }
      return y;
    };
    const X = () => {
      const y = {};
      s();
      a();
      while (!i() && r() !== "}") {
        const _ = r();
        const R = _ === '"' || _ === "'" ? m(_) : D(":\n}");
        if (!R) break;
        if (s() !== ":") throw new SyntaxError("Expected ':' after key");
        l();
        if (r() === "\n" || r() === "," || r() === "}") y[R] = "";
        else y[R] = I(",\n}");
        a();
        if (r() === ",") s();
        a();
      }
      if (r() !== "}") throw new SyntaxError("Expected '}' at end of object");
      s();
      return y;
    };
    const Zt = (y) => {
      let _ = 0;
      let R = null;
      for (let Q = 0; Q < y.length; Q++) {
        const x = y[Q];
        if (R) {
          if (x === "\\") Q++;
          else if (x === R) R = null;
        } else if (x === '"' || x === "'") R = x;
        else if (x === "[" || x === "{") _++;
        else if (x === "]" || x === "}") _ = Math.max(0, _ - 1);
        else if (_ === 0 && x === ":") {
          const ae = y[Q + 1];
          if (!ae || " \n".includes(ae)) return true;
        }
      }
      return false;
    };
    if (t.startsWith("]") || t.startsWith("}")) throw new SyntaxError("Unexpected closing bracket");
    const ml = t.startsWith("[") ? b() : t.startsWith("{") ? X() : u() ? U() : Zt(t) ? j(-1) : I("");
    a();
    if (!i()) throw new SyntaxError("Unexpected trailing characters");
    return ml;
  };
});

// node_modules/@intlayer/core/dist/esm/transpiler/translation/translation.mjs
var Kt;
var zn = f(() => {
  o();
  L();
  Kt = (e) => w(C, e);
});

// node_modules/@intlayer/core/dist/esm/utils/defineLazyProperty.mjs
var Ka = f(() => {
  o();
});

// node_modules/@intlayer/core/dist/esm/utils/intlayerNodePrototype.mjs
var Va, Ep, As;
var Wa = f(() => {
  o();
  Va = /* @__PURE__ */ new Map();
  Ep = (e, t) => Object.create(new Proxy(e, {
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
  As = (e, t = Object.prototype) => {
    const n = typeof e;
    const r = e === null || e === void 0 ? null : n === "object" || n === "function" ? Object.getPrototypeOf(e) : n;
    let s = Va.get(t);
    if (!s) {
      s = /* @__PURE__ */ new Map();
      Va.set(t, s);
    }
    let i = s.get(r);
    if (!i) {
      i = Ep(t, r === null ? null : Object.getPrototypeOf(Object(e)));
      s.set(r, i);
    }
    return i;
  };
});

// node_modules/@intlayer/core/dist/esm/utils/isSameKeyPath.mjs
var qn;
var ja = f(() => {
  o();
  qn = (e, t) => e.every((n, r) => t[r] && t[r].key === n.key && t[r].type === n.type);
});

// node_modules/@intlayer/core/dist/esm/utils/isValidReactElement.mjs
var Ns = f(() => {
  o();
});

// node_modules/@intlayer/core/dist/esm/utils/stringifyYaml.mjs
var za = f(() => {
  o();
});

// node_modules/@intlayer/core/dist/esm/utils/index.mjs
var ct = f(() => {
  o();
  Oe();
  Ka();
  Bn();
  ne();
  Wa();
  ja();
  Ns();
  Xe();
  os();
  za();
});

// node_modules/@intlayer/editor/dist/esm/core/globalManager.mjs
var tc, Ss, nc, ee, Wt, dt;
var jt = f(() => {
  o();
  tc = "__intlayer_editor_manager__";
  Ss = "__intlayer_editor_manager_events__";
  nc = () => {
    if (typeof window === "undefined") return new EventTarget();
    const e = window;
    if (!e[Ss]) e[Ss] = new EventTarget();
    return e[Ss];
  };
  ee = () => {
    if (typeof window === "undefined") return null;
    return window[tc] ?? null;
  };
  Wt = (e) => {
    if (typeof window !== "undefined") {
      const t = window;
      t[tc] = e;
    }
    nc().dispatchEvent(new CustomEvent("change", { detail: e }));
  };
  dt = (e) => {
    const t = nc();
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
var ut;
var ft = f(() => {
  o();
  ut = (function(e) {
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
var lT, rc, dT, uT, fT, pT, $e, mT, gT, ET, _T, Cs, Zn;
var Os = f(() => {
  o();
  ct();
  L();
  jt();
  ft();
  lT = 0.3;
  rc = [
    "mouseup",
    "touchend",
    "touchcancel"
  ];
  dT = (e) => {
    const t = e.focusedContent.value;
    const n = () => {
      for (const r of rc) document.removeEventListener(r, n, true);
      setTimeout(() => {
        if (e.focusedContent.value === t) e.focusedContent.set(null);
      });
    };
    for (const r of rc) document.addEventListener(r, n, true);
  };
  uT = (e) => e.parentElement ?? e.getRootNode().host ?? null;
  fT = (e) => {
    const t = e.transform && e.transform !== "none" ? new DOMMatrixReadOnly(e.transform).m42 : 0;
    const n = Number.parseFloat(e.translate?.split(" ")[1] ?? "");
    return t + (Number.isNaN(n) ? 0 : n);
  };
  pT = (e) => {
    let t = 0;
    for (let n = e; n; n = uT(n)) {
      const r = getComputedStyle(n);
      if (Number.parseFloat(r.opacity) < 1) t += fT(r);
    }
    return t;
  };
  $e = /* @__PURE__ */ new Map();
  mT = (e, t) => {
    const n = t.compareDocumentPosition(e);
    if (n & Node.DOCUMENT_POSITION_DISCONNECTED) return true;
    return Boolean(n & Node.DOCUMENT_POSITION_FOLLOWING);
  };
  gT = () => {
    let e = null;
    for (const n of $e.keys()) {
      if (!n.isConnected) continue;
      if (!e || !mT(n, e)) e = n;
    }
    const t = e ? $e.get(e) : void 0;
    $e.clear();
    t?.();
  };
  ET = (e, t) => {
    if ($e.size === 0) queueMicrotask(gT);
    $e.set(e, t);
  };
  _T = typeof HTMLElement !== "undefined" ? HTMLElement : class {
  };
  Cs = class extends _T {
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
      const r = ee();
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
      return this._getRawKeyPath().filter((e) => e.type !== C);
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
      if (r === P || r === M || r === K || r === F) {
        this._editedValue = void 0;
        this._render();
        return;
      }
      let s = e.getContentValue(this._dictionaryKey, t);
      if (fe(s, C)) {
        const i = e.currentLocale.value;
        const a = W(s, C);
        s = i ? a?.[i] : void 0;
      }
      this._editedValue = s;
      this._render();
    }
    _updateIsSelected(e) {
      if (!e) {
        this._isSelected = false;
        $e.delete(this);
        this._updateSelectorAttr();
        return;
      }
      const t = this._getFilteredKeyPath();
      const n = this._isSelected;
      this._isSelected = e.dictionaryKey === this._dictionaryKey && (e.keyPath?.length ?? 0) > 0 && qn(e.keyPath ?? [], t);
      this._updateSelectorAttr();
      if (this._isSelected && !n) ET(this, () => this._scrollIntoViewIfNeeded());
      else if (!this._isSelected) $e.delete(this);
    }
    /**
    * Scrolls the selected content to 30vh, unless it is already fully visible
    * in this frame's viewport.
    */
    _scrollIntoViewIfNeeded() {
      const e = this._selector?.shadowRoot?.querySelector(".wrapper");
      if (!e) return;
      const t = e.getBoundingClientRect();
      const n = t.top - pT(e);
      const r = n + t.height;
      if (n >= 0 && r <= window.innerHeight && !this._isCoveredAt((t.left + t.right) / 2, n + 1)) return;
      window.scrollBy({
        top: n - window.innerHeight * lT,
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
      const e = ee();
      if (e) this._setupManagerSubscriptions(e);
      this._unsubManager = dt((t) => {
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
      const t = ee();
      if (!t) return;
      t.focusedContent.set({
        dictionaryKey: this._dictionaryKey,
        keyPath: this._getFilteredKeyPath()
      });
    }
    _handleHover(e) {
      e.stopPropagation();
      ee()?.messenger.send(`${"INTLAYER_HOVERED_CONTENT_CHANGED"}/post`, {
        dictionaryKey: this._dictionaryKey,
        keyPath: this._getFilteredKeyPath()
      });
    }
    _handleUnhover(e) {
      e.stopPropagation();
      ee()?.messenger.send(`${"INTLAYER_HOVERED_CONTENT_CHANGED"}/post`, null);
    }
    _handleClickOutside(e) {
      e.stopPropagation();
      if (e.target !== this._selector) return;
      if (!this._isSelected) return;
      const t = ee();
      if (!t) return;
      const n = (e.detail?.originalEvent?.composedPath() ?? []).filter((r) => r instanceof HTMLElement && r.tagName === "INTLAYER-CONTENT-SELECTOR-WRAPPER");
      if (n.some((r) => r.dictionaryKey === this._dictionaryKey && qn(r.filteredKeyPath, this._getFilteredKeyPath()))) {
        this._selector?.setAttribute("is-selecting", "");
        return;
      }
      if (n.length > 0) {
        dT(t);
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
  Zn = () => {
    if (typeof customElements === "undefined") return;
    if (!customElements.get("intlayer-content-selector-wrapper")) customElements.define("intlayer-content-selector-wrapper", Cs);
  };
});

// node_modules/@intlayer/editor/dist/esm/core/selectionClick.mjs
var oc, sc, Jn;
var vs = f(() => {
  o();
  oc = /* @__PURE__ */ new WeakSet();
  sc = (e) => {
    oc.add(e);
  };
  Jn = (e) => oc.has(e);
});

// node_modules/@intlayer/editor/dist/esm/components/isInteractiveClickTarget.mjs
var hT, ic, ac, cc;
var lc = f(() => {
  o();
  hT = [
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
  ic = "intlayer-";
  ac = (e) => {
    if (e.localName.startsWith(ic)) return true;
    const t = e.getRootNode();
    return t instanceof ShadowRoot && t.host.localName.startsWith(ic);
  };
  cc = (e) => {
    const t = e.composedPath().filter((r) => r instanceof Element);
    const n = t.findLastIndex(ac);
    return t.some((r, s) => {
      if (ac(r)) return false;
      if (r.matches(hT)) return true;
      return s > n && getComputedStyle(r).cursor === "pointer";
    });
  };
});

// node_modules/@intlayer/editor/dist/esm/components/ContentSelector.mjs
var dc, yT, TT, AT, Ds, er;
var bs = f(() => {
  o();
  vs();
  Os();
  lc();
  dc = 250;
  yT = `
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
  TT = (e) => {
    const t = e.assignedNodes({ flatten: true });
    return t.length > 0 && t.every((n) => n.nodeType === Node.TEXT_NODE);
  };
  AT = typeof HTMLElement !== "undefined" ? HTMLElement : class {
  };
  Ds = class extends AT {
    _isSelecting = false;
    _pressDuration = dc;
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
      t.textContent = yT;
      e.appendChild(t);
      const n = document.createElement("span");
      n.className = "wrapper";
      n.setAttribute("role", "button");
      n.setAttribute("tabindex", "0");
      const r = document.createElement("slot");
      n.appendChild(r);
      e.appendChild(n);
      this._wrapper = n;
      r.addEventListener("slotchange", () => n.toggleAttribute("data-text", TT(r)));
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
      } else if (e === "press-duration") this._pressDuration = n !== null ? parseInt(n, 10) : dc;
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
      if (Jn(e)) return;
      const t = e.metaKey || e.ctrlKey;
      if (this._isSelecting || this._isSelectingState || t) {
        e.preventDefault();
        e.stopPropagation();
        if (t) this._select();
        return;
      }
      if (cc(e)) return;
      sc(e);
      this._select();
    }
    _handleBlur() {
      this._isSelectingState = false;
      this._updateActiveState();
    }
  };
  er = () => {
    if (typeof customElements === "undefined") return;
    if (!customElements.get("intlayer-content-selector")) customElements.define("intlayer-content-selector", Ds);
    Zn();
  };
});

// node_modules/@intlayer/editor/dist/esm/compareUrls.mjs
var uc;
var fc = f(() => {
  o();
  uc = (e, t) => {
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
var pc, tr;
var Ps = f(() => {
  o();
  fc();
  pc = () => Math.random().toString(36).slice(2);
  tr = class {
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
      this.senderId = pc();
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
        messageId: pc()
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
      if (!(!a || a.length === 0 || a.includes("*") || a.filter((d) => Boolean(d) && d !== "").some((d) => uc(d, e.origin)))) {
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
var ge;
var Ms = f(() => {
  o();
  ge = class extends EventTarget {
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
var NT, nr;
var ws = f(() => {
  o();
  ft();
  vs();
  NT = () => {
    for (const e of ["mousedown", "click"]) window.dispatchEvent(new MouseEvent(e, {
      bubbles: true,
      cancelable: true,
      view: window
    }));
  };
  nr = class {
    _messenger;
    _clickHandler = null;
    _unsubscribeMerge = null;
    constructor(e) {
      this._messenger = e;
    }
    startInterceptor() {
      if (typeof window === "undefined") return;
      this._clickHandler = (e) => {
        if (Jn(e)) return;
        this._messenger.send("INTLAYER_IFRAME_CLICKED");
      };
      window.addEventListener("click", this._clickHandler);
    }
    startMerger() {
      this._unsubscribeMerge = this._messenger.subscribe("INTLAYER_IFRAME_CLICKED", NT);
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
var zt;
var xs = f(() => {
  o();
  zt = (e) => {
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

// node_modules/@intlayer/editor/dist/esm/core/sortDictionariesByLocale.mjs
var mc, rr;
var ks = f(() => {
  o();
  mc = ({ locale: e }, t) => {
    if (!e) return 1;
    return e === t ? 0 : 2;
  };
  rr = (e, t) => [...e].sort((n, r) => mc(n, t) - mc(r, t));
});

// node_modules/@intlayer/editor/dist/esm/core/UrlStateManager.mjs
var or;
var Us = f(() => {
  o();
  ft();
  or = class {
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

// ../../main/flags.mjs
var gc = f(() => {
  o();
});

// node_modules/@intlayer/core/dist/esm/flags/createFlagStore.mjs
var Hs = f(() => {
  o();
});

// node_modules/@intlayer/core/dist/esm/flags/evaluateFlag.mjs
var Fs = f(() => {
  o();
});

// node_modules/@intlayer/core/dist/esm/flags/flagContext.mjs
var Ec;
var Bs = f(() => {
  o();
  pe();
  Bn();
  Ec = Object.freeze({});
});

// node_modules/@intlayer/core/dist/esm/flags/getFlag.mjs
var Yx;
var Ys = f(() => {
  o();
  gc();
  St();
  Se();
  Re();
  hn();
  Hs();
  Fs();
  Bs();
  Yx = Object.freeze({});
});

// node_modules/@intlayer/core/dist/esm/dictionaryManipulator/clientDictionaryChunks.mjs
var _c = f(() => {
  o();
  Ce();
  Ys();
  ye();
  wt();
});

// node_modules/@intlayer/core/dist/esm/dictionaryManipulator/dictionaryLocaleLoader.mjs
var UT, qt;
var hc = f(() => {
  o();
  qt = () => UT;
});

// node_modules/@intlayer/core/dist/esm/dictionaryManipulator/editDictionaryByKeyPath.mjs
var sr;
var yc = f(() => {
  o();
  L();
  sr = (e, t, n) => {
    let r = e;
    let s = null;
    let i = [];
    if (t.length === 0) return n;
    try {
      for (let a = 0; a < t.length; a++) {
        const l = t[a];
        s = r;
        if (l?.type === de || l?.type === ue) {
          i = [l.key];
          if (!r[l.key] || typeof r[l.key] !== "object") r[l.key] = {};
          r = r[l.key];
        }
        if (l?.type === C || l?.type === $ || l?.type === H || l?.type === G || l?.type === V || l?.type === B) {
          const u = re[l.type];
          i = [u, l.key];
          if (!r[u] || typeof r[u] !== "object") r[u] = {};
          if (!r[u][l.key] || typeof r[u][l.key] !== "object") r[u][l.key] = {};
          r = r[u][l.key];
        }
        if (l?.type === P || l?.type === M || l?.type === K) {
          const u = re[l.type];
          i = [u];
          if (r[u] == null) r[u] = "";
          r = r[u];
        }
        if (l?.type === F) {
          i = [fn.content];
          r = r[fn.content];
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
var pt;
var Tc = f(() => {
  o();
  L();
  pt = (e, t, n) => {
    let r = e;
    for (const s of t) {
      while (fe(r, C) && s.type !== C) {
        const i = W(r, C);
        if (!i) break;
        r = (n && i[n]) ?? Object.values(i)[0];
      }
      if (s.type === de || s.type === ue) r = r?.[s.key];
      if (s.type === C || s.type === G || s.type === $ || s.type === H || s.type === V || s.type === B) r = r?.[re[s.type]]?.[s.key];
      if (s.type === P || s.type === M || s.type === K || s.type === F) r = r?.[re[s.type]];
    }
    return structuredClone(r);
  };
});

// node_modules/@intlayer/core/dist/esm/dictionaryManipulator/getDefaultNode.mjs
var Ac = f(() => {
  o();
  L();
});

// node_modules/@intlayer/core/dist/esm/dictionaryManipulator/getEmptyNode.mjs
var Nc = f(() => {
  o();
  L();
});

// node_modules/@intlayer/core/dist/esm/dictionaryManipulator/getNestedDictionaryReferences.mjs
var Ic = f(() => {
  o();
  L();
});

// node_modules/@intlayer/core/dist/esm/dictionaryManipulator/getNodeChildren.mjs
var Lc = f(() => {
  o();
  L();
});

// node_modules/@intlayer/core/dist/esm/dictionaryManipulator/getNodeType.mjs
var $s = f(() => {
  o();
  L();
  Ns();
});

// node_modules/@intlayer/core/dist/esm/dictionaryManipulator/getTranslationChanges.mjs
var Rc = f(() => {
  o();
  L();
});

// node_modules/@intlayer/core/dist/esm/deepTransformPlugins/getMultilingualDictionary.mjs
var Sc = f(() => {
  o();
  L();
  Lt();
  zn();
});

// node_modules/@intlayer/core/dist/esm/dictionaryManipulator/mergeDictionaries.mjs
var Gs = f(() => {
  o();
  S();
  nt();
  Sc();
  Zr();
  $s();
});

// node_modules/@intlayer/core/dist/esm/dictionaryManipulator/qualifiedDictionaryDeclaration.mjs
var Ks = f(() => {
  o();
  ye();
});

// node_modules/@intlayer/core/dist/esm/dictionaryManipulator/mergeQualifiedDictionaries.mjs
var Cc = f(() => {
  o();
  S();
  nt();
  Gs();
  ye();
  Ks();
});

// node_modules/@intlayer/core/dist/esm/deepTransformPlugins/getLocalizedContent.mjs
var Oc = f(() => {
  o();
  mn();
  Sn();
  Lt();
});

// node_modules/@intlayer/core/dist/esm/dictionaryManipulator/orderDictionaries.mjs
var Vs = f(() => {
  o();
  S();
});

// node_modules/@intlayer/core/dist/esm/dictionaryManipulator/normalizeDictionary.mjs
var vc = f(() => {
  o();
  Oc();
  zn();
  Vs();
});

// node_modules/@intlayer/core/dist/esm/dictionaryManipulator/readMaybeGetter.mjs
var Ge;
var Dc = f(() => {
  o();
  Ge = (e) => typeof e === "function" ? e() : e;
});

// node_modules/@intlayer/core/dist/esm/dictionaryManipulator/removeContentNodeByKeyPath.mjs
var bc = f(() => {
  o();
  L();
});

// node_modules/@intlayer/core/dist/esm/dictionaryManipulator/renameContentNodeByKeyPath.mjs
var Ws;
var Pc = f(() => {
  o();
  L();
  Ws = (e, t, n) => {
    let r = e;
    let s = null;
    let i = null;
    for (const a of n) {
      s = r;
      if (a.type === de || a.type === ue) {
        i = a.key;
        r = r[a.key];
      }
      if (a.type === C || a.type === $ || a.type === H || a.type === G || a.type === V || a.type === B) {
        i = re[a.type];
        r = r[i][a.key];
      }
      if (a.type === P || a.type === Ze || a.type === M || a.type === K || a.type === F) {
        i = re[a.type];
        r = r[i];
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
var Mc = f(() => {
  o();
});

// node_modules/@intlayer/core/dist/esm/dictionaryManipulator/updateNodeChildren.mjs
var wc = f(() => {
  o();
  L();
});

// node_modules/@intlayer/core/dist/esm/dictionaryManipulator/index.mjs
var mt = f(() => {
  o();
  _c();
  hc();
  bo();
  yc();
  Tc();
  Ac();
  Nc();
  mn();
  Ic();
  Lc();
  $s();
  Rc();
  Gs();
  Cc();
  vc();
  Vs();
  Oo();
  bn();
  ye();
  Ks();
  wt();
  Dc();
  bc();
  Pc();
  Mc();
  wc();
});

// ../../unmerged_dictionary/app.json
var kc;
var xc = f(() => {
  kc = [{ key: "app", content: { description: { $t: { en: "No bundler. Module resolution is handled entirely by the browser via an import map generated from the Intlayer configuration.", es: "Sin empaquetador. La resoluci\xF3n de m\xF3dulos es completamente manejada por el navegador mediante un mapa de importaciones generado desde la configuraci\xF3n de Intlayer.", fr: "Aucun bundler. La r\xE9solution des modules est enti\xE8rement g\xE9r\xE9e par le navigateur via une import map g\xE9n\xE9r\xE9e depuis la configuration Intlayer." } }, langLabel: { $t: { en: "Language", es: "Idioma", fr: "Langue" } }, title: { $t: { en: "Hello from Vanilla JS + Intlayer!", es: "\xA1Hola desde Vanilla JS + Intlayer!", fr: "Bonjour depuis Vanilla JS + Intlayer !" } } }, location: "hybrid", localId: "app::local::src/app.content.mjs", filePath: "src/app.content.mjs" }];
});

// ../../main/unmerged_dictionaries.mjs
var Hc = {};
_t(Hc, {
  default: () => qT,
  getUnmergedDictionaries: () => zT
});
var Uc, zT, qT;
var Fc = f(() => {
  o();
  xc();
  Uc = {
    "app": kc
  };
  zT = () => Uc;
  qT = Uc;
});

// node_modules/@intlayer/editor/dist/esm/core/EditorStateManager.mjs
var js, zs, XT, QT, ZT, JT, ir;
var qs = f(() => {
  o();
  mt();
  L();
  ft();
  Ps();
  Ms();
  ws();
  xs();
  ks();
  Us();
  js = 3e3;
  zs = 1e4;
  XT = (e) => typeof e === "object" && e !== null && typeof e.isActivated === "boolean";
  QT = zt("edited_content");
  ZT = zt("focused_content");
  JT = async () => {
    const { getUnmergedDictionaries: e } = await Promise.resolve().then(() => (Fc(), Hc));
    return e();
  };
  ir = class {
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
    _getDictionaries;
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
      this._getDictionaries = e.loadDictionaries ?? JT;
      this.messenger = new tr(e.messenger);
      this.editorEnabled = new ge("INTLAYER_EDITOR_ENABLED", this.messenger, {
        emit: false,
        receive: true,
        initialValue: false
      });
      this.focusedContent = new ge("INTLAYER_FOCUSED_CONTENT_CHANGED", this.messenger, {
        emit: true,
        receive: true,
        initialValue: null
      });
      this.localeDictionaries = new ge("INTLAYER_LOCALE_DICTIONARIES_CHANGED", this.messenger);
      this.editedContent = new ge("INTLAYER_EDITED_CONTENT_CHANGED", this.messenger);
      this.configuration = new ge("INTLAYER_CONFIGURATION", this.messenger, {
        emit: true,
        receive: false,
        ...e.configuration ? { initialValue: e.configuration } : {}
      });
      this.currentLocale = new ge("INTLAYER_CURRENT_LOCALE", this.messenger, {
        emit: e.mode === "client",
        receive: e.mode === "editor"
      });
      this.displayedDictionaryKeys = new ge("INTLAYER_DISPLAYED_DICTIONARY_KEYS", this.messenger, {
        emit: e.mode === "client",
        receive: e.mode === "editor",
        initialValue: e.mode === "client" ? [] : void 0
      });
      this._urlManager = new or(this.messenger);
      this._iframeInterceptor = new nr(this.messenger);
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
      this._stopSharedStateSyncs = [this._syncWithSharedState(this.editedContent, QT, (e) => Object.keys(e).length > 0), this._syncWithSharedState(this.focusedContent, ZT)];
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
        let h = m.key;
        while (typeof pt(a, l) !== "undefined") {
          u++;
          h = u === 0 ? m.key : `${m.key} (${u})`;
          l = [...p, {
            ...m,
            key: h
          }];
        }
      }
      const d = sr(a, l, t);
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
      const a = Ws(i, t, n);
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
      const i = pt(r, t);
      const a = sr(s, t, i);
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
      const r = t.filter((p) => p.type !== C);
      const s = this.localeDictionaries.value;
      if (e.includes(":local:") || e.includes(":remote:")) {
        if (s && !(e in s)) return;
        const p = n[e]?.content ?? {};
        return pt(p, r, this.currentLocale.value);
      }
      const i = Object.keys(n).filter((p) => p.startsWith(`${e}:`) && (!s || p in s));
      const a = this.currentLocale.value;
      const l = (p = {}) => pt(p, r, a);
      const d = rr(i.map((p) => ({
        content: n[p]?.content,
        locale: (s ?? n)[p]?.locale
      })), a);
      const u = () => Object.values(s ?? {}).some(({ key: p, locale: m, content: h }) => p === e && m === a && Boolean(l(h)));
      for (const { content: p, locale: m } of d) {
        const h = l(p);
        if (!h) continue;
        return m && a && m !== a && u() ? void 0 : h;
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
        if (!XT(e)) {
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
        const e = Date.now() - this._lastClientReadyAt > zs;
        if (this.editorEnabled.value && e) this.editorEnabled.set(false);
        this.messenger.send("INTLAYER_ARE_YOU_THERE");
      }, js);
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
        const e = await this._getDictionaries();
        const t = Object.fromEntries(Object.values(e).flat().map((n) => [n.localId, n]));
        this.localeDictionaries.set(t);
        if (this.editorEnabled.value) this._broadcastData();
      } catch (e) {
        console.warn("[intlayer] Failed to load unmerged dictionaries:", e);
      }
    }
  };
});

// node_modules/@intlayer/editor/dist/esm/core/getLocalEditorParentOrigin.mjs
var eA, Bc, Yc;
var $c = f(() => {
  o();
  eA = /* @__PURE__ */ new Set([
    "localhost",
    "127.0.0.1",
    "[::1]"
  ]);
  Bc = (e) => {
    try {
      return eA.has(new URL(e).hostname);
    } catch {
      return false;
    }
  };
  Yc = (e, t) => {
    if (!e || !t) return void 0;
    if (!Bc(e) || !Bc(t)) return;
    return new URL(t).origin;
  };
});

// node_modules/@intlayer/editor/dist/esm/core/createEditorClient.mjs
var tA, ar, Gc, Xs;
var Qs = f(() => {
  o();
  bs();
  qs();
  $c();
  jt();
  tA = ({ editor: e, studio: t }) => {
    const n = typeof window !== "undefined" ? window.location.origin : void 0;
    const r = typeof window !== "undefined" ? Yc(e?.url, window.location.ancestorOrigins?.[0]) : void 0;
    return {
      allowedOrigins: [...new Set([
        e?.url,
        t?.url,
        n,
        r
      ].filter(Boolean))],
      postMessageFn: (s, i) => {
        if (typeof window === "undefined") return;
        if (!(window.self !== window.top)) return;
        window.parent?.postMessage(s, i);
      }
    };
  };
  ar = 0;
  Gc = (e) => {
    ar++;
    const t = ee();
    if (t) return t;
    const n = new ir({
      mode: "client",
      messenger: tA(e),
      configuration: { editor: e.editor },
      loadDictionaries: e.loadDictionaries
    });
    Wt(n);
    er();
    n.start();
    return n;
  };
  Xs = () => {
    ar = Math.max(0, ar - 1);
    if (ar > 0) return;
    ee()?.stop();
    Wt(null);
  };
});

// node_modules/@intlayer/editor/dist/esm/core/editedContentSource.mjs
var Zs, Kc;
var Vc = f(() => {
  o();
  L();
  jt();
  Zs = (e, t) => {
    let n = e;
    while (n && typeof n === "object") {
      const r = oe(n);
      if (r === C) {
        const s = W(n, r);
        n = t ? s?.[t] : void 0;
      } else if (r === P || r === M) n = W(n, r);
      else if (r === F) n = pn(n, "content");
      else return;
    }
    return typeof n === "string" ? n : void 0;
  };
  Kc = (e, t, n) => {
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
      const u = () => i(Zs(d.getContentValue(e, t), d.currentLocale.value));
      u();
      d.editedContent.addEventListener("change", u);
      d.currentLocale.addEventListener("change", u);
      s = () => {
        d.editedContent.removeEventListener("change", u);
        d.currentLocale.removeEventListener("change", u);
      };
    };
    a(ee());
    const l = dt(a);
    return () => {
      l();
      s?.();
    };
  };
});

// node_modules/@intlayer/editor/dist/esm/core/initEditorClient.mjs
var Wc;
var jc = f(() => {
  o();
  S();
  Qs();
  Wc = () => Gc({
    editor: ht,
    studio: fr
  });
});

// node_modules/@intlayer/editor/dist/esm/index.mjs
var zc = {};
_t(zc, {
  CLIENT_HEARTBEAT_INTERVAL_MS: () => js,
  CLIENT_HEARTBEAT_TIMEOUT_MS: () => zs,
  CrossFrameMessenger: () => tr,
  CrossFrameStateManager: () => ge,
  EditorStateManager: () => ir,
  IframeClickInterceptor: () => nr,
  IntlayerContentSelectorElement: () => Ds,
  IntlayerContentSelectorWrapperElement: () => Cs,
  MessageKey: () => ut,
  UrlStateManager: () => or,
  createSharedWindowState: () => zt,
  defineIntlayerContentSelectorWrapper: () => Zn,
  defineIntlayerElements: () => er,
  getGlobalEditorManager: () => ee,
  initEditorClient: () => Wc,
  onGlobalEditorManagerChange: () => dt,
  resolveEditedSource: () => Zs,
  setGlobalEditorManager: () => Wt,
  sortDictionariesByLocale: () => rr,
  stopEditorClient: () => Xs,
  subscribeToEditedContentSource: () => Kc
});
var qc = f(() => {
  o();
  jt();
  ft();
  Os();
  bs();
  Ps();
  Ms();
  ws();
  xs();
  ks();
  Us();
  qs();
  Qs();
  Vc();
  jc();
});

// <stdin>
o();

// node_modules/intlayer/dist/esm/index.mjs
var Is = {};
_t(Is, {
  ALL_LOCALES: () => qa,
  Intl: () => yi,
  LocaleStorageClient: () => Tt,
  LocaleStorageServer: () => gr,
  Locales: () => Vt,
  compact: () => Ei,
  comparePaths: () => wo,
  cond: () => ms,
  currency: () => _i,
  date: () => hi,
  defaultLocale: () => rT,
  enu: () => gs,
  file: () => ai,
  gender: () => Es,
  generateSitemap: () => Ho,
  generateSitemapUrl: () => Fn,
  getBrowserLocale: () => Bo,
  getCanonicalPath: () => Ue,
  getCondition: () => un,
  getCookie: () => it,
  getDictionary: () => se,
  getDictionaryAsync: () => Po,
  getEnumeration: () => yn,
  getHTMLTextDir: () => Yo,
  getIntlayer: () => Wr,
  getLocale: () => Bt,
  getLocaleFromPath: () => st,
  getLocaleFromRequest: () => $o,
  getLocaleFromStorageClient: () => le,
  getLocaleFromStorageServer: () => qe,
  getLocaleLang: () => Go,
  getLocaleName: () => Ko,
  getLocalizedPath: () => Ht,
  getLocalizedUrl: () => He,
  getMarkdownMetadata: () => Ye,
  getMultilingualUrls: () => Ft,
  getNesting: () => In,
  getPathWithoutLocale: () => Te,
  getPrefix: () => ie,
  getRewriteRules: () => Ae,
  getTranslation: () => bt,
  html: () => _s,
  insert: () => hs,
  isDeclaredLocale: () => Ne,
  list: () => Ti,
  localeDetector: () => ot,
  localeFlatMap: () => Wo,
  localeMap: () => Vo,
  localeRecord: () => jo,
  localeResolver: () => Fe,
  locales: () => tT,
  localize: () => ts,
  localizeHref: () => Ie,
  md: () => Gn,
  nest: () => ys,
  normalizePath: () => Ut,
  number: () => Ai,
  percentage: () => Ni,
  plural: () => Hr,
  relativeTime: () => Ii,
  requiredLocales: () => nT,
  select: () => Ts,
  setLocaleInStorageClient: () => ze,
  setLocaleInStorageServer: () => sn,
  t: () => Kt,
  units: () => Li,
  validatePrefix: () => ns
});
o();
S();

// node_modules/@intlayer/core/dist/esm/transpiler/file/fileBrowser.mjs
o();
var ai = (e) => {
  throw new Error("file is not available in browser");
};

// node_modules/intlayer/dist/esm/deprecatedFormatters.mjs
o();

// node_modules/@intlayer/core/dist/esm/formatters/index.mjs
o();
ne();

// node_modules/@intlayer/core/dist/esm/formatters/compact.mjs
o();
ne();
var Er = (e, t) => O("NumberFormat", t?.locale, {
  ...t,
  notation: "compact"
}).format(Number(e));

// node_modules/@intlayer/core/dist/esm/formatters/currency.mjs
o();
ne();
var _r = (e, t) => {
  const n = t?.minimumFractionDigits ?? Math.min(2, t?.maximumFractionDigits ?? 2);
  const r = t?.maximumFractionDigits ?? Math.max(2, n);
  return O("NumberFormat", t?.locale, {
    style: "currency",
    currency: t?.currency ?? "USD",
    currencyDisplay: t?.currencyDisplay ?? "symbol",
    ...t,
    minimumFractionDigits: n,
    maximumFractionDigits: r
  }).format(Number(e));
};

// node_modules/@intlayer/core/dist/esm/formatters/date.mjs
o();
ne();
var gi = {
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
var hr = (e, t) => {
  const n = new Date(e);
  const r = typeof t === "string" ? gi[t] ?? {} : t;
  const s = typeof t === "object" ? t?.locale : void 0;
  return O("DateTimeFormat", s, r).format(n);
};

// node_modules/@intlayer/core/dist/esm/formatters/list.mjs
o();
ne();
var yr = (e, t) => O("ListFormat", t?.locale, {
  type: t?.type ?? "conjunction",
  style: t?.style ?? "long",
  ...t
}).format(e.map(String));

// node_modules/@intlayer/core/dist/esm/formatters/number.mjs
o();
ne();
var Tr = (e, { locale: t, ...n } = {}) => O("NumberFormat", t, n).format(Number(e));

// node_modules/@intlayer/core/dist/esm/formatters/percentage.mjs
o();
ne();
var Ar = (e, { locale: t, ...n } = {}) => {
  let r = Number(e);
  if (r > 1) r /= 100;
  return O("NumberFormat", t, {
    style: "percent",
    ...n
  }).format(Number(r));
};

// node_modules/@intlayer/core/dist/esm/formatters/relativeTime.mjs
o();
ne();
var Il = (e, t, n) => {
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
var Nr = (e, t = /* @__PURE__ */ new Date(), n) => {
  const r = new Date(e);
  const s = new Date(t);
  const i = n?.unit ?? "second";
  const a = Il(r, s, i);
  return O("RelativeTimeFormat", n?.locale, n).format(Math.round(a), i);
};

// node_modules/@intlayer/core/dist/esm/formatters/units.mjs
o();
ne();
var Ir = (e, t) => O("NumberFormat", t?.locale, {
  style: "unit",
  unit: t?.unit ?? "day",
  unitDisplay: t?.unitDisplay ?? "short",
  useGrouping: t?.useGrouping ?? false
}).format(Number(e));

// node_modules/intlayer/dist/esm/deprecatedFormatters.mjs
var Ei = Er;
var _i = _r;
var hi = hr;
var yi = Qe;
var Ti = yr;
var Ai = Tr;
var Ni = Ar;
var Ii = Nr;
var Li = Ir;

// node_modules/@intlayer/core/dist/esm/interpreter/index.mjs
o();
Rr();
dn();
Or();
Lt();
Dt();

// node_modules/@intlayer/core/dist/esm/interpreter/getDictionaryAsync.mjs
o();
bo();
ye();
dn();
Dt();
pe();
var Ud = cn();
var Hd = (e) => typeof e === "object" && e !== null && "content" in e;
var wn = async (e, t, n, r) => {
  let s;
  let i;
  if (false) {
    const h = On(n);
    s = h.locale;
    i = h.selector;
  } else s = n;
  const a = s ?? await At();
  const l = r(a);
  if (Hd(e)) return se(e, false ? {
    ...i,
    locale: a
  } : a, l);
  const d = `${t}_${a}_${false ? Je(i) : ""}`;
  const u = ln(Ud, l, true);
  const p = u.get(d);
  if (p) return p;
  const m = xt({
    loaderMap: e,
    key: t,
    locale: a,
    selector: i,
    transform: (h, A) => se(h, A, l)
  });
  u.set(d, m);
  m.catch(() => u.delete(d));
  return m;
};
var Po = (e, t, n, r) => wn(e, t, n, () => r);

// node_modules/@intlayer/core/dist/esm/interpreter/index.mjs
Br();
Yr();

// node_modules/@intlayer/core/dist/esm/interpreter/getHTML.mjs
o();

// node_modules/@intlayer/core/dist/esm/interpreter/index.mjs
Ct();
jr();
zr();
qr();
Xr();
Jr();
Sn();
Cn();
eo();
pe();

// node_modules/@intlayer/core/dist/esm/interpreter/splitAndJoinInsertion.mjs
o();
Ct();

// node_modules/@intlayer/core/dist/esm/localization/index.mjs
o();

// node_modules/@intlayer/core/dist/esm/localization/basePath.mjs
o();
S();
var Mo = (e) => {
  const t = e?.replace(/^\/+|\/+$/g, "");
  return t ? `/${t}` : "";
};
var Me = (e, t) => {
  if (true) return {
    basePath: "",
    pathname: e
  };
  const n = Mo(t ?? T?.basePath);
  if (n && (e === n || e.startsWith(`${n}/`))) return {
    basePath: n,
    pathname: e.slice(n.length) || "/"
  };
  return {
    basePath: "",
    pathname: e
  };
};
var we = (e, t) => true ? e : Me(e, t).pathname;
var xe = (e, t) => true ? t : e && t === "/" ? e : `${e}${t}`;

// node_modules/@intlayer/core/dist/esm/localization/comparePaths.mjs
o();
Oe();

// node_modules/@intlayer/core/dist/esm/localization/getPathWithoutLocale.mjs
o();
S();
Oe();
var Gd = false;
var Kd = true;
var Te = (e, t = g?.locales) => {
  const n = J(e);
  let r = e;
  if (e?.endsWith("/")) r = e.slice(0, -1);
  const s = n ? new URL(r) : new URL(r, "http://e.com");
  const i = s.pathname;
  if (!i.startsWith("/")) s.pathname = `/${i}`;
  if (!Gd) {
    const { basePath: a, pathname: l } = false ? Me(i) : {
      basePath: "",
      pathname: i
    };
    const d = l.split("/");
    const u = d[1];
    if (t?.includes(u)) {
      d.splice(1, 1);
      const p = d.join("/").replace(/^\/*/, "/");
      s.pathname = false ? xe(a, p) : p;
    }
  }
  if (!Kd) {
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
var Ut = (e, t) => {
  const n = Te(e || "/", t);
  const r = J(n) ? new URL(n) : new URL(n, "http://e.com");
  const s = we(r.pathname);
  if (s.length > 1 && s.endsWith("/")) return s.slice(0, -1);
  return s || "/";
};
var wo = (e, t, n) => Ut(e, n) === Ut(t, n);

// node_modules/@intlayer/core/dist/esm/localization/domainUtils.mjs
o();
var ke = (e) => {
  try {
    return /^https?:\/\//.test(e) ? new URL(e).hostname : e;
  } catch {
    return e;
  }
};
var xo = (e) => /^https?:\/\//.test(e) ? e : `https://${e}`;

// node_modules/@intlayer/core/dist/esm/localization/generateSitemap.mjs
o();
Oe();

// node_modules/@intlayer/core/dist/esm/localization/getMultilingualUrls.mjs
o();

// node_modules/@intlayer/core/dist/esm/localization/getLocalizedUrl.mjs
o();
S();
Oe();

// node_modules/@intlayer/core/dist/esm/localization/getLocalizedPath.mjs
o();
S();

// node_modules/@intlayer/core/dist/esm/localization/getCanonicalPath.mjs
o();
S();

// node_modules/@intlayer/core/dist/esm/localization/rewriteMatch.mjs
o();
var Ae = (e, t = "url") => {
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
var ua = /* @__PURE__ */ new Map();
var Vd = (e) => {
  const t = ua.get(e);
  if (t) return t;
  const n = e.replace(/\//g, "\\/").replace(/\\\/:(?:[^/\\*+?]+)\*/g, "(?:\\/(.*))?").replace(/\\\/:(?:[^/\\*+?]+)\?/g, "(?:\\/([^\\/]+))?").replace(/:([^/\\*+?]+)\*/g, "(.*)").replace(/:([^/\\*+?]+)\?/g, "([^\\/]*)").replace(/:([^/\\*+?]+)\+/g, "(.+)").replace(/:([^/\\*+?]+)/g, "([^\\/]+)");
  const r = new RegExp(`^${n}$`);
  ua.set(e, r);
  return r;
};
var xn = (e, t) => {
  let n = 0;
  return e.replace(/:([^/\\*+?]+)[*+?]?/g, () => t[n++] ?? "").replace(/\/+/g, "/").replace(/\/$/, "") || "/";
};
var kn = (e, t) => {
  const n = Vd(t);
  const r = e.match(n);
  return r ? r.slice(1) : null;
};

// node_modules/@intlayer/core/dist/esm/localization/getCanonicalPath.mjs
var Wd = (e) => {
  if (!e.includes("%")) return e;
  try {
    return decodeURI(e);
  } catch {
    return e;
  }
};
var Ue = (e, t, n) => {
  const r = Ae(n ?? T?.rewrite, "url");
  if (!r || true) return e;
  const s = Wd(e);
  for (const i of r.rules) {
    const { canonical: a, localized: l } = i;
    const d = t ? [t] : Object.keys(l);
    for (const u of d) {
      const p = l[u];
      if (!p) continue;
      const m = kn(s, p);
      if (m) return xn(a, m);
    }
  }
  return e;
};

// node_modules/@intlayer/core/dist/esm/localization/getPrefix.mjs
o();
S();
Ce();
var Y = (e = {}) => ({
  ...e,
  defaultLocale: e.defaultLocale ?? g?.defaultLocale ?? ce,
  mode: e.mode ?? T?.mode ?? Io,
  locales: e.locales ?? g?.locales ?? rt,
  rewrite: e.rewrite ?? T?.rewrite,
  domains: e.domains ?? T?.domains,
  basePath: e.basePath ?? T?.basePath
});
var Ne = (e, t) => !!e && (t ?? g.locales).includes(e);
var ie = (e, t = {}) => {
  const { defaultLocale: n, mode: r, locales: s, domains: i } = Y(t);
  if (!e || !Ne(e, s)) return {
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
S();
var Un = (e, t, n) => {
  if (!n || true) return {
    path: e,
    isRewritten: false
  };
  for (const r of n.rules) {
    const { canonical: s, localized: i } = r;
    const a = kn(e, s);
    if (a) {
      const l = i[t ?? g.defaultLocale];
      if (l) return {
        path: xn(l, a),
        isRewritten: true
      };
    }
  }
  return {
    path: e,
    isRewritten: false
  };
};
var ko = (e, t, n) => {
  if (true) return void 0;
  const r = Ae(n, "url");
  if (!r) return void 0;
  const { basePath: s, pathname: i } = Me(e);
  const a = Ue(i, void 0, r);
  const { path: l, isRewritten: d } = Un(a, t, r);
  if (d && l !== i) return xe(s, l);
};

// node_modules/@intlayer/core/dist/esm/localization/getLocalizedPath.mjs
var zd = 1e3;
var Hn = /* @__PURE__ */ new Map();
var fa = (e, t, n) => {
  const { defaultLocale: r, mode: s, locales: i, rewrite: a, domains: l, basePath: d } = Y(n);
  const u = Ae(a, "url");
  const p = new URL(e, "http://e.com");
  const { basePath: m, pathname: h } = Me(p.pathname, d);
  const A = new URL(Te(`${h}${p.search}${p.hash}`, i), "http://e.com");
  const D = Un(Ue(A.pathname, void 0, u), t, u).path;
  if (false) return `${xe(m, D)}${A.search}${A.hash}`;
  if (false) {
    const b = new URLSearchParams(A.search);
    b.set("locale", t.toString());
    const E = b.toString();
    return `${xe(m, D)}${E ? `?${E}` : ""}${A.hash}`;
  }
  const { prefix: N } = ie(t, {
    defaultLocale: r,
    mode: s,
    locales: i,
    domains: l
  });
  let I = `/${N}${D}`.replace(/\/+/g, "/");
  if (I.length > 1 && I.endsWith("/")) I = I.slice(0, -1);
  return `${xe(m, I)}${A.search}${A.hash}`;
};
var Ht = (e, t = g?.defaultLocale, n = {}) => {
  for (const i in n) if (i !== "currentDomain" && n[i] !== void 0) return fa(e, t, n);
  const r = `${t} ${e}`;
  let s = Hn.get(r);
  if (s === void 0) {
    if (Hn.size >= zd) Hn.clear();
    s = fa(e, t, n);
    Hn.set(r, s);
  }
  return s;
};

// node_modules/@intlayer/core/dist/esm/localization/getLocalizedUrl.mjs
var He = (e, t = g?.defaultLocale, n = {}) => {
  const { domains: r, currentDomain: s, basePath: i } = Y(n);
  const a = J(e);
  const l = a ? new URL(e) : new URL(e, "http://e.com");
  const d = false ? ke(s ?? (a ? l.hostname : void 0) ?? (typeof window !== "undefined" ? window?.location?.hostname : void 0) ?? "") || null : null;
  const u = false ? r?.[t] : void 0;
  const p = u ? ke(u) : null;
  const m = p !== null && (d === null || p !== d) && u ? xo(u) : null;
  const h = m ? m : a ? `${l.protocol}//${l.host}` : "";
  const A = Ht(`${l.pathname}${l.search}${l.hash}`, t, n);
  if (false) return `${h}${xe(Mo(i), A)}`;
  return `${h}${A}`;
};

// node_modules/@intlayer/core/dist/esm/localization/getMultilingualUrls.mjs
var Ft = (e, t = {}) => {
  const n = Y(t);
  return Object.fromEntries((n.locales ?? []).map((r) => [r, He(e, r, n)]));
};

// node_modules/@intlayer/core/dist/esm/localization/generateSitemap.mjs
var pa = (e, t, n) => t && (e !== "no-prefix" || qd(n));
var qd = (e) => Object.values(e ?? {}).some((t) => typeof t === "string" && t.length > 0);
var Uo = (e, t, n) => {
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
var Fn = (e, t) => {
  const { siteUrl: n, changefreq: r, priority: s, lastmod: i, xhtmlLinks: a = true, entryPerLocale: l = false, ...d } = t;
  const u = Y(d);
  const p = `${n}${e}`;
  const m = {
    changefreq: r,
    priority: s,
    lastmod: i
  };
  const h = /\.[a-z0-9]+$/i.test(e);
  if (!(pa(u.mode, a, u.domains) && !h)) return Uo(p, m, []);
  const A = Ft(e, d);
  const D = (I) => J(I) ? I : `${n}${I}`;
  const N = [...Object.entries(A).map(([I, b]) => `    <xhtml:link rel="alternate" hreflang="${I}" href="${D(b)}"/>`), `    <xhtml:link rel="alternate" hreflang="x-default" href="${p}"/>`];
  if (!l) return Uo(p, m, N);
  return Object.values(A).map(D).filter((I) => I.startsWith(n)).filter((I, b, E) => E.indexOf(I) === b).map((I) => Uo(I, m, N)).join("\n");
};
var Ho = (e, t) => {
  const { siteUrl: n, xhtmlLinks: r = true, entryPerLocale: s = false, ...i } = t;
  const a = Y(i);
  const l = pa(a.mode, r, a.domains);
  const d = e.map((u) => Fn(u.path, {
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
S();
Ce();
Xe();

// node_modules/@intlayer/core/dist/esm/localization/localeDetector.mjs
o();

// node_modules/@intlayer/core/dist/esm/localization/localeResolver.mjs
o();
S();
var Fe = (e, t = g?.locales, n = g?.defaultLocale) => {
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
var Xd = /^\s*([^\s\-;]+)(?:-([^\s;]+))?\s*(?:;(.*))?$/;
var Qd = 1;
var Zd = 512;
var Jd = 128;
var Ea = (e, t, n) => {
  if (e.size >= Zd) e.delete(e.keys().next().value);
  e.set(t, n);
  return n;
};
var _a = (e, t) => {
  const n = Xd.exec(e);
  if (!n) return null;
  const r = n[1];
  const s = n[2];
  const i = n[3];
  const a = s ? `${r}-${s}` : r;
  let l = Qd;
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
var ma = /* @__PURE__ */ new Map();
var eu = (e) => {
  const t = ma.get(e);
  if (t !== void 0) return t;
  return Ea(ma, e, _a(e, 0));
};
var tu = (e) => {
  const t = e.split(",");
  const n = [];
  for (let r = 0; r < t.length; r++) {
    const s = t[r]?.trim();
    if (s) {
      const i = _a(s, r);
      if (i) n.push(i);
    }
  }
  return n;
};
var nu = (e, t, n) => {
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
var ru = (e, t, n) => {
  let r = {
    headerIndex: -1,
    qualityScore: 0,
    specificityScore: 0,
    providedIndex: n
  };
  const s = eu(e);
  if (!s) return r;
  for (const i of t) {
    const a = nu(s, i, n);
    if (a) {
      if ((r.specificityScore - a.specificityScore || r.qualityScore - a.qualityScore || r.headerIndex - a.headerIndex) < 0) r = a;
    }
  }
  return r;
};
var ou = (e, t) => {
  return t.qualityScore - e.qualityScore || t.specificityScore - e.specificityScore || e.headerIndex - t.headerIndex || e.providedIndex - t.providedIndex || 0;
};
var Fo = (e, t) => {
  const n = tu(e === void 0 ? "*" : e || "");
  if (!t) return n.filter((r) => r.qualityScore > 0).sort((r, s) => s.qualityScore - r.qualityScore).map((r) => r.fullLocale);
  return t.map((r, s) => ru(r, n, s)).filter((r) => r.qualityScore > 0).sort(ou).map((r) => t[r.providedIndex]);
};
var ga = /* @__PURE__ */ new Map();
var su = (e, t) => {
  if (!e || !t || e[0] === t || !e.includes(t)) return e;
  return [t, ...e.filter((n) => n !== t)];
};
var ot = (e, t, n) => {
  const r = e["accept-language"];
  const s = (r?.length ?? 0) <= Jd ? `${r === void 0 ? "\0" : `=${r}`}${t?.join(",") ?? "\0"}${n ?? "\0"}` : void 0;
  if (s !== void 0) {
    const l = ga.get(s);
    if (l !== void 0) return l;
  }
  const i = Fo(r, su(t, n));
  const a = Fe(i, t, n);
  if (s !== void 0) Ea(ga, s, a);
  return a;
};

// node_modules/@intlayer/core/dist/esm/localization/getBrowserLocale.mjs
var BO = (function(e) {
  e["Querystring"] = "querystring";
  e["Storage"] = "storage";
  e["Navigator"] = "navigator";
  e["HtmlTag"] = "htmlTag";
  return e;
})({});
var iu = () => {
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
var au = (e, t) => {
  const n = {};
  const r = () => {
    if (typeof window === "undefined" || !window.location) return;
    const d = window.location.search || "";
    const u = new URLSearchParams(d).get(t.lookupQuerystring ?? "");
    if (u) n["querystring"] = u;
  };
  const s = () => {
    if (typeof window === "undefined") return;
    const d = le({
      getCookie: (u) => {
        try {
          const p = document.cookie.split(";");
          const m = `${u}=`;
          const h = p.find((A) => A.trim().startsWith(m));
          if (h) return h.split("=")[1]?.trim();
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
    const u = ot({ "accept-language": d.join(",") }, g.locales, g.defaultLocale);
    if (u) n["navigator"] = u;
  };
  const a = () => {
    const d = t.htmlTag;
    if (d && typeof d.getAttribute === "function") {
      const u = d.getAttribute("lang");
      if (u) {
        const p = ot({ "accept-language": u }, g.locales, g.defaultLocale);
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
var cu = (e, t) => {
  for (const n of t) {
    const r = e[n];
    if (r && g.locales.includes(r)) return r;
  }
  return g?.defaultLocale ?? ce;
};
var Bo = (e = {}) => {
  const t = {
    ...iu(),
    ...e
  };
  const n = au(t.order ?? [], t);
  return cu(n, t.order ?? []);
};

// node_modules/@intlayer/core/dist/esm/localization/getHTMLTextDir.mjs
o();
var lu = [
  "Arab",
  "Hebr",
  "Thaa",
  "Syrc",
  "Mand",
  "Adlm",
  "Rohg",
  "Nkoo"
];
var Yo = (e) => {
  if (!e) return "ltr";
  try {
    const t = new Intl.Locale(e);
    if ("getTextInfo" in t) return t.getTextInfo().direction;
    if ("textInfo" in t) return t.textInfo.direction;
    const n = t.maximize();
    return lu.includes(n.script ?? "") ? "rtl" : "ltr";
  } catch {
    return "ltr";
  }
};

// node_modules/@intlayer/core/dist/esm/localization/getLocale.mjs
o();
S();
Ce();
Xe();
var Bt = async (e = {}) => {
  const t = g?.defaultLocale ?? ce;
  const n = g?.locales ?? rt;
  const r = qe({
    getCookie: e.getCookie,
    getHeader: e.getHeader
  });
  if (r) return r;
  const s = e.getHeader?.("accept-language");
  if (!s) return t;
  const i = Fo(s, n);
  const a = Fe(i, n, t);
  if (a) return a;
  return t;
};

// node_modules/@intlayer/core/dist/esm/localization/getLocaleFromPath.mjs
o();
Oe();
var st = (e = "/", t) => {
  const { defaultLocale: n, locales: r, mode: s, basePath: i } = Y(t);
  if (!n || !r) return n;
  const a = J(e);
  const l = e?.endsWith("/") && e.length > 1 ? e.slice(0, -1) : e;
  const d = a ? new URL(l) : new URL(l, "http://e.com");
  if (false) {
    const p = d.searchParams.get("locale");
    if (Ne(p, r)) return p;
    return n;
  }
  if (s === "no-prefix") return n;
  const u = we(d.pathname, i).split("/")[1];
  if (Ne(u, r)) return u;
  if (s === "prefix-no-default") return n;
};

// node_modules/@intlayer/core/dist/esm/localization/getLocaleFromRequest.mjs
o();
S();
Bn();
var du = true;
var uu = true;
var fu = false;
var ha = (e) => {
  if (!du && T?.mode === "no-prefix") return void 0;
  if (!uu && T?.mode === "search-params") {
    const t = new URL(e.toString(), "http://localhost").searchParams.get("locale");
    return Ne(t) ? t : void 0;
  }
  if (!fu) return st(e.toString());
};
var $o = async ({ url: e, headers: t }) => {
  const n = ha(e);
  if (n) return n;
  return Bt({
    getHeader: (r) => t.get(r),
    getCookie: (r) => it(r, t.get("cookie") ?? void 0)
  });
};

// node_modules/@intlayer/core/dist/esm/localization/getLocaleLang.mjs
o();
var Go = (e) => e?.split("-")[0] ?? "";

// node_modules/@intlayer/core/dist/esm/localization/getLocaleName.mjs
o();
ne();
var pu = (e, t) => e.charAt(0).toLocaleUpperCase(t) + e.slice(1);
var Ko = (e, t = e) => {
  const n = new Qe.DisplayNames(t, { type: "language" }).of(e);
  if (!n) return "Unknown locale";
  if (n === e) return n;
  return pu(n, t);
};

// node_modules/@intlayer/core/dist/esm/localization/localeMapper.mjs
o();
S();
Ce();
var Vo = (e, t = g.locales ?? [], n = g.defaultLocale ?? ce, r = T?.mode ?? "prefix-no-default") => (t ?? []).map((s) => e({
  locale: s,
  defaultLocale: n,
  locales: t,
  isDefault: s === n,
  urlPrefix: ie(s, {
    defaultLocale: n,
    mode: r,
    locales: t
  }).localePrefix ? `/${s}` : ""
}));
var Wo = (e, t = g.locales ?? [], n = g.defaultLocale ?? ce, r = T?.mode ?? "prefix-no-default") => t.flatMap((s) => e({
  locale: s,
  defaultLocale: n,
  locales: t,
  isDefault: s === n,
  urlPrefix: ie(s, {
    defaultLocale: n,
    mode: r,
    locales: t
  }).localePrefix ? `/${s}` : ""
}));
var jo = (e, t = g.locales ?? [], n = g.defaultLocale ?? ce, r = T?.mode ?? "prefix-no-default") => (t ?? []).reduce((s, i) => {
  s[i] = e({
    locale: i,
    defaultLocale: n,
    locales: t,
    isDefault: i === n,
    urlPrefix: ie(i, {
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
S();
Oe();
var mu = /\.(?:avif|css|csv|gif|ico|jpe?g|json|mp3|mp4|ogg|pdf|png|svg|txt|vtt|wav|webm|webmanifest|webp|woff2?|xml|zip)$/i;
var zo = (e) => {
  const t = e.search(/[?#]/);
  return mu.test(t === -1 ? e : e.slice(0, t));
};
var gu = (e, t) => {
  if (!/^https?:\/\//i.test(e)) return false;
  const { domains: n, currentDomain: r } = Y(t);
  const s = ke(e);
  const i = r ?? (typeof window !== "undefined" ? window?.location?.hostname : void 0);
  if (i && ke(i) === s) return true;
  return Object.values(n ?? {}).some((a) => typeof a === "string" && ke(a) === s);
};
var ya = (e, t, n) => {
  if (e === "" || e.startsWith("//")) return e;
  if (J(e)) {
    if (!gu(e, n)) return e;
  } else if (!e.startsWith("/")) return e;
  if (zo(e)) return e;
  return He(e, t, n);
};
var Eu = (e, t) => {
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
var _u = (e, t, n) => {
  const r = typeof e.pathname === "string" ? "pathname" : typeof e.path === "string" ? "path" : void 0;
  if (!r) return e;
  const s = e[r];
  const i = ya(s, t, n);
  if (i === s) return e;
  const a = new URL(i, "http://e.com");
  const l = J(i) ? a.origin : "";
  return {
    ...e,
    [r]: `${l}${a.pathname}`,
    ...a.search ? Eu(e, a.searchParams) : void 0
  };
};
var Ie = (e, t = g?.defaultLocale, n = {}) => {
  if (typeof e === "string") return ya(e, t, n);
  if (typeof e === "object" && e !== null) return _u(e, t, n);
  return e;
};

// node_modules/@intlayer/core/dist/esm/localization/localize.mjs
o();
S();

// node_modules/@intlayer/core/dist/esm/localization/localizeDestination.mjs
o();
S();
var Xo = ["to", "href"];
var Be = (e) => {
  if (typeof e !== "object" || e === null) return false;
  const t = Object.getPrototypeOf(e);
  return t === Object.prototype || t === null;
};
var qo = (e, t) => {
  if (!t) return { ...e };
  const { locale: n, ...r } = e;
  return r;
};
var Yt = ({ keys: e = Xo, routing: t = {}, routePattern: n } = {}) => {
  const r = (a, l) => {
    const d = a;
    if (!n || typeof d.pathname !== "string" || n.toPattern(d.pathname) !== d.pathname) return Ie(a, l, t);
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
    for (const h of e) {
      const A = a[h];
      if (A === void 0 || A === null) continue;
      m = true;
      const D = typeof A === "string" ? n?.toPattern(A) : void 0;
      if (D !== void 0 && n) {
        const { localeKey: I } = n;
        const b = n.setLocaleParam(a[I], u);
        if (D !== A || b !== a[I]) {
          p ??= qo(a, d);
          p[h] = D;
          p[I] = b;
        }
        continue;
      }
      if (typeof A !== "string" && !Be(A)) continue;
      const N = r(A, u);
      if (N !== A) {
        p ??= qo(a, d);
        p[h] = N;
      }
    }
    if (!m && (typeof a.pathname === "string" || typeof a.path === "string")) return r(a, l);
    return p ?? (d ? qo(a, true) : a);
  };
  const i = (a, l) => {
    const d = l ?? g?.defaultLocale;
    if (typeof a === "string") return n?.toPattern(a) ?? Ie(a, d, t);
    return Be(a) ? s(a, d) : a;
  };
  return Object.assign(i, { keys: e });
};
var Ta = Yt();

// node_modules/@intlayer/core/dist/esm/localization/localizeNavigation.mjs
o();
pe();

// node_modules/@intlayer/core/dist/esm/localization/nativeTarget.mjs
o();
var Aa = /* @__PURE__ */ new WeakMap();
var Qo = (e) => typeof e === "object" && e !== null || typeof e === "function";
var Yn = (e, t) => {
  if (Qo(e) && e !== t) Aa.set(e, t);
  return e;
};
var Zo = (e) => Qo(e) ? Aa.get(e) ?? e : e;

// node_modules/@intlayer/core/dist/esm/localization/localizeNavigation.mjs
var Jo = () => te();
var Na = (e, t) => {
  const n = Reflect.getOwnPropertyDescriptor(e, t);
  return Boolean(n && !n.configurable && n.writable === false);
};
var Ia = () => {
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
var hu = (e) => e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
var La = (e) => {
  const t = /[$:]([A-Za-z_]\w*)|\[{1,2}(?:\.{3})?([A-Za-z_]\w*)/.exec(e);
  return t?.[1] ?? t?.[2];
};
var yu = (e) => {
  const t = hu(e);
  return new RegExp(`(^|/)(\\{-?\\$${t}\\}|\\$${t}|:${t}\\??|\\[\\[?${t}\\]\\]?)(?=/|$|[?#])`);
};
var es = ({ prefix: e, localeParam: t, routing: n = {} } = {}) => {
  const r = t ?? (e ? La(e) : void 0) ?? "locale";
  const s = yu(r);
  const { mode: i, locales: a } = Y(n);
  const l = i === "search-params";
  const d = i === "prefix-all" || i === "prefix-no-default";
  const u = l ? "locale" : r;
  const p = /* @__PURE__ */ new Map();
  const m = new Set(a);
  const h = (N) => {
    const I = N.slice(1).search(/[/?#]/);
    const b = I === -1 ? N.slice(1) : N.slice(1, I + 1);
    if (!m.has(b)) return N;
    const E = N.slice(b.length + 1);
    return E.startsWith("/") ? E : `/${E}`;
  };
  const A = (N) => {
    if (s.test(N)) return N;
    if (!e || !N.startsWith("/") || N.startsWith("//") || zo(N)) return;
    if (!d) return N;
    const I = h(N);
    return `/${e}${I.length === 1 || I[1] === "?" || I[1] === "#" ? I.slice(1) : I}`;
  };
  const D = (N, I) => {
    if (!l && !d) return N;
    if (!p.has(I)) p.set(I, l ? I : ie(I, n).localePrefix);
    const b = p.get(I);
    if (typeof N === "function" || N === true) return (E) => ({
      ...N === true ? E : N(E),
      [u]: b
    });
    if (Be(N)) return u in N ? N : {
      ...N,
      [u]: b
    };
    return { [u]: b };
  };
  return {
    toPattern: A,
    localeKey: l ? "search" : "params",
    setLocaleParam: D
  };
};

// node_modules/@intlayer/core/dist/esm/localization/localize.mjs
var Tu = (e) => {
  if (typeof e === "function") return true;
  if (typeof e !== "object" || e === null) return false;
  if (Object.prototype.toString.call(e) !== "[object Object]") return false;
  if (typeof e.then === "function") return false;
  return !("$$typeof" in e || "__v_isVNode" in e || "__v_isRef" in e);
};
var Au = [
  "locales",
  "defaultLocale",
  "mode",
  "rewrite",
  "domains",
  "currentDomain"
];
var Nu = (e = {}) => {
  const { keys: t = Xo, localeParam: n, locale: r, prefix: s, map: i, ...a } = typeof e === "function" ? { map: e } : e;
  const l = Object.fromEntries(Au.filter((d) => a[d] !== void 0).map((d) => [d, a[d]]));
  return {
    locale: r,
    map: i,
    routing: l,
    localizeDestination: Yt({
      keys: t,
      routing: l,
      routePattern: es({
        prefix: s,
        localeParam: n,
        routing: l
      })
    })
  };
};
var Ra = (e = {}) => {
  const t = e.getLocale ?? Jo;
  const n = (r, s) => {
    const i = Zo(r);
    const a = Nu(s);
    const l = Ia();
    const d = /* @__PURE__ */ new WeakMap();
    const u = (E) => a.locale ?? E() ?? g?.defaultLocale;
    const p = (E, v) => {
      const { map: _e } = a;
      if (_e) {
        const U = Be(E) && E.locale || u(v);
        return _e(E, {
          locale: U,
          localizeHref: (X) => Ie(X, U, a.routing)
        });
      }
      const { localizeDestination: j } = a;
      if (typeof E === "string") return j(E, u(v));
      if (Array.isArray(E)) {
        const [U, ...X] = E;
        if (typeof U !== "string") return E;
        const Zt = j(U, u(v));
        return Zt === U ? E : [Zt, ...X];
      }
      if (!Be(E)) return E;
      return e.viewObject ? e.viewObject(E, j.keys, (U) => j(U, u(v))) : j(E, u(v));
    };
    const m = (E, v) => {
      if (E[0] !== void 0 && E[0] !== null) E[0] = p(E[0], v);
      return E;
    };
    const h = (E) => typeof E === "object" && E !== null && d.get(E) || E;
    const A = (E, v) => Tu(E) ? l(E, v, () => D(E, v)) : E;
    const D = (E, v) => {
      if (typeof E === "function") return new Proxy(E, { apply: (j, U, X) => A(Reflect.apply(j, h(U), m(X, v)), v) });
      const _e = new Proxy(E, { get: (j, U) => {
        const X = Reflect.get(j, U);
        return typeof X === "function" && !Na(j, U) ? A(X, v) : X;
      } });
      d.set(_e, E);
      return _e;
    };
    const N = (E) => new Proxy(E, { apply: (v, _e, j) => {
      const U = (a.locale === void 0 ? e.useLocaleGetter?.() : void 0) ?? t;
      return A(Reflect.apply(v, h(_e), m(j, U)), U);
    } });
    const I = {
      wrapFunction: N,
      localize: (E) => n(E, s),
      localizeValue: p
    };
    const b = (E) => Yn(E, i);
    if (typeof i === "object" && i !== null) return b(e.wrapComponent?.(i, I) ?? A(i, t));
    if (typeof i === "function") return b(e.wrapComponent?.(i, I) ?? N(i));
    return p(i, t);
  };
  return n;
};
var ts = Ra();

// node_modules/@intlayer/core/dist/esm/localization/proxyMode.mjs
o();
Ot();
nt();

// node_modules/@intlayer/core/dist/esm/localization/resolveBrowserLocale.mjs
o();
Xe();

// node_modules/@intlayer/core/dist/esm/localization/validatePrefix.mjs
o();
var Lu = true;
var Ru = true;
var ns = (e, t) => {
  const { defaultLocale: n, mode: r, locales: s } = Y(t);
  if (!Lu && r === "no-prefix" || !Ru && r === "search-params") return {
    isValid: true,
    localePrefix: void 0
  };
  const { localePrefix: i } = ie(e || n, {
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
os();
var vu = (e) => {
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
var Ye = (e) => {
  try {
    const t = vu(e);
    if (t === void 0) return {};
    return rs(t) ?? {};
  } catch {
    return {};
  }
};

// node_modules/@intlayer/core/dist/esm/transpiler/markdown/validateMarkdown.mjs
o();

// node_modules/@intlayer/core/dist/esm/transpiler/html/validateHTML.mjs
o();
var ss = /* @__PURE__ */ new Set([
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
var Du = /<(\/)?([a-zA-Z][a-zA-Z0-9.-]*)\s*((?:[^\n]|\n(?!\n))*?)(\/?)>/g;
var $t = (e) => {
  const t = [];
  const n = [];
  for (const r of e.matchAll(Du)) {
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
      const p = ss.has(i.toLowerCase());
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
var bu = (e) => {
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
var Pu = (e) => {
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
var $n = (e) => {
  const t = Pu(e);
  const n = $t(bu(e)).issues;
  const r = [...t, ...n];
  return {
    valid: r.filter((s) => s.type === "error").length === 0,
    issues: r
  };
};

// node_modules/@intlayer/core/dist/esm/transpiler/markdown/markdown.mjs
o();
L();
Cn();

// node_modules/@intlayer/core/dist/esm/transpiler/html/getHTMLCustomComponents.mjs
o();
var Mu = (e) => {
  const t = {};
  if (!e?.trim()) return t;
  [...e.matchAll(/([a-zA-Z0-9-:_@]+)(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^>\s]+))?/g)].forEach(([, n = ""]) => {
    t[n] = "string";
  });
  return t;
};
var me = (e) => {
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
    const p = Mu(a);
    const m = n[i];
    Object.assign(m, p);
    if (!u) m.children = "string";
  });
  return n;
};

// node_modules/@intlayer/core/dist/esm/transpiler/markdown/markdown.mjs
var wu = async (e) => {
  if (typeof e === "string" || typeof e === "object") return e;
  if (typeof e === "function") return e();
  if (typeof e.then === "function") return await e;
};
var Gn = (e, t) => {
  const n = async () => {
    const s = await wu(e);
    const i = Pt(s, {
      dictionaryKey: "",
      keyPath: []
    });
    if (typeof i === "string") {
      if (true) {
        const { issues: a } = $n(i);
        for (const l of a) if (l.type === "error") console.error(`[intlayer/markdown] ${l.message}`);
        else console.warn(`[intlayer/markdown] ${l.message}`);
      }
      return Ye(i);
    }
  };
  const r = () => {
    if (t) return t;
    if (typeof e === "string") return me(e);
    let s;
    if (typeof e === "function") s = e();
    else if (typeof e.then === "function") s = async () => me(await e);
    if (typeof s === "string") return me(s);
    try {
      return me(JSON.stringify(e));
    } catch (i) {
      return [];
    }
  };
  return w(P, e, {
    metadata: n,
    tags: r()
  });
};

// node_modules/@intlayer/core/dist/esm/markdown/compiler.mjs
o();

// node_modules/@intlayer/core/dist/esm/markdown/constants.mjs
o();
if (false) Object.keys(Ba).forEach((e) => {
  Ba[e] = e;
});
var Kn = {
  BLOCK: 1,
  INLINE: 2,
  BOTH: 3
};
var is = Kn.BLOCK;
var as = Kn.INLINE;
var Oa = Kn.BOTH;
var va = [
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
var Vn = "(?:\\d+\\.)";
var Wn = "(?:[*+-])";
var Gt = (e) => `(?=[\\s\\S]+?\\1${e ? "\\1" : ""})`;
var xu = (e) => {
  const t = `(?=[\\s\\S]*?${e})`;
  const n = "(?=(\\[.*?\\][([].*?[)\\]]))\\3";
  const r = "<[^>\\n\\r\\u2028\\u2029]*>";
  return `((?:(?:${n}|${r}${`[^<\\n\\r\\u2028\\u2029]*${r}`}|${r}|\`[^\`\\n\\r\\u2028\\u2029]*\`|\\\\[^\\s])${t}|[\\s\\S])+?)`;
};
var jn = (e, t, n) => new RegExp(`^${e}${t}${xu(n)}${n}`);
var Da = jn("([*_])\\1", Gt(1), "\\1\\1(?!\\1)");
var ba = jn("([*_])", Gt(0), "\\1(?!\\1)");
var Pa = jn("(==)", Gt(0), "\\1");
var Ma = jn("(~~)", Gt(0), "\\1");
var cs = (e) => {
  return `( *)(${e === 1 ? Vn : Wn}) +`;
};
var ls = cs(1);
var ds = cs(2);
var us = (e) => {
  return new RegExp(`^${e === 1 ? ls : ds}`);
};
var wa = us(1);
var xa = us(2);
var fs = (e) => {
  return new RegExp(`^${e === 1 ? ls : ds}[^\\n]*(?:\\n(?!\\1${e === 1 ? Vn : Wn} )[^\\n]*)*(\\n|$)`, "gm");
};
var ka = fs(1);
var Ua = fs(2);
var ps = (e) => {
  const t = e === 1 ? Vn : Wn;
  return new RegExp(`^( *)(${t}) (?=[\\s\\S])(?:[^\\n]*(?:\\n|$))+?(?:\\n+(?! )(?!\\1${t} (?!${t} ))\\n*|\\s*$)`);
};
var Ha = ps(1);
var Fa = ps(2);

// node_modules/@intlayer/core/dist/esm/markdown/elementScanner.mjs
o();

// node_modules/@intlayer/core/dist/esm/markdown/parser.mjs
o();

// node_modules/@intlayer/core/dist/esm/markdown/utils.mjs
o();

// node_modules/@intlayer/core/dist/esm/markdown/renderer.mjs
o();

// node_modules/@intlayer/core/dist/esm/markdown/compiler.mjs
var up = "(?:\\[[^\\[\\]]*(?:\\[[^\\[\\]]*\\][^\\[\\]]*)*\\]|[^\\[\\]])*";
var Ga = (e) => `>?(?:\\s+['"]${e}['"])?\\s*\\)`;
var Ya = `(?=${Ga("[\\s\\S]*?")})`;
var $a = "(?:\\([^)]*\\)|[^\\s\\\\(]|\\\\.)";
var fp = `${$a}*?${Ya}|${$a}*\\((?:[^\\s\\\\)]|\\\\(?!\\)).)*?${Ya}`;
var Qb = new RegExp(`^\\[(${up})\\]\\(\\s*<?(${fp})${Ga("([\\s\\S]*?)")}`);

// node_modules/@intlayer/core/dist/esm/transpiler/index.mjs
o();
Fr();

// node_modules/@intlayer/core/dist/esm/transpiler/condition/condition.mjs
o();
L();
var ms = (e) => w(G, e);

// node_modules/@intlayer/core/dist/esm/transpiler/enumeration/enumeration.mjs
o();
L();
var gs = (e) => w($, e);

// node_modules/@intlayer/core/dist/esm/transpiler/gender/gender.mjs
o();
L();
var Es = (e) => w(V, e);

// node_modules/@intlayer/core/dist/esm/transpiler/html/html.mjs
o();
L();
var _s = (e, t) => {
  const n = () => {
    if (t) return t;
    if (typeof e === "string") {
      const { issues: s } = $t(e);
      for (const i of s) if (i.type === "error") console.error(`[intlayer/html] ${i.message}`);
      else console.warn(`[intlayer/html] ${i.message}`);
      return me(e);
    }
    let r;
    if (typeof e === "function") r = e();
    else if (typeof e.then === "function") r = async () => me(await e);
    if (typeof r === "string") return me(r);
    try {
      return me(JSON.stringify(e));
    } catch (s) {
      return [];
    }
  };
  return w(M, e, { tags: n() });
};

// node_modules/@intlayer/core/dist/esm/transpiler/html/htmlTags.mjs
o();

// node_modules/@intlayer/core/dist/esm/transpiler/insertion/getInsertionValues.mjs
o();
var at = (e) => {
  const t = [...e.matchAll(/{{\s*(.*?)\s*}}/g)];
  if (t.length === 0) return [];
  return [...new Set(t.map(([, n = ""]) => n.trim()))].filter(Boolean);
};

// node_modules/@intlayer/core/dist/esm/transpiler/insertion/insertion.mjs
o();
L();
var hs = (e) => {
  const t = () => {
    if (typeof e === "string") return at(e);
    let n;
    if (typeof e === "function") n = e();
    else if (typeof e.then === "function") n = async () => at(await e);
    if (typeof n === "string") return at(n);
    try {
      return at(JSON.stringify(e));
    } catch (r) {
      return [];
    }
  };
  return w(K, e, { fields: t() });
};

// node_modules/@intlayer/core/dist/esm/transpiler/nesting/nesting.mjs
o();
L();
var ys = (e, t) => w(Z, e, { path: t });

// node_modules/@intlayer/core/dist/esm/transpiler/select/select.mjs
o();
L();
var Ts = (e, t) => w(B, e, { variable: t });

// node_modules/@intlayer/core/dist/esm/transpiler/index.mjs
zn();

// node_modules/intlayer/dist/esm/index.mjs
ct();

// node_modules/@intlayer/types/dist/esm/allLocales.mjs
o();

// node_modules/@intlayer/types/dist/esm/locales.mjs
var Vt = {};
_t(Vt, {
  AFRIKAANS: () => yp,
  AFRIKAANS_SOUTH_AFRICA: () => Tp,
  ALBANIAN: () => Ap,
  ALBANIAN_ALBANIA: () => Np,
  AMHARIC: () => Ip,
  AMHARIC_ETHIOPIA: () => Lp,
  ARABIC: () => Rp,
  ARABIC_ALGERIA: () => Sp,
  ARABIC_BAHRAIN: () => Cp,
  ARABIC_CHAD: () => Op,
  ARABIC_COMOROS: () => vp,
  ARABIC_DJIBOUTI: () => Dp,
  ARABIC_EGYPT: () => bp,
  ARABIC_IRAQ: () => Pp,
  ARABIC_JORDAN: () => Mp,
  ARABIC_KUWAIT: () => wp,
  ARABIC_LEBANON: () => xp,
  ARABIC_LIBYA: () => kp,
  ARABIC_MAURITANIA: () => Up,
  ARABIC_MOROCCO: () => Hp,
  ARABIC_OMAN: () => Fp,
  ARABIC_PALESTINE: () => Bp,
  ARABIC_QATAR: () => Yp,
  ARABIC_SAUDI_ARABIA: () => $p,
  ARABIC_SOMALIA: () => Gp,
  ARABIC_SUDAN: () => Kp,
  ARABIC_SYRIA: () => Vp,
  ARABIC_TUNISIA: () => Wp,
  ARABIC_UNITED_ARAB_EMIRATES: () => jp,
  ARABIC_WORLD: () => zp,
  ARABIC_YEMEN: () => qp,
  ARMENIAN: () => Xp,
  ARMENIAN_ARMENIA: () => Qp,
  ASSAMESE: () => Zp,
  ASSAMESE_INDIA: () => Jp,
  AZERI_LATIN: () => em,
  AZERI_LATIN_AZERBAIJAN: () => tm,
  BASQUE: () => nm,
  BASQUE_SPAIN: () => rm,
  BELARUSIAN: () => om,
  BELARUSIAN_BELARUS: () => sm,
  BENGALI: () => im,
  BENGALI_BANGLADESH: () => am,
  BENGALI_INDIA: () => cm,
  BENGALI_MYANMAR: () => lm,
  BOSNIAN: () => dm,
  BOSNIAN_BOSNIA_AND_HERZEGOVINA: () => um,
  BRETON: () => fm,
  BRETON_FRANCE: () => pm,
  BULGARIAN: () => mm,
  BULGARIAN_BULGARIA: () => gm,
  BURMESE: () => Em,
  BURMESE_MYANMAR: () => _m,
  CANTONESE: () => hm,
  CANTONESE_HONG_KONG: () => ym,
  CATALAN: () => Tm,
  CATALAN_SPAIN: () => Am,
  CENTRAL_KURDISH: () => Nm,
  CENTRAL_KURDISH_IRAQ: () => Im,
  CHEROKEE: () => Lm,
  CHEROKEE_UNITED_STATES: () => Rm,
  CHINESE: () => Sm,
  CHINESE_HONG_KONG: () => Cm,
  CHINESE_MACAU: () => Om,
  CHINESE_SIMPLIFIED: () => vm,
  CHINESE_SIMPLIFIED_CHINA: () => Dm,
  CHINESE_SINGAPORE: () => bm,
  CHINESE_TAIWAN: () => Pm,
  CHINESE_TRADITIONAL: () => Mm,
  CHINESE_TRADITIONAL_HONG_KONG: () => wm,
  CHINESE_TRADITIONAL_TAIWAN: () => xm,
  CROATIAN: () => km,
  CROATIAN_BOSNIA_AND_HERZEGOVINA: () => Um,
  CROATIAN_CROATIA: () => Hm,
  CZECH: () => Fm,
  CZECH_CZECH_REPUBLIC: () => Bm,
  DANISH: () => Ym,
  DANISH_DENMARK: () => $m,
  DIVEHI: () => Gm,
  DIVEHI_MALDIVES: () => Km,
  DUTCH: () => Vm,
  DUTCH_BELGIUM: () => Wm,
  DUTCH_NETHERLANDS: () => jm,
  ENGLISH: () => zm,
  ENGLISH_AUSTRALIA: () => qm,
  ENGLISH_BELIZE: () => Xm,
  ENGLISH_BOTSWANA: () => Qm,
  ENGLISH_CANADA: () => Zm,
  ENGLISH_CARIBBEAN: () => Jm,
  ENGLISH_GHANA: () => eg,
  ENGLISH_HONG_KONG: () => tg,
  ENGLISH_INDIA: () => ng,
  ENGLISH_IRELAND: () => rg,
  ENGLISH_JAMAICA: () => og,
  ENGLISH_KENYA: () => sg,
  ENGLISH_MALAYSIA: () => ig,
  ENGLISH_NEW_ZEALAND: () => ag,
  ENGLISH_NIGERIA: () => cg,
  ENGLISH_PAKISTAN: () => lg,
  ENGLISH_PHILIPPINES: () => dg,
  ENGLISH_SINGAPORE: () => ug,
  ENGLISH_SOUTH_AFRICA: () => fg,
  ENGLISH_TANZANIA: () => pg,
  ENGLISH_TRINIDAD_AND_TOBAGO: () => mg,
  ENGLISH_UGANDA: () => gg,
  ENGLISH_UNITED_KINGDOM: () => Eg,
  ENGLISH_UNITED_STATES: () => _g,
  ENGLISH_ZIMBABWE: () => hg,
  ESPERANTO: () => yg,
  ESTONIAN: () => Tg,
  ESTONIAN_ESTONIA: () => Ag,
  FAROESE: () => Ng,
  FAROESE_FAROE_ISLANDS: () => Ig,
  FARSI: () => Lg,
  FARSI_IRAN: () => Rg,
  FILIPINO: () => Sg,
  FILIPINO_PHILIPPINES: () => Cg,
  FINNISH: () => Og,
  FINNISH_FINLAND: () => vg,
  FRENCH: () => Dg,
  FRENCH_ALGERIA: () => bg,
  FRENCH_BELGIUM: () => Pg,
  FRENCH_CAMEROON: () => Mg,
  FRENCH_CANADA: () => wg,
  FRENCH_COTE_D_IVOIRE: () => xg,
  FRENCH_DEMOCRATIC_REPUBLIC_OF_THE_CONGO: () => kg,
  FRENCH_FRANCE: () => Ug,
  FRENCH_HAITI: () => Hg,
  FRENCH_LUXEMBOURG: () => Fg,
  FRENCH_MOROCCO: () => Bg,
  FRENCH_PRINCIPALITY_OF_MONACO: () => Yg,
  FRENCH_SENEGAL: () => $g,
  FRENCH_SWITZERLAND: () => Gg,
  FRENCH_TUNISIA: () => Kg,
  FYRO_MACEDONIAN: () => Vg,
  FYRO_MACEDONIAN_MACEDONIA: () => Wg,
  GALICIAN: () => jg,
  GALICIAN_SPAIN: () => zg,
  GEORGIAN: () => qg,
  GEORGIAN_GEORGIA: () => Xg,
  GERMAN: () => Qg,
  GERMAN_AUSTRIA: () => Zg,
  GERMAN_GERMANY: () => Jg,
  GERMAN_LIECHTENSTEIN: () => eE,
  GERMAN_LUXEMBOURG: () => tE,
  GERMAN_SWITZERLAND: () => nE,
  GREEK: () => rE,
  GREEK_GREECE: () => oE,
  GUJARATI: () => sE,
  GUJARATI_INDIA: () => iE,
  HAITIAN_CREOLE: () => aE,
  HAITIAN_CREOLE_HAITI: () => cE,
  HAUSA: () => lE,
  HAUSA_NIGERIA: () => dE,
  HEBREW: () => uE,
  HEBREW_ISRAEL: () => fE,
  HINDI: () => pE,
  HINDI_INDIA: () => mE,
  HUNGARIAN: () => gE,
  HUNGARIAN_HUNGARY: () => EE,
  ICELANDIC: () => _E,
  ICELANDIC_ICELAND: () => hE,
  IGBO: () => yE,
  IGBO_NIGERIA: () => TE,
  INDONESIAN: () => AE,
  INDONESIAN_INDONESIA: () => NE,
  IRISH: () => IE,
  IRISH_IRELAND: () => LE,
  ITALIAN: () => RE,
  ITALIAN_ITALY: () => SE,
  ITALIAN_SWITZERLAND: () => CE,
  JAPANESE: () => OE,
  JAPANESE_JAPAN: () => vE,
  JAVANESE: () => DE,
  JAVANESE_INDONESIA: () => bE,
  KANNADA: () => PE,
  KANNADA_INDIA: () => ME,
  KAZAKH: () => wE,
  KAZAKH_KAZAKHSTAN: () => xE,
  KHMER: () => kE,
  KHMER_CAMBODIA: () => UE,
  KONKANI: () => HE,
  KONKANI_INDIA: () => FE,
  KOREAN: () => BE,
  KOREAN_KOREA: () => YE,
  KURDISH: () => $E,
  KURDISH_TURKEY: () => GE,
  KYRGYZ: () => KE,
  KYRGYZ_KYRGYZSTAN: () => VE,
  LAO: () => WE,
  LAO_LAOS: () => jE,
  LATVIAN: () => zE,
  LATVIAN_LATVIA: () => qE,
  LITHUANIAN: () => XE,
  LITHUANIAN_LITHUANIA: () => QE,
  LOWER_SORBIAN: () => ZE,
  LOWER_SORBIAN_GERMANY: () => JE,
  LUXEMBOURGISH: () => e_,
  LUXEMBOURGISH_LUXEMBOURG: () => t_,
  MALAGASY: () => n_,
  MALAGASY_MADAGASCAR: () => r_,
  MALAY: () => o_,
  MALAYALAM: () => a_,
  MALAYALAM_INDIA: () => c_,
  MALAY_BRUNEI_DARUSSALAM: () => s_,
  MALAY_MALAYSIA: () => i_,
  MALTESE: () => l_,
  MALTESE_MALTA: () => d_,
  MAORI: () => u_,
  MAORI_NEW_ZEALAND: () => f_,
  MARATHI: () => p_,
  MARATHI_INDIA: () => m_,
  MONGOLIAN: () => g_,
  MONGOLIAN_MONGOLIA: () => E_,
  NEPALI: () => __,
  NEPALI_NEPAL: () => h_,
  NORTHERN_SOTHO: () => y_,
  NORTHERN_SOTHO_SOUTH_AFRICA: () => T_,
  NORWEGIAN: () => A_,
  NORWEGIAN_BOKMAL: () => N_,
  NORWEGIAN_BOKMAL_NORWAY: () => I_,
  NORWEGIAN_NYNORSK: () => L_,
  NORWEGIAN_NYNORSK_NORWAY: () => R_,
  ODIA: () => S_,
  ODIA_INDIA: () => C_,
  PASHTO: () => O_,
  PASHTO_AFGHANISTAN: () => v_,
  POLISH: () => D_,
  POLISH_POLAND: () => b_,
  PORTUGUESE: () => P_,
  PORTUGUESE_ANGOLA: () => M_,
  PORTUGUESE_BRAZIL: () => w_,
  PORTUGUESE_CAPE_VERDE: () => x_,
  PORTUGUESE_GUINEA_BISSAU: () => k_,
  PORTUGUESE_MACAU: () => U_,
  PORTUGUESE_MOZAMBIQUE: () => H_,
  PORTUGUESE_PORTUGAL: () => F_,
  PORTUGUESE_SAO_TOME_AND_PRINCIPE: () => B_,
  PORTUGUESE_TIMOR_LESTE: () => Y_,
  PUNJABI: () => $_,
  PUNJABI_INDIA: () => G_,
  QUECHUA: () => K_,
  QUECHUA_BOLIVIA: () => V_,
  QUECHUA_ECUADOR: () => W_,
  QUECHUA_PERU: () => j_,
  ROMANIAN: () => z_,
  ROMANIAN_MOLDOVA: () => q_,
  ROMANIAN_ROMANIA: () => X_,
  ROMANSH: () => Q_,
  ROMANSH_SWITZERLAND: () => Z_,
  RUSSIAN: () => J_,
  RUSSIAN_MOLDOVA: () => eh,
  RUSSIAN_RUSSIA: () => th,
  SAMI_NORTHERN: () => nh,
  SAMI_NORTHERN_FINLAND: () => rh,
  SAMI_NORTHERN_NORWAY: () => oh,
  SAMI_NORTHERN_SWEDEN: () => sh,
  SANSKRIT: () => ih,
  SANSKRIT_INDIA: () => ah,
  SCOTTISH_GAELIC: () => ch,
  SCOTTISH_GAELIC_UNITED_KINGDOM: () => lh,
  SERBIAN_CYRILLIC: () => dh,
  SERBIAN_CYRILLIC_BOSNIA_AND_HERZEGOVINA: () => uh,
  SERBIAN_CYRILLIC_SERBIA: () => fh,
  SERBIAN_LATIN: () => ph,
  SERBIAN_LATIN_BOSNIA_AND_HERZEGOVINA: () => mh,
  SERBIAN_LATIN_MONTENEGRO: () => gh,
  SERBIAN_LATIN_SERBIA: () => Eh,
  SINDHI: () => _h,
  SINDHI_PAKISTAN: () => hh,
  SINHALA: () => yh,
  SINHALA_SRI_LANKA: () => Th,
  SLOVAK: () => Ah,
  SLOVAK_SLOVAKIA: () => Nh,
  SLOVENIAN: () => Ih,
  SLOVENIAN_SLOVENIA: () => Lh,
  SOMALI: () => Rh,
  SOMALI_SOMALIA: () => Sh,
  SPANISH: () => Ch,
  SPANISH_ARGENTINA: () => Oh,
  SPANISH_BOLIVIA: () => vh,
  SPANISH_CHILE: () => Dh,
  SPANISH_COLOMBIA: () => bh,
  SPANISH_COSTA_RICA: () => Ph,
  SPANISH_CUBA: () => Mh,
  SPANISH_DOMINICAN_REPUBLIC: () => wh,
  SPANISH_ECUADOR: () => xh,
  SPANISH_EL_SALVADOR: () => kh,
  SPANISH_GUATEMALA: () => Uh,
  SPANISH_HONDURAS: () => Hh,
  SPANISH_LATIN_AMERICA: () => Fh,
  SPANISH_MEXICO: () => Bh,
  SPANISH_NICARAGUA: () => Yh,
  SPANISH_PANAMA: () => $h,
  SPANISH_PARAGUAY: () => Gh,
  SPANISH_PERU: () => Kh,
  SPANISH_PUERTO_RICO: () => Vh,
  SPANISH_SPAIN: () => Wh,
  SPANISH_UNITED_STATES: () => jh,
  SPANISH_URUGUAY: () => zh,
  SPANISH_VENEZUELA: () => qh,
  SWAHILI: () => Xh,
  SWAHILI_KENYA: () => Qh,
  SWAHILI_TANZANIA: () => Zh,
  SWEDISH: () => Jh,
  SWEDISH_FINLAND: () => ey,
  SWEDISH_SWEDEN: () => ty,
  SYRIAC: () => ny,
  SYRIAC_SYRIA: () => ry,
  TAGALOG: () => oy,
  TAGALOG_PHILIPPINES: () => sy,
  TAJIK: () => iy,
  TAJIK_TAJIKISTAN: () => ay,
  TAMIL: () => cy,
  TAMIL_INDIA: () => ly,
  TATAR: () => dy,
  TATAR_RUSSIA: () => uy,
  TELUGU: () => fy,
  TELUGU_INDIA: () => py,
  THAI: () => my,
  THAI_THAILAND: () => gy,
  TIGRINYA: () => Ey,
  TIGRINYA_ERITREA: () => _y,
  TIGRINYA_ETHIOPIA: () => hy,
  TSONGA: () => yy,
  TSONGA_SOUTH_AFRICA: () => Ty,
  TSWANA: () => Ay,
  TSWANA_SOUTH_AFRICA: () => Ny,
  TURKISH: () => Iy,
  TURKISH_TURKEY: () => Ly,
  TURKMEN: () => Ry,
  TURKMEN_TURKMENISTAN: () => Sy,
  UKRAINIAN: () => Cy,
  UKRAINIAN_UKRAINE: () => Oy,
  UPPER_SORBIAN: () => vy,
  UPPER_SORBIAN_GERMANY: () => Dy,
  URDU: () => by,
  URDU_ISLAMIC_REPUBLIC_OF_PAKISTAN: () => Py,
  UYGHUR: () => My,
  UYGHUR_CHINA: () => wy,
  UZBEK_LATIN: () => xy,
  UZBEK_LATIN_UZBEKISTAN: () => ky,
  VENDA: () => Uy,
  VENDA_SOUTH_AFRICA: () => Hy,
  VIETNAMESE: () => Fy,
  VIETNAMESE_VIET_NAM: () => By,
  WELSH: () => Yy,
  WELSH_UNITED_KINGDOM: () => $y,
  WESTERN_FRISIAN: () => Gy,
  WESTERN_FRISIAN_NETHERLANDS: () => Ky,
  WOLOF: () => Vy,
  WOLOF_SENEGAL: () => Wy,
  XHOSA: () => jy,
  XHOSA_SOUTH_AFRICA: () => zy,
  YIDDISH: () => qy,
  YIDDISH_WORLD: () => Xy,
  YORUBA: () => Qy,
  YORUBA_NIGERIA: () => Zy,
  ZULU: () => Jy,
  ZULU_SOUTH_AFRICA: () => eT
});
o();
var yp = "af";
var Tp = "af-ZA";
var Ap = "sq";
var Np = "sq-AL";
var Ip = "am";
var Lp = "am-ET";
var Rp = "ar";
var Sp = "ar-DZ";
var Cp = "ar-BH";
var Op = "ar-TD";
var vp = "ar-KM";
var Dp = "ar-DJ";
var bp = "ar-EG";
var Pp = "ar-IQ";
var Mp = "ar-JO";
var wp = "ar-KW";
var xp = "ar-LB";
var kp = "ar-LY";
var Up = "ar-MR";
var Hp = "ar-MA";
var Fp = "ar-OM";
var Bp = "ar-PS";
var Yp = "ar-QA";
var $p = "ar-SA";
var Gp = "ar-SO";
var Kp = "ar-SD";
var Vp = "ar-SY";
var Wp = "ar-TN";
var jp = "ar-AE";
var zp = "ar-001";
var qp = "ar-YE";
var Xp = "hy";
var Qp = "hy-AM";
var Zp = "as";
var Jp = "as-IN";
var em = "az";
var tm = "az-AZ";
var nm = "eu";
var rm = "eu-ES";
var om = "be";
var sm = "be-BY";
var im = "bn";
var am = "bn-BD";
var cm = "bn-IN";
var lm = "bn-MM";
var dm = "bs";
var um = "bs-BA";
var fm = "br";
var pm = "br-FR";
var mm = "bg";
var gm = "bg-BG";
var Em = "my";
var _m = "my-MM";
var hm = "yue";
var ym = "yue-HK";
var Tm = "ca";
var Am = "ca-ES";
var Nm = "ckb";
var Im = "ckb-IQ";
var Lm = "chr";
var Rm = "chr-US";
var Sm = "zh";
var Cm = "zh-HK";
var Om = "zh-MO";
var vm = "zh-Hans";
var Dm = "zh-CN";
var bm = "zh-SG";
var Pm = "zh-TW";
var Mm = "zh-Hant";
var wm = "zh-Hant-HK";
var xm = "zh-Hant-TW";
var km = "hr";
var Um = "hr-BA";
var Hm = "hr-HR";
var Fm = "cs";
var Bm = "cs-CZ";
var Ym = "da";
var $m = "da-DK";
var Gm = "dv";
var Km = "dv-MV";
var Vm = "nl";
var Wm = "nl-BE";
var jm = "nl-NL";
var zm = "en";
var qm = "en-AU";
var Xm = "en-BZ";
var Qm = "en-BW";
var Zm = "en-CA";
var Jm = "en-029";
var eg = "en-GH";
var tg = "en-HK";
var ng = "en-IN";
var rg = "en-IE";
var og = "en-JM";
var sg = "en-KE";
var ig = "en-MY";
var ag = "en-NZ";
var cg = "en-NG";
var lg = "en-PK";
var dg = "en-PH";
var ug = "en-SG";
var fg = "en-ZA";
var pg = "en-TZ";
var mg = "en-TT";
var gg = "en-UG";
var Eg = "en-GB";
var _g = "en-US";
var hg = "en-ZW";
var yg = "eo";
var Tg = "et";
var Ag = "et-EE";
var Ng = "fo";
var Ig = "fo-FO";
var Lg = "fa";
var Rg = "fa-IR";
var Sg = "fil";
var Cg = "fil-PH";
var Og = "fi";
var vg = "fi-FI";
var Dg = "fr";
var bg = "fr-DZ";
var Pg = "fr-BE";
var Mg = "fr-CM";
var wg = "fr-CA";
var xg = "fr-CI";
var kg = "fr-CD";
var Ug = "fr-FR";
var Hg = "fr-HT";
var Fg = "fr-LU";
var Bg = "fr-MA";
var Yg = "fr-MC";
var $g = "fr-SN";
var Gg = "fr-CH";
var Kg = "fr-TN";
var Vg = "mk";
var Wg = "mk-MK";
var jg = "gl";
var zg = "gl-ES";
var qg = "ka";
var Xg = "ka-GE";
var Qg = "de";
var Zg = "de-AT";
var Jg = "de-DE";
var eE = "de-LI";
var tE = "de-LU";
var nE = "de-CH";
var rE = "el";
var oE = "el-GR";
var sE = "gu";
var iE = "gu-IN";
var aE = "ht";
var cE = "ht-HT";
var lE = "ha";
var dE = "ha-NG";
var uE = "he";
var fE = "he-IL";
var pE = "hi";
var mE = "hi-IN";
var gE = "hu";
var EE = "hu-HU";
var _E = "is";
var hE = "is-IS";
var yE = "ig";
var TE = "ig-NG";
var AE = "id";
var NE = "id-ID";
var IE = "ga";
var LE = "ga-IE";
var RE = "it";
var SE = "it-IT";
var CE = "it-CH";
var OE = "ja";
var vE = "ja-JP";
var DE = "jv";
var bE = "jv-ID";
var PE = "kn";
var ME = "kn-IN";
var wE = "kk";
var xE = "kk-KZ";
var kE = "km";
var UE = "km-KH";
var HE = "kok";
var FE = "kok-IN";
var BE = "ko";
var YE = "ko-KR";
var $E = "ku";
var GE = "ku-TR";
var KE = "ky";
var VE = "ky-KG";
var WE = "lo";
var jE = "lo-LA";
var zE = "lv";
var qE = "lv-LV";
var XE = "lt";
var QE = "lt-LT";
var ZE = "dsb";
var JE = "dsb-DE";
var e_ = "lb";
var t_ = "lb-LU";
var n_ = "mg";
var r_ = "mg-MG";
var o_ = "ms";
var s_ = "ms-BN";
var i_ = "ms-MY";
var a_ = "ml";
var c_ = "ml-IN";
var l_ = "mt";
var d_ = "mt-MT";
var u_ = "mi";
var f_ = "mi-NZ";
var p_ = "mr";
var m_ = "mr-IN";
var g_ = "mn";
var E_ = "mn-MN";
var __ = "ne";
var h_ = "ne-NP";
var y_ = "nso";
var T_ = "nso-ZA";
var A_ = "no";
var N_ = "nb";
var I_ = "nb-NO";
var L_ = "nn";
var R_ = "nn-NO";
var S_ = "or";
var C_ = "or-IN";
var O_ = "ps";
var v_ = "ps-AF";
var D_ = "pl";
var b_ = "pl-PL";
var P_ = "pt";
var M_ = "pt-AO";
var w_ = "pt-BR";
var x_ = "pt-CV";
var k_ = "pt-GW";
var U_ = "pt-MO";
var H_ = "pt-MZ";
var F_ = "pt-PT";
var B_ = "pt-ST";
var Y_ = "pt-TL";
var $_ = "pa";
var G_ = "pa-IN";
var K_ = "qu";
var V_ = "qu-BO";
var W_ = "qu-EC";
var j_ = "qu-PE";
var z_ = "ro";
var q_ = "ro-MD";
var X_ = "ro-RO";
var Q_ = "rm";
var Z_ = "rm-CH";
var J_ = "ru";
var eh = "ru-MD";
var th = "ru-RU";
var nh = "se";
var rh = "se-FI";
var oh = "se-NO";
var sh = "se-SE";
var ih = "sa";
var ah = "sa-IN";
var ch = "gd";
var lh = "gd-GB";
var dh = "sr-Cyrl";
var uh = "sr-Cyrl-BA";
var fh = "sr-RS";
var ph = "sr";
var mh = "sr-Latn-BA";
var gh = "sr-Latn-ME";
var Eh = "sr-Latn-RS";
var _h = "sd";
var hh = "sd-PK";
var yh = "si";
var Th = "si-LK";
var Ah = "sk";
var Nh = "sk-SK";
var Ih = "sl";
var Lh = "sl-SI";
var Rh = "so";
var Sh = "so-SO";
var Ch = "es";
var Oh = "es-AR";
var vh = "es-BO";
var Dh = "es-CL";
var bh = "es-CO";
var Ph = "es-CR";
var Mh = "es-CU";
var wh = "es-DO";
var xh = "es-EC";
var kh = "es-SV";
var Uh = "es-GT";
var Hh = "es-HN";
var Fh = "es-419";
var Bh = "es-MX";
var Yh = "es-NI";
var $h = "es-PA";
var Gh = "es-PY";
var Kh = "es-PE";
var Vh = "es-PR";
var Wh = "es-ES";
var jh = "es-US";
var zh = "es-UY";
var qh = "es-VE";
var Xh = "sw";
var Qh = "sw-KE";
var Zh = "sw-TZ";
var Jh = "sv";
var ey = "sv-FI";
var ty = "sv-SE";
var ny = "syr";
var ry = "syr-SY";
var oy = "tl";
var sy = "tl-PH";
var iy = "tg";
var ay = "tg-TJ";
var cy = "ta";
var ly = "ta-IN";
var dy = "tt";
var uy = "tt-RU";
var fy = "te";
var py = "te-IN";
var my = "th";
var gy = "th-TH";
var Ey = "ti";
var _y = "ti-ER";
var hy = "ti-ET";
var yy = "ts";
var Ty = "ts-ZA";
var Ay = "tn";
var Ny = "tn-ZA";
var Iy = "tr";
var Ly = "tr-TR";
var Ry = "tk";
var Sy = "tk-TM";
var Cy = "uk";
var Oy = "uk-UA";
var vy = "hsb";
var Dy = "hsb-DE";
var by = "ur";
var Py = "ur-PK";
var My = "ug";
var wy = "ug-CN";
var xy = "uz";
var ky = "uz-UZ";
var Uy = "ve";
var Hy = "ve-ZA";
var Fy = "vi";
var By = "vi-VN";
var Yy = "cy";
var $y = "cy-GB";
var Gy = "fy";
var Ky = "fy-NL";
var Vy = "wo";
var Wy = "wo-SN";
var jy = "xh";
var zy = "xh-ZA";
var qy = "yi";
var Xy = "yi-001";
var Qy = "yo";
var Zy = "yo-NG";
var Jy = "zu";
var eT = "zu-ZA";

// node_modules/@intlayer/types/dist/esm/allLocales.mjs
var qa = { ...Vt };

// node_modules/intlayer/dist/esm/index.mjs
var tT = g.locales;
var nT = g.requiredLocales;
var rT = g.defaultLocale;

// node_modules/vanilla-intlayer/dist/esm/index.mjs
var si = {};
_t(si, {
  IntlayerClient: () => lr,
  attachOnChange: () => Ke,
  createIntlayerClient: () => Js,
  enableServerContentSelector: () => Za,
  getDictionary: () => gt,
  getDictionaryAsync: () => rl,
  getIntlayer: () => pl,
  getIntlayerClient: () => q,
  getLocaleInStorage: () => Xn,
  getPlugins: () => Ee,
  htmlPlugin: () => ri,
  insertionPlugin: () => ti,
  installIntlayer: () => Jc,
  intlayerNodePlugins: () => ei,
  localeInStorage: () => Xa,
  markdownPlugin: () => ni,
  markdownStringPlugin: () => nl,
  setLocaleInStorage: () => lt,
  subscribeContentChanges: () => Xt,
  useDictionary: () => ol,
  useDictionaryDynamic: () => sl,
  useEditor: () => cr,
  useIntlayer: () => al,
  useLocale: () => ll,
  useLocaleStorage: () => Qa,
  usePathname: () => dl,
  useRewriteURL: () => fl,
  withUnsubscribe: () => Qt
});
o();

// node_modules/vanilla-intlayer/dist/esm/client/useLocaleStorage.mjs
o();
ct();
var Xn = yt;
var Xa = le(Le);
var lt = (e, t) => ze(e, {
  ...Le,
  isCookieEnabled: t
});
var Qa = (e) => {
  const t = Tt({
    ...Le,
    isCookieEnabled: e
  });
  return {
    localeStorage: t.getLocale(),
    setLocaleStorage: t.setLocale
  };
};

// node_modules/vanilla-intlayer/dist/esm/editor/serverContentSelector.mjs
o();
S();
var oT;
var Za = (e = () => true) => {
  oT = e;
};

// node_modules/vanilla-intlayer/dist/esm/client/installIntlayer.mjs
o();
S();

// node_modules/@intlayer/config/dist/esm/client.mjs
o();

// node_modules/@intlayer/config/dist/esm/configFile/buildBrowserConfiguration.mjs
o();
mo();
go();
yo();
To();
Ao();
No();
Lo();
_o();

// node_modules/@intlayer/config/dist/esm/utils/getStorageAttributes.mjs
o();

// node_modules/@intlayer/config/dist/esm/utils/chunkArray.mjs
o();

// node_modules/@intlayer/config/dist/esm/utils/extractErrorMessage.mjs
o();

// node_modules/@intlayer/config/dist/esm/utils/getPushableDictionaries.mjs
o();
ho();

// node_modules/@intlayer/config/dist/esm/utils/logStack.mjs
o();
Ot();
nt();

// node_modules/@intlayer/config/dist/esm/utils/mergeDefaults.mjs
o();
var Qn = (e) => {
  if (e === null || typeof e !== "object") return false;
  const t = Object.getPrototypeOf(e);
  return t === Object.prototype || t === null || Object.getPrototypeOf(t) === null;
};
var Ja = (e, t, n) => {
  const r = Qn(t) ? { ...t } : {};
  for (const s of Object.keys(e)) {
    if (s === "__proto__" || s === "constructor") continue;
    const i = e[s];
    if (i === null || i === void 0) continue;
    if (n?.(r, s, i)) continue;
    const a = r[s];
    if (Array.isArray(i) && Array.isArray(a)) r[s] = [...i, ...a];
    else if (Qn(i) && Qn(a)) r[s] = Ja(i, a, n);
    else r[s] = i;
  }
  return r;
};
var ec = (e) => (t, ...n) => {
  let r = Qn(t) ? t : {};
  for (const s of n) r = Ja(r, s, e);
  return n.length === 0 ? { ...r } : r;
};
var sT = ec();
var iT = ec((e, t, n) => {
  if (!Array.isArray(n)) return false;
  e[t] = n;
  return true;
});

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
var Ls = () => {
  if (typeof window !== "undefined") window.intlayer = { enabled: true };
};

// node_modules/vanilla-intlayer/dist/esm/editor/useEditor.mjs
o();

// node_modules/@intlayer/core/dist/esm/editor/index.mjs
o();

// node_modules/@intlayer/core/dist/esm/editor/isEnabled.mjs
o();
S();
var cT = true;
var Rs = !cT && ht?.enabled && typeof window !== "undefined" && window.self !== window.top;

// node_modules/vanilla-intlayer/dist/esm/editor/useEditor.mjs
var cr = () => {
  if (true) return () => {
  };
  let e = null;
  let t = null;
  let n = null;
  let r = false;
  Promise.resolve().then(() => (qc(), zc)).then(({ initEditorClient: s, stopEditorClient: i }) => {
    if (r) return;
    const a = s();
    n = i;
    const l = q();
    a.currentLocale.set(l.locale);
    e = l.subscribe((d) => {
      a.currentLocale.set(d);
    });
    t = a.onLocaleChangeRequested((d) => {
      l.setLocale(d);
      lt(d, l.isCookieEnabled);
    });
  }).catch(() => {
  });
  return () => {
    r = true;
    e?.();
    t?.();
    n?.();
    n = null;
  };
};

// node_modules/vanilla-intlayer/dist/esm/client/localeContentLoads.mjs
o();
mt();
var Xc = /* @__PURE__ */ new Map();
var Qc = (e, t) => {
  Xc.set(e, t);
};
var Zc = (e) => {
  if (typeof window === "undefined") return void 0;
  const t = [qt(), ...Xc.values()].map((n) => n?.(e)).filter((n) => n !== void 0);
  return t.length > 0 ? Promise.allSettled(t) : void 0;
};

// node_modules/vanilla-intlayer/dist/esm/client/installIntlayer.mjs
var lr = class {
  _locale;
  _variant;
  _listeners = /* @__PURE__ */ new Set();
  _localeSwitch = 0;
  isCookieEnabled;
  constructor(e, t = true, n) {
    const { defaultLocale: r } = g ?? {};
    Ls();
    this._locale = e ?? Xn() ?? r;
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
    const r = Zc(e);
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
var ve = null;
var Js = (e, t = true, n) => {
  if (ve) return ve;
  ve = new lr(e, t, n);
  return ve;
};
var q = () => {
  if (!ve) ve = new lr();
  return ve;
};
var Jc = ({ locale: e, isCookieEnabled: t, variant: n } = {}) => {
  const r = ve !== null;
  const s = Js(e, t, n);
  if (r && e && s.locale !== e) s.setLocale(e);
  cr();
  if (false) null.then(({ useAnalytics: i }) => {
    i();
  }).catch(() => {
  });
  return s;
};

// node_modules/vanilla-intlayer/dist/esm/getDictionary.mjs
o();

// node_modules/vanilla-intlayer/dist/esm/plugins.mjs
o();
ct();
L();

// node_modules/vanilla-intlayer/dist/esm/analytics/exposureSink.mjs
o();

// node_modules/vanilla-intlayer/dist/esm/editor/contentSelectorHTML.mjs
o();

// node_modules/vanilla-intlayer/dist/esm/utils/escapeHTML.mjs
o();
var el = (e) => e.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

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
ct();
var tl = ({ value: e, children: t, wrapHTML: n, additionalProps: r = {} }) => {
  let s = e;
  const i = typeof t === "string" && t !== String(e ?? "") ? t : null;
  return {
    __proto__: As(e),
    toString: () => i ?? String(s ?? ""),
    valueOf: () => s,
    [Symbol.toPrimitive]: () => i ?? s,
    toJSON: () => s,
    toHTML: () => {
      const a = el(i ?? String(s ?? ""));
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
var sA = (e) => false ? (t) => JF(t, e.keyPath, e.dictionaryKey) : void 0;
var ei = {
  id: "intlayer-node-plugin",
  canHandle: (e) => typeof e === "bigint" || typeof e === "string" || typeof e === "number",
  transform: (e, t) => {
    if (false) ZF({
      dictionaryKey: t.dictionaryKey,
      keyPath: t.keyPath,
      locale: t.locale,
      nodeType: "text"
    });
    return tl({
      value: t.children,
      children: t.children,
      wrapHTML: sA(t)
    });
  }
};
var ti = true ? z : Yd(Ln);
var nl = true ? z : {
  id: "markdown-string-plugin",
  canHandle: (e) => typeof e === "string",
  transform: (e, t, n) => {
    const { plugins: r, ...s } = t;
    const i = {
      id: "markdown-metadata-plugin",
      canHandle: (u) => typeof u === "string" || typeof u === "number" || typeof u === "boolean" || !u,
      transform: (u) => tl({ value: u })
    };
    const a = () => n(Ye(e) ?? {}, {
      plugins: [i],
      dictionaryKey: s.dictionaryKey,
      keyPath: []
    });
    const l = sA(t);
    const d = (u) => {
      const p = t1();
      const m = {
        ...p.components,
        ...u
      };
      const h = p.renderMarkdown(e, void 0, m);
      return typeof h === "string" ? h : oA(e, { components: m });
    };
    return _p(n1({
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
var ni = true ? z : {
  id: "markdown-plugin",
  canHandle: (e) => fe(e, P),
  transform: (e, t, n) => {
    const r = [...t.keyPath, { type: P }];
    const s = W(e, P);
    return n(s, {
      ...t,
      children: s,
      keyPath: r,
      plugins: [nl, ...t.plugins ?? []]
    });
  }
};
var ri = true ? z : {
  id: "html-plugin",
  canHandle: (e) => fe(e, M),
  transform: (e, t) => {
    const n = W(e, M);
    const r = sA(t);
    const s = (i) => rA(n, { components: {
      ...e1().components,
      ...i
    } });
    return n1({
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
var Ee = uo(ei, [
  ti,
  ni,
  ri
]);

// node_modules/vanilla-intlayer/dist/esm/getDictionary.mjs
var gt = (e, t) => {
  const n = typeof t === "object" && t !== null ? t.locale : t;
  return se(e, t, Ee(n));
};

// node_modules/vanilla-intlayer/dist/esm/getDictionaryAsync.mjs
o();
var rl = (e, t, n) => wn(e, t, n, Ee);

// node_modules/vanilla-intlayer/dist/esm/client/useDictionary.mjs
o();
mt();

// node_modules/@intlayer/core/dist/esm/flags/index.mjs
o();
Hs();
Fs();
Bs();
Ys();

// node_modules/@intlayer/core/dist/esm/flags/resolveFlagValues.mjs
o();

// node_modules/@intlayer/core/dist/esm/live/index.mjs
o();
wr();
St();
Se();
Re();
hn();
xr();
po();
Ur();

// node_modules/vanilla-intlayer/dist/esm/client/dictionaryFlagVariant.mjs
o();
var dr = (e, t) => true ? void 0 : aA(e, { locale: t });

// node_modules/vanilla-intlayer/dist/esm/client/useDictionary.mjs
var Xt = (e, t, n) => {
  const r = q();
  const s = [r.subscribe((i) => e(i, t))];
  if (false) s.push(dA(n, () => e(r.locale, t)));
  if (false) s.push(iA().subscribe(() => e(r.locale, t)));
  return () => {
    for (const i of s.splice(0)) i();
  };
};
var Qt = (e, t) => new Proxy(e, { get: (n, r) => r === "unsubscribe" ? t : Reflect.get(n, r) });
var Ke = (e, t, n) => {
  if (e === null || typeof e !== "object") return e;
  const r = (i) => Qt(s, Xt(t, i, n));
  const s = new Proxy(e, { get: (i, a) => a === "onChange" ? r : Reflect.get(i, a) });
  return s;
};
var ol = (e, t) => {
  const n = q();
  const r = (s) => false ? gt(e, Pn({
    localeOrSelector: Ge(t),
    contextLocale: s,
    contextVariant: n.variant,
    flagVariant: dr(e.key, s),
    dictionaryKey: e.key
  })) : gt(e, Ge(t) ?? s);
  return Ke(r(n.locale), (s, i) => i(r(s)), e.key);
};

// node_modules/vanilla-intlayer/dist/esm/client/useDictionaryDynamic.mjs
o();
mt();
var ur = Do((e, t) => gt(e, t));
var oi = false;
var uA = () => {
  if (oi) return;
  oi = true;
  queueMicrotask(() => {
    oi = false;
    q().notify();
  });
};
var fA = (e, t) => {
  const n = new Proxy(kt, { get: (r, s, i) => s === "onChange" ? (a) => Qt(n, Xt(e, a, t)) : Reflect.get(r, s, i) });
  return n;
};
var sl = (e, t, n) => {
  const r = q();
  const s = ur.createReader(e, String(t));
  const i = (u) => ({
    localeOrSelector: Ge(n),
    contextLocale: u,
    contextVariant: r.variant,
    flagVariant: dr(String(t), u),
    liveVersion: false ? lA(String(t)) : void 0
  });
  const a = /* @__PURE__ */ new WeakMap();
  const l = (u, p) => {
    let m = a.get(p);
    if (!m) {
      m = ur.createReader(e, String(t));
      a.set(p, m);
    }
    const h = m(i(u), p);
    if (h) p(h.content);
  };
  if (!qt() || false) {
    const u = (m) => ({
      loaderMap: e,
      key: String(t),
      liveVersion: i(m).liveVersion,
      ...Mn({
        ...i(m),
        dictionaryKey: String(t)
      })
    });
    const { selector: p } = u(r.locale);
    Qc(`${String(t)}|${Je(p)}`, (m) => {
      const h = u(m);
      return ur.peek(h) ? void 0 : ur.load(h);
    });
  }
  const d = s(i(r.locale), uA);
  if (!d) return fA(l, String(t));
  return Ke(d.content, l, String(t));
};

// node_modules/vanilla-intlayer/dist/esm/client/useIntlayer.mjs
o();
mt();

// node_modules/vanilla-intlayer/dist/esm/readIntlayer.mjs
o();
var il = (e, t) => vt(e, t, Ee(Nt(t)));

// node_modules/vanilla-intlayer/dist/esm/client/useIntlayer.mjs
var al = (e, t) => {
  const n = q();
  const r = (s) => false ? il(e, Pn({
    localeOrSelector: Ge(t),
    contextLocale: s,
    contextVariant: n.variant,
    flagVariant: dr(e, s),
    dictionaryKey: e
  })) : il(e, Ge(t) ?? s);
  return Ke(r(n.locale), (s, i) => i(r(s)), e);
};

// node_modules/vanilla-intlayer/dist/esm/client/useLocale.mjs
o();
S();
var { defaultLocale: pA, locales: cl } = g ?? {};
var ll = (e = {}) => {
  const t = q();
  const n = (r) => {
    if (!(cl ?? []).map(String).includes(r)) {
      console.error(`Locale "${r}" is not available.`);
      return;
    }
    lt(r, e.isCookieEnabled ?? t.isCookieEnabled ?? true);
    t.setLocale(r);
    e.onLocaleChange?.(r);
  };
  return {
    locale: t.locale,
    defaultLocale: pA,
    availableLocales: cl ?? [],
    setLocale: n,
    subscribe: (r) => t.subscribe(r)
  };
};

// node_modules/vanilla-intlayer/dist/esm/client/usePathname.mjs
o();
var dl = () => {
  const e = () => typeof window !== "undefined" ? Te(we(window.location.pathname)) : "";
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
S();
var ul = (e) => {
  if (typeof window === "undefined" || !T?.rewrite) return;
  const t = window.location.pathname;
  const n = ko(t, e, T?.rewrite);
  if (n && n !== t) window.history.replaceState(window.history.state, "", n + window.location.search + window.location.hash);
};
var fl = () => {
  const e = q();
  ul(e.locale);
  return e.subscribe((t) => {
    ul(t);
  });
};

// node_modules/vanilla-intlayer/dist/esm/getIntlayer.mjs
o();
var pl = (e, t) => Nn(e, t, Ee);

// <stdin>
if (typeof window !== "undefined") {
  window["Intlayer"] = Is;
}
if (typeof window !== "undefined") {
  window["VanillaIntlayer"] = si;
}
