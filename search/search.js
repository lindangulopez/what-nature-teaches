// Search of the whole site. It reads the list of one language, index-<language>.json, made by search/build.py.
(() => {
  const $ = id => document.getElementById(id);
  // title, label, language, button, none, one, many, more, "try in English", "the list did not load"
  const SAY = {
    en: ["Search the site", "Search the whole site", "Language", "Search", "No result", "1 result", "{n} results", "Show more", "", "The search did not load. Please try again."],
    fr: ["Chercher sur le site", "Chercher dans tout le site", "Langue", "Chercher", "Aucun résultat", "1 résultat", "{n} résultats", "Voir plus", "Chercher en anglais", "La recherche ne s'est pas chargée. Essayez encore."],
    es: ["Buscar en el sitio", "Buscar en todo el sitio", "Idioma", "Buscar", "Ningún resultado", "1 resultado", "{n} resultados", "Ver más", "Buscar en inglés", "No se ha cargado la búsqueda. Inténtelo de nuevo."],
    pt: ["Pesquisar no site", "Pesquisar em todo o site", "Língua", "Pesquisar", "Nenhum resultado", "1 resultado", "{n} resultados", "Ver mais", "Pesquisar em inglês", "A pesquisa não carregou. Tente outra vez."],
    sw: ["Tafuta kwenye tovuti", "Tafuta katika tovuti nzima", "Lugha", "Tafuta", "Hakuna matokeo", "Tokeo 1", "Matokeo {n}", "Onyesha zaidi", "Tafuta kwa Kiingereza", "Utafutaji haukupakia. Tafadhali jaribu tena."],
    zu: ["Sesha kusayithi", "Sesha kuyo yonke isayithi", "Ulimi", "Sesha", "Ayikho imiphumela", "Umphumela ongu-1", "Imiphumela engu-{n}", "Bonisa okwengeziwe", "Sesha ngesiNgisi", "Ukusesha akulayishwanga. Sicela uzame futhi."],
    ar: ["البحث في الموقع", "ابحث في الموقع كله", "اللغة", "بحث", "لا توجد نتائج", "نتيجة واحدة", "عدد النتائج: {n}", "عرض المزيد", "البحث بالإنجليزية", "لم يتم تحميل البحث. حاول مرة أخرى."],
    am: ["በድረ ገጹ ይፈልጉ", "በድረ ገጹ ሁሉ ይፈልጉ", "ቋንቋ", "ፈልግ", "ምንም ውጤት የለም", "1 ውጤት", "{n} ውጤቶች", "ተጨማሪ አሳይ", "በእንግሊዝኛ ይፈልጉ", "ፍለጋው አልተጫነም። እባክዎ እንደገና ይሞክሩ።"],
  };
  const plain = t => t.normalize("NFD").replace(/\p{M}/gu, "").replace(/\u2019/g, "'").toLowerCase();
  const input = $("q"), lang = $("lang"), list = $("results"), count = $("count"), more = $("more");
  const lists = {}, STEP = 20;
  let found = [], shown = 0, words = [], turn = 0;

  const load = l => lists[l] ??= fetch(`index-${l}.json`).then(r => { if (!r.ok) throw Error(r.status); return r.json(); })
    .then(all => all.map(([url, page, head, text]) => ({ url, page, head, text, h: plain(head + " " + page), t: plain(text) })))
    .catch(err => { delete lists[l]; throw err; });

  // the words around the first match, with the matches marked
  const extract = (el, text) => {
    const all = text.split(" "), hit = w => words.some(x => plain(w).includes(x));
    const first = Math.max(0, all.findIndex(hit)), from = Math.max(0, first - 12), part = all.slice(from, from + 36);
    if (from) el.append("… ");
    part.forEach((w, i) => {
      if (i) el.append(" ");
      if (hit(w)) { const m = document.createElement("mark"); m.textContent = w; el.append(m); } else el.append(w);
    });
    if (from + 36 < all.length) el.append(" …");
  };
  const show = () => {
    for (const r of found.slice(shown, shown + STEP)) {
      const li = document.createElement("li"), h = document.createElement("h2"), a = document.createElement("a"), where = document.createElement("p"), text = document.createElement("p");
      a.href = "../" + r.url; a.textContent = r.head; h.append(a);
      where.className = "small"; where.textContent = r.page;
      extract(text, r.text);
      li.append(h, ...(r.page === r.head ? [] : [where]), text); list.append(li);
    }
    shown += STEP; more.hidden = shown >= found.length;
  };
  const search = async () => {
    const l = lang.value, say = SAY[l], mine = ++turn;
    document.documentElement.lang = l;
    document.querySelector("main").dir = l === "ar" ? "rtl" : "ltr";
    document.title = $("title").textContent = say[0];
    $("label").textContent = say[1]; $("lang-label").textContent = say[2]; $("go").textContent = say[3]; more.firstChild.textContent = say[7];
    words = plain(input.value).split(/\s+/).filter(Boolean);
    let all = [], failed = false;
    if (words.length) try { all = await load(l); } catch { failed = true; }
    if (mine !== turn) return; // a newer search has started
    // a match in the heading comes first, then the number of matches in the text
    found = !words.length ? [] : all.filter(r => words.every(w => r.h.includes(w) || r.t.includes(w)))
      .map(r => ({ ...r, score: words.reduce((s, w) => s + (r.h.includes(w) ? 20 : 0) + Math.min(9, r.t.split(w).length - 1), 0) }))
      .sort((a, b) => b.score - a.score);
    list.replaceChildren(); shown = 0; show();
    const n = found.length;
    count.textContent = !words.length ? "" : failed ? say[9] : n === 0 ? say[4] : n === 1 ? say[5] : say[6].replace("{n}", n);
    if (words.length && !failed && !n && l !== "en") {
      const b = document.createElement("button"); b.type = "button"; b.className = "button ghost"; b.textContent = say[8];
      b.addEventListener("click", () => { lang.value = "en"; search(); input.focus(); });
      count.append(" ", b);
    }
    const u = new URLSearchParams(); if (input.value.trim()) u.set("q", input.value.trim()); u.set("lang", l);
    history.replaceState(null, "", "?" + u);
  };

  const asked = new URLSearchParams(location.search);
  if (SAY[asked.get("lang")]) lang.value = asked.get("lang");
  input.value = asked.get("q") || "";
  let wait;
  input.addEventListener("input", () => { clearTimeout(wait); wait = setTimeout(search, 200); });
  lang.addEventListener("change", search);
  $("form").addEventListener("submit", ev => { ev.preventDefault(); clearTimeout(wait); search(); });
  more.firstChild.addEventListener("click", show);
  search();
})();
