/* Menus in other languages. Every English text on the page is looked up here; text typed by the user and quotes are never touched. */
(function (root) {
  const norm = s => s.replace(/\s+/g, " ").trim(), orig = new WeakMap(), miss = new Set(), KEY = "tender-desk:ui";
  let lang = "en", exact = new Map(), patterns = [];
  const DICT = root.TD_TEXT || {};
  function set(l) {
    lang = DICT[l] ? l : "en"; exact = new Map(); patterns = [];
    for (const [k, v] of Object.entries(DICT[lang] || {})) /\{\d\}|~/.test(k)
      ? patterns.push([new RegExp("^" + k.replace(/[.*+?^$()|[\]\\]/g, "\\$&").replace(/~/g, "s?").replace(/\{\d\}/g, "(.+?)") + "$"), v]) : exact.set(k, v);
    patterns.sort((a, b) => b[0].source.length - a[0].source.length);
    document.documentElement.lang = lang; document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  }
  function tr(s) {
    if (lang === "en") return s;
    const k = norm(String(s)); if (!/\p{L}/u.test(k)) return s;
    if (exact.has(k)) return exact.get(k);
    /* "Topsoil." and "Price (3)" and "Proven: 4" reuse the entry without the ending */
    const e = k.match(/^(.+?)(\.| \(\d+\)|: \d+)$/); if (e && exact.has(e[1])) return exact.get(e[1]) + (lang === "fr" ? e[2].replace(": ", " : ") : e[2]);
    for (const [re, v] of patterns) { const m = k.match(re); if (m) return v.replace(/\{(\d)\}/g, (_, i) => exact.get(m[+i + 1]) ?? m[+i + 1]); }
    miss.add(k); return s;
  }
  function page(el) {
    const w = document.createTreeWalker(el, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, { acceptNode: n => n.nodeType === 1 ? (/^(TEXTAREA|SCRIPT|STYLE)$/.test(n.tagName) || n.getAttribute("translate") === "no" ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_SKIP) : NodeFilter.FILTER_ACCEPT });
    while (w.nextNode()) { const n = w.currentNode, en = orig.get(n) ?? n.nodeValue; if (!en.trim()) continue; orig.set(n, en); n.nodeValue = en.match(/^\s*/)[0] + norm(tr(en)) + en.match(/\s*$/)[0]; }
  }
  root.I18N = { tr, page, miss, KEY, get lang() { return lang; }, set, names: { en: "English", fr: "Français", es: "Español", pt: "Português", sw: "Kiswahili", zu: "isiZulu", ar: "العربية", am: "አማርኛ" }, of: name => ({ english: "en", french: "fr", spanish: "es", "español": "es", portuguese: "pt", swahili: "sw", kiswahili: "sw", isizulu: "zu", zulu: "zu", arabic: "ar", "العربية": "ar", amharic: "am", "አማርኛ": "am" })[String(name).trim().toLowerCase()] };
})(window);
