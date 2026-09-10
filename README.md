# DD Costruzioni Srls — sito one-page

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

## Come vederlo

Apri `index.html` direttamente nel browser, oppure avvia un mini server
locale dalla cartella del progetto:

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
- **Contatti**: il numero WhatsApp reale (`+39 389 883 9109`) è già
  impostato (compare 4 volte: hero, banner CTA, sezione contatti, footer).
  L'email (`info@ddcostruzioni.it`) è ancora segnaposto — da sostituire
  con quella reale.
- **Zona di lavoro**: nella sezione Contatti c'è scritto "Toscana e zone
  limitrofe" — sostituiscilo con la zona/provincia esatta se serve più
  precisione.
- **Form contatti**: il modulo è collegato a
  [Web3Forms](https://web3forms.com) (gratuito, senza backend da gestire),
  ma con una access key segnaposto (`INSERISCI-ACCESS-KEY-WEB3FORMS` in
  `index.html`). Per attivarlo: vai su web3forms.com, crea una access key
  con l'email reale di DD Costruzioni e incollala al posto del segnaposto.
  Aggiorna anche il campo `redirect` con il dominio reale quando lo registri.
- **Dominio**: il campo `redirect` del form usa `ddcostruzioni.it` come
  esempio — aggiorna con il dominio reale.
- **Portfolio**: nella sezione "Lavori" (`#lavori`) ci sono 4 progetti con
  foto reali fornite dal cliente (facciata restaurata, muro di cinta
  prima/intonaco/finito, terrazzo panoramico, terrazzo vista mare). Quando
  arrivano nuovi lavori, si possono aggiungere altre card seguendo la
  stessa struttura (`.work-card` con uno o più `.work-photo`).
- **Recensioni**: non ancora presenti sul sito — da aggiungere quando ci
  saranno le prime recensioni reali (es. Google Business Profile).
- **Logo**: in header e footer viene usato `assets/logo-transparent.png`
  (sfondo bianco rimosso via script, non è l'originale del cliente). Il
  file `assets/logo.jpg` (con sfondo bianco) resta solo come sorgente/
  backup, non è più referenziato nell'HTML.
- **Footer "Powered by SitiPerTutti"**: in fondo al sito c'è il blocco
  standard con il credito e il bottone "Contattaci" verso
  `sitipertutti.eu/#contatti`, come sugli altri siti clienti.

## Note tecniche

- Font: Archivo (titoli) e Inter (testo), da Google Fonts.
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
