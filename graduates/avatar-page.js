// The avatar maker. Everything happens on the visitor's device: nothing is sent or stored.
(() => {
  const { GROUPS, START, parse, draw, describe } = WNTAvatar, at = id => document.getElementById(id);
  const asked = new URLSearchParams(location.search).get('a');
  let now = parse(asked) || parse(START);
  const code = () => now.join('-'), form = at('choices');
  GROUPS.forEach(([name, fr, options, kind], i) => {
    const box = document.createElement('fieldset'), legend = document.createElement('legend');
    legend.append(name + ' ', Object.assign(document.createElement('span'), { lang: 'fr', className: 'small', textContent: fr })); box.append(legend);
    const row = Object.assign(document.createElement('div'), { className: 'picks' });
    options.forEach((o, j) => {
      const label = document.createElement('label'), input = Object.assign(document.createElement('input'), { type: 'radio', name: 'g' + i, value: j }), text = Array.isArray(o) ? o[0] : o;
      input.setAttribute('aria-label', text); label.title = text;
      const pic = Object.assign(document.createElement('span'), { className: kind === 'paint' ? 'paint' : 'pic' });
      if (kind === 'paint') pic.style.background = o[1];
      label.append(input, pic); if (kind !== 'paint') label.append(Object.assign(document.createElement('span'), { className: 'name', textContent: text }));
      row.append(label);
    });
    box.append(row); form.append(box);
  });
  function show() {
    at('preview').innerHTML = draw(code(), 'Your avatar. ' + describe(code()));
    at('code').value = code();
    form.querySelectorAll('input').forEach(r => {
      const i = +r.name.slice(1), j = +r.value; r.checked = now[i] === j;
      const pic = r.nextSibling; if (pic.className === 'pic') { const t = [...now]; t[i] = j; pic.innerHTML = draw(t.join('-')); }
    });
    const url = new URL(at('use').href); url.searchParams.set('avatar', code()); at('use').href = url;
  }
  form.addEventListener('submit', ev => ev.preventDefault());
  form.addEventListener('change', ev => { now[+ev.target.name.slice(1)] = +ev.target.value; show(); });
  at('random').addEventListener('click', () => { now = GROUPS.map(g => Math.floor(Math.random() * g[2].length)); show(); });
  at('code').addEventListener('change', () => { now = parse(at('code').value.trim()) || now; show(); });
  at('copy').addEventListener('click', async () => {
    let ok = true; try { await navigator.clipboard.writeText(code()); } catch { ok = false; at('code').select(); }
    at('said').textContent = ok ? 'Code copied.' : 'Select the code and copy it.';
  });
  at('save').addEventListener('click', () => {
    const img = new Image();
    img.onload = () => {
      const c = Object.assign(document.createElement('canvas'), { width: 800, height: 800 }); c.getContext('2d').drawImage(img, 0, 0, 800, 800);
      Object.assign(document.createElement('a'), { download: 'avatar.png', href: c.toDataURL('image/png') }).click(); at('said').textContent = 'Picture saved.';
    };
    img.src = 'data:image/svg+xml,' + encodeURIComponent(draw(code()).replace('<svg ', '<svg width="800" height="800" '));
  });
  show();
})();
