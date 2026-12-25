// Certificate lookup (?n=number), profile search, and the prefilled GitHub request. Nothing is stored.
(() => {
  const ask = new URLSearchParams(location.search), number = (ask.get('n') || '').trim().toUpperCase();
  const cards = [...document.querySelectorAll('.graduate')];
  if (number) {
    const box = document.getElementById('lookup'), card = cards.find(c => c.dataset.number === number);
    if (card) {
      box.append(`Certificate ${number} is published: `, Object.assign(document.createElement('a'), { href: number + '/', textContent: card.querySelector('h3').textContent }), '.');
    } else box.textContent = `Certificate ${number.slice(0, 40)} is not published here. Publishing is optional, so ask the person who showed it to you.`;
    box.hidden = false;
    const issue = document.getElementById('issue'), url = new URL(issue.href);
    url.searchParams.set('number', number);
    for (const k of ['hub', 'grade']) if (ask.get(k)) url.searchParams.set(k, ask.get(k));
    issue.href = url;
    if (location.hash === '#publish') box.hidden = !card;
  }
  // Same calculation as on the certificate; it happens here, on the visitor's device.
  const check = document.getElementById('check');
  if (number) check.elements.number.value = number;
  check.addEventListener('submit', async ev => {
    ev.preventDefault();
    const v = k => check.elements[k].value.trim(), n = v('number').toUpperCase();
    const grade = `${parseFloat(v('grade').replace(',', '.'))}%`, plain = s => s.replace(/\s/g, '').toLowerCase();
    const real = await fingerprint(n, v('person'), grade), same = plain(real.short) === plain(v('print'));
    const published = cards.some(c => c.dataset.number === n);
    const out = document.getElementById('checked');
    out.textContent = (same ? 'The fingerprint matches the number, the name and the grade.' : 'The fingerprint does not match. Check the spelling, or ask to see the original certificate.')
      + (same ? published ? ' This certificate is also published here.' : ' It is not published here, so ask me if you need to be sure.' : '');
    out.hidden = false;
  });
  const form = document.getElementById('filter');
  if (!form) return;
  form.addEventListener('submit', ev => ev.preventDefault());
  form.addEventListener('input', () => {
    const q = form.elements.q.value.trim().toLowerCase(), hub = form.elements.hub.value;
    cards.forEach(c => { c.hidden = (hub && c.dataset.hub !== hub) || !c.textContent.toLowerCase().includes(q); });
    document.getElementById('none').hidden = cards.some(c => !c.hidden);
  });
})();
