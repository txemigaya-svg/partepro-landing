/** Textos en castellano (idioma principal de la web). El catalán sigue exactamente las mismas claves. */
export const es = {
  lang: 'es-ES',
  nomIdioma: 'Castellano',
  altreIdioma: 'Català',

  meta: {
    titolInici: 'PartePro · Partes de trabajo, facturas y contabilidad para autónomos',
    descInici:
      'Haz el parte en el móvil, que el cliente lo firme con el dedo y conviértelo en factura en un clic. Y si quieres, también la contabilidad: gastos con IA, 303, 130 y 349.',
    titolPreus: 'Precios · PartePro',
    descPreus: 'Partes y Contabilidad Esencial a 12 €/mes, Completo a 24 €/mes. 30 días gratis, sin tarjeta y sin permanencia.',
    titolDemo: 'Pide una demo · PartePro',
    descDemo: 'Te enseñamos PartePro en 15 minutos con tus partes y tus facturas. Déjanos tu teléfono y te llamamos.',
  },

  nav: {
    partes: 'Partes',
    comptabilitat: 'Contabilidad',
    preus: 'Precios',
    preguntes: 'Preguntas',
    entrar: 'Entrar',
    demo: 'Pide una demo',
    menu: 'Menú',
    tancar: 'Cerrar',
  },

  hero: {
    pretitol: 'Para electricistas, fontaneros, instaladores y reformas',
    titol1: 'El parte, firmado',
    titol2: 'en el móvil.',
    titol3: 'La factura, hecha.',
    sub: 'Apuntas horas y material en la obra, el cliente firma con el dedo y PartePro convierte el parte en factura. Y si quieres, también te lleva la contabilidad.',
    cta: 'Pide una demo',
    cta2: 'Ver precios',
    nota: '30 días gratis · sin tarjeta · sin permanencia',
  },

  /** El parte animado de la portada */
  parte: {
    titol: 'PARTE DE TRABAJO',
    num: 'T-2026-014',
    client: 'Cliente',
    clientNom: 'Comunidad Av. Prat de la Riba, 12',
    feina: 'Trabajo',
    feinaText: 'Cambio de cuadro eléctrico y diferencial',
    dia: 'Día',
    hores: 'Horas',
    material: 'Material',
    linies: [
      { a: 'Mano de obra', b: '3,5 h × 38 €', c: '133,00 €' },
      { a: 'Diferencial 40 A', b: '1 × 42,60 €', c: '42,60 €' },
      { a: 'Desplazamiento', b: '', c: '15,00 €' },
    ],
    total: 'Total con IVA',
    totalValor: '230,63 €',
    firma: 'Firma del cliente',
    segell1: 'Facturado',
    segell2: 'Cobrado',
    descr: 'Ejemplo de parte: tres líneas, la firma del cliente y el sello de facturado y cobrado.',
  },

  passos: {
    titol: 'Del parte al cobro, sin pasar por la oficina',
    sub: 'Lo que antes era una libreta, una noche con el Excel y una llamada incómoda para cobrar.',
    items: [
      { t: 'Apuntas en la obra', d: 'Horas de cada día, material con su precio, desplazamiento y fotos del trabajo. Desde el móvil, en un minuto.' },
      { t: 'Firma el cliente', d: 'Con el dedo, en tu pantalla. Queda el nombre, el DNI y la hora, y el parte ya no se puede tocar.' },
      { t: 'Le envías el PDF', d: 'Por WhatsApp o por correo, con tus datos, el detalle de horas y material, la firma y las fotos.' },
      { t: 'Facturas en un clic', d: 'El parte firmado se convierte en factura con sus vencimientos. Ves qué te deben y cuándo vence.' },
    ],
  },

  videos: {
    partes: 'Vídeo de un minuto: un electricista hace un parte en el móvil, el cliente lo firma con el dedo, sale el PDF y la factura.',
    comptabilitat: 'Vídeo de 50 segundos: la IA lee la factura de un proveedor, el extracto del banco se cuadra con las facturas, y los modelos 303, 130 y 349 salen calculados.',
    nota: 'Grabado en la demo, con datos inventados.',
  },

  abans: {
    titol: 'Lo que dejas de hacer',
    abansTitol: 'Ahora',
    araTitol: 'Con PartePro',
    files: [
      { a: 'Partes en papel que se mojan o se pierden en la furgoneta', b: 'Cada parte en el móvil, con fotos y firma' },
      { a: 'Pasar los partes a la factura de noche, en casa', b: 'La factura sale del parte firmado' },
      { a: '«Yo no firmé eso»', b: 'Firma, nombre, DNI y hora en cada parte' },
      { a: 'No saber quién te debe dinero', b: 'Facturas pendientes con su vencimiento' },
      { a: 'Mandar a la gestoría una caja de tickets', b: 'Gastos leídos con IA y libros listos para la gestoría' },
    ],
  },

  oficis: {
    titol: 'Hecho para oficios',
    sub: 'Elige tu oficio y cambia las horas o el material: el total se calcula solo, como en la app.',
    altres: '¿Otro oficio? Si haces partes y facturas, también te sirve.',
    triar: 'Elige un oficio',
    exemple: 'Ejemplo con precios inventados',
    maObra: 'Mano de obra',
    desplacament: 'Desplazamiento',
    hores: 'horas',
    menys: 'Menos',
    mes: 'Más',
    base: 'Base',
    iva: 'IVA',
    total: 'Total',
    items: [
      { t: 'Electricistas', feina: 'Cambio de cuadro eléctrico en una comunidad', preuHora: 38, despl: 15, hores: 3.5, materials: [{ a: 'Diferencial 40 A', q: 1, p: 42.6 }, { a: 'Magnetotérmico 16 A', q: 4, p: 12.4 }] },
      { t: 'Fontaneros', feina: 'Cambio de calentador y reparación de una fuga', preuHora: 36, despl: 15, hores: 4, materials: [{ a: 'Calentador de gas 11 l', q: 1, p: 289 }, { a: 'Latiguillo inox', q: 2, p: 8.5 }] },
      { t: 'Climatización', feina: 'Revisión anual de un equipo de aire', preuHora: 40, despl: 20, hores: 1.5, materials: [{ a: 'Filtro de aire', q: 2, p: 14.9 }, { a: 'Limpiador de batería', q: 1, p: 11.5 }] },
      { t: 'Reformas', feina: 'Alicatado de un baño, varios días de obra', preuHora: 30, despl: 25, hores: 16, materials: [{ a: 'Azulejo (m²)', q: 18, p: 19.5 }, { a: 'Cemento cola (saco)', q: 6, p: 11.2 }] },
    ],
  },

  comptabilitat: {
    pretitol: 'Para cualquier autónomo',
    veureMes: 'Ver la contabilidad',
    titol: 'Y si quieres, también la contabilidad',
    sub: 'Con el plan Completo, las facturas de tus partes entran solas en tu contabilidad. Y si no eres de oficio, la contabilidad sola también se vende aparte.',
    items: [
      { t: 'Gastos leídos con IA', d: 'Subes la factura del proveedor en PDF o foto y se apunta sola: proveedor, NIF, base e IVA.' },
      { t: '303, 130 y 349 calculados', d: 'Con comprobaciones, y un calendario con lo que toca presentar y los días que quedan.' },
      { t: 'Banco conciliado', d: 'Subes el extracto y la app lo cuadra con tus facturas y gastos.' },
      { t: 'Empiezas con el año empezado', d: 'Importas los libros de Hacienda y los PDF de tus facturas y modelos, y la app los cuadra con lo que ya presentaste.' },
    ],
  },

  /** La pàgina /contabilidad/ */
  pagCompta: {
    titol: 'Contabilidad para autónomos: gastos con IA, banco, 303 y 130 · PartePro',
    desc: 'Subes la factura del proveedor y la IA la apunta, el banco se cuadra solo y el 303 y el 130 salen calculados. Para cualquier autónomo, desde 12 €/mes.',
    hero: {
      pretitol: 'Contabilidad para cualquier autónomo',
      titol1: 'Tus cuentas,',
      titol2: 'al día.',
      titol3: 'Sin cajas de tickets.',
      sub: 'Subes la factura del proveedor y la IA la apunta. Subes el extracto del banco y se cuadra solo. Y cuando toca, el 303 y el 130 ya están hechos.',
      cta: 'Pide una demo',
      cta2: 'Ver precios',
      nota: '30 días gratis · sin tarjeta · sin permanencia',
    },
    factura: {
      descr: 'Ejemplo: la IA lee la factura de un proveedor y la apunta con su base, su IVA y su total.',
      titol: 'FACTURA',
      num: 'Nº A-2026/0871',
      proveidor: 'Suministros Segre, S.L.',
      linies: ['Cable 2,5 mm² (100 m)', 'Mecanismos serie blanca', 'Tubo corrugado 20 mm'],
      llegint: 'Leyendo con IA…',
      llegida: 'Leída con IA',
      camps: [
        { a: 'Proveedor', b: 'Suministros Segre, S.L.' },
        { a: 'NIF', b: 'B25000000' },
        { a: 'Base', b: '312,40 €' },
        { a: 'IVA 21 %', b: '65,60 €' },
        { a: 'Total', b: '378,00 €' },
      ],
      segell: 'Apuntado',
      exemple: 'Ejemplo con datos inventados',
    },
    passos: {
      titol: 'De la factura al modelo, sin teclear',
      sub: 'Lo que antes era una caja de tickets, una tarde con el Excel y una llamada a la gestoría.',
      items: [
        { t: 'Subes la factura', d: 'En PDF o con una foto del móvil. También las que te llegan por correo.' },
        { t: 'La IA la apunta', d: 'Proveedor, NIF, fecha, base e IVA. Tú solo lo repasas.' },
        { t: 'El banco cuadra', d: 'Subes el extracto y cada movimiento se une con su factura o su gasto.' },
        { t: 'Los modelos, hechos', d: '303, 130 y 349 calculados, con lo que toca pagar y el plazo.' },
      ],
    },
    models: {
      pretitol: 'Impuestos',
      titol: 'El 303 y el 130, calculados y comprobados',
      sub: 'Casilla a casilla, como en Hacienda. La app avisa si lo que presentaste ya no cuadra con tus libros.',
      finestra: 'Impuestos · 4T 2026',
      queden: 'Quedan 24 días',
      termini: 'Del 1 al 30 de enero',
      m303: 'Modelo 303 · IVA',
      m130: 'Modelo 130 · IRPF',
      files303: [
        { a: 'IVA devengado', b: '2.310,00' },
        { a: 'IVA deducible', b: '1.104,30' },
      ],
      resultat303: { a: 'A ingresar', b: '1.205,70 €' },
      files130: [
        { a: 'Ingresos del año', b: '11.000,00' },
        { a: 'Gastos deducibles', b: '6.200,00' },
        { a: 'Difícil justificación (10 %)', b: '480,00' },
        { a: '20 % del rendimiento', b: '864,00' },
      ],
      resultat130: { a: 'A ingresar', b: '164,00 €' },
      grafica: 'Ingresos y gastos por trimestre',
      ingressos: 'Ingresos',
      despeses: 'Gastos',
      trimestres: [
        { t: '1T', i: 62, d: 41 },
        { t: '2T', i: 78, d: 46 },
        { t: '3T', i: 55, d: 38 },
        { t: '4T', i: 90, d: 52 },
      ],
      exemple: 'Pantalla de ejemplo con datos inventados',
    },
    banc: {
      pretitol: 'Banco',
      titol: 'El banco, cuadrado solo',
      sub: 'Subes el extracto y cada cobro se une con su factura y cada cargo con su gasto. Lo que falta, lo ves de un vistazo.',
      quadrat: 'Cuadrado',
      pendent: 'Sin factura',
      moviments: [
        { data: '02/12', concepte: 'TRANSF. COM. PROP. PRAT DE LA RIBA', import: '+230,63', amb: 'Factura 2026-014' },
        { data: '03/12', concepte: 'RECIBO SUMINISTROS SEGRE SL', import: '−378,00', amb: 'Gasto Suministros Segre' },
        { data: '05/12', concepte: 'CUOTA RETA', import: '−294,00', amb: 'Cuota de autónomos' },
        { data: '09/12', concepte: 'BIZUM DE J. PUJOL', import: '+120,00', amb: '' },
      ],
    },
    calendari: {
      pretitol: 'Calendario fiscal',
      titol: 'Qué toca y cuándo',
      sub: 'Cada trimestre, la app te dice qué modelos presentar, cuánto sale y cuántos días quedan.',
      items: [
        { t: '1T', d: '1–20 abril' },
        { t: '2T', d: '1–20 julio' },
        { t: '3T', d: '1–20 octubre' },
        { t: '4T', d: '1–30 enero' },
      ],
      models: '303 · 130 · 349',
    },
    llei: {
      etiqueta: 'Al día',
      titol: 'Con los cambios de Hacienda ya aplicados',
      text: 'El Real Decreto-ley 43/2026 ya está en la app: 10 % de gastos de difícil justificación en 2026 y el 130 al 19 % desde 2027.',
      enllac: 'Qué cambia para ti',
    },
    video: {
      titol: 'Míralo en 50 segundos',
    },
    perQui: {
      titol: 'Elige cómo la quieres',
      desDe: 'desde',
      perMes: '/mes',
      items: [
        { pla: 'essencial', t: 'Solo la contabilidad', d: 'Para diseñadores, consultores, comercios o cualquier autónomo que lleva sus cuentas.', boto: 'Contabilidad Esencial' },
        { pla: 'complet', t: 'Partes y contabilidad', d: 'Para oficios: las facturas de tus partes entran solas en la contabilidad.', boto: 'Completo' },
      ],
      gestoria: '¿Tienes gestoría? Puedes seguir con ella: le pasas los libros registro en el formato de Hacienda.',
    },
  },

  preus: {
    titol: 'Precios claros',
    sub: 'Sin IVA. 30 días gratis del plan Completo, sin tarjeta y sin permanencia.',
    mensual: 'Mensual',
    anual: 'Anual',
    perMes: '/mes',
    anualNota: (total: string) => `${total} al año`,
    recomanat: 'Lo tiene todo',
    plans: {
      partepro: {
        nom: 'Partes',
        perQui: 'Para oficios que ya tienen gestoría',
        inclou: ['Partes con horas, material, fotos y firma', 'PDF por WhatsApp o correo', 'Presupuestos y facturas ilimitados', 'Factura a partir del parte firmado', 'Control de cobros y vencimientos'],
      },
      essencial: {
        nom: 'Contabilidad Esencial',
        perQui: 'Para autónomos que llevan sus cuentas',
        inclou: ['Presupuestos y facturas ilimitados', 'Gastos leídos con IA (50 al mes)', '303, 130 y 349 calculados', 'Libros registro en formato de Hacienda', 'Calendario fiscal: qué toca y cuándo'],
      },
      complet: {
        nom: 'Completo',
        perQui: 'Partes y contabilidad, todo en uno',
        inclou: ['Todo PartePro', 'Toda la Contabilidad Esencial', 'Gastos con IA sin límite', 'Conciliación bancaria', 'Marcas ilimitadas'],
      },
    },
    completNota: 'Cuesta lo mismo que Partes y Esencial juntos, y además suma el banco, las marcas y la IA sin límite.',
    fundadorTitol: 'Precio de fundador',
    fundadorText: (places: number, a: string, b: string) =>
      `Los ${places} primeros clientes pagan ${a}/mes Partes o Esencial y ${b}/mes el Completo. Para siempre, mientras mantengan la suscripción.`,
    migracioTitol: '¿Ya llevas el año empezado?',
    migracioText: (a: string, b: string) =>
      `Nos mandas tus libros, facturas y modelos presentados y te lo dejamos todo dentro, cuadrado con lo que declaraste. ${a} una sola vez, o ${b} si pagas el año o eres fundador.`,
    cta: 'Empieza con una demo',
    veureTot: 'Ver todos los detalles',
  },

  faq: {
    titol: 'Preguntas frecuentes',
    items: [
      { q: '¿Necesito saber de informática?', a: 'No. Si sabes mandar un WhatsApp, sabes hacer un parte. Y en la demo te lo dejamos todo preparado: tus clientes, tus precios y tus datos.' },
      { q: '¿El cliente tiene que instalar algo?', a: 'No. Firma con el dedo en tu móvil y recibe el PDF por WhatsApp o por correo.' },
      { q: '¿Funciona en iPhone y Android?', a: 'Sí, y en el ordenador. Se abre en el navegador, sin instalar nada.' },
      { q: '¿Qué pasa con mi gestoría?', a: 'Puedes seguir con ella. Le pasas los libros registro en el formato oficial de Hacienda, listos para cargar.' },
      { q: '¿Y si ya uso otro programa?', a: 'Te pasamos los datos del año: clientes, facturas y gastos, cuadrados con lo que ya has presentado a Hacienda.' },
      { q: '¿Hay permanencia?', a: 'No. Te das de baja cuando quieras y te descargas los libros registro en formato de Hacienda.' },
      { q: '¿Qué pasa después de los 30 días de prueba?', a: 'Eliges un plan y sigues con todo lo que has puesto. Si no eliges ninguno, la cuenta queda parada y tus datos se guardan 60 días.' },
    ],
  },

  demoBloc: {
    titol: 'Te lo enseñamos con tus partes',
    sub: 'Quince minutos, en persona o por videollamada. Déjanos tu teléfono y te llamamos para quedar.',
    puntos: ['Sin compromiso', 'Te lo dejamos configurado', 'Si quieres, pasamos tus datos'],
  },

  form: {
    nom: 'Nombre',
    ofici: 'Oficio o actividad',
    oficiPlaceholder: 'Electricista, fontanero, diseñador…',
    telefon: 'Teléfono',
    poblacio: 'Población',
    correu: 'Correo (opcional)',
    missatge: '¿Algo que debamos saber? (opcional)',
    privacitat: 'He leído la',
    privacitatEnllac: 'política de privacidad',
    enviar: 'Quiero la demo',
    enviant: 'Enviando…',
    ok: 'Recibido. Te llamamos en un día laborable para quedar.',
    error: 'No se ha podido enviar. Inténtalo de nuevo o escríbenos a',
    faltaCamps: 'Rellena nombre, oficio y teléfono, y acepta la política de privacidad.',
  },

  peu: {
    lema: 'Partes de trabajo, facturas y contabilidad para autónomos.',
    producte: 'Producto',
    legal: 'Legal',
    contacte: 'Contacto',
    avisLegal: 'Aviso legal',
    privacitat: 'Privacidad',
    cookies: 'Cookies',
    condicions: 'Condiciones',
    configurarCookies: 'Configurar cookies',
    drets: 'Lleida',
  },

  avisCookies: {
    titol: 'Cookies',
    text: 'Usamos cookies de Google Analytics y Google Ads para saber cuánta gente visita la web y qué anuncios funcionan. Solo si las aceptas.',
    mesInfo: 'Más información',
    acceptar: 'Aceptar',
    rebutjar: 'Rechazar',
  },

  legal: {
    actualitzat: 'Última actualización',
    titolAvis: 'Aviso legal',
    titolPrivacitat: 'Política de privacidad',
    titolCookies: 'Política de cookies',
    titolCondicions: 'Condiciones de uso',
    pendent: 'pendiente de completar',
  },
}

export type Textos = typeof es
