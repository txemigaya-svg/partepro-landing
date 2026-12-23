import type { Idioma } from './rutes'

type Titular = { nom: string; nif: string; adreca: string; poblacio: string; email: string }
type Seccio = { titol: string; text: string }
export type DocLegal = 'avisLegal' | 'privacitat' | 'cookies' | 'condicions'

export const DATA_LEGAL = '27/11/2026'

/**
 * Textos legals de la web (LSSI, RGPD) i del servei. Els de l'app són a l'app de comptabilitat
 * (/legal/privacitat i /legal/condicions); aquí hi ha la part de la web i el formulari de demo.
 */
export function textosLegals(idioma: Idioma, r: Titular, pendent: string): Record<DocLegal, Seccio[]> {
  const nif = r.nif || `[NIF ${pendent}]`
  const adreca = r.adreca ? `${r.adreca}, ${r.poblacio}` : `[${pendent}], ${r.poblacio}`
  const proveidors =
    idioma === 'ca'
      ? 'Supabase (base de dades i autenticació, servidors a Irlanda), Vercel (allotjament de la web i de l’app, a Dublín), Anthropic (lectura de justificants amb IA, sense entrenar models amb les teves dades), Resend (enviament de correus), DonDominio (bústies de correu de partepro.com, on arriben les sol·licituds de demo), Google (Analytics i Ads, només si acceptes les galetes) i Stripe (cobrament amb targeta, si tries aquesta forma de pagament). Tots tenen contracte d’encarregat del tractament i, quan hi ha transferències fora de la UE, clàusules contractuals tipus o el Marc de Privadesa de Dades UE-EUA.'
      : idioma === 'gl'
        ? 'Supabase (base de datos e autenticación, servidores en Irlanda), Vercel (aloxamento da web e da app, en Dublín), Anthropic (lectura de xustificantes con IA, sen adestrar modelos cos teus datos), Resend (envío de correos), DonDominio (caixas de correo de partepro.com, onde chegan as solicitudes de demo), Google (Analytics e Ads, só se aceptas as cookies) e Stripe (cobramento con tarxeta, se elixes esta forma de pagamento). Todos teñen contrato de encargado do tratamento e, cando hai transferencias fóra da UE, cláusulas contractuais tipo ou o Marco de Privacidade de Datos UE-EUA.'
        : 'Supabase (base de datos y autenticación, servidores en Irlanda), Vercel (alojamiento de la web y de la app, en Dublín), Anthropic (lectura de justificantes con IA, sin entrenar modelos con tus datos), Resend (envío de correos), DonDominio (buzones de correo de partepro.com, donde llegan las solicitudes de demo), Google (Analytics y Ads, solo si aceptas las cookies) y Stripe (cobro con tarjeta, si eliges esta forma de pago). Todos tienen contrato de encargado del tratamiento y, cuando hay transferencias fuera de la UE, cláusulas contractuales tipo o el Marco de Privacidad de Datos UE-EE. UU.'

  if (idioma === 'ca') {
    return {
      avisLegal: [
        { titol: 'Titular', text: `Aquesta web (partepro.com) i el servei PartePro són de ${r.nom}, NIF ${nif}, amb domicili a ${adreca}. Correu de contacte: ${r.email}. PartePro és un nom comercial registrat a l’Oficina Espanyola de Patents i Marques.` },
        { titol: 'Objecte', text: 'La web informa sobre PartePro, un programa en línia de partes de treball, facturació i comptabilitat per a autònoms, i permet demanar una demo.' },
        { titol: 'Propietat intel·lectual', text: 'Els textos, el disseny, el logotip i el codi de la web són del titular o de qui li n’ha cedit l’ús. No es poden reproduir ni distribuir sense permís.' },
        { titol: 'Responsabilitat', text: 'Procurem que la informació sigui correcta i estigui al dia, però pot contenir errors. Els preus i les condicions vàlids són els de l’oferta que acceptis en contractar.' },
        { titol: 'Llei aplicable', text: 'Llei espanyola. Per a qualsevol conflicte, els jutjats que corresponguin segons la normativa de consumidors o, si no s’hi aplica, els del domicili del titular.' },
      ],
      privacitat: [
        { titol: 'Responsable', text: `${r.nom}, NIF ${nif}, ${adreca}. Contacte per a protecció de dades: ${r.email}.` },
        { titol: 'Formulari de demo', text: 'Si demanes una demo, fem servir el nom, l’ofici, el telèfon, la població i, si els hi poses, el correu i el missatge, només per trucar-te i ensenyar-te PartePro. La base legal és la teva petició (article 6.1.b del RGPD). Ho guardem un any si no esdevens client.' },
        { titol: 'Test de l’instal·lador', text: 'Si fas el test de partepro.com/test-instalador, fem servir el correu i les respostes per calcular el teu resultat i enviar-te’l (base legal: la teva petició, article 6.1.b del RGPD). Només si marques la casella de comunicacions, també t’enviem correus sobre PartePro (base legal: el teu consentiment, article 6.1.a del RGPD, i article 21 de la LSSI); cada correu porta un enllaç per donar-te de baixa. Ho guardem fins que et donis de baixa, i un any com a màxim si no marques la casella.' },
        { titol: 'Usuaris de l’app', text: 'Si contractes PartePro, tractem les dades del teu compte i les que hi introdueixes per prestar-te el servei, com detalla la política de privacitat de l’app. De les dades dels teus clients i proveïdors, tu n’ets el responsable i nosaltres els encarregats del tratament.' },
        { titol: 'Proveïdors amb accés', text: proveidors },
        { titol: 'Els teus drets', text: `Pots demanar l’accés, la rectificació, la supressió, l’oposició, la limitació i la portabilitat escrivint a ${r.email}. Si no hi estàs d’acord, pots reclamar a l’Agència Espanyola de Protecció de Dades (www.aepd.es).` },
      ],
      cookies: [
        { titol: 'Galetes d’analítica i publicitat', text: 'Només si les acceptes a l’avís, la web carrega Google Analytics (galetes _ga i _ga_*, durada fins a 2 anys) per comptar visites i saber quines pàgines es llegeixen, i Google Ads (galeta _gcl_au, 90 dies) per saber si una visita ve d’un anunci i si després demana una demo. El proveïdor és Google Ireland Ltd.; les dades poden anar als Estats Units amb les garanties del Marc de Privadesa de Dades UE-EUA. Si les rebutges, no es carrega res de Google.' },
        { titol: 'Com canviar la teva tria', text: 'Amb l’enllaç «Configurar galetes» del peu de qualsevol pàgina pots acceptar-les o retirar el consentiment quan vulguis. També les pots esborrar des de la configuració del navegador. La tria es guarda al teu navegador (localStorage, clau pp-cookies).' },
        { titol: 'A l’app', text: 'Quan entres a l’app, s’hi fan servir galetes tècniques per mantenir la sessió oberta i recordar l’idioma. Són imprescindibles per al servei i no necessiten consentiment.' },
        { titol: 'Canvis', text: 'Si afegim altres galetes, ho explicarem aquí i et tornarem a demanar permís.' },
      ],
      condicions: [
        { titol: 'Servei', text: 'PartePro és un programa en línia per fer partes de treball, pressupostos i factures, controlar els cobraments i, segons el pla, portar la comptabilitat i preparar els impostos d’autònoms.' },
        { titol: 'Prova i plans', text: 'Pots provar el pla Complet 30 dies sense targeta. Després tries un pla (PartePro, Comptabilitat Essencial o Complet), amb pagament mensual o anual. Si no en tries cap, el compte queda aturat i les dades es guarden 60 dies perquè les puguis descarregar.' },
        { titol: 'Pagament i baixa', text: 'El pagament es fa per transferència, domiciliació o targeta, segons el que acordem. Sense permanència: et pots donar de baixa quan vulguis i el servei continua fins al final del període pagat. Els canvis de pla s’apliquen al període següent. Tots els preus són sense IVA.' },
        { titol: 'Responsabilitat fiscal', text: 'L’app calcula i proposa; tu ets responsable de revisar les dades i de les declaracions que presentis. No substitueix l’assessorament d’una gestoria o d’un assessor fiscal.' },
        { titol: 'Compte i seguretat', text: 'Has de mantenir la contrasenya en secret i avisar-nos de qualsevol accés no autoritzat.' },
        { titol: 'Dades de tercers', text: 'Per a les dades personals de tercers que hi introdueixis, actuem com a encarregats del tractament (article 28 del RGPD): només les tractem per prestar-te el servei, amb mesures de seguretat adequades i els proveïdors indicats a la política de privacitat, i te les retornem o les esborrem quan acabi.' },
        { titol: 'Llei aplicable', text: 'Llei espanyola. Per a qualsevol conflicte, els jutjats que corresponguin segons la normativa de consumidors o, si no s’hi aplica, els del domicili del titular.' },
      ],
    }
  }

  if (idioma === 'gl') {
    return {
      avisLegal: [
        { titol: 'Titular', text: `Esta web (partepro.com) e o servizo PartePro son de ${r.nom}, NIF ${nif}, con domicilio en ${adreca}. Correo de contacto: ${r.email}. PartePro é un nome comercial rexistrado na Oficina Española de Patentes e Marcas.` },
        { titol: 'Obxecto', text: 'A web informa sobre PartePro, un programa en liña de partes de traballo, facturación e contabilidade para autónomos, e permite pedir unha demo.' },
        { titol: 'Propiedade intelectual', text: 'Os textos, o deseño, o logotipo e o código da web son do titular ou de quen lle cedeu o seu uso. Non se poden reproducir nin distribuír sen permiso.' },
        { titol: 'Responsabilidade', text: 'Procuramos que a información sexa correcta e estea ao día, pero pode conter erros. Os prezos e condicións válidos son os da oferta que aceptes ao contratar.' },
        { titol: 'Lei aplicable', text: 'Lei española. Para calquera conflito, os xulgados que correspondan segundo a normativa de consumidores ou, se non se aplica, os do domicilio do titular.' },
      ],
      privacitat: [
        { titol: 'Responsable', text: `${r.nom}, NIF ${nif}, ${adreca}. Contacto para protección de datos: ${r.email}.` },
        { titol: 'Formulario de demo', text: 'Se pides unha demo, usamos o nome, o oficio, o teléfono, a poboación e, se os indicas, o correo e a mensaxe, só para chamarte e ensinarche PartePro. A base legal é a túa petición (artigo 6.1.b do RXPD). Gardámolo un ano se non te fas cliente.' },
        { titol: 'Usuarios da app', text: 'Se contratas PartePro, tratamos os datos da túa conta e os que introduces para prestarche o servizo, como detalla a política de privacidade da app. Dos datos dos teus clientes e provedores, ti es o responsable e nós os encargados do tratamento.' },
        { titol: 'Test do instalador', text: 'Se fas o test de partepro.com/test-instalador, usamos o correo e as túas respostas para calcular o teu resultado e enviarcho (base legal: a túa petición, artigo 6.1.b do RXPD). Só se marcas a caixa de comunicacións, tamén che enviamos correos sobre PartePro (base legal: o teu consentimento, artigo 6.1.a do RXPD, e artigo 21 da LSSI); cada correo leva unha ligazón para darte de baixa. Gardámolo ata que te deas de baixa, e un ano como máximo se non marcas a caixa.' },
        { titol: 'Provedores con acceso', text: proveidors },
        { titol: 'Os teus dereitos', text: `Podes solicitar o acceso, a rectificación, a supresión, a oposición, a limitación e a portabilidade escribindo a ${r.email}. Se non estás conforme, podes reclamar ante a Axencia Española de Protección de Datos (www.aepd.es).` },
      ],
      cookies: [
        { titol: 'Cookies de analítica e publicidade', text: 'Só se as aceptas no aviso, a web carga Google Analytics (cookies _ga e _ga_*, duración de ata 2 anos) para contar visitas e saber que páxinas se len, e Google Ads (cookie _gcl_au, 90 días) para saber se unha visita vén dun anuncio e se despois pide unha demo. O provedor é Google Ireland Ltd.; os datos poden ir aos Estados Unidos coas garantías do Marco de Privacidade de Datos UE-EUA. Se as rexeitas, non se carga nada de Google.' },
        { titol: 'Como cambiar a túa elección', text: 'Coa ligazón «Configurar cookies» do pé de calquera páxina podes aceptalas ou retirar o consentimento cando queiras. Tamén podes borralas desde a configuración do navegador. A elección gárdase no teu navegador (localStorage, clave pp-cookies).' },
        { titol: 'Na app', text: 'Cando entras na app, úsanse cookies técnicas para manter a sesión aberta e lembrar o idioma. Son imprescindibles para o servizo e non necesitan consentimento.' },
        { titol: 'Cambios', text: 'Se engadimos outras cookies, explicarémolo aquí e volveremos pedirche permiso.' },
      ],
      condicions: [
        { titol: 'Servizo', text: 'PartePro é un programa en liña para facer partes de traballo, orzamentos e facturas, controlar os cobramentos e, segundo o plan, levar a contabilidade e preparar os impostos de autónomos.' },
        { titol: 'Proba e plans', text: 'Podes probar o plan Completo 30 días sen tarxeta. Despois elixes un plan (PartePro, Contabilidade Esencial ou Completo), con pagamento mensual ou anual. Se non elixes ningún, a conta queda parada e os datos gárdanse 60 días para que poidas descargalos.' },
        { titol: 'Pagamento e baixa', text: 'O pagamento faise por transferencia, domiciliación ou tarxeta, segundo o que acordemos. Sen permanencia: podes darte de baixa cando queiras e o servizo segue ata o final do período pagado. Os cambios de plan aplícanse ao período seguinte. Todos os prezos son sen IVE.' },
        { titol: 'Responsabilidade fiscal', text: 'A app calcula e propón; ti es responsable de revisar os datos e das declaracións que presentes. Non substitúe o asesoramento dunha xestoría ou dun asesor fiscal.' },
        { titol: 'Conta e seguridade', text: 'Debes manter o contrasinal en segredo e avisarnos de calquera acceso non autorizado.' },
        { titol: 'Datos de terceiros', text: 'Para os datos persoais de terceiros que introduzas, actuamos como encargados do tratamento (artigo 28 do RXPD): só os tratamos para prestarche o servizo, con medidas de seguridade adecuadas e os provedores indicados na política de privacidade, e devolvémoschos ou borrámolos ao rematar.' },
        { titol: 'Lei aplicable', text: 'Lei española. Para calquera conflito, os xulgados que correspondan segundo a normativa de consumidores ou, se non se aplica, os do domicilio do titular.' },
      ],
    }
  }

  return {
    avisLegal: [
      { titol: 'Titular', text: `Esta web (partepro.com) y el servicio PartePro son de ${r.nom}, NIF ${nif}, con domicilio en ${adreca}. Correo de contacto: ${r.email}. PartePro es un nombre comercial registrado en la Oficina Española de Patentes y Marcas.` },
      { titol: 'Objeto', text: 'La web informa sobre PartePro, un programa en línea de partes de trabajo, facturación y contabilidad para autónomos, y permite pedir una demo.' },
      { titol: 'Propiedad intelectual', text: 'Los textos, el diseño, el logotipo y el código de la web son del titular o de quien le ha cedido su uso. No se pueden reproducir ni distribuir sin permiso.' },
      { titol: 'Responsabilidad', text: 'Procuramos que la información sea correcta y esté al día, pero puede contener errores. Los precios y condiciones válidos son los de la oferta que aceptes al contratar.' },
      { titol: 'Ley aplicable', text: 'Ley española. Para cualquier conflicto, los juzgados que correspondan según la normativa de consumidores o, si no se aplica, los del domicilio del titular.' },
    ],
    privacitat: [
      { titol: 'Responsable', text: `${r.nom}, NIF ${nif}, ${adreca}. Contacto para protección de datos: ${r.email}.` },
      { titol: 'Formulario de demo', text: 'Si pides una demo, usamos el nombre, el oficio, el teléfono, la población y, si los indicas, el correo y el mensaje, solo para llamarte y enseñarte PartePro. La base legal es tu petición (artículo 6.1.b del RGPD). Lo guardamos un año si no te haces cliente.' },
      { titol: 'Usuarios de la app', text: 'Si contratas PartePro, tratamos los datos de tu cuenta y los que introduces para prestarte el servicio, como detalla la política de privacidad de la app. De los datos de tus clientes y proveedores, tú eres el responsable y nosotros los encargados del tratamiento.' },
      { titol: 'Test del instalador', text: 'Si haces el test de partepro.com/test-instalador, usamos el correo y tus respuestas para calcular tu resultado y enviártelo (base legal: tu petición, artículo 6.1.b del RGPD). Solo si marcas la casilla de comunicaciones, también te enviamos correos sobre PartePro (base legal: tu consentimiento, artículo 6.1.a del RGPD, y artículo 21 de la LSSI); cada correo lleva un enlace para darte de baja. Lo guardamos hasta que te des de baja, y un año como máximo si no marcas la casilla.' },
      { titol: 'Proveedores con acceso', text: proveidors },
      { titol: 'Tus derechos', text: `Puedes solicitar el acceso, la rectificación, la supresión, la oposición, la limitación y la portabilidad escribiendo a ${r.email}. Si no estás conforme, puedes reclamar ante la Agencia Española de Protección de Datos (www.aepd.es).` },
    ],
    cookies: [
      { titol: 'Cookies de analítica y publicidad', text: 'Solo si las aceptas en el aviso, la web carga Google Analytics (cookies _ga y _ga_*, duración de hasta 2 años) para contar visitas y saber qué páginas se leen, y Google Ads (cookie _gcl_au, 90 días) para saber si una visita viene de un anuncio y si después pide una demo. El proveedor es Google Ireland Ltd.; los datos pueden ir a Estados Unidos con las garantías del Marco de Privacidad de Datos UE-EE. UU. Si las rechazas, no se carga nada de Google.' },
      { titol: 'Cómo cambiar tu elección', text: 'Con el enlace «Configurar cookies» del pie de cualquier página puedes aceptarlas o retirar el consentimiento cuando quieras. También puedes borrarlas desde la configuración del navegador. La elección se guarda en tu navegador (localStorage, clave pp-cookies).' },
      { titol: 'En la app', text: 'Cuando entras en la app, se usan cookies técnicas para mantener la sesión abierta y recordar el idioma. Son imprescindibles para el servicio y no necesitan consentimiento.' },
      { titol: 'Cambios', text: 'Si añadimos otras cookies, lo explicaremos aquí y te volveremos a pedir permiso.' },
    ],
    condicions: [
      { titol: 'Servicio', text: 'PartePro es un programa en línea para hacer partes de trabajo, presupuestos y facturas, controlar los cobros y, según el plan, llevar la contabilidad y preparar los impuestos de autónomos.' },
      { titol: 'Prueba y planes', text: 'Puedes probar el plan Completo 30 días sin tarjeta. Después eliges un plan (PartePro, Contabilidad Esencial o Completo), con pago mensual o anual. Si no eliges ninguno, la cuenta queda parada y los datos se guardan 60 días para que puedas descargarlos.' },
      { titol: 'Pago y baja', text: 'El pago se hace por transferencia, domiciliación o tarjeta, según lo que acordemos. Sin permanencia: puedes darte de baja cuando quieras y el servicio sigue hasta el final del periodo pagado. Los cambios de plan se aplican al periodo siguiente. Todos los precios son sin IVA.' },
      { titol: 'Responsabilidad fiscal', text: 'La app calcula y propone; tú eres responsable de revisar los datos y de las declaraciones que presentes. No sustituye el asesoramiento de una gestoría o asesor fiscal.' },
      { titol: 'Cuenta y seguridad', text: 'Debes mantener la contraseña en secreto y avisarnos de cualquier acceso no autorizado.' },
      { titol: 'Datos de terceros', text: 'Para los datos personales de terceros que introduzcas, actuamos como encargados del tratamiento (artículo 28 del RGPD): solo los tratamos para prestarte el servicio, con medidas de seguridad adecuadas y los proveedores indicados en la política de privacidad, y te los devolvemos o los borramos al terminar.' },
      { titol: 'Ley aplicable', text: 'Ley española. Para cualquier conflicto, los juzgados que correspondan según la normativa de consumidores o, si no se aplica, los del domicilio del titular.' },
    ],
  }
}
