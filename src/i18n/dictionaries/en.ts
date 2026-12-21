import type { Dictionary } from "./es";

/**
 * English texts. [TO BE CONFIRMED] = pending data.
 * International shipping isn't offered yet: point people to WhatsApp or email.
 */
const en: Dictionary = {
  meta: {
    title: "Benito Estudio — Bespoke art & interior design, Argentina",
    description:
      "Josefina Benito, architect and artist in Córdoba, Argentina. Bespoke abstract artworks and virtual interior design shaped by proportion, scale and light.",
  },
  a11y: {
    home: "benito estudio — home",
    mainNav: "Main navigation",
    filter: "Filter works by category",
    skip: "Skip to content",
  },
  nav: {
    obras: "Works",
    interiorismo: "Interiors",
    estudio: "Studio",
    contacto: "Contact",
    profesionales: "For professionals",
    menu: "Menu",
    close: "Close",
    city: "Córdoba",
    cta: "Message me",
  },
  whatsapp: {
    arte: "Hi, I'd like an artwork for my space",
    interiorismo: "Hi, I'd like to ask about an interior design project",
    profesionales: "Hi, I'm an architect or interior designer and I'd like to ask about a piece for a project",
    obra: "Hi, I'd like to ask about the piece",
  },

  hero: {
    words: ["Art", "Space", "Scale"],
    title: "Spaces with *soul*",
    text: "Art and design shaped by architecture.",
    cta: "I want a piece for my space",
    secondary: "See interiors",
    videoAlt: "Process video: a water mist dissolving a black ink stain on a white canvas",
    imageAlt:
      "Josefina Benito walks past four of her works leaning against a white wall: white shapes on linen, black strokes and beige planes.",
  },
  carrusel: {
    label: "Works",
    title: "Made *to measure*",
    link: "See all works",
  },
  caminos: {
    label: "Two paths",
    title: "Two paths, *one space*",
    items: [
      {
        title: "Bespoke art",
        text: "A piece designed for your wall. Before I paint it, I show you how it looks in your space.",
        cta: "See works",
      },
      {
        title: "Interiors",
        text: "Sometimes one piece is enough; sometimes the space asks for more. Design for the whole room.",
        cta: "Discover the service",
      },
    ],
  },
  gancho: {
    quote: "Feel like your home is missing something?",
    text: "(no, it isn't décor) It's finding what your space needs.",
    cta: "Tell me about your space",
  },
  proceso: {
    label: "Process",
    title: "From idea *to canvas*",
    text: "It all starts with your space: its measurements, its light, its colours. Then come the sketch, the palette knife and the layers of pigment, until the piece finds its place.",
  },
  espacios: {
    label: "Real spaces",
    title: "Spaces *already transformed*",
    tags: { obra: "Artwork", interiorismo: "Interiors" },
    testimonialPending: "[TO BE CONFIRMED: client testimonial]",
    projectPending: "[TO BE CONFIRMED: interior design project photo]",
  },
  estudioHome: {
    label: "Studio",
    title: "Josefina *Benito*",
    line: "Architect and artist, based in Córdoba.",
    link: "About the studio",
  },
  contacto: {
    label: "Contact",
    title: "Tell me *about your space*",
    text: "Message me on WhatsApp. For an artwork, send me a photo of your wall and its measurements; for a project, tell me which space you want to transform.",
    arte: "I want an artwork",
    interiorismo: "I want an interior design project",
    instagram: "Instagram",
    email: "Email",
    whatsappLabel: "WhatsApp",
    location: "Córdoba, Argentina · International shipping: ask via WhatsApp or email",
    obrasSection: {
      title: "Shall we design a piece *for your space*?",
      text: "Send me a photo of your wall and its measurements on WhatsApp: I'll show you how it would look before I paint it.",
      location: "Córdoba, Argentina · International shipping: ask via WhatsApp or email",
    },
    interiorismoSection: {
      title: "Shall we design *your whole space*?",
      text: "Tell me which space you want to transform. The first meeting is free.",
      location: "Córdoba, Argentina · Virtual service",
    },
  },

  obrasPage: {
    meta: {
      title: "Bespoke abstract artworks from Argentina",
      description:
        "Bespoke abstract paintings and metal art by Josefina Benito. A free digital mock-up on your wall, about 20 days to create and shipping across Argentina.",
    },
    label: "Bespoke art",
    title: "Made *to measure*",
    intro: "Every piece is designed for a wall, a light and a way of living. Send me a photo of your space and I'll show you how it would look before I paint it.",
    cta: "I want a piece for my space",
    galleryTitle: "Gallery",
    allText: "Painting, metal art and sculpture: every piece is designed to measure for a space.",
    categories: [
      { key: "pintura", text: "Black gestures, beige and earth washes, shapes on linen." },
      { key: "metal", text: "Black line drawings and volumes in metal: horses, figures and faces." },
      { key: "escultura", text: "Sculptural objects to place and live with." },
    ],
    faq: {
      label: "FAQ",
      title: "What people *ask me most*",
      items: [
        {
          q: "How do I commission a bespoke piece?",
          a: "Send me a photo of your wall and its approximate measurements on WhatsApp. I prepare a digital mock-up so you can see how the piece would look in your space. You choose the proposal you like best, I paint it in the studio and ship it ready to hang.",
        },
        {
          q: "How much does a bespoke piece cost?",
          a: "Bespoke pieces start at ARS 300,000 and the final price depends on size. I send you the exact price together with the digital mock-up, before starting. Shipping isn't included in the price of the piece and is quoted separately by destination.",
        },
        {
          q: "How long does it take?",
          a: "Creating the piece takes around 20 calendar days from the moment the commission is confirmed. During that time I share the process from the studio: the layers, the inks and the details, until the piece is dry and ready to travel to your home.",
        },
        {
          q: "Do you ship?",
          a: "Yes, I ship anywhere in Argentina. The piece travels mounted on its stretcher and arrives ready to hang. Shipping isn't included in the price and is quoted by destination and size. For other countries, please ask me via WhatsApp or email.",
        },
        {
          q: "How do I pay?",
          a: "You can pay by bank transfer or cash. You pay 50% when the commission is confirmed, so I can start painting, and the remaining 50% when you receive the piece at home. That way the whole process moves forward with peace of mind for both of us.",
        },
        {
          q: "What is the digital mock-up?",
          a: "It's an image of your own wall with the piece already in place, to scale and in its real colours. It helps you decide with confidence before I paint: you can adjust the size, the palette or the composition. The mock-up is free and it's the first step of every commission.",
        },
      ],
    },
    profesionales: "Are you an architect, interior designer or decor shop?",
    profesionalesLink: "Terms for professionals",
  },
  obras: {
    label: "Works",
    title: "Made *to measure*",
    backdrop: "Art designed for your space",
    all: "All",
    categories: { pintura: "Painting", metal: "Metal art", escultura: "Sculpture" },
    status: { disponible: "Available", vendida: "Sold", encargo: "Commission" },
    view: "View piece",
    prev: "Previous",
    next: "Next",
    measures: "Dimensions",
    technique: "Technique",
    year: "Year",
    state: "Status",
    pending: "To be confirmed",
    ask: "Ask about this piece",
    askSimilar: "I want a similar one for my space",
    back: "Back to works",
    close: "Close",
    drag: "Drag",
    dragHint: "Drag to rotate · click a piece to view it",
    related: "More works",
    metaBy: "by",
    metaTail: "A piece by Josefina Benito, architect and artist in Córdoba. Order it to measure with a free digital mock-up.",
    metaNoDesc: "Shipping across Argentina.",
    metaTailShort: "A piece by Josefina Benito, architect and artist. Order it to measure with a digital mock-up.",
  },
  encargar: {
    label: "Commission",
    title: "How to commission *your piece*",
    intro:
      "Choosing art for your home can feel overwhelming (and that's normal). So before I paint, I show you the piece on your own wall.",
    steps: [
      { title: "Photo & measurements", text: "Send me a photo of your wall or corner and its approximate measurements via WhatsApp." },
      { title: "Digital mock-up", text: "I show you how the piece would look in your space, at its real size and colours." },
      { title: "Choice", text: "You pick the proposal you like best. If needed, we adjust size, palette or composition." },
      { title: "Creation", text: "I paint your piece in the studio in about 20 days and share the process with you." },
      { title: "Shipping", text: "The piece travels mounted on its stretcher, anywhere in Argentina." },
    ],
    mockupLabel: "Digital mock-up",
    payment: "Payment by bank transfer or cash: 50% when you order and 50% when you receive the piece.",
    price: "Bespoke pieces from [USD TO BE CONFIRMED], depending on size.",
    cta: "Send me a photo of your space",
  },
  envios: {
    label: "Shipping",
    title: "Shipping *across Argentina*",
    items: [
      { title: "Nationwide", text: "I ship anywhere in Argentina, mounted on its stretcher and ready to hang." },
      { title: "Cost not included", text: "Shipping isn't included in the price of the piece: it's quoted by destination and size." },
      { title: "Times and carrier", text: "[TO BE CONFIRMED]" },
    ],
    note: "Outside Argentina? Ask me via WhatsApp or email.",
  },

  interiorismoPage: {
    meta: {
      title: "Virtual interior design by an architect",
      description:
        "Virtual interior design by architect Josefina Benito: a free first meeting and a tailored project for your taste and budget, with shopping links.",
    },
    label: "Interiors",
    title: "When the space *asks for more*",
    heroAlt: "Bright living room with a light sofa and a black ink piece on the wall",
    intro:
      "Sometimes one piece is enough; sometimes the space asks for more. As an architect, I look at the whole room: the light, the flow, the materials and how you want to feel when you walk in.",
    cta: "I want an interior design project",
    paraQuien: {
      label: "Who it's for",
      imageAlt: "Candle-lit dining room with an earth-wash artwork above the table",
      text: "For those who want to transform their space, bring it to life and turn it into their *ideal home*.",
    },
    como: {
      label: "How it works",
      title: "A simple, *virtual process*",
      modalidad: "Virtual service",
      steps: [
        { title: "Free first meeting", text: "We talk about your expectations, what you like and how you live in your space." },
        { title: "A project made for you", text: "I design a project that fits your taste and your budget." },
        { title: "Finished project", text: "I deliver the complete project, with measurements, shopping links and everything you need to make it happen." },
      ],
    },
    incluye: {
      label: "What's included",
      title: "Everything *you need*",
      items: [
        "Free first meeting",
        "Brainstorming together",
        "Full design project: inspiration and complete application",
        "Shopping links",
        "Colour palette to use",
      ],
    },
    valor: {
      label: "Price",
      text: "Depends on the complexity of the project. Message me and we'll figure it out together.",
    },
    faq: {
      label: "FAQ",
      title: "What people *ask me most*",
      items: [
        {
          q: "How does virtual interior design work?",
          a: "We start with a free first meeting to understand your expectations, what you like and how you live in your space. Then I design a project that fits your taste and your budget, and I deliver it finished, with measurements, shopping links and everything you need to make it happen.",
        },
        {
          q: "What does an interior design project include?",
          a: "It includes a free first meeting, brainstorming together, a full design project with the inspiration and its complete application, shopping links and the colour palette to use. Projects can also include one of my artworks as a signature piece that ties the whole space together.",
        },
        {
          q: "How much does an interior design project cost?",
          a: "The price depends on the complexity of each project. The first meeting is free: we talk about your space and what you're looking for, and then I send you a proposal with the price before we start, so you can decide with peace of mind.",
        },
        {
          q: "Do I need to be in Córdoba?",
          a: "No: the service is virtual. Meetings are held remotely and I deliver the finished project, with all the measurements, shopping links and colour palette, so you can carry it out at home with everything you need. The first meeting is also free.",
        },
      ],
    },
    seal: "Projects can include one of my pieces as a signature.",
    projectsLabel: "Projects",
    projectsTitle: "Interior *design projects*",
    projectLabel: "Project",
  },

  estudio: {
    meta: {
      title: "Josefina Benito, architect and artist",
      description:
        "Josefina Benito is an architect from the Universidad Católica de Córdoba and an artist, creating pieces and spaces shaped by proportion, scale and light.",
    },
    label: "The studio",
    title: "Josefina *Benito*",
    role: "Architect and artist",
    manifesto:
      "I'm an architect and I paint. Before I start I look at the space: how the light comes in, the scale of the wall, what the room is asking for. It isn't décor — I look for what makes your home feel complete.",
    paragraphs: [
      "I graduated as an architect from the Universidad Católica de Córdoba, and I've painted for as long as I can remember.",
      "I started making art for spaces when I discovered that one simple gesture can transform a place. A piece on the right wall changes how a home feels.",
      "That architect's eye is in everything I do: I think about every piece and every space in terms of proportion, scale and light.",
    ],
    principles: [
      { title: "Proportion", text: "The piece speaks to the furniture, the wall and the way you move." },
      { title: "Scale", text: "Not too small, not overwhelming: the right size for your space." },
      { title: "Light", text: "Colours and textures chosen for the light in your home." },
    ],
    cta: "Message me",
  },

  profesionales: {
    meta: {
      title: "Art for architects and interior designers",
      description:
        "Bespoke art for architects, interior designers and decor shops: digital mock-ups to present to your clients and special terms for professionals.",
    },
    label: "For professionals",
    title: "Art *for your projects*",
    text: "I work with architects, interior designers and decor shops to bring art made to measure into each project. I support the process from proposal to delivery, with digital mock-ups to present to your clients and special terms for professionals, designed so that working together benefits us both.",
    audiences: [
      { title: "Architects", text: "Pieces designed for the scale and light of each project." },
      { title: "Interior designers", text: "Digital mock-ups to present the proposal to your clients." },
      { title: "Decor shops", text: "A partnership to bring original pieces to your space." },
    ],
    cta: "Message me and let's talk",
  },

  float: {
    arte: { title: "Shall we design a piece for your space?", cta: "Message me" },
    interiorismo: { title: "Shall we design your whole space?", cta: "Message me" },
    close: "Close",
  },
  footer: {
    rights: "All rights reserved",
    top: "Back to top",
  },
};

export default en;
