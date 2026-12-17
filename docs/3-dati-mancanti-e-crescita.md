# Cosa manca e come crescere

## Da confermare con il titolare

I testi sono scritti partendo dal vecchio sito, dalle foto e dalla pratica edilizia comune. Prima di pubblicare, va riletto tutto. In particolare:

- [ ] I lavori delle 4 schede: lavorazioni descritte, tipo di edificio, materiali. "Ultimo piano" e "griglia che si solleva" sono dedotti dalle foto
- [ ] Lavorate per i condomini? (risposta nella pagina facciate)
- [ ] In caso di imprevisti vi fermate e aspettate l'ok del cliente? (pagina FAQ)
- [ ] Smaltimento macerie incluso su richiesta? (pagina opere murarie)
- [ ] "Castelnuovo" è Castelnuovo **Magra** (SP), come scritto, e non Castelnuovo di Garfagnana?
- [ ] La pagina privacy, da far vedere a chi segue l'azienda

## Dati che mancano (`tools/dati.mjs`)

- [ ] Numero REA e capitale sociale: per una società vanno indicati sul sito (art. 2250 del Codice Civile)
- [ ] Nome e cognome del titolare: aiuta molto la credibilità, per le persone e per le AI
- [ ] Orari
- [ ] Link ai profili social e alla Scheda Google

## Modulo contatti

Nel vecchio sito il modulo aveva una chiave segnaposto e non recapitava le richieste. Ora apre WhatsApp con il messaggio pronto. Per riceverle anche per email: creare una access key su https://web3forms.com con l'email dell'azienda e metterla in `index.html` al posto di `INSERISCI-ACCESS-KEY-WEB3FORMS`. Il sito passa da solo all'invio via email; in quel caso vanno aggiornate la nota sotto al pulsante e la pagina privacy.

## Aggiungere un cantiere (la cosa che fa crescere di più)

Obiettivo: uno o due al mese. Per ogni lavoro servono 3-6 foto (prima, durante, dopo, stesso punto di vista), comune, tipo di edificio, metri quadri, durata, problema trovato e come è stato risolto. Con comune e metri quadri la scheda vale molto di più: le quattro attuali non li hanno perché non li conosciamo.

1. Foto in `assets/nome-foto.jpg`, lato lungo 1400 px.
2. `cwebp -q 78 -resize 700 0 assets/nome-foto.jpg -o assets/img/nome-foto-700.webp`
3. Copiare un blocco in `CANTIERI` dentro `tools/contenuti.mjs` e cambiare i testi.
4. Aggiungere lo `slug` ai `cantieri` del servizio giusto.
5. `node tools/build.mjs`, poi `python3 tools/immagini-social.py` per l'anteprima social, poi `node tools/build.mjs && node tools/controlla.mjs`

## Pagine di zona

Ce ne sono 5, in `tools/zone.mjs`: Massa e Montignoso, Versilia, Sarzana con Luni e Castelnuovo Magra, La Spezia, Pisa. Ognuna parla di come si costruisce in quel posto e dei problemi tipici. Carrara è coperta dalla home e dalle pagine servizio.

La regola per aggiungerne altre: **se cambiando il nome del comune il testo funziona lo stesso, la pagina non va fatta.** Google considera spam le pagine fotocopia per città ("doorway pages"). Viareggio o Pietrasanta da sole hanno senso quando ci sono 2-3 cantieri fatti lì, con foto e dettagli veri. Appena c'è un cantiere in una zona, va linkato dalla sua pagina: è la prova che manca oggi.

Da confermare con il titolare: il calendario della Versilia, i tipi di lavoro accettati a Pisa, i preventivi per i condomini a La Spezia.

## Farsi citare fuori dal sito

Google e gli assistenti AI si fidano di un'azienda quando la trovano uguale in più posti. Stesso nome, indirizzo e telefono ovunque:

- PagineGialle, Virgilio, Bing Places, Apple Business Connect
- Profilo Instagram con foto dei cantieri e link al sito
- Fornitori di materiali, tecnici e associazioni di categoria con cui lavorate: chiedere un link
- Un articolo sulla stampa locale per un lavoro interessante

## Prossimi contenuti, in ordine

1. Prezzi indicativi reali (forbice per facciata, terrazzo, tinteggiatura), dati dal titolare. È la domanda più cercata e quasi nessun concorrente risponde
2. Nuovi cantieri con comune e metri quadri
3. Guida "terrazzo che perde: cosa fare subito"
4. Aggiornare le detrazioni 2027 appena la Legge di Bilancio è in vigore: pagina ristrutturazioni e pagina FAQ
