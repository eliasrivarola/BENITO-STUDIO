/**
 * Textos del sitio en español (voseo, primera persona: habla Josefina).
 * Las palabras entre *asteriscos* se muestran en serif itálica.
 * [A CONFIRMAR] = dato pendiente: no inventar, reemplazar cuando esté.
 *
 * Dos facetas que nunca se mezclan en un mismo bloque ni en un mismo botón:
 * Arte a medida (puerta de entrada) e Interiorismo (siguiente nivel).
 */
const es = {
  meta: {
    title: "Benito Estudio — Arte a medida e interiorismo en Córdoba",
    description:
      "Josefina Benito, arquitecta y artista en Córdoba. Obras de arte abstracto a medida e interiorismo virtual pensados según la proporción, la escala y la luz.",
  },
  a11y: {
    home: "benito estudio — inicio",
    mainNav: "Navegación principal",
    filter: "Filtrar obras por categoría",
    skip: "Saltar al contenido",
  },
  nav: {
    obras: "Obras",
    interiorismo: "Interiorismo",
    estudio: "Estudio",
    contacto: "Contacto",
    profesionales: "Para profesionales",
    menu: "Menú",
    close: "Cerrar",
    city: "Córdoba",
    cta: "Escribime",
  },
  /** Mensajes predefinidos de WhatsApp, uno por servicio */
  whatsapp: {
    arte: "Hola, quiero una obra para mi espacio",
    interiorismo: "Hola, quiero consultar por un proyecto de interiorismo",
    profesionales: "Hola, soy arquitecta/o o interiorista y quiero consultar por una obra para un proyecto",
    obra: "Hola, quiero consultar por la obra",
  },

  /* ───────────── HOME ───────────── */
  hero: {
    words: ["Arte", "Espacio", "Escala"],
    title: "Espacios con *alma*",
    text: "Arte y diseño pensados desde la arquitectura.",
    cta: "Quiero una obra para mi espacio",
    secondary: "Ver interiorismo",
    videoAlt: "Video del proceso: agua en aerosol que deshace una mancha de tinta negra sobre un lienzo blanco",
    imageAlt:
      "Josefina Benito camina frente a cuatro de sus obras apoyadas contra una pared blanca: formas blancas sobre lino, trazos negros y planos en beige.",
  },
  carrusel: {
    label: "Obras",
    title: "Obras *a medida*",
    link: "Ver todas las obras",
  },
  caminos: {
    label: "Dos caminos",
    title: "Dos caminos, *un mismo espacio*",
    items: [
      {
        title: "Arte a medida",
        text: "Una obra pensada para tu pared. Antes de pintarla, te muestro cómo queda en tu espacio.",
        cta: "Ver obras",
      },
      {
        title: "Interiorismo",
        text: "A veces una obra alcanza; a veces el espacio pide más. Diseño del ambiente completo.",
        cta: "Conocer el servicio",
      },
    ],
  },
  gancho: {
    quote: "¿Sentís que a tu casa le falta algo y no sabés qué es?",
    text: "(no, no es decoración) Es encontrar lo que tu espacio necesita.",
    cta: "Contame de tu espacio",
  },
  proceso: {
    label: "Proceso",
    title: "De la idea *al lienzo*",
    text: "Todo empieza con tu espacio: sus medidas, su luz, sus colores. Después vienen el boceto, la espátula y las capas de pigmento, hasta que la obra encuentra su lugar.",
  },
  espacios: {
    label: "Espacios reales",
    title: "Espacios *que ya cambiaron*",
    tags: { obra: "Obra", interiorismo: "Interiorismo" },
    testimonialPending: "[A CONFIRMAR: testimonio de la clienta]",
    projectPending: "[A CONFIRMAR: foto de un proyecto de interiorismo]",
  },
  estudioHome: {
    label: "Estudio",
    title: "Josefina *Benito*",
    line: "Arquitecta y artista, en Córdoba.",
    link: "Conocé el estudio",
  },
  contacto: {
    label: "Contacto",
    title: "Contame *de tu espacio*",
    text: "Escribime por WhatsApp. Si es una obra, mandame una foto de tu pared y sus medidas; si es un proyecto, contame qué espacio querés transformar.",
    arte: "Quiero una obra",
    interiorismo: "Quiero un proyecto de interiorismo",
    instagram: "Instagram",
    email: "Mail",
    whatsappLabel: "WhatsApp",
    location: "Córdoba, Argentina · Envíos de obras a todo el país",
    /** Sección de contacto de /obras (solo arte) */
    obrasSection: {
      title: "¿Pensamos una obra *para tu espacio*?",
      text: "Mandame por WhatsApp una foto de tu pared y sus medidas: te muestro cómo quedaría antes de pintarla.",
      location: "Córdoba, Argentina · Envíos a todo el país",
    },
    /** Sección de contacto de /interiorismo (solo interiorismo) */
    interiorismoSection: {
      title: "¿Pensamos tu *espacio completo*?",
      text: "Contame qué espacio querés transformar. La primera reunión es sin cargo.",
      location: "Córdoba, Argentina · Modalidad virtual",
    },
  },

  /* ───────────── OBRAS ───────────── */
  obrasPage: {
    meta: {
      title: "Obras de arte abstracto a medida, Córdoba",
      description:
        "Pinturas abstractas y arte en metal a medida de Josefina Benito. Montaje digital sin cargo en tu pared, obra lista en unos 20 días y envíos a todo el país.",
    },
    label: "Arte a medida",
    title: "Obras *a medida*",
    intro: "Cada obra se piensa para una pared, una luz y una forma de habitar. Mandame una foto de tu espacio y te muestro cómo quedaría antes de pintarla.",
    cta: "Quiero una obra para mi espacio",
    galleryTitle: "Galería",
    /** Descripción que aparece debajo del filtro "Todas" */
    allText: "Pintura, arte en metal y escultura: cada obra se piensa a medida para un espacio.",
    categories: [
      { key: "pintura", text: "Gestos en negro, aguadas en beige y tierra, formas sobre lino." },
      { key: "metal", text: "Dibujos de línea negra y volúmenes en metal: caballos, figuras y rostros." },
      { key: "escultura", text: "Piezas escultóricas que habitan el espacio." },
    ],
    /** Preguntas frecuentes de /obras: solo datos confirmados (CLAUDE.md). También van en el schema FAQPage. */
    faq: {
      label: "Preguntas frecuentes",
      title: "Lo que *más me preguntan*",
      items: [
        {
          q: "¿Cómo encargo una obra a medida?",
          a: "Me mandás por WhatsApp una foto de tu pared y sus medidas aproximadas. Con eso preparo un montaje digital para que veas cómo quedaría la obra en tu espacio. Elegís la propuesta que más te guste, la pinto en el taller y te la envío lista para colgar.",
        },
        {
          q: "¿Cuánto cuesta una obra a medida?",
          a: "Las obras a medida arrancan en $300.000 y el valor final depende del tamaño. Te paso el precio exacto junto con el montaje digital, antes de empezar. El envío no está incluido en el precio de la obra y se cotiza aparte según el destino.",
        },
        {
          q: "¿Cuánto tarda en estar lista?",
          a: "La realización lleva alrededor de 20 días corridos desde que se confirma el encargo. Durante ese tiempo te comparto el proceso en el taller: las capas, las tintas y los detalles, hasta que la obra está seca y lista para viajar a tu casa.",
        },
        {
          q: "¿Hacen envíos?",
          a: "Sí, envío a todo el país. La obra viaja montada en bastidor y llega lista para colgar. El costo del envío no está incluido en el precio de la obra: se cotiza aparte según el destino y el tamaño de la pieza.",
        },
        {
          q: "¿Cómo se paga?",
          a: "Podés pagar por transferencia o en efectivo. Se abona el 50% al confirmar el encargo, para empezar a pintar, y el 50% restante cuando recibís la obra en tu casa. Así el proceso avanza con tranquilidad para las dos partes.",
        },
        // "sin cargo": dato del contenido de Instagram del estudio ("Montaje sin cargo")
        {
          q: "¿Qué es el montaje digital?",
          a: "Es una imagen de tu propia pared con la obra ya colocada, a escala y con sus colores. Sirve para decidir con seguridad antes de pintar: podés ajustar el tamaño, la paleta o la composición. El montaje no tiene cargo y es el primer paso de cada encargo.",
        },
      ],
    },
    profesionales: "¿Sos arquitecta/o, interiorista o tenés un local de decoración?",
    profesionalesLink: "Condiciones para profesionales",
  },
  obras: {
    label: "Obras",
    title: "Obras *a medida*",
    backdrop: "Arte pensado para tu espacio",
    all: "Todas",
    categories: { pintura: "Pintura", metal: "Arte en metal", escultura: "Escultura" },
    status: { disponible: "Disponible", vendida: "Vendida", encargo: "A pedido" },
    view: "Ver obra",
    prev: "Anterior",
    next: "Siguiente",
    measures: "Dimensiones",
    technique: "Técnica",
    year: "Año",
    state: "Estado",
    pending: "A confirmar",
    ask: "Consultar por esta obra",
    askSimilar: "Quiero una similar para mi espacio",
    back: "Volver a las obras",
    close: "Cerrar",
    drag: "Arrastrá",
    dragHint: "Arrastrá para girar · tocá una obra para verla",
    related: "Otras obras",
    /** Metadatos de la página de cada obra */
    metaBy: "de",
    metaTail: "Obra de Josefina Benito, arquitecta y artista en Córdoba. Pedila a medida con montaje digital sin cargo.",
    metaNoDesc: "Envíos a todo el país.",
    metaTailShort: "Obra de Josefina Benito, arquitecta y artista. Pedila a medida con montaje digital.",
  },
  encargar: {
    label: "Cómo encargar",
    title: "Cómo encargar *tu obra*",
    intro:
      "Elegir arte para tu casa puede dar ansiedad (y es normal). Por eso, antes de pintar, te muestro la obra en tu propia pared.",
    steps: [
      { title: "Foto y medidas", text: "Me mandás por WhatsApp una foto de tu pared o rincón y sus medidas aproximadas." },
      { title: "Montaje digital", text: "Te muestro cómo quedaría la obra en tu espacio, con su tamaño y sus colores." },
      { title: "Elección", text: "Elegís la propuesta que más te guste. Si hace falta, ajustamos tamaño, paleta o composición." },
      { title: "Realización", text: "Pinto tu obra en el taller, en alrededor de 20 días corridos, y te comparto el proceso." },
      { title: "Envío", text: "La obra viaja montada en bastidor, a cualquier lugar del país." },
    ],
    mockupLabel: "Montaje digital",
    payment: "Pago por transferencia o en efectivo: 50% al encargar y 50% cuando recibís la obra.",
    price: "Obras a medida desde $300.000, según el tamaño.",
    cta: "Mandame una foto de tu espacio",
  },
  envios: {
    label: "Envíos",
    title: "Envíos *a todo el país*",
    items: [
      { title: "Todo el país", text: "Envío la obra a cualquier lugar de Argentina, montada en bastidor y lista para colgar." },
      { title: "Costo aparte", text: "El envío no está incluido en el precio de la obra: se cotiza según el destino y el tamaño." },
      { title: "Tiempo y empresa", text: "[A CONFIRMAR]" },
    ],
    note: "",
  },

  /* ───────────── INTERIORISMO ───────────── */
  interiorismoPage: {
    meta: {
      title: "Interiorismo virtual desde la arquitectura",
      description:
        "Interiorismo virtual de Josefina Benito, arquitecta: primera reunión sin cargo y un proyecto a tu gusto y presupuesto, con links de compra y paleta.",
    },
    label: "Interiorismo",
    title: "Cuando el espacio *pide más*",
    heroAlt: "Living luminoso con sofá claro y una obra de tinta negra en la pared",
    intro:
      "A veces una obra alcanza; a veces el espacio pide más. Como arquitecta, miro el ambiente completo: la luz, el recorrido, los materiales y lo que querés sentir al entrar.",
    cta: "Quiero un proyecto de interiorismo",
    paraQuien: {
      label: "Para quién es",
      imageAlt: "Comedor con luz cálida de velas y una obra en aguadas tierra sobre la mesa",
      text: "Para quien quiere transformar su espacio, darle vida y convertirlo en su *ambiente ideal*.",
    },
    como: {
      label: "Cómo funciona",
      title: "Un proceso *simple y virtual*",
      modalidad: "Modalidad virtual",
      steps: [
        { title: "Primera reunión sin cargo", text: "Hablamos de tus expectativas, de lo que te gusta y de cómo vivís tu espacio." },
        { title: "Un proyecto a tu medida", text: "Diagramo un proyecto que se adapte a tus gustos y a tu presupuesto." },
        { title: "Proyecto terminado", text: "Te entrego el proyecto completo, con medidas, links de compra y todo lo necesario para llevarlo a cabo." },
      ],
    },
    incluye: {
      label: "Qué incluye",
      title: "Todo lo que *necesitás*",
      items: [
        "Primera reunión sin cargo",
        "Lluvia de ideas en conjunto",
        "Proyecto de diseño integral: inspiración y aplicación completa",
        "Links de compra",
        "Paleta de colores a utilizar",
      ],
    },
    valor: {
      label: "Valor",
      text: "A determinar según la complejidad del proyecto. Escribime y lo charlamos.",
    },
    /** Preguntas frecuentes de /interiorismo (solo datos confirmados). También van en el schema FAQPage. */
    faq: {
      label: "Preguntas frecuentes",
      title: "Lo que *más me preguntan*",
      items: [
        {
          q: "¿Cómo funciona el interiorismo virtual?",
          a: "Empezamos con una primera reunión sin cargo para conocer tus expectativas, lo que te gusta y cómo vivís tu espacio. Después diseño un proyecto que se adapte a tus gustos y a tu presupuesto, y te lo entrego terminado, con medidas, links de compra y todo lo necesario para llevarlo a cabo.",
        },
        {
          q: "¿Qué incluye un proyecto de interiorismo?",
          a: "Incluye una primera reunión sin cargo, una lluvia de ideas en conjunto, el proyecto de diseño integral con la inspiración y su aplicación completa, los links de compra y la paleta de colores a utilizar. Además, los proyectos pueden incluir una obra mía como sello.",
        },
        {
          q: "¿Cuánto cuesta un proyecto de interiorismo?",
          a: "El valor se define según la complejidad de cada proyecto. La primera reunión es sin cargo: conversamos sobre tu espacio y lo que buscás, y después te paso una propuesta con el valor antes de empezar, para que decidas con tranquilidad.",
        },
        {
          q: "¿Tengo que estar en Córdoba?",
          a: "No hace falta: el servicio es en modalidad virtual. Las reuniones son a distancia y te entrego el proyecto terminado, con todas las medidas, los links de compra y la paleta de colores, para que puedas llevarlo a cabo en tu casa con todo lo necesario.",
        },
      ],
    },
    seal: "Los proyectos pueden incluir una obra mía como sello.",
    projectsLabel: "Proyectos",
    projectsTitle: "Proyectos *de interiorismo*",
    projectLabel: "Proyecto",
  },

  /* ───────────── ESTUDIO ───────────── */
  estudio: {
    meta: {
      title: "Josefina Benito, arquitecta y artista",
      description:
        "Josefina Benito es arquitecta recibida en la Universidad Católica de Córdoba y artista. Crea obras y espacios según la proporción, la escala y la luz.",
    },
    label: "El estudio",
    title: "Josefina *Benito*",
    role: "Arquitecta y artista",
    manifesto:
      "Soy arquitecta y pinto. Antes de empezar miro el espacio: cómo entra la luz, qué escala tiene la pared, qué pide el ambiente. No hago decoración: busco lo que hace que tu casa se sienta terminada.",
    paragraphs: [
      "Me recibí de arquitecta en la Universidad Católica de Córdoba, y pinto desde que tengo memoria.",
      "Empecé a hacer arte para espacios cuando descubrí que, con una acción simple, se puede transformar un lugar. Una obra en la pared justa cambia cómo se siente una casa.",
      "Esa mirada de arquitecta está en todo lo que hago: pienso cada obra y cada espacio según su proporción, su escala y su luz.",
    ],
    principles: [
      { title: "Proporción", text: "La obra dialoga con el mueble, la pared y el recorrido." },
      { title: "Escala", text: "Ni chica ni desbordada: el tamaño justo para tu espacio." },
      { title: "Luz", text: "Colores y texturas pensados para la luz de tu casa." },
    ],
    cta: "Escribime",
  },

  /* ───────────── PROFESIONALES ───────────── */
  profesionales: {
    meta: {
      title: "Arte para arquitectos e interioristas",
      description:
        "Arte a medida para arquitectos, interioristas y locales de decoración: montajes digitales para presentar a tus clientes y condiciones especiales.",
    },
    label: "Para profesionales",
    title: "Arte *para tus proyectos*",
    text: "Trabajo junto a arquitectos, interioristas y locales de decoración para sumar arte pensado a la medida de cada proyecto. Acompaño el proceso desde la propuesta hasta la entrega, con montajes digitales para presentar a tus clientes y condiciones especiales para profesionales, pensadas para que el trabajo conjunto sea beneficioso para los dos.",
    audiences: [
      { title: "Arquitectos", text: "Obras pensadas para la escala y la luz de cada proyecto." },
      { title: "Interioristas", text: "Montajes digitales para presentar la propuesta a tus clientes." },
      { title: "Locales de decoración", text: "Una alianza para sumar obras originales a tu espacio." },
    ],
    cta: "Escribime y lo conversamos",
  },

  float: {
    arte: { title: "¿Pensamos una obra para tu espacio?", cta: "Escribime" },
    interiorismo: { title: "¿Pensamos tu espacio completo?", cta: "Escribime" },
    close: "Cerrar",
  },
  footer: {
    rights: "Todos los derechos reservados",
    top: "Volver arriba",
  },
};

export type Dictionary = typeof es;
export default es;
