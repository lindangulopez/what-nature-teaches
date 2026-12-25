// Fingerprint of a certificate: SHA-256 of its number, name and grade, the way git names a commit by its content.
// Changing one letter changes the whole fingerprint.
async function fingerprint(number, person, grade) {
  const clean = s => String(s).normalize('NFC').trim().replace(/\s+/g, ' ');
  const text = ['What Nature Teaches', clean(number).toUpperCase(), clean(person), clean(grade)].join('\n');
  const bytes = new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text)));
  const hex = [...bytes].map(b => b.toString(16).padStart(2, '0')).join('');
  return { bytes, short: hex.slice(0, 16).replace(/(.{4})(?=.)/g, '$1 ') };
}
