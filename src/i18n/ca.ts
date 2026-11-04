import type { Textos } from './es'

/** Textos en català. Ha de tenir exactament les mateixes claus que el castellà. */
export const ca: Textos = {
  lang: 'ca-ES',
  nomIdioma: 'Català',
  altreIdioma: 'Castellano',

  meta: {
    titolInici: 'PartePro · Partes de treball, factures i comptabilitat per a autònoms',
    descInici:
      'Fes el parte al mòbil, que el client el firmi amb el dit i converteix-lo en factura amb un clic. I si vols, també la comptabilitat: despeses amb IA, 303 i 130.',
    titolPreus: 'Preus · PartePro',
    descPreus: 'PartePro i Comptabilitat Essencial a 12 €/mes, Complet a 24 €/mes. 30 dies gratis, sense targeta i sense permanència.',
    titolDemo: 'Demana una demo · PartePro',
    descDemo: 'Et mostrem PartePro en 15 minuts amb els teus partes i les teves factures. Deixa’ns el telèfon i et truquem.',
  },

  nav: {
    partes: 'Partes',
    comptabilitat: 'Comptabilitat',
    preus: 'Preus',
    preguntes: 'Preguntes',
    entrar: 'Entrar',
    demo: 'Demana una demo',
    menu: 'Menú',
    tancar: 'Tancar',
  },

  hero: {
    pretitol: 'Per a electricistes, lampistes, instal·ladors i reformes',
    titol1: 'El parte, firmat',
    titol2: 'al mòbil.',
    titol3: 'La factura, feta.',
    sub: 'Apuntes hores i material a l’obra, el client firma amb el dit i PartePro converteix el parte en factura. I si vols, també et porta la comptabilitat.',
    cta: 'Demana una demo',
    cta2: 'Veure els preus',
    nota: '30 dies gratis · sense targeta · sense permanència',
  },

  parte: {
    titol: 'PARTE DE TREBALL',
    num: 'T-2026-014',
    client: 'Client',
    clientNom: 'Comunitat Av. Prat de la Riba, 12',
    feina: 'Feina',
    feinaText: 'Canvi de quadre elèctric i diferencial',
    dia: 'Dia',
    hores: 'Hores',
    material: 'Material',
    linies: [
      { a: 'Mà d’obra', b: '3,5 h × 38 €', c: '133,00 €' },
      { a: 'Diferencial 40 A', b: '1 × 42,60 €', c: '42,60 €' },
      { a: 'Desplaçament', b: '', c: '15,00 €' },
    ],
    total: 'Total amb IVA',
    totalValor: '230,63 €',
    firma: 'Firma del client',
    segell1: 'Facturat',
    segell2: 'Cobrat',
    descr: 'Exemple de parte: tres línies, la firma del client i el segell de facturat i cobrat.',
  },

  passos: {
    titol: 'Del parte al cobrament, sense passar per l’oficina',
    sub: 'El que abans era una llibreta, una nit amb l’Excel i una trucada incòmoda per cobrar.',
    items: [
      { t: 'Apuntes a l’obra', d: 'Hores de cada dia, material amb el seu preu, desplaçament i fotos de la feina. Des del mòbil, en un minut.' },
      { t: 'El client firma', d: 'Amb el dit, a la teva pantalla. Queden el nom, el DNI i l’hora, i el parte ja no es pot tocar.' },
      { t: 'Li envies el PDF', d: 'Per WhatsApp o per correu, amb les teves dades, el detall d’hores i material, la firma i les fotos.' },
      { t: 'Factures amb un clic', d: 'El parte firmat es converteix en factura amb els venciments. Veus què et deuen i quan venç.' },
    ],
  },

  videos: {
    partes: 'Vídeo d’un minut: un electricista fa un parte al mòbil, el client el firma amb el dit, en surt el PDF i la factura.',
    comptabilitat: 'Vídeo de 50 segons: la IA llegeix la factura d’un proveïdor, l’extracte del banc es quadra amb les factures, i els models 303, 130 i 349 surten calculats.',
    nota: 'Gravat a la demo, amb dades inventades. L’app també és en català.',
  },

  abans: {
    titol: 'El que deixes de fer',
    abansTitol: 'Ara',
    araTitol: 'Amb PartePro',
    files: [
      { a: 'Partes en paper que es mullen o es perden a la furgoneta', b: 'Cada parte al mòbil, amb fotos i firma' },
      { a: 'Passar els partes a la factura de nit, a casa', b: 'La factura surt del parte firmat' },
      { a: '«Jo no vaig firmar això»', b: 'Firma, nom, DNI i hora a cada parte' },
      { a: 'No saber qui et deu diners', b: 'Factures pendents amb el seu venciment' },
      { a: 'Portar a la gestoria una capsa de tiquets', b: 'Despeses llegides amb IA i llibres a punt per a la gestoria' },
    ],
  },

  oficis: {
    titol: 'Fet per a oficis',
    sub: 'Tria el teu ofici i canvia les hores o el material: el total es calcula sol, com a l’app.',
    altres: 'Un altre ofici? Si fas partes i factures, també et serveix.',
    triar: 'Tria un ofici',
    exemple: 'Exemple amb preus inventats',
    maObra: 'Mà d’obra',
    desplacament: 'Desplaçament',
    hores: 'hores',
    menys: 'Menys',
    mes: 'Més',
    base: 'Base',
    iva: 'IVA',
    total: 'Total',
    items: [
      { t: 'Electricistes', feina: 'Canvi de quadre elèctric en una comunitat', preuHora: 38, despl: 15, hores: 3.5, materials: [{ a: 'Diferencial 40 A', q: 1, p: 42.6 }, { a: 'Magnetotèrmic 16 A', q: 4, p: 12.4 }] },
      { t: 'Lampistes', feina: 'Canvi d’escalfador i reparació d’una fuita', preuHora: 36, despl: 15, hores: 4, materials: [{ a: 'Escalfador de gas 11 l', q: 1, p: 289 }, { a: 'Flexo inox', q: 2, p: 8.5 }] },
      { t: 'Climatització', feina: 'Revisió anual d’un equip d’aire', preuHora: 40, despl: 20, hores: 1.5, materials: [{ a: 'Filtre d’aire', q: 2, p: 14.9 }, { a: 'Netejador de bateria', q: 1, p: 11.5 }] },
      { t: 'Reformes', feina: 'Enrajolat d’un bany, diversos dies d’obra', preuHora: 30, despl: 25, hores: 16, materials: [{ a: 'Rajola (m²)', q: 18, p: 19.5 }, { a: 'Ciment cola (sac)', q: 6, p: 11.2 }] },
    ],
  },

  comptabilitat: {
    pretitol: 'Per a qualsevol autònom',
    titol: 'I si vols, també la comptabilitat',
    sub: 'Amb el pla Complet, les factures dels teus partes entren soles a la comptabilitat. I si no ets d’ofici, la comptabilitat sola també es ven a part.',
    items: [
      { t: 'Despeses llegides amb IA', d: 'Puges la factura del proveïdor en PDF o foto i s’apunta sola: proveïdor, NIF, base i IVA.' },
      { t: '303, 130 i 349 calculats', d: 'Amb comprovacions, i un calendari amb el que toca presentar i els dies que queden.' },
      { t: 'Banc conciliat', d: 'Puges l’extracte i l’app el quadra amb les teves factures i despeses.' },
      { t: 'Comences amb l’any començat', d: 'Importes els llibres d’Hisenda i els PDF de les teves factures i models, i l’app els quadra amb el que ja vas presentar.' },
    ],
  },

  preus: {
    titol: 'Preus clars',
    sub: 'Sense IVA. 30 dies gratis del pla Complet, sense targeta i sense permanència.',
    mensual: 'Mensual',
    anual: 'Anual',
    perMes: '/mes',
    anualNota: (total: string) => `${total} l’any`,
    recomanat: 'Ho té tot',
    plans: {
      partepro: {
        nom: 'PartePro',
        perQui: 'Per a oficis que ja tenen gestoria',
        inclou: ['Partes amb hores, material, fotos i firma', 'PDF per WhatsApp o correu', 'Pressupostos i factures il·limitats', 'Factura a partir del parte firmat', 'Control de cobraments i venciments'],
      },
      essencial: {
        nom: 'Comptabilitat Essencial',
        perQui: 'Per a autònoms que porten els seus comptes',
        inclou: ['Pressupostos i factures il·limitats', 'Despeses llegides amb IA (50 al mes)', '303, 130 i 349 calculats', 'Llibres registre en format d’Hisenda', 'Calendari fiscal: què toca i quan'],
      },
      complet: {
        nom: 'Complet',
        perQui: 'Partes i comptabilitat, tot en un',
        inclou: ['Tot PartePro', 'Tota la Comptabilitat Essencial', 'Despeses amb IA sense límit', 'Conciliació bancària', 'Marques il·limitades'],
      },
    },
    completNota: 'Costa el mateix que PartePro i Essencial junts, i a més hi suma el banc, les marques i la IA sense límit.',
    fundadorTitol: 'Preu de fundador',
    fundadorText: (places: number, a: string, b: string) =>
      `Els ${places} primers clients paguen ${a}/mes PartePro o Essencial i ${b}/mes el Complet. Per sempre, mentre mantinguin la subscripció.`,
    migracioTitol: 'Ja portes l’any començat?',
    migracioText: (a: string, b: string) =>
      `Ens envies els llibres, les factures i els models presentats i t’ho deixem tot a dins, quadrat amb el que vas declarar. ${a} un sol cop, o ${b} si pagues l’any o ets fundador.`,
    cta: 'Comença amb una demo',
    veureTot: 'Veure tots els detalls',
  },

  faq: {
    titol: 'Preguntes freqüents',
    items: [
      { q: 'Cal saber d’informàtica?', a: 'No. Si saps enviar un WhatsApp, saps fer un parte. I a la demo t’ho deixem tot preparat: els teus clients, els teus preus i les teves dades.' },
      { q: 'El client ha d’instal·lar res?', a: 'No. Firma amb el dit al teu mòbil i rep el PDF per WhatsApp o per correu.' },
      { q: 'Funciona a iPhone i Android?', a: 'Sí, i a l’ordinador. S’obre al navegador, sense instal·lar res.' },
      { q: 'Què passa amb la meva gestoria?', a: 'Pots continuar amb ella. Li passes els llibres registre en el format oficial d’Hisenda, a punt per carregar.' },
      { q: 'I si ja faig servir un altre programa?', a: 'Et passem les dades de l’any: clients, factures i despeses, quadrats amb el que ja has presentat a Hisenda.' },
      { q: 'Hi ha permanència?', a: 'No. Et dones de baixa quan vulguis i et descarregues els llibres registre en format d’Hisenda.' },
      { q: 'Què passa després dels 30 dies de prova?', a: 'Tries un pla i continues amb tot el que hi has posat. Si no en tries cap, el compte queda aturat i les dades es guarden 60 dies.' },
    ],
  },

  demoBloc: {
    titol: 'T’ho ensenyem amb els teus partes',
    sub: 'Quinze minuts, en persona o per videotrucada. Deixa’ns el telèfon i et truquem per quedar.',
    puntos: ['Sense compromís', 'T’ho deixem configurat', 'Si vols, passem les teves dades'],
  },

  form: {
    nom: 'Nom',
    ofici: 'Ofici o activitat',
    oficiPlaceholder: 'Electricista, lampista, dissenyador…',
    telefon: 'Telèfon',
    poblacio: 'Població',
    correu: 'Correu (opcional)',
    missatge: 'Alguna cosa que hàgim de saber? (opcional)',
    privacitat: 'He llegit la',
    privacitatEnllac: 'política de privacitat',
    enviar: 'Vull la demo',
    enviant: 'Enviant…',
    ok: 'Rebut. Et truquem en un dia feiner per quedar.',
    error: 'No s’ha pogut enviar. Torna-ho a provar o escriu-nos a',
    faltaCamps: 'Omple el nom, l’ofici i el telèfon, i accepta la política de privacitat.',
  },

  peu: {
    lema: 'Partes de treball, factures i comptabilitat per a autònoms.',
    producte: 'Producte',
    legal: 'Legal',
    contacte: 'Contacte',
    avisLegal: 'Avís legal',
    privacitat: 'Privacitat',
    cookies: 'Galetes',
    condicions: 'Condicions',
    drets: 'Lleida',
  },

  legal: {
    actualitzat: 'Última actualització',
    titolAvis: 'Avís legal',
    titolPrivacitat: 'Política de privacitat',
    titolCookies: 'Política de galetes',
    titolCondicions: 'Condicions d’ús',
    pendent: 'pendent de completar',
  },
}
