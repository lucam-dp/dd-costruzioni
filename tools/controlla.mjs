// Controlli prima di pubblicare: node tools/controlla.mjs
import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITO } from './dati.mjs';
const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const files = [];
(function giro(d) { for (const f of readdirSync(d)) { const p = join(d, f); if (['.git', 'assets', 'tools', 'docs', 'node_modules', '.netlify'].includes(f)) continue; statSync(p).isDirectory() ? giro(p) : f.endsWith('.html') && files.push(p); } })(ROOT);
const err = [], titoli = {}, descr = {}, linkati = new Set();
const dec = (s) => s.replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&amp;/g, '&');
const esiste = (u) => { const p = join(ROOT, u.split(/[?#]/)[0]); return existsSync(p) && (!statSync(p).isDirectory() || existsSync(join(p, 'index.html'))); };
for (const f of files) {
  const h = readFileSync(f, 'utf8'), n = f.slice(ROOT.length), e = (m) => err.push(`${n}: ${m}`);
  const t = dec(h.match(/<title>(.*?)<\/title>/)?.[1] || ''), d = dec(h.match(/name="description" content="(.*?)"/)?.[1] || '');
  if (!t || t.length > 70) e(`title ${t.length} caratteri`);
  if (d.length < 50 || d.length > 165) e(`description ${d.length} caratteri`);
  if (titoli[t]) e('title doppio'); titoli[t] = 1; if (descr[d]) e('description doppia'); descr[d] = 1;
  if ((h.match(/<h1/g) || []).length !== 1) e('serve un solo h1');
  if (!h.includes('rel="canonical"')) e('manca canonical');
  const ids = [...h.matchAll(/ id="([^"]+)"/g)].map((m) => m[1]);
  if (new Set(ids).size !== ids.length) e('id doppi');
  for (const [, a, u] of h.matchAll(/(href|src|data-full)="(\/[^"/][^"]*|\/)"/g)) { if (!esiste(u)) e(`link rotto ${u}`); if (a === 'href' && !n.includes(u)) linkati.add(u.split('#')[0]); }
  for (const [, s] of h.matchAll(/srcset="([^"]+)"/g)) for (const u of s.split(',')) if (!esiste(u.trim().split(' ')[0])) e(`immagine mancante ${u}`);
  for (const [i] of h.matchAll(/<img [^>]*>/g)) if (!/ alt="/.test(i)) e('img senza alt');
  for (const [, j] of h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    const g = JSON.parse(j)['@graph'], def = new Set(), ref = [];
    JSON.stringify(g, (k, v) => { if (v && v['@id']) Object.keys(v).length > 1 ? def.add(v['@id']) : ref.push(v['@id']); return v; });
    for (const r of ref) if (!def.has(r)) e(`@id senza definizione: ${r}`);
    const visibile = dec(h.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').replace(/ ([.,;:)])/g, '$1'));
    for (const x of g.filter((y) => y['@type'] === 'FAQPage')) for (const q of x.mainEntity) if (!visibile.includes(q.name) || !visibile.includes(q.acceptedAnswer.text)) e(`FAQ non visibile: ${q.name}`);
  }
}
const locs = [...readFileSync(join(ROOT, 'sitemap.xml'), 'utf8').matchAll(/<url><loc>(.*?)<\/loc>/g)].map((m) => m[1].slice(SITO.length));
for (const l of locs) { if (!esiste(l)) err.push('sitemap: manca ' + l); if (!linkati.has(l)) err.push('pagina orfana ' + l); }
console.log(err.length ? err.join('\n') : `Tutto a posto: ${files.length} pagine, ${locs.length} in sitemap.`);
process.exit(err.length ? 1 : 0);
