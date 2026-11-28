/**
 * Pàgines per ofici (SEO, només en castellà): /electricistas/, /fontaneros/, /climatizacion/, /reformas/.
 * Cada pàgina ha de tenir contingut propi (feines, problemes, preguntes de l'ofici) perquè Google no les vegi com
 * a còpies. Res d'aquí pot prometre una funció que l'app no tingui. El parte d'exemple surt de i18n (oficis.items).
 */
export interface Ofici {
  slug: string
  /** Índex a textos('es').oficis.items, per al parte d'exemple */
  exemple: number
  nom: string
  titol: string
  descripcio: string
  h1: string
  entradeta: string
  /** Feines típiques de l'ofici */
  feines: string[]
  dolors: { t: string; d: string }[]
  /** Secció pròpia de l'ofici */
  especial: { titol: string; paragrafs: string[] }
  faqs: { q: string; a: string; enllac?: { text: string; href: string } }[]
}

const IVA_REDUIT = {
  text: 'Cuándo se aplica el IVA del 10 %',
  href: '/reformas/#iva-reducido',
}

export const OFICIS: Ofici[] = [
  {
    slug: 'electricistas',
    exemple: 0,
    nom: 'Electricistas',
    titol: 'App para electricistas: partes con firma y factura | PartePro',
    descripcio:
      'La app de partes para electricistas autónomos: horas y material en el móvil, firma del cliente o del presidente de la comunidad y factura en un clic. 30 días gratis.',
    h1: 'App para electricistas: el parte firmado en la obra y la factura, hecha',
    entradeta:
      'Para el electricista autónomo o el taller pequeño: apuntas cada diferencial y cada hora en el móvil, el cliente firma con el dedo y el parte se convierte en factura sin pasar por la oficina.',
    feines: [
      'Cambio de cuadro eléctrico y diferenciales',
      'Averías y urgencias',
      'Instalaciones en reformas de pisos y locales',
      'Puntos de recarga para coche eléctrico',
      'Iluminación LED y cambios de luminarias',
      'Mantenimiento de comunidades de vecinos',
    ],
    dolors: [
      {
        t: 'Mucho material pequeño',
        d: 'Magnetotérmicos, mecanismos, regletas, cable. Si no se apunta en la obra, a final de mes no se cobra. En el parte, cada material va con su cantidad y su precio.',
      },
      {
        t: 'Urgencias a deshoras',
        d: 'Cada parte lleva su precio por hora, así puedes cobrar distinto una urgencia de noche que una instalación programada.',
      },
      {
        t: '«Eso no estaba en el presupuesto»',
        d: 'Lo que el cliente firma en la obra, con las horas y el material desglosados, es lo que le facturas. El parte firmado ya no se puede modificar.',
      },
    ],
    especial: {
      titol: 'Comunidades de vecinos y administradores de fincas',
      paragrafs: [
        'Si trabajas para comunidades, el parte lo puede firmar el presidente o el conserje en el momento, con su nombre y la hora. El administrador recibe el PDF con el desglose y la firma, y la factura sale a nombre de la comunidad con su NIF.',
        'Así, cuando en la junta alguien pregunta por la factura del electricista, la respuesta está en un PDF con la firma de quien estaba allí.',
      ],
    },
    faqs: [
      {
        q: '¿PartePro hace el boletín o certificado de instalación (CIE)?',
        a: 'No. El certificado de instalación se tramita con tu comunidad autónoma. PartePro recoge el trabajo que has hecho, lo hace firmar al cliente y lo convierte en factura.',
      },
      {
        q: '¿Puedo cobrar más caras las urgencias?',
        a: 'Sí. El precio por hora se pone en cada parte, y el desplazamiento también, así que una urgencia de festivo puede ir a un precio distinto de una instalación normal.',
      },
      {
        q: '¿Y si la instalación dura varios días?',
        a: 'Vas añadiendo jornadas al mismo parte, cada una con sus horas, y el cliente firma al final.',
      },
    ],
  },
  {
    slug: 'fontaneros',
    exemple: 1,
    nom: 'Fontaneros',
    titol: 'App para fontaneros: partes con fotos y firma | PartePro',
    descripcio:
      'Partes de trabajo para fontaneros en el móvil: fotos del antes y el después, firma del cliente con el dedo y factura en un clic. Para averías, calentadores y baños. 30 días gratis.',
    h1: 'App para fontaneros: partes con fotos y firma, y la factura en un clic',
    entradeta:
      'Fugas, calentadores, desatascos y baños: apuntas lo que has hecho y el material en el móvil, haces las fotos, el cliente firma con el dedo y le llega el PDF por WhatsApp antes de que recojas la herramienta.',
    feines: [
      'Reparación de fugas y averías urgentes',
      'Cambio de calentadores y termos',
      'Desatascos',
      'Reforma de baños y cocinas',
      'Instalación de grifería y sanitarios',
      'Trabajos para administradores de fincas',
    ],
    dolors: [
      {
        t: '«Esto ya estaba así»',
        d: 'Las fotos del antes y el después van dentro del parte, con la firma del cliente. Es la mejor respuesta cuando aparece una mancha de humedad semanas después.',
      },
      {
        t: 'Avisos cortos, muchos al día',
        d: 'Una fuga son veinte minutos. El parte también: cliente, lo que has hecho, el material y la firma. Sin libreta ni hojas de calco.',
      },
      {
        t: 'Cobrar la avería al momento',
        d: 'El parte firmado se convierte en factura en un clic, y ves qué te deben y cuándo vence cada factura.',
      },
    ],
    especial: {
      titol: 'Cuando el trabajo lo paga otro: comunidades y administradores',
      paragrafs: [
        'En una fuga de una bajante o de un piso de alquiler, quien te llama no siempre es quien paga. El parte recoge quién estaba, qué se ha hecho y la firma, y el PDF se lo puedes enviar al administrador o al propietario tal cual.',
        'Con las fotos del daño y de la reparación dentro del mismo documento, nadie te pide que vuelvas para comprobar nada.',
      ],
    },
    faqs: [
      {
        q: '¿Puedo añadir fotos al parte?',
        a: 'Sí. Haces las fotos con el móvil desde el mismo parte y salen en el PDF que recibe el cliente.',
      },
      {
        q: '¿Qué IVA lleva una reparación de fontanería?',
        a: 'Normalmente el 21 %. En reparaciones de una vivienda para un particular puede ser el 10 % si se cumplen algunas condiciones, entre ellas que el material que pones no pase del 40 % de la base. Consúltalo con tu gestoría.',
        enllac: IVA_REDUIT,
      },
      {
        q: '¿El cliente tiene que tener la app?',
        a: 'No. Firma con el dedo en tu móvil y le envías el PDF por WhatsApp o por correo.',
      },
    ],
  },
  {
    slug: 'climatizacion',
    exemple: 2,
    nom: 'Climatización',
    titol: 'App para climatización: partes de trabajo y facturas | PartePro',
    descripcio:
      'Partes de trabajo para instaladores de aire acondicionado, calefacción y aerotermia: cada instalación y cada revisión firmada en el móvil y facturada en un clic. 30 días gratis.',
    h1: 'App de partes para climatización: cada instalación y cada revisión, firmada y facturada',
    entradeta:
      'Para el instalador de aire acondicionado, calefacción y aerotermia: el parte de cada visita en el móvil, con el material, las horas y la firma del cliente, y la factura sale del mismo parte.',
    feines: [
      'Instalación de splits y conductos',
      'Aerotermia y bombas de calor',
      'Revisiones anuales y mantenimiento',
      'Reparación de averías y recargas',
      'Calderas y calefacción',
      'Mantenimiento de comercios y oficinas',
    ],
    dolors: [
      {
        t: 'Temporada alta sin tiempo para papeles',
        d: 'En julio no hay noches libres para pasar partes. En el móvil, el parte se hace en la obra y la factura sale de él con un clic.',
      },
      {
        t: 'Equipos caros, material desglosado',
        d: 'La máquina, los metros de tubería, el soporte y la mano de obra, cada línea con su precio. El cliente ve lo que paga y lo firma.',
      },
      {
        t: 'Revisiones que hay que poder demostrar',
        d: 'Cada visita de mantenimiento queda en un parte con la fecha, lo que se ha revisado y la firma de quien estaba. Si un día lo piden, está en un PDF.',
      },
    ],
    especial: {
      titol: 'Mantenimiento de comercios y oficinas',
      paragrafs: [
        'Cuando tienes clientes de mantenimiento, cada visita es un parte firmado por el encargado del local, con los filtros cambiados y lo que has encontrado. Le llega el PDF al momento y tú facturas sin esperar a final de mes.',
        'Con todos los partes guardados por cliente, preparar la revisión del año siguiente es abrir el último parte y ver qué se hizo.',
      ],
    },
    faqs: [
      {
        q: '¿Sirve para instalaciones de varios días?',
        a: 'Sí. Añades una jornada por cada día, con sus horas y lo que se ha hecho, y el cliente firma al terminar.',
      },
      {
        q: '¿Qué IVA lleva instalar un aire acondicionado?',
        a: 'Normalmente el 21 %. El 10 % de las reparaciones en vivienda solo se aplica si el material que pones no pasa del 40 % de la base, y con un equipo nuevo casi nunca se cumple. Consúltalo con tu gestoría.',
        enllac: IVA_REDUIT,
      },
      {
        q: '¿Puedo poner el número de serie del equipo?',
        a: 'Sí, en la descripción del material o en las notas del parte, y queda en el PDF que firma el cliente.',
      },
    ],
  },
  {
    slug: 'reformas',
    exemple: 3,
    nom: 'Reformas',
    titol: 'App para reformas: partes de obra y factura | PartePro',
    descripcio:
      'Partes de trabajo para reformistas y paletas: cada jornada de obra con sus horas y material, los extras firmados por el cliente y la factura en un clic. 30 días gratis.',
    h1: 'App de partes para reformas: cada día de obra apuntado, cada extra firmado',
    entradeta:
      'Para el autónomo de reformas, albañilería y alicatado: vas añadiendo las jornadas al mismo parte, con las horas y el material de cada día, y al terminar el cliente firma y sale la factura.',
    feines: [
      'Reforma de baños y cocinas',
      'Alicatados y solados',
      'Albañilería y tabiquería',
      'Pintura y acabados',
      'Pequeñas reformas de pisos y locales',
      'Reparaciones para comunidades',
    ],
    dolors: [
      {
        t: 'Obras de varios días o semanas',
        d: 'Un solo parte para toda la obra, con una jornada por día: fecha, horas y lo que se ha hecho. Al final, el total sale solo.',
      },
      {
        t: 'Los extras que nadie recuerda',
        d: '«Ya que estás, cámbiame también el plato de ducha.» Si lo apuntas en el parte el mismo día, el cliente lo ve y lo firma con el resto.',
      },
      {
        t: 'Material a granel',
        d: 'Metros de azulejo, sacos de cemento cola, perfiles. Cada material con su cantidad y su precio, sin pasar albaranes a mano.',
      },
    ],
    especial: {
      titol: 'El IVA del 10 % en reformas de vivienda',
      paragrafs: [
        'Las obras de renovación y reparación de una vivienda pueden llevar el IVA reducido del 10 % en lugar del 21 % (artículo 91 de la Ley del IVA) si se cumplen tres condiciones: el cliente es un particular que no la usa para su actividad, o una comunidad de propietarios; la vivienda se terminó hace al menos dos años; y el material que aportas no supera el 40 % de la base imponible de la obra.',
        'Por eso conviene tener la mano de obra y el material bien separados en el parte: así sabes si llegas al límite del 40 % antes de facturar. En PartePro el IVA de cada línea se elige en el parte. Ante la duda, consúltalo con tu gestoría.',
      ],
    },
    faqs: [
      {
        q: '¿Puedo pedir un anticipo?',
        a: 'Sí, y en obras largas es lo recomendable. Pactarlo por escrito antes de empezar es una de las costumbres que más ayudan a cobrar.',
        enllac: { text: 'Cinco costumbres para cobrar antes', href: '/blog/cobrar-clientes-autonomo/' },
      },
      {
        q: '¿Cómo apunto una obra de tres semanas?',
        a: 'Con un solo parte y una jornada por cada día de trabajo. El cliente firma al terminar y el parte se convierte en una sola factura.',
      },
      {
        q: '¿Puedo poner IVA distinto a la mano de obra y al material?',
        a: 'Sí. Cada línea del parte lleva su tipo de IVA.',
      },
    ],
  },
]

export const ofici = (slug: string) => {
  const o = OFICIS.find((x) => x.slug === slug)
  if (!o) throw new Error(`Ofici desconegut: ${slug}`)
  return o
}
