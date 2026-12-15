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
    engage: "",      // GT Engage page, e.g. https://gatech.campuslabs.com/engage/organization/...
    instagram: "",   // e.g. https://www.instagram.com/coltech_gt/
    whatsapp: "",    // community invite link (optional)
    email: ""        // e.g. coltech@gatech.edu (shown as text)
  },

  mission: {
    es: "TODO: Misión de COLTECH en 2–3 frases. Quiénes somos, para quién es la organización y qué hacemos.",
    en: "TODO: COLTECH's mission in 2–3 sentences. Who we are, who the organization is for, and what we do."
  },

  stats: [ // Numbers for the hero. Leave value "" to hide one.
    { value: "", es: "miembros", en: "members" },
    { value: "", es: "eventos este año", en: "events this year" },
    { value: "", es: "carreras representadas", en: "majors represented" }
  ],

  pillars: [
    { es: ["Comunidad", "TODO: una frase sobre eventos sociales, asados, partidos de la Selección…"], en: ["Community", "TODO: one sentence on social events, asados, Selección watch parties…"] },
    { es: ["Carrera", "TODO: una frase sobre networking, mentorías y oportunidades."], en: ["Career", "TODO: one sentence on networking, mentoring and opportunities."] },
    { es: ["Cultura", "TODO: una frase sobre compartir la cultura colombiana en Georgia Tech."], en: ["Culture", "TODO: one sentence on sharing Colombian culture at Georgia Tech."] }
  ],

  events: [ // date as YYYY-MM-DD. Past events hide automatically.
    { date: "TODO", place: "TODO", es: "TODO: Nombre del próximo evento", en: "TODO: Next event name" }
  ],

  board: [
    { name: "Daniel Gomez", role: { es: "Fundador", en: "Founder" }, major: "Aerospace Engineering", from: "" },
    { name: "TODO", role: { es: "TODO: cargo", en: "TODO: role" }, major: "", from: "" },
    { name: "TODO", role: { es: "TODO: cargo", en: "TODO: role" }, major: "", from: "" },
    { name: "TODO", role: { es: "TODO: cargo", en: "TODO: role" }, major: "", from: "" }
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
