// Draws an avatar from a short code such as "4-2-0-1-0-3-0-0-0-1-2-1-3". Used by the avatar page and by src/build.mjs.
// To keep old codes valid: add new choices at the end of a list, and new groups at the end of GROUPS.
(root => {
  const PAINT = [['green', '#2e6b3a'], ['red earth', '#a8452c'], ['ochre', '#d99a2b'], ['blue', '#2a5f9e'], ['purple', '#6b3f86'], ['pink', '#d0648a'], ['white', '#f4f1e8'], ['black', '#2b2b2b']];
  const GROUPS = [
    ['Skin', 'Peau', [['deepest', '#3b2219'], ['deep', '#54301f'], ['dark brown', '#6f4329'], ['brown', '#8d5a36'], ['light brown', '#ad7748'], ['tan', '#c99566'], ['light', '#e3b68d'], ['lightest', '#f3d3b6']], 'paint'],
    ['Hair', 'Cheveux', ['none', 'short', 'afro', 'braids', 'locs', 'cornrows', 'curls', 'bun', 'bob', 'long', 'long curls']],
    ['Hair colour', 'Couleur des cheveux', [['black', '#1d1613'], ['dark brown', '#3d2519'], ['brown', '#6b4226'], ['auburn', '#8f3f1f'], ['blond', '#cfa157'], ['grey', '#8b8a87'], ['white', '#e6e3dc'], ['henna red', '#a52f22']], 'paint'],
    ['Headwear', 'Coiffe', ['none', 'hard hat', 'sun hat', 'cap', 'headwrap', 'hijab', 'kufi', 'turban']],
    ['Headwear colour', 'Couleur de la coiffe', PAINT, 'paint'],
    ['Face', 'Expression', ['smile', 'big smile', 'calm']],
    ['Beard', 'Barbe', ['none', 'moustache', 'short beard', 'full beard']],
    ['Glasses', 'Lunettes', ['none', 'round', 'square', 'sunglasses']],
    ['Extras', 'Détails', ['none', 'earrings', 'hearing aid', 'necklace']],
    ['Clothes', 'Vêtements', ['T-shirt', 'shirt', 'safety vest', 'printed cloth']],
    ['Clothes colour', 'Couleur des vêtements', PAINT, 'paint'],
    ['Background', 'Fond', [['sand', '#ead9b8'], ['leaf', '#bcd8b0'], ['sky', '#b9d9e8'], ['clay', '#e2b39a'], ['lilac', '#d8cbe6'], ['sun', '#f5d77a']], 'paint'],
    ['Topic', 'Thème', ['none', 'trust', 'land', 'water', 'knowledge', 'local wealth']],
    ['Drawing style', 'Style du dessin', ['simple', 'modern', 'modern, plain']]
  ];
  const START = '3-1-0-0-0-0-0-0-0-0-0-0-0';
  const shade = (hex, k) => '#' + [1, 3, 5].map(i => Math.max(0, Math.min(255, Math.round(parseInt(hex.slice(i, i + 2), 16) * k))).toString(16).padStart(2, '0')).join('');
  function parse(code) {
    if (!/^\d{1,2}(-\d{1,2}){1,30}$/.test(code || '')) return null;
    const n = String(code).split('-').map(Number);
    if (n.length > GROUPS.length || n.some((x, i) => x >= GROUPS[i][2].length)) return null;
    while (n.length < GROUPS.length) n.push(0);
    return n;
  }
  const describe = code => { const n = parse(code); return n && GROUPS.map(([name, , o], i) => { const c = o[n[i]], t = Array.isArray(c) ? c[0] : c; return t === 'none' ? '' : `${name.toLowerCase()}: ${t}`; }).filter(Boolean).join(', '); };
  function draw(code, label) {
    const n = parse(code); if (!n) return '';
    const pick = i => GROUPS[i][2][n[i]], col = i => pick(i)[1];
    const skin = col(0), dark = shade(skin, 0.8), hair = pick(1), hc = col(2), hs = shade(hc, hc < '#4' ? 1.7 : 0.8), hat = pick(3), kc = col(4), ks = shade(kc, n[4] === 7 ? 1.8 : 0.78), cc = col(10), cs = shade(cc, n[10] === 7 ? 1.8 : 0.78);
    const p = (d, f, more = '') => `<path d="${d}" fill="${f}" ${more}/>`, o = (x, y, a, b, f) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}"/>`;
    const l = (d, c, w, more = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" ${more}/>`;
    const wrapped = hat === 'hijab', covered = hat !== 'none';
    const modern = n[13] > 0, plain = n[13] === 2, light = shade(skin, 1.16);
    let s = `<rect width="200" height="200" fill="${col(11)}"/>`;
    // hair behind the head
    if (!wrapped) {
      if (hair === 'afro') s += covered ? o(100, 94, 54, 34, hc) : o(100, 74, 56, 54, hc);
      if (hair === 'curls') s += [[60, 104], [57, 86], [62, 68], [138, 68], [143, 86], [140, 104], [66, 118], [134, 118]].map(([x, y]) => o(x, y, 14, 14, hc)).join('');
      if (hair === 'long') s += p('M58 84 C54 40 146 40 142 84 L148 160 L52 160Z', hc);
      if (hair === 'long curls') s += p('M54 70 C50 36 150 36 146 70 L160 156 L40 156Z', hc) + [[54, 72], [48, 88], [44, 104], [40, 120], [38, 136], [42, 152], [54, 162], [68, 160], [146, 72], [152, 88], [156, 104], [160, 120], [162, 136], [158, 152], [146, 162], [132, 160]].map(([x, y]) => o(x, y, 13, 12, hc)).join('') + [50, 60, 140, 150].map(x => l(`M${x} 78 q-7 8 0 16 q7 8 0 16 q-7 8 0 16 q7 8 0 16 q-7 8 0 14`, hs, 2.5)).join('');
      if (hair === 'bob') s += p('M57 84 C54 40 146 40 143 84 L146 122 Q136 132 124 126 L76 126 Q64 132 54 122Z', hc);
      if (hair === 'braids') s += [56, 66, 76, 124, 134, 144].map(x => l(`M${x < 100 ? 72 : 128} 74 Q${x} 90 ${x} 164`, hc, 9) + l(`M${x} 100 V162`, hs, 3, 'stroke-dasharray="1 8"')).join('');
      if (hair === 'locs') s += [52, 61, 70, 79, 121, 130, 139, 148].map((x, i) => l(`M${x < 100 ? 74 : 126} 70 Q${x} 84 ${x} ${i % 2 ? 138 : 146}`, hc, 9)).join('');
      if (hair === 'bun' && !covered) s += o(100, 36, 19, 17, hc);
    }
    // neck, clothes
    s += p('M84 122 H116 V152 Q100 166 84 152Z', dark);
    s += p('M24 200 C26 166 56 154 84 148 Q100 164 116 148 C144 154 174 166 176 200Z', cc);
    const cl = pick(9);
    if (cl === 'T-shirt') s += l('M84 149 Q100 166 116 149', cs, 4);
    if (cl === 'shirt') s += p('M84 146 L100 164 L86 178 L74 152Z M116 146 L100 164 L114 178 L126 152Z', cs) + l('M100 166 V200', cs, 2.5) + o(100, 184, 2, 2, cs);
    if (cl === 'safety vest') s += p('M52 160 L76 151 L92 200 H44Z M148 160 L124 151 L108 200 H156Z', '#f47b20') + p('M61 157 L69 154 L82 200 H72Z M139 157 L131 154 L118 200 H128Z', '#f2f0d0') + p('M46 184 H87 L90 193 H45Z M154 184 H113 L110 193 H155Z', '#f2f0d0');
    if (cl === 'printed cloth') s += l('M42 174 l10 -8 l10 8 l10 -8 l10 8 l10 -8 l10 8 l10 -8 l10 8 l10 -8 l10 8 l10 -8 l8 7', '#f5d77a', 3.5) + l('M30 192 l10 -8 l10 8 l10 -8 l10 8 l10 -8 l10 8 l10 -8 l10 8 l10 -8 l10 8 l10 -8 l10 8 l10 -8 l10 8', '#f4f1e8', 3.5) + l('M84 149 Q100 166 116 149', '#f5d77a', 4);
    // head
    if (modern) s += p('M84 126 Q100 148 116 126 V139 Q100 156 84 139Z', '#000', 'opacity=".16"') + o(66, 95, 4.5, 8, dark) + o(134, 95, 4.5, 8, dark) + p('M66 82 C66 54 81 46 100 46 C119 46 134 54 134 82 C134 104 127 120 114 131 Q100 141 86 131 C73 120 66 104 66 82Z', skin) + p('M118 50 C130 56 134 68 134 82 C134 104 127 120 114 131 Q107 136.5 100 137 C116 126 125 100 118 50Z', '#000', 'opacity=".07"') + (plain ? '' : o(79, 105, 7, 4.5, light + '88') + o(121, 105, 7, 4.5, light + '66'));
    else s += o(64, 97, 7, 10, dark) + o(136, 97, 7, 10, dark) + p('M64 84 C64 54 80 46 100 46 C120 46 136 54 136 84 C136 118 120 138 100 138 C80 138 64 118 64 84Z', skin);
    const beard = pick(6), lip = n[0] < 3 ? '#c4756a' : '#a14b43';
    if (beard === 'full beard') s += p('M64 92 C64 130 82 150 100 150 C118 150 136 130 136 92 C131 108 122 110 114 108 Q100 103 86 108 C78 110 69 108 64 92Z', hc);
    if (beard === 'short beard') s += p('M65 96 C67 126 84 141 100 141 C116 141 133 126 135 96 C131 116 122 118 114 126 Q100 134 86 126 C78 118 69 116 65 96Z', hc);
    if (beard !== 'none') s += p('M82 113 Q91 104 100 108 Q109 104 118 113 Q108 113 100 112 Q92 113 82 113Z', hc);
    // face
    if (modern) {
      const brow = hair === 'none' && n[2] === 6 ? dark : shade(hc, 0.9), line = shade(skin, 0.36), mid = shade(skin, 0.68), up = plain ? shade(skin, 0.62) : n[0] < 3 ? '#8f4a48' : '#8c3f3d', low = plain ? shade(skin, 0.8) : n[0] < 3 ? '#b56a66' : '#b05a55', face = pick(5);
      const both = d => d + `<g transform="matrix(-1 0 0 1 200 0)">${d}</g>`;
      s += both(p(plain ? 'M74 82.5 Q82 74.5 92.5 78.5 Q93.2 81.8 92 82.6 Q82.5 79.6 74 82.5Z' : 'M74.5 82.5 Q82 75.5 92 79.5 Q92.6 81.6 91.4 82 Q82.5 79 74.5 82.5Z', brow) + p('M76.5 91.5 Q84 84.5 91.5 92.5 Q84 96.5 76.5 91.5Z', '#fbf7f2') + o(84.2, 91, 3.3, 3.5, '#2a1810') + o(85.2, 89.8, 0.9, 0.9, '#fff') + l('M75 91 Q83.5 83.8 91.8 92.3', line, plain ? 1.5 : 2.2) + (plain ? '' : l('M78 85.5 Q84 82.3 90 86.5', mid, 1)));
      s += l('M94.5 107 Q97 110 100 109 Q103 110 105.5 107', mid, 2) + l('M103.5 92 Q104.5 99 105 103', mid, 1.2, 'opacity=".45"');
      if (face === 'big smile') s += p('M87 117.5 Q100 121 113 117.5 Q109 128.5 100 128.5 Q91 128.5 87 117.5Z', up) + p('M89.5 118.8 Q100 121.6 110.5 118.8 Q107.5 124.6 100 124.6 Q92.5 124.6 89.5 118.8Z', '#fff');
      else { const y = face === 'calm' ? 120.5 : 117, d = face === 'calm' ? 3 : 7, bottom = plain ? y + d + 2 : 128; s += p(`M86.5 ${y} Q95 117.5 100 118.8 Q105 117.5 113.5 ${y} Q100 ${y + d} 86.5 ${y}Z`, up) + p(`M86.5 ${y} Q100 ${y + d} 113.5 ${y} Q108 ${bottom} 100 ${bottom} Q92 ${bottom} 86.5 ${y}Z`, low) + (face === 'calm' ? '' : both(l('M85.5 115.5 Q84.8 117 85.8 118.5', mid, 1.4))); }
    } else {
      s += l('M77 80 Q84 75 91 79', hair === 'none' && n[2] === 6 ? dark : shade(hc, 0.9), 3) + l('M109 79 Q116 75 123 80', shade(hc, 0.9), 3);
      s += [84, 116].map(x => o(x, 90, 5.4, 5, '#fff') + o(x, 90, 3.3, 3.5, '#22150f') + o(x + 1.2, 88.8, 1, 1, '#fff')).join('');
      s += l('M96 104 Q100 107.5 104 104', dark, 3);
      const face = pick(5);
      s += face === 'big smile' ? p('M85 116 Q100 121 115 116 Q111 131 100 131 Q89 131 85 116Z', '#7a2b2b') + p('M88 117.5 Q100 121.5 112 117.5 Q111 123 100 123 Q89 123 88 117.5Z', '#fff') : l(face === 'calm' ? 'M90 121 Q100 122.5 110 121' : 'M87 118 Q100 129 113 118', lip, 3.6);
    }
    // hair on the head
    if (!wrapped && hair !== 'none') {
      const cap = 'M62 92 C56 52 78 40 100 40 C122 40 144 52 138 92 C136 76 130 68 120 63 Q100 57 80 63 C70 68 64 76 62 92Z';
      if (hair === 'curls') s += [[68, 66], [77, 54], [90, 47], [104, 46], [118, 50], [129, 61], [84, 62], [100, 59], [116, 62]].map(([x, y]) => o(x, y, 11, 10, hc)).join('');
      else if (hair === 'long curls') s += p('M61 100 C52 46 78 36 100 36 C122 36 148 46 139 100 C138 80 130 66 104 54 C84 62 68 74 61 100Z', hc) + [[66, 62], [76, 49], [90, 41], [106, 40], [121, 46], [133, 60], [61, 76], [139, 76], [59, 92], [141, 92], [58, 108], [142, 108]].map(([x, y]) => o(x, y, 10, 9, hc)).join('');
      else if (hair === 'long' || hair === 'bob') s += p('M61 98 C54 50 78 38 100 38 C122 38 146 50 139 98 C137 78 128 68 108 58 C96 70 72 72 61 98Z', hc);
      else s += p(cap, hc);
      if (hair === 'cornrows' || hair === 'braids') s += [78, 89, 100, 111, 122].map(x => l(`M${x} 62 Q${100 + (x - 100) * 0.8} 50 ${100 + (x - 100) * 0.55} 42`, shade(skin, 0.9), 1.8)).join('');
    }
    // headwear
    if (hat === 'hard hat') s += p('M60 70 C60 36 80 26 100 26 C120 26 140 36 140 70Z', kc) + p('M92 27 Q100 20 108 27 V68 H92Z', ks) + p('M50 69 H150 Q152 78 142 78 H58 Q48 78 50 69Z', ks);
    if (hat === 'sun hat') s += p('M68 66 C66 34 82 26 100 26 C118 26 134 34 132 66Z', kc) + o(100, 66, 66, 11, kc) + p('M67 56 Q100 66 133 56 V64 Q100 74 67 64Z', ks);
    if (hat === 'cap') s += p('M62 70 C60 38 80 30 100 30 C120 30 140 38 138 70 Q100 58 62 70Z', kc) + p('M66 68 Q100 54 134 68 Q146 82 100 77 Q54 82 66 68Z', ks) + o(100, 31, 4, 3, ks);
    if (hat === 'headwrap') s += o(86, 24, 18, 13, ks) + o(114, 24, 18, 13, kc) + p('M60 80 C52 40 78 26 100 26 C122 26 148 40 140 80 C128 60 72 60 60 80Z', kc) + l('M66 64 Q96 40 132 40', ks, 3) + l('M72 54 Q92 36 118 33', ks, 3) + o(100, 26, 8, 8, ks);
    if (hat === 'hijab') s += p('M100 32 C58 32 52 70 55 110 C57 140 48 158 44 176 Q100 200 156 176 C152 158 143 140 145 110 C148 70 142 32 100 32Z M100 58 C122 58 130 74 130 94 C130 118 116 134 100 134 C84 134 70 118 70 94 C70 74 78 58 100 58Z', kc, 'fill-rule="evenodd"') + l('M68 132 Q96 160 146 152', ks, 3) + l('M60 146 Q90 178 136 172', ks, 3);
    if (hat === 'kufi') s += p('M63 68 L67 38 Q100 26 133 38 L137 68 Q100 54 63 68Z', kc) + l('M68 56 l8 -7 l8 5 l8 -7 l8 5 l8 -5 l8 7 l8 -5 l8 7', n[4] === 2 ? '#a8452c' : '#d99a2b', 3);
    if (hat === 'turban') s += p('M58 74 C46 34 76 20 100 20 C124 20 154 34 142 74 Q122 54 100 66 Q78 54 58 74Z', kc) + l('M60 62 Q84 34 124 27', ks, 3) + l('M140 62 Q116 34 76 27', ks, 3) + l('M66 46 Q80 34 92 30', ks, 3);
    // glasses, extras, topic
    const g = pick(7), frame = '#2a2422', arms = l('M68 89 L64 88 M132 89 L136 88 M96 89 Q100 86 104 89', frame, 2.6);
    if (g === 'round') s += [84, 116].map(x => `<circle cx="${x}" cy="90" r="12" fill="#fff" fill-opacity=".18" stroke="${frame}" stroke-width="2.6"/>`).join('') + arms;
    if (g === 'square') s += [71, 104].map(x => `<rect x="${x}" y="81" width="25" height="19" rx="4" fill="#fff" fill-opacity=".18" stroke="${frame}" stroke-width="2.6"/>`).join('') + arms;
    if (g === 'sunglasses') s += p('M70 82 H97 Q98 101 84 101 Q70 101 70 82Z M103 82 H130 Q130 101 116 101 Q102 101 103 82Z', '#1c1a1a') + l('M68 84 H132', frame, 3);
    const x = pick(8);
    if (x === 'earrings' && !wrapped) s += [63, 137].map(a => `<circle cx="${a}" cy="113" r="5" fill="none" stroke="#e0b13c" stroke-width="2.6"/>`).join('');
    if (x === 'hearing aid' && !wrapped) s += l('M139 88 Q147 94 141 106', '#3a6ea5', 4.5) + l('M141 106 Q138 108 135 101', '#cfe0ee', 2.2);
    if (x === 'necklace' && !wrapped) s += l('M80 154 Q100 184 120 154', '#e0b13c', 5, 'stroke-dasharray="0.1 7"');
    const t = pick(12);
    if (t !== 'none') {
      s += '<g transform="translate(6.6 18.6) scale(.85)">' + `<circle cx="164" cy="164" r="24" fill="#fffdf6" stroke="#2e6b3a" stroke-width="3"/>`;
      s += { trust: o(157, 158, 5, 5, '#a8452c') + o(171, 158, 5, 5, '#2e6b3a') + p('M148 176 Q148 165 157 165 Q164 165 164 172 Q164 165 171 165 Q180 165 180 176Z', '#6f4329'),
        land: l('M164 178 V160', '#2e6b3a', 3.5) + p('M164 164 Q150 164 150 151 Q164 151 164 164Z M164 160 Q178 160 178 148 Q164 148 164 160Z', '#2e6b3a'),
        water: p('M164 146 Q178 163 176 169 A12 12 0 0 1 152 169 Q150 163 164 146Z', '#2a7fb8'),
        knowledge: p('M164 155 Q156 149 147 152 V174 Q156 171 164 177 Q172 171 181 174 V152 Q172 149 164 155Z', '#d99a2b') + l('M164 156 V175', '#7a5310', 2),
        'local wealth': p('M150 160 H178 L174 178 H154Z', '#a8452c') + l('M154 160 Q164 142 174 160', '#a8452c', 3) + l('M153 167 H175', '#f5d77a', 2.4) }[t] + '</g>';
    }
    const esc = v => String(v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" ${label ? `role="img" aria-label="${esc(label)}"` : 'aria-hidden="true"'}>${s}</svg>`;
  }
  root.WNTAvatar = { GROUPS, START, parse, draw, describe };
})(globalThis);
