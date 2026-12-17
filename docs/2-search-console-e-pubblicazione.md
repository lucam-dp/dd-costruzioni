# Pubblicazione, Search Console e Bing

## 1. Pubblicare

1. `node tools/build.mjs && node tools/controlla.mjs` deve dire "Tutto a posto".
2. Pubblicare su Netlify come sempre. La cartella pubblicata è la radice del progetto.
3. Controllare dal vivo:
   - https://ddcostruzionisrls.it/robots.txt e /sitemap.xml si aprono
   - una pagina servizio e una scheda cantiere si aprono
   - /docs/1-scheda-google-business.md risponde 404
   - il modulo contatti apre WhatsApp con il messaggio scritto

## 2. Google Search Console

1. https://search.google.com/search-console, con l'account dell'azienda.
2. Aggiungi proprietà, tipo **Dominio**: `ddcostruzionisrls.it`.
3. Google dà un record TXT: va inserito nel pannello DNS di **Aruba**. Non toccare i record MX.
4. Sitemap: invia `https://ddcostruzionisrls.it/sitemap.xml`.
5. Controllo URL, "Richiedi indicizzazione": home, le 5 pagine servizio, `/lavori/`, `/zone/` e le 5 pagine di zona (il limite è di circa 10 richieste al giorno: si continua il giorno dopo).
6. Verificare che il sito sia incluso nelle funzioni di ricerca con AI generativa.

## 3. Bing (conta anche per alcuni assistenti AI)

https://www.bing.com/webmasters, "Importa da Search Console". Poi, dopo ogni pubblicazione: `node tools/indexnow.mjs`.
Creare anche la scheda su Bing Places e Apple Business Connect.

## 4. Cosa guardare

| Quando | Cosa |
|---|---|
| Dopo 1-2 settimane | Pagine indicizzate: devono comparire tutte e 18 |
| Ogni mese | Query e pagine in Search Console; chiamate e richieste dalla Scheda Google |
| Ogni mese | Chiedere a ChatGPT, Gemini e Perplexity "impresa edile a Carrara per rifare un terrazzo" e segnare se compare DD Costruzioni e quali fonti citano |
| Dopo 3 mesi | Pagine con molte impressioni e pochi clic: riscrivere title e description |
