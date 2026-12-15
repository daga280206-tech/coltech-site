/*
  COLTECH site settings. Officers: this is the only file you normally edit.
  Anything that starts with "TODO" shows on the site as a highlighted placeholder.
  Every text has a Spanish (es) and English (en) version.
*/
window.COLTECH = {
  // Paste the Apps Script web-app URL here after deploying it (see README.md, step 3).
  scriptUrl: "https://script.google.com/macros/s/AKfycbwzUarlqHi0UClJt4zYzFK1OOmCZniuURW-9h-NC80UR0epWn8o0tsBJ2LuVZreVNvISw/exec",

  // Only accept @gatech.edu emails on the join and check-in forms.
  requireGtEmail: true,

  links: {
    engage: "https://gatech.campuslabs.com/engage/organization/coltech",
    instagram: "https://www.instagram.com/coltech.gt/",
    whatsapp: "",    // community invite link (optional)
    email: "coltech2627@gmail.com"  // shown as text
  },

  mission: {
    es: "COLTECH, la Asociación de Colombianos en Georgia Tech, es una comunidad acogedora donde los estudiantes colombianos se conectan, se apoyan para salir adelante en lo académico y lo social, y encuentran oportunidades profesionales en Estados Unidos, Colombia o cualquier lugar del mundo. Traemos la cultura colombiana al campus y apoyamos a comunidades colombianas en situación vulnerable.",
    en: "COLTECH, the Association of Colombians at Georgia Tech, is a welcoming community where Colombian students connect, support each other academically and socially, and find professional opportunities in the U.S., Colombia or anywhere in the world. We bring Colombian culture to campus and support Colombian communities in vulnerable situations."
  },

  stats: [ // Numbers for the hero. Leave value "" to hide one.
    { value: "", es: "miembros", en: "members" },
    { value: "", es: "eventos este año", en: "events this year" },
    { value: "", es: "carreras representadas", en: "majors represented" }
  ],

  pillars: [ // From the constitution, Article II (Purpose).
    { es: ["Comunidad", "Un espacio acogedor para que los estudiantes colombianos se conozcan y hagan networking."], en: ["Community", "A welcoming place for Colombian students to meet each other and network."] },
    { es: ["Academia", "Nos apoyamos para que cada miembro salga adelante en lo académico y lo social en Georgia Tech."], en: ["Academics", "We help each other succeed academically and socially at Georgia Tech."] },
    { es: ["Carrera", "Guiamos a los miembros hacia oportunidades profesionales en EE. UU., Colombia o cualquier lugar del mundo."], en: ["Career", "We guide members toward professional opportunities in the U.S., Colombia or anywhere in the world."] },
    { es: ["Cultura", "Un lugar para vivir y compartir la cultura colombiana cerca del campus."], en: ["Culture", "A place to live and share Colombian culture close to campus."] },
    { es: ["Impacto social", "Apoyamos a comunidades colombianas en situación vulnerable."], en: ["Giving back", "We support Colombian communities in vulnerable and underprivileged situations."] }
  ],

  events: [ // date as YYYY-MM-DD. Past events hide automatically.
    { date: "TODO", place: "TODO", es: "TODO: Nombre del próximo evento", en: "TODO: Next event name" }
  ],

  board: [ // year is optional; from = hometown
    { name: "Daniel Gomez", role: { es: "Fundador", en: "Founder" }, major: "Aerospace Engineering", year: { es: "", en: "" }, from: "" },
    { name: "Nolwenn Amortegui", role: { es: "Vicepresidenta Externa", en: "External Vice President" }, major: "Aerospace Engineering", year: { es: "3er año", en: "3rd year" }, from: "Bogotá" },
    { name: "Martin Alonso", role: { es: "Vicepresidente Interno", en: "Internal Vice President" }, major: "Industrial Engineering", year: { es: "3er año", en: "3rd year" }, from: "Bogotá" },
    { name: "Andres Saa", role: { es: "Tesorero", en: "Treasurer" }, major: "Industrial Engineering", year: { es: "2do año", en: "2nd year" }, from: "Cali" },
    { name: "Silvana Aristizabal", role: { es: "Secretaria", en: "Secretary" }, major: "Biomedical Engineering", year: { es: "3er año", en: "3rd year" }, from: "Cartagena" }
  ],

  guide: [ // Guide for incoming Colombian students. Add real links as you collect them.
    { es: ["Antes de llegar", "TODO: qué hacer antes de viajar, documentos de la oficina internacional de GT, orientación."], en: ["Before you arrive", "TODO: what to do before traveling, GT international office paperwork, orientation."], link: "" },
    { es: ["Vivienda", "TODO: residencias vs. apartamentos cerca de campus, cuándo empezar a buscar."], en: ["Housing", "TODO: dorms vs. apartments near campus, when to start looking."], link: "" },
    { es: ["Banco y celular", "TODO: bancos que abren cuenta sin historial de crédito, planes de celular."], en: ["Bank and phone", "TODO: banks that open accounts without credit history, phone plans."], link: "" },
    { es: ["Moverse en Atlanta", "TODO: Stinger, MARTA, bici, cuándo vale la pena un carro."], en: ["Getting around Atlanta", "TODO: Stinger, MARTA, bikes, when a car is worth it."], link: "" },
    { es: ["Sabor a Colombia", "TODO: restaurantes y tiendas colombianas en Atlanta."], en: ["A taste of Colombia", "TODO: Colombian restaurants and stores in Atlanta."], link: "" },
    { es: ["Trabajo y prácticas", "TODO: dónde encontrar co-ops e internships; consultar siempre con la oficina internacional antes de trabajar."], en: ["Jobs and internships", "TODO: where to find co-ops and internships; always check with the international office before working."], link: "" }
  ]
};
