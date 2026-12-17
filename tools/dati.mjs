// Dati dell'azienda: UNICA fonte per footer, dati strutturati, llms.txt.
// Dopo ogni modifica: node tools/build.mjs
export const SITO = 'https://ddcostruzionisrls.it';

export const AZIENDA = {
  nome: 'DD Costruzioni Srls',
  ragioneSociale: 'DDCOSTRUZIONI Srls',
  via: 'Via Casalina 2F',
  cap: '54033',
  citta: 'Carrara',
  provincia: 'MS',
  regione: 'Toscana',
  piva: '01500070451',
  telefono: '+393898839109',
  telefonoLeggibile: '+39 389 883 9109',
  whatsapp: 'https://wa.me/393898839109',
  email: 'ddcostruzionisrls1@gmail.com',
  // Da completare quando disponibili. Finché sono vuoti non vengono pubblicati.
  rea: '',              // es. 'MS-123456'
  capitaleSociale: '',  // es. '1.000,00 € i.v.'
  titolare: '',         // nome e cognome
  orari: '',            // schema.org, es. 'Mo-Fr 08:00-18:00'
  profili: [],          // link a Scheda Google, Instagram, Facebook (sameAs)
};

// Comuni serviti, usati nei dati strutturati (areaServed).
export const ZONE = [
  ['Carrara', 'MS'], ['Massa', 'MS'], ['Montignoso', 'MS'],
  ['Forte dei Marmi', 'LU'], ['Seravezza', 'LU'], ['Pietrasanta', 'LU'],
  ['Camaiore', 'LU'], ['Viareggio', 'LU'], ['Massarosa', 'LU'],
  ['Luni', 'SP'], ['Castelnuovo Magra', 'SP'], ['Sarzana', 'SP'],
  ['La Spezia', 'SP'], ['Pisa', 'PI'],
];

// Voce di Wikipedia di ogni comune: toglie ogni ambiguità ai motori (sameAs).
export const wiki = (comune) => `https://it.wikipedia.org/wiki/${({ Massa: 'Massa_(Italia)' }[comune] || comune).replace(/ /g, '_')}`;
