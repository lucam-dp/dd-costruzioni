# DD Costruzioni Srls: sito web

Sito web statico (HTML/CSS/JS) per l'azienda edile "DD Costruzioni Srls".
Questa è la base: struttura, sezioni e stile sono pronti, alcuni contenuti
sono ancora segnaposto in attesa dei testi e contatti definitivi.

## Struttura

```
dd-costruzioni/
├── index.html      → tutto il contenuto della pagina
├── css/style.css   → stile, colori (presi dal logo), layout responsive
├── js/script.js    → menu mobile, lightbox lavori, form
└── assets/         → logo, favicon e foto dei lavori
```

## SEO: come è organizzato

Il sito resta HTML statico. Le pagine interne sono generate, la homepage si modifica a mano.

| File | A cosa serve |
|---|---|
| `tools/dati.mjs` | Dati aziendali: footer, dati strutturati, llms.txt |
| `tools/contenuti.mjs` | Testi di servizi, cantieri e FAQ |
| `tools/zone.mjs` | Testi delle pagine di zona |
| `tools/_headers.base` | Parte fissa di `_headers`, che è generato |
| `tools/immagini-social.py` | Anteprime social 1200x630 in `assets/og/` |
| `tools/build.mjs` | Genera le pagine, `sitemap.xml`, `llms.txt`, le versioni `.md` per gli assistenti AI e i blocchi tra segnaposto in `index.html` |
| `tools/controlla.mjs` | Link, immagini, title, dati strutturati |
| `tools/indexnow.mjs` | Avvisa Bing dopo la pubblicazione |
| `docs/` | Scheda Google, Search Console, dati mancanti (non pubblicati sul sito) |

```bash
node tools/build.mjs && node tools/controlla.mjs
```

Le pagine generate (`*/index.html`, `404.html`) vanno committate: Netlify pubblica la cartella così com'è.

## Come vederlo

Avvia un mini server locale (aprire il file direttamente non basta, i link partono da `/`) dalla cartella del progetto:

```bash
cd "dd-costruzioni"
python3 -m http.server 8000
```

e poi vai su `http://localhost:8000`.

## Cosa personalizzare prima di andare online

- **Testo "Chi siamo"**: c'è un testo scritto in tono da giovane fondatore
  (foto vera in `assets/founder.jpg`), ma è ancora una bozza — è segnalato
  con un commento HTML in `index.html` vicino alla sezione `#chi-siamo`.
  Da rivedere/sostituire quando arriva il testo definitivo.
- **Modulo, dati mancanti e testi da confermare**: vedi `docs/3-dati-mancanti-e-crescita.md`.
- **Footer "Powered by SitiPerTutti"**: in fondo al sito c'è il blocco
  standard con il credito e il bottone "Contattaci" verso
  `sitipertutti.eu/#contatti`, come sugli altri siti clienti.

## Note tecniche

- Font: Archivo (titoli) e Inter (testo), ospitati in `assets/fonts/`.
- Colori presi campionando il logo: blu navy (`#1c2540`), tortora
  (`#8f877c`) e un accento terracotta (`#c1602f`) ispirato ai mattoni e
  agli intonaci nelle foto dei lavori.
- Foto dei lavori ridimensionate e compresse per il web (in `assets/`,
  lato lungo massimo 1400px).
- Lightbox per il portfolio scritta da zero, senza librerie esterne
  (frecce, tasti freccia/Esc da tastiera, tocco su mobile).
- Completamente responsive: menu mobile ad hamburger sotto i 720px.
- Le animazioni (reveal allo scroll) rispettano l'impostazione "riduci
  movimento" del sistema operativo.
