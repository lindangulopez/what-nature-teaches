// The page shell shared by the hub pages and the graduates' pages.
export const SITE='https://lindangulopez.github.io/what-nature-teaches/';
export const e=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
export function page({path,up,lang,title,desc,main,script=''}){
  return `<!DOCTYPE html>
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <link rel="canonical" href="${SITE}${path}">
  <link rel="icon" href="${up}favicon.ico" sizes="any">
  <link rel="icon" href="${up}icon.svg" type="image/svg+xml">
  <link rel="apple-touch-icon" href="${up}apple-touch-icon.png">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${e(title)}</title>
  <meta name="description" content="${e(desc)}">
  <link rel="stylesheet" href="${up}style.css">
  <link rel="stylesheet" href="${up}hubs/hub.css">
</head>
<body id="top">
  <header class="site">
    <nav aria-label="Main">
      <a class="brand" href="${up}">Restoring land after mining</a>
      <a href="${up}vocational-training/">Vocational training</a>
      <a href="${up}hubs/">Hubs</a>
      <a href="${up}graduates/">People</a>
      <a href="${up}governance/">Governance</a>
    </nav>
  </header>

  <main>
    ${main}
  </main>

  <footer dir="ltr" lang="en">
    <p>A personal project by Linda Angulo Lopez. The views here are my own, not those of my employer.</p>
    <p class="foot-links"><a href="${up}references/">References</a> · <a href="${up}privacy.html">Privacy note</a> · <a href="${up}terms.html">Terms of use</a> · Contact me on <a href="https://www.linkedin.com/in/lindangulopez">LinkedIn</a> or through <a href="https://arcg.is/ej8ba1">the contact form</a>.</p>
  </footer>
  <a class="to-top" href="#top" aria-label="Back to the top">↑ Top</a>
${script}<script data-goatcounter="https://whatnatureteaches.goatcounter.com/count" async src="https://gc.zgo.at/count.js"></script>
</body>
</html>
`;}
