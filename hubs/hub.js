// Language tabs, knowledge test and certificate for the hub pages. Nothing is stored or sent.
(() => {
  const { words } = JSON.parse(document.getElementById('words').textContent);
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
    const pass = Math.ceil(sets.length * 4 / 5); // 80%: 24 of 30, 32 of 40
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
    form.addEventListener('submit', async ev => {
      ev.preventDefault();
      const person = form.elements.person.value.trim();
      if (!person || score() < pass) return;
      // Certificate number: day, hub and eight random characters, fixed for this attempt.
      code ||= [...crypto.getRandomValues(new Uint8Array(8))].map(b => 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[b % 32]).join('');
      const now = new Date(), day = [now.getFullYear(), now.getMonth() + 1, now.getDate()].map(v => String(v).padStart(2, '0')).join('');
      const place = form.elements.hub, number = `WNT-${day}-${place.value}-${code}`;
      const canvas = cert.querySelector('canvas');
      const print = await fingerprint(number, person, grade(score(), sets.length));
      draw(canvas, lang, w, { person, hub: place.selectedOptions[0].textContent, n: score(), of: sets.length, number, now, print });
      canvas.toBlob(blob => {
        const a = cert.querySelector('a');
        if (a.href.startsWith('blob:')) URL.revokeObjectURL(a.href);
        a.href = URL.createObjectURL(blob);
        a.download = `${number}.png`;
      });
      cert.querySelector('.publish').href = '../../graduates/?' + new URLSearchParams({ n: number, hub: place.selectedOptions[0].textContent, grade: grade(score(), sets.length) }) + '#publish';
      cert.hidden = false;
      cert.scrollIntoView({ block: 'nearest' });
    });
  });

  // 32 of 40 is 80%, 33 of 40 is 82.5%
  const grade = (n, of) => `${Math.round(1000 * n / of) / 10}%`;

  // Watermark: a rosette of fine lines whose shape comes from the 32 bytes of the fingerprint, so each certificate has its own.
  function rosette(c, x, y, r, bytes) {
    c.save();
    c.translate(x, y);
    c.lineWidth = 1.3;
    for (let ring = 0; ring < 4; ring++) {
      const b = bytes.slice(ring * 8, ring * 8 + 8), petals = 5 + b[0] % 14, waves = 3 + b[1] % 17;
      const mid = r * (0.86 - ring * 0.2), high = r * (0.05 + b[2] / 255 * 0.09), low = r * (0.02 + b[3] / 255 * 0.05);
      const turn = b[4] / 255 * Math.PI * 2, shift = b[5] / 255 * Math.PI * 2, lines = 6 + b[6] % 5;
      c.strokeStyle = ring % 2 ? 'rgba(168, 132, 44, 0.24)' : 'rgba(31, 74, 44, 0.17)';
      for (let k = 0; k < lines; k++) {
        const step = k / lines * Math.PI * 2;
        c.beginPath();
        for (let i = 0; i <= 720; i++) {
          const a = i * Math.PI / 360, d = mid + high * Math.sin(petals * a + turn + step) + low * Math.sin(waves * a + shift - step);
          c.lineTo(d * Math.cos(a), d * Math.sin(a));
        }
        c.stroke();
      }
    }
    c.restore();
  }

  // Wax seal in warm earth red, stamped with the sprout and the mine terraces of icon.svg.
  function seal(c, x, y, r) {
    c.save();
    c.translate(x, y);
    // the edge of the wax: a circle with soft, uneven waves
    const wax = new Path2D();
    for (let i = 0; i < 360; i++) {
      const a = i * Math.PI / 180;
      const d = r * (1 + 0.026 * Math.sin(5 * a + 0.6) + 0.02 * Math.sin(8 * a + 2.1) + 0.012 * Math.sin(13 * a + 4));
      wax.lineTo(d * Math.cos(a), d * Math.sin(a));
    }
    wax.closePath();
    const shade = (r0, r1, from, to) => {
      const g = c.createRadialGradient(-r * 0.35, -r * 0.4, r0, 0, 0, r1);
      g.addColorStop(0, from); g.addColorStop(1, to);
      return g;
    };
    c.shadowColor = 'rgba(70, 30, 15, 0.45)'; c.shadowBlur = 16; c.shadowOffsetX = 5; c.shadowOffsetY = 8;
    c.fillStyle = shade(r * 0.1, r * 1.1, '#c9694a', '#8f3a24');
    c.fill(wax);
    c.shadowColor = 'transparent';
    c.save(); c.clip(wax);
    c.lineWidth = 9; c.strokeStyle = 'rgba(255, 214, 190, 0.35)'; c.translate(3, 4); c.stroke(wax);
    c.strokeStyle = 'rgba(80, 25, 10, 0.35)'; c.translate(-7, -9); c.stroke(wax);
    c.restore();
    // the stamped disc: dark on the upper edge, light on the lower edge
    const p = r * 0.78;
    c.fillStyle = shade(r * 0.1, p * 1.2, '#b4553a', '#9c432b');
    c.beginPath(); c.arc(0, 0, p, 0, 7); c.fill();
    c.lineWidth = 5;
    c.strokeStyle = 'rgba(80, 25, 10, 0.55)'; c.beginPath(); c.arc(0, 0, p, Math.PI * 0.8, Math.PI * 1.75); c.stroke();
    c.strokeStyle = 'rgba(255, 214, 190, 0.55)'; c.beginPath(); c.arc(0, 0, p, -Math.PI * 0.2, Math.PI * 0.75); c.stroke();
    c.beginPath(); c.arc(0, 0, p - 9, 0, 7); c.clip();
    // the icon, raised: shadow below, light above, then the wax colour
    const k = (p - 9) / 32;
    const icon = (dx, dy, colour) => {
      c.save();
      c.translate(dx, dy); c.scale(k, k); c.translate(-32, -33);
      c.fillStyle = c.strokeStyle = colour; c.lineWidth = 3.6; c.lineCap = 'round';
      c.fill(new Path2D('M-4 40 H12 V46 H21 V52 H43 V46 H52 V40 H68 V70 H-4 Z'));
      c.stroke(new Path2D('M32 50 V26'));
      c.fill(new Path2D('M32 35 C31 25 23 20 13 21 C13 30 21 36 32 35 Z'));
      c.fill(new Path2D('M32 29 C33 19 41 13 51 14 C51 23 43 30 32 29 Z'));
      c.restore();
    };
    icon(3, 4, 'rgba(80, 25, 10, 0.6)');
    icon(-2, -2.5, 'rgba(255, 218, 196, 0.75)');
    icon(0, 0, '#c2654a');
    c.restore();
  }

  const record = number => new URL(`../../graduates/?n=${number}`, document.querySelector('link[rel=canonical]').href).href;

  function draw(canvas, lang, w, { person, hub, n, of, number, now, print }) {
    const c = canvas.getContext('2d'), W = canvas.width, H = canvas.height, X = W / 2;
    const serif = '"Palatino Linotype", Palatino, "Book Antiqua", "URW Palladio L", P052, Georgia, "Noto Serif", "Noto Serif Ethiopic", "Noto Naskh Arabic", serif';
    const green = '#1f4a2c', gold = '#a8842c', ink = '#22281f', soft = '#5d6256';
    const latin = lang !== 'ar' && lang !== 'am';
    const line = (text, y, size, colour, { weight = 400, italic = false, space = 0 } = {}) => {
      const gap = latin ? space : 0;
      if ('letterSpacing' in c) c.letterSpacing = `${gap}px`;
      do { c.font = `${italic && latin ? 'italic ' : ''}${weight} ${size}px ${serif}`; size -= 2; } while (c.measureText(text).width > W - 400 && size > 18);
      c.fillStyle = colour;
      c.fillText(text, X + gap / 2, y);
    };
    const rule = (y, half) => {
      c.strokeStyle = c.fillStyle = gold; c.lineWidth = 2;
      c.beginPath(); c.moveTo(X - half, y); c.lineTo(X - 22, y); c.moveTo(X + 22, y); c.lineTo(X + half, y); c.stroke();
      c.beginPath(); c.moveTo(X, y - 9); c.lineTo(X + 9, y); c.lineTo(X, y + 9); c.lineTo(X - 9, y); c.fill();
    };
    // a frame whose corners are cut by a quarter circle
    const frame = (m, r, width) => {
      c.strokeStyle = gold; c.lineWidth = width;
      c.beginPath();
      c.arc(m, m, r, Math.PI / 2, 0, true);
      c.arc(W - m, m, r, Math.PI, Math.PI / 2, true);
      c.arc(W - m, H - m, r, -Math.PI / 2, Math.PI, true);
      c.arc(m, H - m, r, 0, -Math.PI / 2, true);
      c.closePath(); c.stroke();
    };
    const locale = { ar: 'ar-u-nu-latn-ca-gregory', am: 'am-u-nu-latn-ca-gregory' }[lang] || (lang === 'en' ? 'en-GB' : lang);
    // Browsers often have no Zulu dates and would use the language of the computer
    const zulu = ['Januwari', 'Februwari', 'Mashi', 'Ephreli', 'Meyi', 'Juni', 'Julayi', 'Agasti', 'Septhemba', 'Okthoba', 'Novemba', 'Disemba'];
    const date = lang === 'zu' ? `${zulu[now.getMonth()]} ${now.getDate()}, ${now.getFullYear()}`
      : new Intl.DateTimeFormat([locale, 'en-GB'], { dateStyle: 'long' }).format(now);
    // keeps a link in one piece inside right-to-left text
    const link = url => w.dir === 'rtl' ? `\u2066${url}\u2069` : url;
    c.direction = w.dir;
    c.textAlign = 'center';
    c.textBaseline = 'alphabetic';
    c.fillStyle = '#fcfaf4';
    c.fillRect(0, 0, W, H);
    rosette(c, X, 700, 460, print.bytes);
    c.strokeStyle = green; c.lineWidth = 10; c.strokeRect(36, 36, W - 72, H - 72);
    frame(64, 56, 4);
    frame(78, 56, 1.5);
    line(latin ? w.ct.toLocaleUpperCase(lang) : w.ct, 240, 96, green, { space: 26 });
    if (lang !== 'en') line(words.en.ct, 298, 36, soft, { italic: true });
    rule(345, 260);
    line(w.c1, 430, 42, soft, { italic: true });
    line(person, 565, 116, ink);
    c.strokeStyle = gold; c.lineWidth = 2; c.beginPath(); c.moveTo(480, 612); c.lineTo(W - 480, 612); c.stroke();
    line(w.c2, 692, 46, ink, { italic: true });
    line(w.topics.join('  ·  '), 757, 32, gold, { space: 3 });
    line(hub, 855, 48, ink);
    line(`${w.cs}: ${grade(n, of)}`, 932, 56, green, { weight: 700 });
    rule(1000, 160);
    line(w.ci, 1078, 42, green, { weight: 700 });
    line(`${w.cd}: ${date}`, 1130, 32, ink);
    line(`${w.cn}: ${number}`, 1172, 32, ink);
    line(`${w.fp}: ${link(print.short)}`, 1210, 26, ink);
    seal(c, 1655, 985, 150);
    line(`${w.cl} ${link(document.querySelector('link[rel=canonical]').href)}`, 1256, 25, soft);
    line(`${w.cr} ${link(record(number))}`, 1292, 25, soft);
  }
})();
