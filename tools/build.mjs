// Genera le pagine interne, sitemap.xml, llms.txt e i blocchi SEO di index.html.
// Uso: node tools/build.mjs   (nessuna dipendenza, Node 18+)
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITO, AZIENDA as A, ZONE, wiki } from './dati.mjs';
import { SERVIZI, CANTIERI, ZONA_PAGINA, FAQ_PAGINA } from './contenuti.mjs';
import { ZONE_PAGINE } from './zone.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const HOME_AGGIORNATA = '2026-12-17';
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const testo = (s) => s.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').replace(/ ([.,;:)])/g, '$1').trim();
const url = (slug = '') => `${SITO}/${slug ? slug + '/' : ''}`;
const urlMd = (slug) => `${SITO}/${slug || 'index'}.md`;
const ID = { azienda: `${SITO}/#impresa`, sito: `${SITO}/#sito` };
const scrivi = (p, s) => { const f = join(ROOT, p); mkdirSync(dirname(f), { recursive: true }); writeFileSync(f, s); };
const servizio = (id) => SERVIZI.find((s) => s.id === id);
const cantiere = (slug) => { const c = CANTIERI.find((x) => x.slug === slug); if (!c) throw new Error('Cantiere mancante: ' + slug); return c; };
const urlCantiere = (c) => `lavori/${c.slug}`;

// ---------- immagini ----------
function misura(nome) { // dimensioni reali lette dal JPEG
  const b = readFileSync(join(ROOT, `assets/${nome}.jpg`));
  for (let i = 2; i < b.length;) {
    if (b[i] !== 0xff) { i++; continue; }
    const m = b[i + 1];
    if (m >= 0xc0 && m <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(m)) return { h: b.readUInt16BE(i + 5), w: b.readUInt16BE(i + 7) };
    i += 2 + b.readUInt16BE(i + 2);
  }
  throw new Error('JPEG non leggibile: ' + nome);
}
function img(nome, alt, { sizes = '(max-width: 720px) 100vw, 50vw', cls = '', eager = false } = {}) {
  const { w, h } = misura(nome);
  const set = [`/assets/img/${nome}-700.webp 700w`];
  if (existsSync(join(ROOT, `assets/img/${nome}.webp`))) set.push(`/assets/img/${nome}.webp ${w}w`);
  return `<img src="/assets/img/${nome}-700.webp" srcset="${set.join(', ')}" sizes="${sizes}" width="${w}" height="${h}" alt="${esc(alt)}"${cls ? ` class="${cls}"` : ''} ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
}

// ---------- dati strutturati ----------
const pulisci = (o) => Object.fromEntries(Object.entries(o).filter(([, v]) => v !== '' && v != null && !(Array.isArray(v) && !v.length)));
const citta = (c) => ({ '@type': 'City', name: c, sameAs: wiki(c) });
const aree = ZONE.map(([c]) => citta(c));
const impresa = pulisci({
  '@type': 'GeneralContractor', '@id': ID.azienda,
  name: A.nome, legalName: A.ragioneSociale, url: url(), telephone: A.telefono, email: A.email,
  vatID: `IT${A.piva}`, taxID: A.piva,
  description: 'Impresa edile di Carrara: ristrutturazioni, rifacimento facciate, terrazzi e impermeabilizzazioni, intonaci, tinteggiature e opere murarie.',
  address: { '@type': 'PostalAddress', streetAddress: A.via, postalCode: A.cap, addressLocality: A.citta, addressRegion: A.provincia, addressCountry: 'IT' },
  logo: `${SITO}/assets/logo.jpg`,
  image: ['lavoro-facciata-1', 'lavoro-terrazzo-mare-2', 'lavoro-muro-3-finito'].map((n) => `${SITO}/assets/${n}.jpg`),
  areaServed: aree,
  openingHours: A.orari, sameAs: A.profili,
  founder: A.titolare ? { '@type': 'Person', name: A.titolare } : null,
  identifier: A.rea ? { '@type': 'PropertyValue', propertyID: 'REA', value: A.rea } : null,
  contactPoint: { '@type': 'ContactPoint', contactType: 'Preventivi e sopralluoghi', telephone: A.telefono, email: A.email, availableLanguage: 'it' },
  hasOfferCatalog: { '@type': 'OfferCatalog', name: 'Servizi', itemListElement: SERVIZI.map((s) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', '@id': `${url(s.slug)}#servizio`, name: s.nome, url: url(s.slug) } })) },
});
const sitoLd = { '@type': 'WebSite', '@id': ID.sito, url: url(), name: A.nome, inLanguage: 'it-IT', publisher: { '@id': ID.azienda } };
const briciole = (trail) => ({ '@type': 'BreadcrumbList', itemListElement: trail.map(([nome, slug], i) => ({ '@type': 'ListItem', position: i + 1, name: nome, item: url(slug) })) });
const faqLd = (lista, slug) => ({ '@type': 'FAQPage', '@id': `${url(slug)}#faq`, mainEntity: lista.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: testo(a) } })) });
const ld = (graph) => `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c')}</script>`;

// ---------- testata e piede ----------
function seoHead({ slug, title, description, foto = 'lavoro-facciata-1', graph, noindex }) {
  const og = `assets/og/${(slug || 'home').replace(/\//g, '-')}.jpg`;
  const social = existsSync(join(ROOT, og)) ? { f: og, w: 1200, h: 630 } : { f: `assets/${foto}.jpg`, ...misura(foto) };
  return `<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
${noindex ? '<meta name="robots" content="noindex, follow">' : '<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1">'}
<link rel="canonical" href="${url(slug)}">${noindex ? '' : `\n<link rel="alternate" type="text/markdown" href="${urlMd(slug)}">`}
<meta property="og:type" content="website">
<meta property="og:locale" content="it_IT">
<meta property="og:site_name" content="${A.nome}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${url(slug)}">
<meta property="og:image" content="${SITO}/${social.f}">
<meta property="og:image:width" content="${social.w}">
<meta property="og:image:height" content="${social.h}">
<meta property="og:image:alt" content="${esc(title)}">
<meta name="twitter:card" content="summary_large_image">
${graph ? ld(graph) : ''}`.trim();
}
const legale = [A.ragioneSociale, `${A.via}, ${A.cap} ${A.citta} (${A.provincia})`, `P. IVA ${A.piva}`, A.rea && `REA ${A.rea}`, A.capitaleSociale && `Cap. soc. ${A.capitaleSociale}`].filter(Boolean).join(' · ');
const footer = `<footer class="footer">
  <div class="container footer-inner">
    <div class="footer-brand">
      <img src="/assets/logo-transparent.png" alt="${A.nome}" class="footer-logo" width="326" height="261" loading="lazy">
      <p>Impresa edile a Carrara. Ristrutturazioni ed edilizia generale.</p>
    </div>

    <nav class="footer-nav" aria-label="Servizi">
      ${SERVIZI.map((s) => `<a href="/${s.slug}/">${s.nome}</a>`).join('\n      ')}
    </nav>

    <nav class="footer-nav" aria-label="Altre pagine">
      <a href="/lavori/">Lavori</a>
      <a href="/zone/">Dove lavoriamo</a>
      <a href="/domande-frequenti/">Domande frequenti</a>
      <a href="/#chi-siamo">Chi siamo</a>
      <a href="/#contatti">Contatti</a>
    </nav>

    <div class="footer-contact">
      <a href="tel:${A.telefono}">${A.telefonoLeggibile}</a>
      <a href="${A.whatsapp}" target="_blank" rel="noopener">WhatsApp</a>
      <a href="mailto:${A.email}">${A.email}</a>
    </div>
  </div>
  <div class="container footer-bottom">
    <p>&copy; <span id="year">2026</span> ${legale} · <a href="/privacy/">Privacy</a></p>
    <p class="footer-credit">Powered by SitiPerTutti</p>
    <a class="footer-credit-cta" href="https://sitipertutti.eu/#contatti" target="_blank" rel="noreferrer">Contattaci</a>
  </div>
</footer>`;

const index = readFileSync(join(ROOT, 'index.html'), 'utf8');
const ritaglia = (re, nome) => { const m = index.match(re); if (!m) throw new Error('Non trovo in index.html: ' + nome); return m[0]; };
// Testata, icona WhatsApp e lightbox arrivano dalla home: una modifica lì vale ovunque.
const header = ritaglia(/<header class="header"[\s\S]*?<\/header>/, 'header')
  .replace(/href="#top"/, 'href="/"').replace(/href="#/g, 'href="/#').replace(/src="assets\//g, 'src="/assets/');
const lightbox = ritaglia(/<div class="lightbox"[\s\S]*?<\/div>/, 'lightbox');
const iconaWa = ritaglia(/<svg class="icon"[\s\S]*?<\/svg>/, 'icona WhatsApp');
const base = (p) => `<link rel="icon" type="image/png" href="/assets/favicon.png">
<link rel="apple-touch-icon" href="/assets/favicon.png">
<link rel="preload" href="/assets/fonts/archivo-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/css/fonts.css">
<link rel="stylesheet" href="/css/style.css">${p ? '\n<link rel="stylesheet" href="/css/pages.css">' : ''}`;

const btnWa = (cls, t) => `<a href="${A.whatsapp}" target="_blank" rel="noopener" class="btn ${cls}">${iconaWa} ${t}</a>`;
const cta = `<section class="cta-banner">
    <div class="container cta-banner-inner">
      <div>
        <h2>Hai un progetto in mente?</h2>
        <p>Raccontaci il tuo lavoro: il sopralluogo e il preventivo sono gratuiti.</p>
      </div>
      ${btnWa('btn-light', 'Contattaci su WhatsApp')}
    </div>
  </section>`;

const data = (d) => new Date(d + 'T12:00:00Z').toLocaleDateString('it-IT', { day: 'numeric', month: 'long', year: 'numeric' });
const aggiornato = (d) => `<p class="updated">Pagina aggiornata il <time datetime="${d}">${data(d)}</time>.</p>`;

const elencoSocial = [];
function pagina({ slug, title, description, foto, trail, h1, lead, corpo, graph = [], aggiornato: d, noindex, azioni = true, file }) {
  if (!noindex) elencoSocial.push({ file: slug.replace(/\//g, '-'), titolo: h1, foto: foto || 'lavoro-facciata-1' });
  const trailLd = trail.length > 1 ? [briciole(trail)] : [];
  const webpage = { '@type': 'WebPage', '@id': `${url(slug)}#pagina`, url: url(slug), name: title, description, inLanguage: 'it-IT', isPartOf: { '@id': ID.sito }, about: { '@id': ID.azienda }, ...(d ? { dateModified: d } : {}) };
  scrivi(file || `${slug}/index.html`, `<!DOCTYPE html>
<!-- Generata da tools/build.mjs: modifica tools/contenuti.mjs, non questo file -->
<html lang="it">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
${seoHead({ slug, title, description, foto, noindex, graph: noindex ? null : [impresa, sitoLd, webpage, ...trailLd, ...graph] })}
${base(true)}
</head>
<body>

<a class="skip-link" href="#main">Vai al contenuto</a>

${header}

<main id="main">
  <section class="hero page-hero">
    <div class="hero-bg" aria-hidden="true"></div>
    <div class="container">
      <nav class="breadcrumb" aria-label="Percorso"><ol>${trail.map(([n, s], i) => (i === trail.length - 1 ? `<li aria-current="page">${n}</li>` : `<li><a href="/${s ? s + '/' : ''}">${n}</a></li>`)).join('')}</ol></nav>
      <h1>${h1}</h1>
      <p class="hero-lead">${lead}</p>
      ${azioni ? `<div class="hero-actions">${btnWa('btn-primary', 'Scrivici su WhatsApp')} <a href="/#contatti" class="btn btn-ghost-light">Richiedi un sopralluogo</a></div>` : ''}
    </div>
  </section>
${corpo}
  ${cta}
</main>

${footer}

${lightbox}
<script src="/js/script.js"></script>
</body>
</html>
`);
}

const faqHtml = (lista) => `<div class="faq">${lista.map(([q, a]) => `
        <details open><summary>${q}</summary><p>${a}</p></details>`).join('')}
      </div>`;

function galleria(c, { link = false } = {}) {
  const foto = link ? c.foto.slice(0, c.steps ? 3 : 2) : c.foto;
  const sizes = foto.length === 1 ? '(max-width: 720px) 100vw, 560px' : foto.length === 3 ? '(max-width: 720px) 34vw, 380px' : '(max-width: 720px) 50vw, 560px';
  return `<div class="work-photos${c.steps || foto.length === 3 ? ' work-photos-steps' : ''} work-photos-${foto.length}">
${foto.map(([n, alt, cap], i) => `            <button type="button" class="work-photo" data-group="${c.slug}" data-full="/assets/${n}.jpg" data-caption="${esc(cap)}">${img(n, alt, { sizes })}${c.steps ? `<span class="work-step-tag">${c.steps[i]}</span>` : ''}</button>`).join('\n')}
          </div>`;
}
const card = (c) => `<article class="work-card">
          ${galleria(c, { link: true })}
          <div class="work-info">
            <h3><a href="/${urlCantiere(c)}/">${c.h1}</a></h3>
            <p>${c.breve}</p>
          </div>
        </article>`;

// ---------- pagine servizio ----------
for (const s of SERVIZI) {
  const cs = s.cantieri.map(cantiere);
  pagina({
    ...s, trail: [['Home', ''], [s.nome, s.slug]], foto: cs[0].foto[0][0],
    graph: [
      { '@type': 'Service', '@id': `${url(s.slug)}#servizio`, name: s.nome, serviceType: s.nome, description: testo(s.lead), url: url(s.slug), provider: { '@id': ID.azienda }, areaServed: aree, image: cs.map((c) => `${SITO}/assets/${c.foto[0][0]}.jpg`) },
      faqLd(s.faq, s.slug),
    ],
    corpo: `
  <section class="section section-tight">
    <div class="container prose">${s.corpo}
<h2>Dove lavoriamo</h2>
<p>${s.zona}</p>
<p>Vedi tutti i comuni nella pagina <a href="/zone/">dove lavoriamo</a>.</p>
${aggiornato(s.aggiornato)}
    </div>
  </section>

  <section class="section section-alt section-tight">
    <div class="container">
      <p class="section-eyebrow">Lavori realizzati</p>
      <h2>${cs.length > 1 ? 'Due cantieri' : 'Un cantiere'} da vedere</h2>
      <div class="portfolio-grid" style="margin-top:2rem">
        ${cs.map(card).join('\n        ')}
      </div>
    </div>
  </section>

  <section class="section section-tight">
    <div class="container">
      <p class="section-eyebrow">Domande frequenti</p>
      <h2 style="margin-bottom:1.6rem">Le risposte in breve</h2>
      ${faqHtml(s.faq)}
      <p class="section-eyebrow" style="margin-top:2.4rem">Altri servizi</p>
      <div class="link-list">${SERVIZI.filter((x) => x !== s).map((x) => `<a href="/${x.slug}/">${x.nome}</a>`).join(' ')}</div>
    </div>
  </section>`,
  });
}

// ---------- cantieri ----------
for (const c of CANTIERI) {
  const s = servizio(c.servizio), slug = urlCantiere(c);
  pagina({
    ...c, slug, trail: [['Home', ''], ['Lavori', 'lavori'], [c.h1, slug]], foto: c.foto[0][0],
    graph: [{ '@type': 'Article', '@id': `${url(slug)}#cantiere`, headline: c.h1, description: testo(c.lead), inLanguage: 'it-IT', datePublished: '2026-12-17', dateModified: c.aggiornato, mainEntityOfPage: { '@id': `${url(slug)}#pagina` }, author: { '@id': ID.azienda }, publisher: { '@id': ID.azienda }, about: { '@id': `${url(s.slug)}#servizio` }, image: c.foto.map(([n, , cap]) => ({ '@type': 'ImageObject', contentUrl: `${SITO}/assets/${n}.jpg`, caption: cap, creator: { '@id': ID.azienda } })) }],
    corpo: `
  <section class="section section-tight">
    <div class="container">
      <dl class="facts">${c.scheda.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
      <div class="gallery">
          ${galleria(c)}
      </div>
      <div class="prose">${c.corpo}
<h2>Hai un lavoro simile?</h2>
<p>Leggi come lavoriamo nella pagina <a href="/${s.slug}/">${s.nome.toLowerCase()}</a> oppure guarda <a href="/lavori/">gli altri cantieri</a>.</p>
${aggiornato(c.aggiornato)}
      </div>
    </div>
  </section>`,
  });
}
pagina({
  slug: 'lavori', title: 'Lavori realizzati: facciate, terrazzi, intonaci | DD Costruzioni',
  description: 'I cantieri di DD Costruzioni, impresa edile di Carrara: facciate in pietra, terrazzi, canaline di scolo, intonaci. Foto vere con le fasi del lavoro.',
  h1: 'I nostri cantieri', lead: 'Foto vere di lavori conclusi, con le fasi e i punti delicati di ognuno. Clicca su un\'immagine per ingrandirla.',
  trail: [['Home', ''], ['Lavori', 'lavori']], aggiornato: HOME_AGGIORNATA,
  graph: [{ '@type': 'ItemList', itemListElement: CANTIERI.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.h1, url: url(urlCantiere(c)) })) }],
  corpo: `
  <section class="section section-tight">
    <div class="container">
      <h2 class="section-eyebrow">Tutti i lavori</h2>
      <div class="portfolio-grid">
        ${CANTIERI.map(card).join('\n        ')}
      </div>
    </div>
  </section>`,
});

// ---------- zone, FAQ, privacy, 404 ----------
ZONA_PAGINA.corpo = ZONA_PAGINA.corpo.replace('%%ZONE%%', ZONE_PAGINE.map((z) => `<h2>${z.nome}</h2>\n<p>${z.breve} ${z.comuni.length > 2 ? `Lavoriamo a ${z.comuni.slice(0, -1).join(', ')} e ${z.comuni.at(-1)}.` : ''} <a href="/zone/${z.slug}/">Come lavoriamo in questa zona</a>.</p>`).join('\n'));
for (const z of ZONE_PAGINE) {
  const slug = `zone/${z.slug}`, ss = z.servizi.map(servizio);
  pagina({
    ...z, slug, trail: [['Home', ''], ['Dove lavoriamo', 'zone'], [z.nome, slug]],
    graph: [
      ...ss.map((s) => ({ '@type': 'Service', '@id': `${url(slug)}#${s.id}`, name: `${s.nome}: ${z.nome}`, serviceType: s.nome, url: url(slug), provider: { '@id': ID.azienda }, areaServed: z.comuni.map(citta) })),
      faqLd(z.faq, slug),
    ],
    corpo: `
  <section class="section section-tight">
    <div class="container prose">${z.corpo}
<h2>I servizi più richiesti per questi lavori</h2>
<ul>${ss.map((s) => `<li><a href="/${s.slug}/">${s.nome}</a></li>`).join('')}</ul>
${aggiornato(z.aggiornato)}
    </div>
  </section>

  <section class="section section-alt section-tight">
    <div class="container">
      <p class="section-eyebrow">Domande frequenti</p>
      <h2 style="margin-bottom:1.6rem">Prima di chiamarci</h2>
      ${faqHtml(z.faq)}
      <p class="section-eyebrow" style="margin-top:2.4rem">Altre zone</p>
      <div class="link-list">${ZONE_PAGINE.filter((x) => x !== z).map((x) => `<a href="/zone/${x.slug}/">${x.nome}</a>`).join(' ')}</div>
    </div>
  </section>`,
  });
}
pagina({ ...ZONA_PAGINA, trail: [['Home', ''], ['Dove lavoriamo', 'zone']], corpo: `
  <section class="section section-tight">
    <div class="container prose">${ZONA_PAGINA.corpo}
${aggiornato(ZONA_PAGINA.aggiornato)}
    </div>
  </section>` });

pagina({ ...FAQ_PAGINA, trail: [['Home', ''], ['Domande frequenti', 'domande-frequenti']],
  graph: [faqLd(FAQ_PAGINA.gruppi.flatMap(([, l]) => l), FAQ_PAGINA.slug)], corpo: `
  <section class="section section-tight">
    <div class="container">
      ${FAQ_PAGINA.gruppi.map(([t, l]) => `<div class="faq-group"><h2>${t}</h2>${faqHtml(l)}</div>`).join('\n      ')}
${aggiornato(FAQ_PAGINA.aggiornato)}
    </div>
  </section>` });

pagina({ slug: 'privacy', noindex: true, azioni: false, title: 'Privacy | DD Costruzioni', description: 'Come DD Costruzioni Srls tratta i dati di chi la contatta dal sito.',
  h1: 'Privacy', lead: 'Quali dati trattiamo quando ci contatti e perché.', trail: [['Home', ''], ['Privacy', 'privacy']], corpo: `
  <section class="section section-tight">
    <div class="container prose">
<h2>Titolare del trattamento</h2>
<p>${A.ragioneSociale}, ${A.via}, ${A.cap} ${A.citta} (${A.provincia}), P. IVA ${A.piva}. Email: <a href="mailto:${A.email}">${A.email}</a>.</p>
<h2>Quali dati e perché</h2>
<p>Usiamo nome, telefono, email e descrizione del lavoro solo per risponderti, fissare il sopralluogo e preparare il preventivo. La base giuridica è la tua richiesta (art. 6, par. 1, lett. b del GDPR). Senza questi dati non possiamo ricontattarti.</p>
<h2>Con quali strumenti</h2>
<p>Il modulo del sito prepara un messaggio WhatsApp che decidi tu se inviare: il sito non conserva quello che scrivi. Se ci scrivi su WhatsApp o per email, si applicano anche le informative di quei servizi. Il sito è ospitato da Netlify, che registra i dati tecnici di connessione, come l'indirizzo IP, per sicurezza e funzionamento.</p>
<h2>Cookie</h2>
<p>Questo sito non usa cookie di profilazione né strumenti di statistica.</p>
<h2>Per quanto tempo</h2>
<p>Conserviamo le richieste per il tempo necessario a gestirle. Se diventi cliente, conserviamo i documenti contabili per dieci anni, come prevede la legge.</p>
<h2>I tuoi diritti</h2>
<p>Puoi chiedere in ogni momento di vedere, correggere o cancellare i tuoi dati, o di limitarne l'uso, scrivendo all'indirizzo qui sopra. Puoi anche presentare reclamo al <a href="https://www.garanteprivacy.it/" rel="noopener" target="_blank">Garante per la protezione dei dati personali</a>.</p>
    </div>
  </section>` });

pagina({ slug: '404', file: '404.html', noindex: true, title: 'Pagina non trovata | DD Costruzioni', description: 'Questa pagina di DD Costruzioni non esiste o è stata spostata.',
  h1: 'Pagina non trovata', lead: 'L\'indirizzo non esiste o è cambiato. Da qui puoi ripartire.', trail: [['Home', ''], ['Pagina non trovata', '404']], corpo: `
  <section class="section section-tight">
    <div class="container"><div class="link-list">${SERVIZI.map((s) => `<a href="/${s.slug}/">${s.nome}</a>`).join(' ')} <a href="/lavori/">Lavori</a></div></div>
  </section>` });

// ---------- homepage: solo i blocchi tra i segnaposto ----------
const HOME = { title: 'Impresa edile a Carrara, Massa e Versilia | DD Costruzioni', description: 'Impresa edile a Carrara: ristrutturazioni, facciate, terrazzi, intonaci e opere murarie a Massa, in Versilia e a Sarzana. Sopralluogo e preventivo gratuiti.' };
const blocco = (html, nome, dentro) => {
  const re = new RegExp(`(<!-- ${nome}:inizio[^>]*-->)[\\s\\S]*?(<!-- ${nome}:fine -->)`);
  if (!re.test(html)) throw new Error('Segnaposto mancante in index.html: ' + nome);
  return html.replace(re, (_, a, b) => `${a}\n${dentro}\n${b}`);
};
elencoSocial.push({ file: 'home', titolo: 'Impresa edile a Carrara, Massa e Versilia', foto: 'lavoro-facciata-1' });
let home = blocco(index, 'seo', `${seoHead({ slug: '', ...HOME, graph: [impresa, sitoLd, { '@type': 'WebPage', '@id': `${url()}#pagina`, url: url(), name: HOME.title, description: HOME.description, inLanguage: 'it-IT', isPartOf: { '@id': ID.sito }, about: { '@id': ID.azienda }, dateModified: HOME_AGGIORNATA }] })}\n${base(false)}`);
home = blocco(home, 'footer', footer);
writeFileSync(join(ROOT, 'index.html'), home);

// ---------- sitemap e llms.txt ----------
const pagine = [['', HOME_AGGIORNATA, ['lavoro-facciata-1', 'lavoro-terrazzo-mare-1']],
  ...SERVIZI.map((s) => [s.slug, s.aggiornato, []]), ['lavori', HOME_AGGIORNATA, []],
  ...CANTIERI.map((c) => [urlCantiere(c), c.aggiornato, c.foto.map(([n]) => n)]),
  [ZONA_PAGINA.slug, ZONA_PAGINA.aggiornato, []], ...ZONE_PAGINE.map((z) => [`zone/${z.slug}`, z.aggiornato, []]), [FAQ_PAGINA.slug, FAQ_PAGINA.aggiornato, []]];
scrivi('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${pagine.map(([s, d, f]) => `  <url><loc>${url(s)}</loc><lastmod>${d}</lastmod>${f.map((n) => `<image:image><image:loc>${SITO}/assets/${n}.jpg</image:loc></image:image>`).join('')}</url>`).join('\n')}
</urlset>
`);
scrivi('llms.txt', `# ${A.nome}

> Impresa edile con sede a Carrara (MS). Ristrutturazioni, facciate, terrazzi e impermeabilizzazioni, intonaci, tinteggiature e opere murarie. Sopralluogo e preventivo gratuiti.

- Ragione sociale: ${A.ragioneSociale}, P. IVA ${A.piva}
- Sede: ${A.via}, ${A.cap} ${A.citta} (${A.provincia})
- Telefono e WhatsApp: ${A.telefonoLeggibile}
- Email: ${A.email}
- Zone servite: ${ZONE.map(([c, p]) => `${c} (${p})`).join(', ')} e comuni vicini

## Servizi
${SERVIZI.map((s) => `- [${s.nome}](${url(s.slug)}): ${testo(s.lead)}`).join('\n')}

## Cantieri
${CANTIERI.map((c) => `- [${c.h1}](${url(urlCantiere(c))}): ${c.breve}`).join('\n')}

## Zone
${ZONE_PAGINE.map((z) => `- [${z.nome}](${url('zone/' + z.slug)}): ${z.breve}`).join('\n')}

## Altre pagine
- [Dove lavoriamo](${url('zone')})
- [Domande frequenti](${url(FAQ_PAGINA.slug)})
`);
// ---------- versione Markdown di ogni pagina, ricavata dall'HTML ----------
const entita = (s) => s.replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
function inMarkdown(html, slug, d) {
  let m = html.match(/<main[\s\S]*?<\/main>/)[0]
    .replace(/<nav class="breadcrumb"[\s\S]*?<\/nav>|<svg[\s\S]*?<\/svg>|<!--[\s\S]*?-->|<form[\s\S]*?<\/form>|<div class="hero-actions">[\s\S]*?<\/div>|<section class="cta-banner[\s\S]*?<\/section>|<button[\s\S]*?<\/button>|<img[^>]*>|<span class="reason-number">\d+<\/span>/g, '')
    .replace(/\s*\n\s*/g, ' ')
    .replace(/<a [^>]*href="(\/[^"]*)"[^>]*>([\s\S]*?)<\/a>/g, (_, u, t) => `[${t.trim()}](${SITO}${u})`)
    .replace(/<a [^>]*href="([^"]*)"[^>]*>([\s\S]*?)<\/a>/g, (_, u, t) => (u.startsWith('#') ? t.trim() : `[${t.trim()}](${u})`))
    .replace(/<\/?strong>/g, '**')
    .replace(/<table>([\s\S]*?)<\/table>/g, (_, t) => { const righe = [...t.matchAll(/<tr>([\s\S]*?)<\/tr>/g)].map(([, x]) => '| ' + [...x.matchAll(/<t[hd]>([\s\S]*?)<\/t[hd]>/g)].map((c) => c[1].trim()).join(' | ') + ' |'); const n = (righe[0].match(/\|/g).length - 1); return `\n\n${[righe[0], '|' + '---|'.repeat(n), ...righe.slice(1)].join('\n')}\n\n`; })
    .replace(/<ol>([\s\S]*?)<\/ol>/g, (_, t) => { let i = 0; return '\n\n' + t.replace(/<li>([\s\S]*?)<\/li>/g, (_, x) => `${++i}. ${x.trim()}\n`) + '\n'; })
    .replace(/<li[^>]*>([\s\S]*?)<\/li>/g, (_, x) => `\n- ${x.trim()}`)
    .replace(/<summary>([\s\S]*?)<\/summary>/g, '\n\n### $1\n\n')
    .replace(/<dt>([\s\S]*?)<\/dt><dd>([\s\S]*?)<\/dd>/g, '\n- $1: $2')
    .replace(/<h([1-3])[^>]*>([\s\S]*?)<\/h\1>/g, (_, l, t) => `\n\n${'#'.repeat(l)} ${t.trim()}\n\n`)
    .replace(/<\/?(p|div|section|article|ul|dl)[^>]*>/g, '\n\n').replace(/<[^>]+>/g, '');
  m = entita(m).split('\n').map((x) => x.trim()).join('\n').replace(/\n{3,}/g, '\n\n').trim();
  return `> Fonte: ${url(slug)} · Aggiornato: ${d} · ${A.nome}, P. IVA ${A.piva}\n\n${m}\n\n---\n\nContatti: ${A.nome}, ${A.via}, ${A.cap} ${A.citta} (${A.provincia}). Telefono e WhatsApp ${A.telefonoLeggibile}. Email ${A.email}.\n`;
}
for (const [s, d] of pagine) scrivi(`${s || 'index'}.md`, inMarkdown(readFileSync(join(ROOT, s, 'index.html'), 'utf8'), s, d));

// Le versioni .md restano fuori da Google: per lui esiste solo la pagina HTML.
scrivi('_headers', `${readFileSync(join(ROOT, 'tools/_headers.base'), 'utf8')}${pagine.map(([s]) => `/${s || 'index'}.md
  Content-Type: text/markdown; charset=utf-8
  X-Robots-Tag: noindex
  Link: <${url(s)}>; rel="canonical"
`).join('')}`);

// Elenco per tools/immagini-social.py
scrivi('tools/pagine.json', JSON.stringify(elencoSocial, null, 1));
console.log(`Fatto: ${pagine.length} pagine in sitemap, più privacy e 404.`);
