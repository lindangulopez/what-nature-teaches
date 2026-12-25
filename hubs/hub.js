// Language tabs, knowledge test and certificate for the hub pages. Nothing is stored or sent.
(() => {
  const { pass, words } = JSON.parse(document.getElementById('words').textContent);
  const blocks = [...document.querySelectorAll('.hub-lang')], tabs = [...document.querySelectorAll('[data-to]')];

  function show(lang) {
    blocks.forEach(b => { b.hidden = b.id !== lang; });
    tabs.forEach(t => t.setAttribute('aria-current', String(t.dataset.to === lang)));
    document.documentElement.lang = lang;
  }
  function fromHash() {
    const lang = location.hash.slice(1).split('-')[0];
    const block = blocks.find(b => b.id === lang);
    if (!block) return;
    show(lang);
    const target = document.getElementById(location.hash.slice(1));
    if (target && target !== block) target.scrollIntoView();
  }
  show(blocks[0].id);
  tabs.forEach(t => t.addEventListener('click', ev => {
    ev.preventDefault();
    show(t.dataset.to);
    history.replaceState(null, '', '#' + t.dataset.to);
    scrollTo(0, 0);
  }));
  addEventListener('hashchange', fromHash);
  fromHash();
  document.querySelectorAll('.print').forEach(b => b.addEventListener('click', () => print()));

  document.querySelectorAll('.hub-test').forEach(box => {
    const lang = box.dataset.lang, w = words[lang], sets = [...box.querySelectorAll('fieldset')];
    const quiz = box.querySelector('.quiz'), result = box.querySelector('.result');
    const form = box.querySelector('.cert-form'), cert = box.querySelector('.cert');
    let first = new Map(), code = '';
    const score = () => [...first.values()].filter(Boolean).length;

    quiz.addEventListener('submit', ev => ev.preventDefault());
    quiz.addEventListener('change', ev => {
      const set = ev.target.closest('fieldset'), ok = ev.target.value === set.dataset.key;
      if (!first.has(set)) first.set(set, ok);
      set.classList.toggle('ok', ok);
      set.classList.toggle('no', !ok);
      set.querySelector('.mark').textContent = ok ? w.right : w.wrong;
      set.querySelector('.why').hidden = !ok;
      if (ok) set.querySelectorAll('input').forEach(i => { i.disabled = true; });
      else set.querySelector('.hint[hidden]')?.removeAttribute('hidden');
      if (first.size === sets.length) {
        const n = score();
        result.hidden = false;
        result.querySelector('.score').textContent = `${w.score}: ${n} / ${sets.length} (${grade(n, sets.length)})`;
        result.querySelector('.verdict').textContent = n >= pass ? w.pass : w.fail;
        form.hidden = n < pass;
      }
    });
    box.querySelector('.again').addEventListener('click', () => {
      first = new Map();
      code = '';
      quiz.reset();
      form.reset();
      sets.forEach(s => {
        s.classList.remove('ok', 'no');
        s.querySelector('.mark').textContent = '';
        s.querySelector('.why').hidden = true;
        s.querySelectorAll('.hint')[1].hidden = true;
        s.querySelectorAll('input').forEach(i => { i.disabled = false; });
      });
      result.hidden = form.hidden = cert.hidden = true;
      box.scrollIntoView();
    });
    form.addEventListener('submit', ev => {
      ev.preventDefault();
      const person = form.elements.person.value.trim();
      if (!person || score() < pass) return;
      // Certificate number: day, hub and eight random characters, fixed for this attempt.
      code ||= [...crypto.getRandomValues(new Uint8Array(8))].map(b => 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[b % 32]).join('');
      const now = new Date(), day = [now.getFullYear(), now.getMonth() + 1, now.getDate()].map(v => String(v).padStart(2, '0')).join('');
      const place = form.elements.hub, number = `WNT-${day}-${place.value}-${code}`;
      const canvas = cert.querySelector('canvas');
      draw(canvas, lang, w, { person, hub: place.selectedOptions[0].textContent, n: score(), of: sets.length, number, now });
      canvas.toBlob(blob => {
        const a = cert.querySelector('a');
        if (a.href.startsWith('blob:')) URL.revokeObjectURL(a.href);
        a.href = URL.createObjectURL(blob);
        a.download = `${number}.png`;
      });
      cert.hidden = false;
      cert.scrollIntoView({ block: 'nearest' });
    });
  });

  // 24 of 30 is 80%, 25 of 30 is 83.3%
  const grade = (n, of) => `${Math.round(1000 * n / of) / 10}%`;

  // The site logo, same shapes as icon.svg: a sprout growing from the floor of an old mine pit.
  function logo(c, x, y, size) {
    c.save();
    c.translate(x, y);
    c.scale(size / 64, size / 64);
    c.beginPath(); c.roundRect(0, 0, 64, 64, 14); c.clip();
    c.fillStyle = '#2f6b3a'; c.fillRect(0, 0, 64, 64);
    c.fillStyle = '#e3ecd9'; c.fill(new Path2D('M0 36 H11 V43 H21 V50 H43 V43 H53 V36 H64 V64 H0 Z'));
    c.strokeStyle = '#f7f4ec'; c.lineWidth = 4; c.lineCap = 'round'; c.stroke(new Path2D('M32 50 V26'));
    c.fillStyle = '#f7f4ec'; c.fill(new Path2D('M32 35 C31 25 23 20 13 21 C13 30 21 36 32 35 Z'));
    c.fillStyle = '#a9d18e'; c.fill(new Path2D('M32 29 C33 19 41 13 51 14 C51 23 43 30 32 29 Z'));
    c.restore();
  }

  function draw(canvas, lang, w, { person, hub, n, of, number, now }) {
    const c = canvas.getContext('2d'), W = canvas.width, H = canvas.height;
    const serif = 'Georgia, "Iowan Old Style", "Noto Serif", "Noto Serif Ethiopic", "Noto Naskh Arabic", serif';
    const sans = 'system-ui, "Segoe UI", "Noto Sans", "Noto Sans Ethiopic", "Noto Sans Arabic", sans-serif';
    const green = '#2f6b3a', gold = '#b8860b', ink = '#1f2a1f', soft = '#55624f';
    const line = (text, y, size, colour, font = serif, weight = 400) => {
      do { c.font = `${weight} ${size}px ${font}`; size -= 2; } while (c.measureText(text).width > W - 360 && size > 20);
      c.fillStyle = colour;
      c.fillText(text, W / 2, y);
    };
    c.direction = w.dir;
    c.textAlign = 'center';
    c.textBaseline = 'alphabetic';
    c.fillStyle = '#f7f4ec';
    c.fillRect(0, 0, W, H);
    c.strokeStyle = green; c.lineWidth = 14; c.strokeRect(50, 50, W - 100, H - 100);
    c.strokeStyle = gold; c.lineWidth = 4; c.strokeRect(80, 80, W - 160, H - 160);
    // hills healed from bare ground to green, below the text
    c.save();
    c.beginPath(); c.rect(82, 82, W - 164, H - 164); c.clip();
    [['#e6dcc3', 1165, 60, 0], ['#d3dcc0', 1215, 45, 2], ['#b9cfae', 1262, 30, 4]].forEach(([col, y, amp, shift]) => {
      c.beginPath(); c.moveTo(0, H);
      for (let x = 0; x <= W; x += 20) c.lineTo(x, y + amp * Math.sin(x / 260 + shift));
      c.lineTo(W, H); c.fillStyle = col; c.fill();
    });
    c.restore();
    line(w.ct, 270, 120, green, serif, 700);
    if (lang !== 'en') line(words.en.ct, 335, 44, soft);
    line(w.c1, 440, 46, soft);
    line(person, 580, 110, ink, serif, 700);
    c.strokeStyle = gold; c.lineWidth = 3; c.beginPath(); c.moveTo(500, 620); c.lineTo(W - 500, 620); c.stroke();
    line(w.c2, 710, 50, ink);
    line(w.topics.join(' · '), 785, 36, green, sans, 600);
    line(hub, 885, 50, ink, serif, 700);
    const locale = { ar: 'ar-u-nu-latn-ca-gregory', am: 'am-u-nu-latn-ca-gregory' }[lang] || (lang === 'en' ? 'en-GB' : lang);
    const date = new Intl.DateTimeFormat(locale, { dateStyle: 'long' }).format(now);
    line(`${w.cs}: ${grade(n, of)}`, 960, 46, ink, sans, 700);
    line(`${w.cd}: ${date}`, 1022, 38, ink, sans);
    line(`${w.cn}: ${number}`, 1078, 38, ink, sans);
    logo(c, W / 2 - 55, 1102, 110);
    line(w.ci, 1258, 38, ink, sans, 600);
    line(`${w.cl} ${document.querySelector('link[rel=canonical]').href}`, 1310, 28, ink, sans);
  }
})();
