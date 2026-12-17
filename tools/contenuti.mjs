// Testi delle pagine. HTML semplice; niente prezzi o dati non confermati dall'azienda.

// ---------------------------------------------------------------- CANTIERI
export const CANTIERI = [
  {
    slug: 'rifacimento-facciata-casa-in-pietra',
    aggiornato: '2026-12-17',
    title: 'Facciata di una casa in pietra: prima e dopo | DD Costruzioni',
    description: 'Rifacimento della facciata di una casa in pietra: muro a vista, intonaco nuovo, finestre incorniciate in marmo e archi in mattoni recuperati. Foto del cantiere.',
    h1: 'Rifacimento facciata di una casa in pietra',
    breve: 'Intonaco nuovo su muro in pietra, con cornici in marmo e archi in mattoni lasciati in vista.',
    lead: 'Una facciata in pietra riportata a intonaco e tinteggiata di bianco. Le cornici in marmo delle finestre e gli archi in mattoni sono rimasti in vista.',
    scheda: [['Lavoro', 'Rifacimento facciata'], ['Edificio', 'Casa colonica in pietra'], ['Lavorazioni', 'Intonaco esterno, finitura intorno alle finestre, tinteggiatura']],
    servizio: 'facciate',
    foto: [
      ['lavoro-facciata-1', 'Facciata bianca finita, con persiane, cornici in marmo e archi in mattoni a vista', 'Facciata finita: intonaco, cornici in marmo e archi in mattoni'],
      ['lavoro-facciata-3', 'Muro in pietra a vista con le guide per l\'intonaco e una finestra con cornice in marmo', 'Prima: muro in pietra con le guide già posate, pronto per l\'intonaco'],
      ['lavoro-facciata-2', 'Intonaco grigio appena steso intorno a una finestra con cornice in marmo e arco in mattoni', 'Durante: intonaco steso, prima della tinteggiatura'],
    ],
    corpo: `
<h2>Com'era</h2>
<p>Il muro era in pietra irregolare, con parti in mattone. Un supporto così non è mai piano: tra una pietra e l'altra ci sono vuoti, e ogni materiale assorbe l'acqua in modo diverso. Se si stende l'intonaco senza prepararlo, le differenze si vedono e prima o poi arrivano le crepe.</p>
<h2>Cosa abbiamo fatto</h2>
<ol>
<li><strong>Preparazione del muro.</strong> Pietra portata a vista e guide verticali posate, per avere un piano di riferimento su tutta la parete.</li>
<li><strong>Intonaco.</strong> Steso fino al filo delle cornici in marmo, senza coprirle.</li>
<li><strong>Archi in mattoni.</strong> Lasciati in vista sopra le finestre: sono il dettaglio che dà carattere alla casa.</li>
<li><strong>Tinteggiatura.</strong> Bianca, stesa a intonaco asciutto.</li>
</ol>
<h2>Il punto delicato</h2>
<p>In una facciata come questa il lavoro si giudica ai bordi. Dove l'intonaco incontra il marmo e il mattone la linea deve essere netta, e l'acqua non deve trovare una fessura in cui entrare. È la parte che richiede più tempo e quella che si nota di più a lavoro finito.</p>`,
  },
  {
    slug: 'intonaco-tinteggiatura-muro-esterno',
    aggiornato: '2026-12-17',
    title: 'Muro esterno da cemento a vista a tinteggiato | DD Costruzioni',
    description: 'Intonaco e tinteggiatura di un muro esterno in cemento: le tre fasi fotografate, dal supporto grezzo alla pittura per esterni.',
    h1: 'Intonaco e tinteggiatura di un muro esterno',
    breve: 'Dal cemento a vista alla pittura per esterni, in tre fasi fotografate.',
    lead: 'Un muro esterno in cemento, sotto il portico di una casa, portato a intonaco e tinteggiato. Le foto mostrano le tre fasi.',
    scheda: [['Lavoro', 'Intonaco e tinteggiatura'], ['Supporto', 'Muro esterno in cemento'], ['Lavorazioni', 'Pulizia del supporto, intonaco civile, rasatura, pittura per esterni']],
    servizio: 'intonaci',
    steps: ['Prima', 'Intonaco', 'Finito'],
    foto: [
      ['lavoro-muro-1-prima', 'Muro in cemento a vista con i detriti della preparazione a terra', 'Prima: muro in cemento a vista, in preparazione'],
      ['lavoro-muro-2-intonaco', 'Muro dopo la stesura dell\'intonaco, ancora da tinteggiare', 'Intonaco steso e rasato, in asciugatura'],
      ['lavoro-muro-3-finito', 'Muro tinteggiato in grigio chiaro sotto il portico della casa', 'Finito: pittura per esterni su tutta la parete'],
    ],
    corpo: `
<h2>Com'era</h2>
<p>Cemento a vista, macchiato e irregolare, sotto un portico già intonacato e colorato. Il resto della casa era a posto e quel muro si notava subito.</p>
<h2>Cosa abbiamo fatto</h2>
<ol>
<li><strong>Preparazione.</strong> Via le parti che si staccavano. Il cemento liscio trattiene poco l'intonaco, quindi la superficie va resa ruvida e pulita prima di iniziare.</li>
<li><strong>Intonaco e rasatura.</strong> Parete portata in piano per tutta la lunghezza.</li>
<li><strong>Pittura per esterni.</strong> Data a intonaco asciutto, fino a terra.</li>
</ol>
<h2>Il punto delicato</h2>
<p>L'asciugatura. Nella foto centrale si vedono ancora le zone chiare e scure: il muro non è pronto. Dipingere in quel momento chiude l'umidità sotto la pittura, che poi si gonfia e si sfoglia. Si aspetta, anche se sembra tempo perso.</p>`,
  },
  {
    slug: 'pavimento-terrazzo-gres',
    aggiornato: '2026-12-17',
    title: 'Rifacimento pavimento di un terrazzo in gres | DD Costruzioni',
    description: 'Nuovo pavimento in gres porcellanato per un lungo terrazzo in collina: posa, battiscopa e attenzione allo scolo dell\'acqua. Foto del lavoro finito.',
    h1: 'Nuovo pavimento in gres per un terrazzo in collina',
    breve: 'Un terrazzo lungo e stretto ripavimentato in gres porcellanato.',
    lead: 'Un terrazzo lungo e stretto, che corre accanto alla casa, ripavimentato in gres porcellanato da esterno.',
    scheda: [['Lavoro', 'Rifacimento pavimento del terrazzo'], ['Materiale', 'Gres porcellanato'], ['Lavorazioni', 'Posa del pavimento e del battiscopa lungo il parapetto']],
    servizio: 'terrazzi',
    foto: [
      ['lavoro-terrazzo-1', 'Terrazzo lungo e stretto con pavimento nuovo in gres chiaro e vista sulle colline', 'Terrazzo finito, con vista sulle colline'],
    ],
    corpo: `
<h2>Il lavoro</h2>
<p>Il terrazzo corre lungo tutto il lato della casa, chiuso da un parapetto in muratura. È una forma che non perdona: su una fila di piastrelle così lunga, un errore di pochi millimetri all'inizio diventa evidente in fondo.</p>
<h2>A cosa si fa attenzione in un terrazzo così</h2>
<ul>
<li><strong>Pendenza.</strong> L'acqua deve andare verso lo scarico e non verso il muro di casa. Si controlla prima della posa, perché dopo non si corregge più.</li>
<li><strong>Partenza della posa.</strong> Si decide dove cadono i tagli, così i pezzi stretti non finiscono nel punto più in vista.</li>
<li><strong>Fughe e bordi.</strong> All'esterno il pavimento si scalda e si muove. Servono fughe adeguate e un distacco dal parapetto, coperto dal battiscopa.</li>
</ul>
<h2>Perché il gres</h2>
<p>Assorbe pochissima acqua, resiste al gelo e si pulisce con facilità. Per un terrazzo scoperto va scelto nella versione antiscivolo da esterno.</p>`,
  },
  {
    slug: 'terrazzo-canalina-di-scolo',
    aggiornato: '2026-12-17',
    title: 'Terrazzo con canalina di scolo: il cantiere | DD Costruzioni',
    description: 'Nuova pavimentazione di un grande terrazzo con canalina di scolo lungo il parapetto, per raccogliere l\'acqua piovana. Foto del lavoro.',
    h1: 'Terrazzo con canalina di scolo lungo il parapetto',
    breve: 'Pavimento nuovo e canalina grigliata per raccogliere l\'acqua su tutta la lunghezza.',
    lead: 'Un grande terrazzo all\'ultimo piano con pavimento nuovo e una canalina grigliata che raccoglie l\'acqua piovana per tutta la lunghezza del parapetto.',
    scheda: [['Lavoro', 'Pavimentazione e raccolta acque'], ['Edificio', 'Terrazzo all\'ultimo piano'], ['Lavorazioni', 'Posa del pavimento, canalina grigliata, finitura del parapetto']],
    servizio: 'terrazzi',
    foto: [
      ['lavoro-terrazzo-mare-1', 'Terrazzo con pavimento chiaro e canalina grigliata lungo il parapetto ancora da finire', 'Canalina lungo il parapetto, prima della finitura del muro'],
      ['lavoro-terrazzo-mare-2', 'Lo stesso terrazzo finito, con parapetto tinteggiato e vista sulle colline', 'Lo stesso terrazzo con il parapetto finito'],
    ],
    corpo: `
<h2>Perché una canalina</h2>
<p>Su un terrazzo grande, uno o due scarichi puntuali costringono a fare pendenze in più direzioni, con tagli diagonali nel pavimento. Con una canalina lineare la pendenza è una sola: tutta l'acqua va verso il parapetto e da lì allo scarico. Il pavimento resta regolare e la posa è più pulita.</p>
<h2>Cosa abbiamo fatto</h2>
<ol>
<li><strong>Pavimento.</strong> Piastrelle di grande formato, posate in pendenza verso la canalina.</li>
<li><strong>Canalina grigliata.</strong> Continua lungo il parapetto, con griglia che si solleva per la pulizia.</li>
<li><strong>Parapetto.</strong> Rasato e tinteggiato a lavoro concluso: le due foto mostrano il prima e il dopo.</li>
</ol>
<h2>La manutenzione</h2>
<p>Una canalina funziona finché è libera. Foglie e aghi di pino la riempiono in fretta: conviene sollevare la griglia e pulirla almeno due volte l'anno, sempre prima dell'autunno.</p>`,
  },
];

// ---------------------------------------------------------------- SERVIZI
export const SERVIZI = [
  {
    id: 'ristrutturazioni',
    slug: 'ristrutturazioni-carrara',
    aggiornato: '2026-12-17',
    nome: 'Ristrutturazioni edili',
    title: 'Ristrutturazioni a Carrara, Massa e Versilia | DD Costruzioni',
    description: 'Ristrutturazione di case, appartamenti e locali a Carrara, Massa, Versilia e Sarzana. Un solo referente in cantiere, sopralluogo e preventivo gratuiti.',
    h1: 'Ristrutturazioni a Carrara, Massa e Versilia',
    lead: 'DD Costruzioni Srls è un\'impresa edile di Carrara. Ristrutturiamo appartamenti, case e locali, per intero o una stanza alla volta. Il titolare segue il cantiere di persona, dal sopralluogo alla consegna.',
    cantieri: ['rifacimento-facciata-casa-in-pietra', 'pavimento-terrazzo-gres'],
    corpo: `
<h2>Cosa possiamo fare</h2>
<ul>
<li>Ristrutturazione completa di appartamenti, ville e locali commerciali, anche chiavi in mano</li>
<li>Demolizioni e nuova distribuzione delle stanze</li>
<li>Massetti, pavimenti e rivestimenti</li>
<li>Intonaci, rasature e tinteggiature</li>
<li>Lavori esterni: facciata, terrazzi, muri di recinzione</li>
</ul>
<h2>Come si svolge una ristrutturazione</h2>
<ol>
<li><strong>Sopralluogo gratuito.</strong> Guardiamo lo stato di muri, pavimenti e impianti e ascoltiamo cosa vuoi ottenere.</li>
<li><strong>Preventivo scritto.</strong> Voce per voce, così sai cosa è compreso e cosa no.</li>
<li><strong>Pratiche.</strong> Se servono CILA o SCIA se ne occupa un tecnico abilitato (geometra, architetto o ingegnere). Le date del cantiere si fissano di conseguenza.</li>
<li><strong>Demolizioni e parti nascoste.</strong> Murature, tracce e massetti. È la fase in cui emergono le sorprese: se ne troviamo, ci fermiamo e ne parliamo prima di andare avanti.</li>
<li><strong>Finiture e consegna.</strong> Pavimenti, intonaci, pittura, pulizia e un ultimo giro insieme.</li>
</ol>
<h2>Da cosa dipende il costo</h2>
<p>Due appartamenti della stessa metratura possono costare cifre molto diverse. A spostare il prezzo sono soprattutto:</p>
<div class="table-wrap"><table>
<thead><tr><th>Voce</th><th>Perché pesa</th></tr></thead>
<tbody>
<tr><td>Impianti da rifare</td><td>Significano tracce nei muri e massetti nuovi in tutta la casa</td></tr>
<tr><td>Numero di bagni</td><td>È la stanza con più lavorazioni per metro quadro</td></tr>
<tr><td>Stato dei muri</td><td>Umidità e intonaci che si staccano vanno risolti prima delle finiture</td></tr>
<tr><td>Accesso al cantiere</td><td>Piani alti senza ascensore e strade strette allungano trasporti e scarico</td></tr>
<tr><td>Finiture scelte</td><td>A parità di posa, il materiale può valere poco o moltissimo</td></tr>
</tbody></table></div>
<h2>Permessi: cosa serve di solito</h2>
<p>Rifare pavimenti, intonaci e pittura all'interno rientra in genere nell'edilizia libera. Per spostare pareti non portanti serve di norma una CILA. Se si toccano muri portanti o solai si passa a una SCIA, con il progetto di uno strutturista. Su immobili vincolati le regole sono più strette. La verifica la fa il tecnico con il Comune, prima di iniziare.</p>
<h2>Detrazioni fiscali</h2>
<p>Per le spese pagate entro il 31 dicembre 2026 la detrazione per ristrutturazione è del 50% sull'abitazione principale e del 36% sugli altri immobili, con un tetto di 96.000 euro per unità. Per il 2027 fa fede la Legge di Bilancio, in discussione mentre scriviamo (17 dicembre 2026). Condizioni e casi particolari vanno verificati con il commercialista o sul sito dell'<a href="https://www.agenziaentrate.gov.it/" rel="noopener" target="_blank">Agenzia delle Entrate</a>.</p>`,
    zona: 'Nel centro storico di Carrara e nei paesi a monte le case sono spesso in pietra, con muri spessi e accessi stretti: lì contano la logistica e il trattamento dell\'umidità. Verso Marina di Carrara, Massa e la Versilia si lavora più spesso su palazzine e villette del dopoguerra, dove di solito ci sono massetti e impianti da rifare.',
    faq: [
      ['Quanto dura la ristrutturazione di un appartamento?', 'Dipende da quante lavorazioni ci sono e dai tempi di asciugatura. Un massetto tradizionale, per esempio, ha bisogno di circa quattro settimane prima di un pavimento in legno. Dopo il sopralluogo ti diamo un calendario per fasi, scritto insieme al preventivo.'],
      ['Posso restare in casa durante i lavori?', 'Se si lavora una zona alla volta spesso sì, con polvere e qualche disagio. Se si rifanno impianti e massetti in tutta la casa è meglio organizzarsi altrove. Ne parliamo al sopralluogo, perché cambia l\'ordine dei lavori.'],
      ['Fate anche lavori piccoli?', 'Sì. Partiamo dalla piccola manutenzione e arriviamo alla ristrutturazione completa. Mandaci due foto su WhatsApp e ti diciamo come procedere.'],
      ['Il preventivo si paga?', 'No. Sopralluogo e preventivo sono gratuiti e non ti impegnano.'],
    ],
  },
  {
    id: 'facciate',
    slug: 'rifacimento-facciate-carrara',
    aggiornato: '2026-12-17',
    nome: 'Restauro facciate',
    title: 'Rifacimento facciate a Carrara e Massa | DD Costruzioni',
    description: 'Rifacimento e restauro di facciate a Carrara, Massa, Versilia e Sarzana: intonaci, cornici in marmo, archi in mattoni, tinteggiatura. Sopralluogo gratuito.',
    h1: 'Rifacimento e restauro facciate a Carrara',
    lead: 'Rifacciamo facciate di case, palazzine ed edifici in pietra a Carrara, Massa, in Versilia e in Val di Magra. Recuperiamo gli intonaci rovinati, le cornici in marmo e gli archi in mattoni, fino alla tinteggiatura.',
    cantieri: ['rifacimento-facciata-casa-in-pietra'],
    corpo: `
<h2>Cosa possiamo fare</h2>
<ul>
<li>Rimozione dell'intonaco che si stacca e rifacimento, parziale o totale</li>
<li>Recupero di cornici, archi in mattoni, davanzali e contorni in pietra o marmo</li>
<li>Riparazione di crepe, frontalini e cornicioni</li>
<li>Tinteggiatura con pitture per esterni</li>
</ul>
<h2>Quando la facciata va rifatta</h2>
<p>Un modo semplice per capirlo: batti sul muro con le nocche. Se suona vuoto, l'intonaco si è staccato dal supporto e la sola pittura non risolve.</p>
<div class="table-wrap"><table>
<thead><tr><th>Cosa vedi</th><th>Cosa significa di solito</th><th>Cosa si fa</th></tr></thead>
<tbody>
<tr><td>Colore spento, muro sano</td><td>Pittura a fine vita</td><td>Pulizia, fissativo, nuova tinteggiatura</td></tr>
<tr><td>Crepe sottili diffuse</td><td>Ritiro dell'intonaco</td><td>Rasatura con rete e pittura</td></tr>
<tr><td>Parti gonfie o che suonano vuote</td><td>Intonaco staccato</td><td>Rimozione e rifacimento di quelle zone</td></tr>
<tr><td>Macchie e sali in basso</td><td>Umidità che sale dal terreno</td><td>Prima si cerca la causa, poi intonaco traspirante</td></tr>
<tr><td>Crepe larghe o in diagonale</td><td>Possibile movimento della struttura</td><td>Prima la verifica di un tecnico</td></tr>
</tbody></table></div>
<h2>Case in pietra: perché serve un intonaco adatto</h2>
<p>Un muro in pietra assorbe umidità e deve poterla lasciare uscire. Un intonaco troppo cementizio lo chiude: l'acqua resta dentro, i sali spingono e dopo qualche inverno l'intonaco si stacca. Sui muri vecchi è preferibile un intonaco a base di calce, più elastico e traspirante. Anche la pittura deve seguire la stessa logica, quindi meglio ai silicati o a calce che plastica.</p>
<h2>Il clima di questa zona</h2>
<p>Tra le Apuane e il mare una facciata prende molta pioggia e, vicino alla costa, anche la salsedine. Le parti che cedono per prime sono i lati esposti a libeccio, le zone sotto i davanzali senza gocciolatoio e la fascia a contatto con il terreno. Sono le prime che controlliamo al sopralluogo.</p>
<h2>Permessi, ponteggi e suolo pubblico</h2>
<ul>
<li><strong>Titolo edilizio.</strong> La semplice tinteggiatura è di norma edilizia libera. Altri interventi possono richiedere una pratica.</li>
<li><strong>Colore.</strong> In centro storico o in zona vincolata colore e materiali possono richiedere un'autorizzazione.</li>
<li><strong>Suolo pubblico.</strong> Se il ponteggio occupa strada o marciapiede serve il permesso del Comune, e va messo in conto nei tempi.</li>
<li><strong>Isolamento.</strong> Se si rifà l'intonaco su più del 10% della superficie che disperde calore possono scattare obblighi energetici. Lo verifica il tecnico.</li>
</ul>`,
    zona: 'A Carrara e nei paesi a monte le cornici in marmo attorno a porte e finestre sono ovunque, e vanno protette durante il lavoro: gli schizzi di calce e cemento le macchiano. Lo stesso vale per molte case di Pietrasanta e Seravezza. A Marina di Carrara, Marina di Massa e Viareggio il nemico principale è la salsedine, quindi contano la pulizia del supporto e la scelta della pittura.',
    faq: [
      ['Quanto costa rifare una facciata?', 'Dipende dai metri quadri, da quanto intonaco va tolto, dall\'altezza e dal ponteggio, che su una casa piccola può pesare molto sul totale. Per questo non diamo un prezzo al telefono: veniamo a vedere e ti lasciamo un preventivo scritto, gratuito.'],
      ['Si può rifare solo una parte della facciata?', 'Sì, se il resto dell\'intonaco è sano. Conviene però tinteggiare tutta la parete, altrimenti la differenza di colore tra nuovo e vecchio si vede.'],
      ['Qual è la stagione migliore?', 'Primavera e inizio autunno. Intonaci e pitture lavorano bene più o meno tra 5 e 30 gradi, senza pioggia e senza sole diretto forte. In estate si può lavorare, seguendo l\'ombra.'],
      ['Lavorate anche per i condomini?', 'Sì, ci puoi contattare come amministratore o come condomino. Prepariamo un preventivo dettagliato da portare in assemblea.'],
    ],
  },
  {
    id: 'terrazzi',
    slug: 'terrazzi-impermeabilizzazioni-carrara',
    aggiornato: '2026-12-17',
    nome: 'Terrazzi, pavimentazioni e impermeabilizzazioni',
    title: 'Terrazzi e impermeabilizzazioni a Carrara | DD Costruzioni',
    description: 'Rifacimento terrazzi e balconi a Carrara, Massa e Versilia: impermeabilizzazione, pendenze, canaline di scolo e pavimenti per esterni. Preventivo gratuito.',
    h1: 'Rifacimento terrazzi e impermeabilizzazioni a Carrara',
    lead: 'Rifacciamo terrazzi, balconi e coperture piane a Carrara, Massa, in Versilia e in provincia di La Spezia: impermeabilizzazione, massetto in pendenza, canaline di scolo e pavimento.',
    cantieri: ['terrazzo-canalina-di-scolo', 'pavimento-terrazzo-gres'],
    corpo: `
<h2>Cosa possiamo fare</h2>
<ul>
<li>Impermeabilizzazione di terrazzi, balconi e coperture piane</li>
<li>Massetti con la pendenza corretta</li>
<li>Canaline di scolo e scarichi dimensionati per la superficie</li>
<li>Posa di pavimenti da esterno e da interno, in gres e altri materiali</li>
<li>Finitura di parapetti e frontalini</li>
</ul>
<h2>Da dove entra l'acqua</h2>
<p>Quando un terrazzo perde si dà la colpa alle piastrelle. Quasi sempre il problema è altrove:</p>
<ul>
<li>l'attacco tra pavimento e muro, dove l'impermeabilizzazione non sale abbastanza</li>
<li>il raccordo con lo scarico</li>
<li>le soglie delle portefinestre</li>
<li>i fissaggi di ringhiere e parapetti</li>
<li>una pendenza sbagliata, che lascia l'acqua ferma</li>
</ul>
<p>Per questo rifare le fughe o passare un prodotto trasparente dura poco: il punto di ingresso resta aperto.</p>
<h2>Rifare tutto o posare sopra?</h2>
<div class="table-wrap"><table>
<thead><tr><th></th><th>Demolire e rifare</th><th>Impermeabilizzare sopra l'esistente</th></tr></thead>
<tbody>
<tr><td>Quando va bene</td><td>Massetto bagnato, piastrelle staccate, pendenza sbagliata</td><td>Pavimento solido, pendenza corretta</td></tr>
<tr><td>Vantaggio</td><td>Si corregge tutto, pendenza compresa</td><td>Meno macerie e meno giorni di lavoro</td></tr>
<tr><td>Limite</td><td>Più lungo e più costoso</td><td>Il piano si alza: vanno controllate soglie e altezza del parapetto</td></tr>
</tbody></table></div>
<h2>Come si costruisce un terrazzo che non perde</h2>
<ol>
<li><strong>Pendenza.</strong> Almeno l'1%, meglio 1,5%: un centimetro e mezzo per ogni metro, verso lo scarico.</li>
<li><strong>Impermeabilizzazione continua.</strong> Risale sui muri, dove possibile di almeno 10-15 cm sopra il pavimento finito, e si collega allo scarico.</li>
<li><strong>Angoli rinforzati.</strong> Con bandelle elastiche, perché lì la struttura si muove.</li>
<li><strong>Prova di tenuta.</strong> Prima di coprire tutto conviene allagare il terrazzo e controllare.</li>
<li><strong>Pavimento.</strong> Colla da esterno, fughe adeguate e giunti che assorbono la dilatazione.</li>
</ol>`,
    zona: 'In questa zona piove molto e spesso in modo violento, perché le Apuane fermano le perturbazioni che arrivano dal mare. Un terrazzo a Carrara o a Massa deve smaltire in pochi minuti parecchia acqua: una canalina lineare aiuta più di uno scarico singolo. Sulla costa, da Marina di Carrara a Viareggio, sabbia e aghi di pino intasano gli scarichi e la pulizia prima dell\'autunno conta quanto il lavoro fatto bene.',
    faq: [
      ['Il terrazzo perde: bisogna per forza demolire?', 'No. Se il pavimento è solido e la pendenza è giusta si può spesso impermeabilizzare sopra e posare un nuovo pavimento. Se invece il massetto è pieno d\'acqua, demolire è la scelta che costa meno nel tempo.'],
      ['Quanto tempo serve per rifare un terrazzo?', 'Oltre al lavoro contano le attese: il massetto deve asciugare e l\'impermeabilizzazione deve maturare prima della posa. Serve anche una finestra di bel tempo. Le date le fissiamo dopo il sopralluogo.'],
      ['Chi paga se il terrazzo copre l\'appartamento di sotto?', 'Per i lastrici solari a uso esclusivo l\'articolo 1126 del Codice Civile prevede in genere un terzo a chi ha l\'uso esclusivo e due terzi ai proprietari delle unità coperte. Il caso concreto va visto con l\'amministratore.'],
      ['Meglio una canalina o uno scarico a pavimento?', 'Su un balcone piccolo basta lo scarico. Su un terrazzo lungo o grande la canalina permette una pendenza sola, quindi meno tagli e acqua che defluisce più in fretta.'],
    ],
  },
  {
    id: 'intonaci',
    slug: 'intonaci-tinteggiature-carrara',
    aggiornato: '2026-12-17',
    nome: 'Intonaci e tinteggiature',
    title: 'Intonaci e tinteggiature a Carrara e Massa | DD Costruzioni',
    description: 'Intonaci, rasature e tinteggiature interne ed esterne a Carrara, Massa, Versilia e Sarzana. Muri umidi, crepe e cemento a vista. Sopralluogo gratuito.',
    h1: 'Intonaci e tinteggiature a Carrara',
    lead: 'Facciamo intonaci, rasature e tinteggiature di interni ed esterni a Carrara, Massa, in Versilia e a Sarzana, su muri nuovi e su muri vecchi da recuperare.',
    cantieri: ['intonaco-tinteggiatura-muro-esterno', 'rifacimento-facciata-casa-in-pietra'],
    corpo: `
<h2>Cosa possiamo fare</h2>
<ul>
<li>Intonaco civile per interni ed esterni</li>
<li>Rasature per pareti lisce o rovinate</li>
<li>Riparazione di crepe e buchi</li>
<li>Tinteggiatura di interni, facciate e muri di recinzione</li>
</ul>
<h2>Quale intonaco per quale muro</h2>
<div class="table-wrap"><table>
<thead><tr><th>Muro</th><th>Intonaco indicato</th><th>Perché</th></tr></thead>
<tbody>
<tr><td>Pietra o mattone antico</td><td>A base di calce</td><td>Lascia uscire l'umidità ed è compatibile con il supporto</td></tr>
<tr><td>Laterizio moderno</td><td>Premiscelato calce e cemento</td><td>Resistente e regolare</td></tr>
<tr><td>Cemento liscio</td><td>Aggrappante, poi intonaco o rasatura</td><td>Senza aggrappante non tiene</td></tr>
<tr><td>Pareti interne asciutte</td><td>A base gesso o calce</td><td>Finitura liscia, pronta per la pittura</td></tr>
<tr><td>Muro con umidità che sale</td><td>Macroporoso, dopo aver trovato la causa</td><td>Aiuta l'evaporazione, ma da solo non elimina l'acqua</td></tr>
</tbody></table></div>
<h2>Macchie e muffa: prima la causa</h2>
<p>Una mano di pittura antimuffa copre il problema per qualche mese. Prima bisogna capire da dove viene l'umidità:</p>
<ul>
<li><strong>In basso, con sali bianchi:</strong> di solito risale dal terreno.</li>
<li><strong>Negli angoli alti e dietro gli armadi:</strong> di solito è condensa, da muro freddo e poco ricambio d'aria.</li>
<li><strong>Una macchia che si allarga quando piove:</strong> infiltrazione da tetto, terrazzo o facciata.</li>
</ul>
<h2>I tempi di asciugatura contano</h2>
<p>Un intonaco tradizionale ha bisogno di circa quattro settimane prima della pittura, di più se è spesso o se fa freddo. Se si dipinge prima compaiono aloni e la pittura si sfoglia. Nel calendario dei lavori questa attesa la scriviamo.</p>
<h2>Pitture per esterni</h2>
<ul>
<li><strong>Ai silicati:</strong> molto traspirante, adatta a intonaci a calce e case vecchie.</li>
<li><strong>Silossanica:</strong> respinge la pioggia e lascia passare il vapore, buona vicino al mare.</li>
<li><strong>Acrilica:</strong> tanta scelta di colori, per supporti moderni e asciutti.</li>
</ul>`,
    zona: 'Nelle case in pietra di Carrara, della Val di Magra e dell\'entroterra versiliese il tema più frequente è l\'umidità nei muri a contatto con il terreno. Negli appartamenti vicino al mare, usati solo d\'estate, è la muffa da condensa, perché la casa resta chiusa e fredda per mesi. Sono due problemi diversi e richiedono materiali diversi.',
    faq: [
      ['Posso dipingere subito dopo l\'intonaco?', 'No. Per un intonaco tradizionale si aspettano circa quattro settimane, di più in inverno o con spessori alti. I rasanti sottili asciugano molto prima.'],
      ['Si può intonacare un muro in cemento?', 'Sì, dopo averlo pulito e aver steso un aggrappante. Trovi un esempio con foto nella scheda del muro esterno, tra i nostri lavori.'],
      ['Bisogna togliere tutto l\'intonaco vecchio?', 'Solo se è staccato. Battendo sul muro si capisce quali zone suonano vuote: si tolgono quelle e si rasa il resto.'],
      ['Tinteggiate anche solo gli interni?', 'Sì, anche una sola stanza. Se ci mandi foto e misure su WhatsApp ti diciamo se serve un sopralluogo.'],
    ],
  },
  {
    id: 'murarie',
    slug: 'opere-murarie-carrara',
    aggiornato: '2026-12-17',
    nome: 'Opere murarie',
    title: 'Opere murarie e demolizioni a Carrara | DD Costruzioni',
    description: 'Murature, demolizioni, cemento armato e piccole opere strutturali a Carrara, Massa, Versilia e Sarzana. Sopralluogo e preventivo gratuiti.',
    h1: 'Opere murarie e demolizioni a Carrara',
    lead: 'Costruiamo e demoliamo muri, apriamo vani e realizziamo piccole opere in cemento armato a Carrara, Massa, in Versilia e in Val di Magra, per ristrutturazioni e ampliamenti.',
    cantieri: ['intonaco-tinteggiatura-muro-esterno'],
    corpo: `
<h2>Cosa possiamo fare</h2>
<ul>
<li>Pareti divisorie e murature nuove</li>
<li>Demolizione di pareti, pavimenti e rivestimenti, con trasporto delle macerie</li>
<li>Apertura, chiusura e spostamento di porte e finestre</li>
<li>Opere in cemento armato e piccole opere strutturali</li>
<li>Muri di recinzione e lavori esterni</li>
</ul>
<h2>Togliere un muro: portante o no?</h2>
<p>È la domanda da farsi prima di ogni altra. Lo spessore è un indizio, non una prova: nelle case vecchie ci sono muri sottili che reggono un solaio e muri spessi che non reggono nulla. La risposta certa la dà un tecnico, guardando la struttura e i disegni.</p>
<div class="table-wrap"><table>
<thead><tr><th></th><th>Parete divisoria</th><th>Muro portante</th></tr></thead>
<tbody>
<tr><td>Funzione</td><td>Separa le stanze</td><td>Regge solai, tetto o altri muri</td></tr>
<tr><td>Pratica tipica</td><td>CILA</td><td>SCIA e pratica sismica con progetto strutturale</td></tr>
<tr><td>Chi decide</td><td>Tecnico abilitato</td><td>Ingegnere o architetto strutturista</td></tr>
<tr><td>Come si lavora</td><td>Demolizione controllata</td><td>Puntelli, poi trave o cerchiatura, solo alla fine si demolisce</td></tr>
</tbody></table></div>
<h2>Come lavoriamo</h2>
<ol>
<li><strong>Controllo.</strong> Cerchiamo tubi, cavi e segni di carico prima di toccare il muro.</li>
<li><strong>Protezione.</strong> Pavimenti coperti, passaggi protetti, polvere contenuta.</li>
<li><strong>Esecuzione.</strong> Per le parti strutturali seguiamo il progetto del tecnico.</li>
<li><strong>Macerie.</strong> Vanno portate in un impianto autorizzato. Nel preventivo chiedi sempre che questa voce sia scritta.</li>
</ol>
<h2>Muri in pietra</h2>
<p>Aprire un vano in un muro in pietra è diverso dal farlo nel mattone. Le pietre non sono legate in modo regolare e quelle sopra l'apertura possono scendere. Si procede a piccoli tratti, si puntella e si mette l'architrave prima di completare il foro.</p>`,
    zona: 'A Carrara, Massa e nei borghi della Val di Magra i muri in pietra sono la norma e un\'apertura richiede più cautela che in una casa moderna. Toscana e Liguria hanno uffici e procedure diverse per le pratiche sismiche: per un lavoro a Sarzana, Luni o La Spezia il tecnico segue le regole liguri, per Carrara, Massa, Versilia e Pisa quelle toscane.',
    faq: [
      ['Serve un permesso per demolire una parete interna?', 'Per una parete non portante serve di norma una CILA, presentata da un tecnico abilitato. Se il muro è portante servono una SCIA e la pratica sismica con progetto strutturale.'],
      ['Smaltite voi le macerie?', 'Sì, il trasporto delle macerie si può includere nel preventivo, come voce separata e leggibile.'],
      ['Fate anche un muro di recinzione?', 'Sì. Prima va controllato con il Comune se serve una pratica, perché dipende da altezza, posizione e vincoli della zona.'],
      ['Lavorate con il mio geometra o architetto?', 'Sì. Se hai già un tecnico ci coordiniamo con lui o con lei. Per le opere strutturali il progetto di un tecnico è indispensabile.'],
    ],
  },
];

// ---------------------------------------------------------------- ZONE
export const ZONA_PAGINA = {
  slug: 'zone',
  aggiornato: '2026-12-17',
  title: 'Dove lavoriamo: Carrara, Massa, Versilia, Sarzana | DD Costruzioni',
  description: 'DD Costruzioni ha sede a Carrara e lavora a Massa, in Versilia, a Sarzana, Luni, Castelnuovo Magra, La Spezia e Pisa. Cosa cambia da una zona all\'altra.',
  h1: 'Dove lavoriamo: da Carrara alla Versilia e alla Val di Magra',
  lead: 'La nostra sede è a Carrara, al confine tra Toscana e Liguria. Da qui seguiamo cantieri a Massa, in Versilia, a Sarzana, Luni, Castelnuovo Magra, La Spezia, Pisa e nei comuni vicini.',
  corpo: `
<h2>Carrara</h2>
<p>È casa nostra. Nel giro di pochi chilometri si passa dai paesi in pietra sotto le cave alle palazzine di Avenza e Marina di Carrara, e i lavori cambiano di conseguenza. A monte prevalgono <a href="/rifacimento-facciate-carrara/">facciate in pietra con cornici in marmo</a> e muri umidi. In pianura e sul mare prevalgono <a href="/terrazzi-impermeabilizzazioni-carrara/">terrazzi e coperture piane</a> da impermeabilizzare.</p>
%%ZONE%%
<h2>Non vedi il tuo comune?</h2>
<p>Scrivici lo stesso. Se sei tra Pisa e La Spezia probabilmente possiamo venire, e in caso contrario te lo diciamo subito.</p>`,
};

// ---------------------------------------------------------------- FAQ
export const FAQ_PAGINA = {
  slug: 'domande-frequenti',
  aggiornato: '2026-12-17',
  title: 'Domande frequenti su lavori, costi e permessi | DD Costruzioni',
  description: 'Preventivi, permessi, detrazioni, tempi e documenti: le risposte di DD Costruzioni, impresa edile di Carrara, alle domande più comuni prima di iniziare i lavori.',
  h1: 'Domande frequenti prima di iniziare i lavori',
  lead: 'Preventivi, permessi, detrazioni, tempi e documenti: le risposte alle domande più comuni prima di aprire un cantiere.',
  gruppi: [
    ['Preventivo e sopralluogo', [
      ['Il sopralluogo è gratuito?', 'Sì. Sopralluogo e preventivo sono gratuiti e senza impegno.'],
      ['Come chiedo un preventivo?', 'Scrivici su WhatsApp al <a href="https://wa.me/393898839109">+39 389 883 9109</a> con qualche foto, il comune e due righe sul lavoro. Da lì fissiamo il sopralluogo.'],
      ['Perché non date un prezzo al metro quadro al telefono?', 'Perché sarebbe un numero a caso. Lo stato del muro, il ponteggio e l\'accesso al cantiere cambiano molto il costo. Preferiamo vedere e scrivere una cifra che poi vale.'],
      ['Come confronto due preventivi?', 'Guarda se riportano le stesse quantità e le stesse voci: ponteggio, preparazione del supporto, materiali con marca o tipo, smaltimento delle macerie, IVA. Quando un prezzo è molto più basso, di solito manca una di queste voci.'],
    ]],
    ['Zona e azienda', [
      ['In quali zone lavorate?', 'Carrara, Massa e Montignoso, Versilia, Sarzana, Luni, Castelnuovo Magra, La Spezia e Pisa. I dettagli sono nella pagina <a href="/zone/">dove lavoriamo</a>.'],
      ['Chi segue il cantiere?', 'Il titolare, di persona. Parli sempre con chi sta facendo il lavoro.'],
      ['Quali documenti devo chiedere a un\'impresa edile?', 'Visura camerale, DURC in corso di validità, assicurazione di responsabilità civile e un contratto scritto. Verificare l\'idoneità dell\'impresa è un compito che la legge affida a chi commissiona i lavori.'],
    ]],
    ['Permessi', [
      ['Quali lavori posso fare senza permessi?', 'In genere la manutenzione ordinaria: pittura, pavimenti, riparazione di intonaci. Su immobili vincolati e in alcune zone servono comunque autorizzazioni. In caso di dubbio chiedi a un tecnico o allo Sportello Unico per l\'Edilizia del tuo Comune.'],
      ['Che differenza c\'è tra CILA e SCIA?', 'La CILA copre la manutenzione straordinaria che non tocca le strutture, come spostare una parete divisoria. La SCIA serve per lavori più importanti, per esempio su muri portanti. Entrambe le presenta un tecnico abilitato.'],
      ['Chi chiede il permesso per il ponteggio?', 'Se il ponteggio occupa strada o marciapiede serve l\'autorizzazione del Comune per l\'occupazione di suolo pubblico. Nel preventivo va scritto chi la richiede e chi paga il canone.'],
    ]],
    ['Costi e detrazioni', [
      ['Quali detrazioni ci sono per ristrutturare casa?', 'Per le spese pagate entro il 31 dicembre 2026: 50% sull\'abitazione principale e 36% sugli altri immobili, fino a 96.000 euro per unità, in dieci rate annuali. Per il 2027 vale quanto stabilito dalla Legge di Bilancio. Risposta aggiornata al 17 dicembre 2026, da confermare con il tuo commercialista.'],
      ['Come devo pagare per non perdere la detrazione?', 'Con il bonifico per ristrutturazione, detto bonifico parlante, che riporta causale di legge, codice fiscale di chi detrae e partita IVA dell\'impresa. Un bonifico ordinario può far perdere il beneficio.'],
      ['Che IVA si paga sui lavori in casa?', 'Per manutenzione e ristrutturazione di abitazioni si applica spesso l\'IVA al 10%, con regole particolari per alcuni beni come infissi e caldaie. Negli altri casi è al 22%.'],
    ]],
    ['Tempi', [
      ['Quando conviene fare i lavori esterni?', 'Primavera e inizio autunno sono i periodi migliori per facciate e terrazzi. Conviene muoversi qualche mese prima, per avere il tempo di preventivo e pratiche.'],
      ['Cosa succede se durante i lavori spunta un imprevisto?', 'Ci fermiamo, te lo facciamo vedere e ti diciamo quanto costa risolverlo. Si va avanti solo dopo il tuo ok.'],
    ]],
  ],
};
