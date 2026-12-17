// Dopo la pubblicazione avvisa Bing e gli altri motori IndexNow: node tools/indexnow.mjs
import { readFileSync } from 'node:fs';
const key = '2824c7c92743d6fdefec48134afbb958', host = 'ddcostruzionisrls.it';
const urlList = [...readFileSync(new URL('../sitemap.xml', import.meta.url), 'utf8').matchAll(/<url><loc>(.*?)<\/loc>/g)].map((m) => m[1]);
const r = await fetch('https://api.indexnow.org/indexnow', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ host, key, keyLocation: `https://${host}/${key}.txt`, urlList }) });
console.log(r.status, r.status === 200 || r.status === 202 ? `ok, ${urlList.length} URL inviati` : await r.text());
