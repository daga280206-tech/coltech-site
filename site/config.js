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

  board: [ // year and photo are optional; from = hometown. Photos go in site/board/ (square, about 480x480).
    { name: "Daniel Gomez", role: { es: "Fundador y Presidente", en: "Founder & President" }, major: "Aerospace Engineering", year: { es: "3er año", en: "3rd year" }, from: "Barranquilla", photo: "board/daniel-gomez.webp" },
    { name: "Nolwenn Amortegui", role: { es: "Vicepresidenta Externa", en: "External Vice President" }, major: "Aerospace Engineering", year: { es: "3er año", en: "3rd year" }, from: "Bogotá" },
    { name: "Martin Alonso", role: { es: "Vicepresidente Interno", en: "Internal Vice President" }, major: "Industrial Engineering", year: { es: "3er año", en: "3rd year" }, from: "Bogotá" },
    { name: "Andres Saa", role: { es: "Tesorero", en: "Treasurer" }, major: "Industrial Engineering", year: { es: "2do año", en: "2nd year" }, from: "Cali" },
    { name: "Silvana Aristizabal", role: { es: "Secretaria", en: "Secretary" }, major: "Biomedical Engineering", year: { es: "3er año", en: "3rd year" }, from: "Cartagena" }
  ],

  // Guide for incoming Colombian students. Each card opens its own page: guide.html?t=<id>
  //   id:    short name used in the page link (lowercase, no spaces; don't change it once shared)
  //   es/en: [title, short summary shown on the card and at the top of the page]
  //   more:  paragraphs shown on the topic page (one string per paragraph)
  //   links: buttons at the bottom of the detail view (https:// only)
  // Immigration and work rules change: always point people to OIE for the official answer.
  guide: [
    {
      id: "antes-de-llegar",
      es: ["Antes de llegar", "Documentos, visa y orientación: lo que la Office of International Education (OIE) te pedirá antes de viajar."],
      en: ["Before you arrive", "Documents, visa and orientation: what the Office of International Education (OIE) will ask of you before you travel."],
      more: {
        es: [
          "Tu punto de partida oficial es la Office of International Education (OIE) de Georgia Tech. Ellos emiten el I-20 (o DS-2019) que necesitas para pedir la visa y te explican cada paso antes de viajar.",
          "Pide la cita de visa en la Embajada de EE. UU. en Bogotá apenas tengas el I-20; en algunas épocas la espera es larga. Lleva tu I-20, el comprobante de pago del SEVIS, tu pasaporte y los soportes financieros.",
          "Al llegar, completa el check-in de inmigración con OIE y asiste a la orientación para estudiantes internacionales. Ahí te explican cómo mantener tu estatus.",
          "TODO: consejos de COLTECH (qué traer de Colombia, qué comprar aquí, contacto de alguien de la junta para recibir a los nuevos)."
        ],
        en: [
          "Your official starting point is Georgia Tech's Office of International Education (OIE). They issue the I-20 (or DS-2019) you need to apply for a visa and walk you through each step before you travel.",
          "Book your visa appointment at the U.S. Embassy in Bogotá as soon as you have your I-20; wait times can be long. Bring your I-20, SEVIS fee receipt, passport and financial documents.",
          "When you arrive, complete OIE's immigration check-in and attend international student orientation. That's where they explain how to keep your status.",
          "TODO: COLTECH tips (what to bring from Colombia, what to buy here, a board contact who can welcome newcomers)."
        ]
      },
      links: [ { es: "Office of International Education", en: "Office of International Education", url: "https://oie.gatech.edu/" } ]
    },
    {
      id: "vivienda",
      es: ["Vivienda", "Residencias del campus vs. apartamentos cerca: cuándo empezar a buscar y qué tener en cuenta."],
      en: ["Housing", "On-campus housing vs. apartments nearby: when to start looking and what to consider."],
      more: {
        es: [
          "Georgia Tech Housing maneja las residencias del campus. Las solicitudes abren meses antes del semestre y los cupos se llenan rápido, así que aplica apenas puedas.",
          "Si buscas apartamento, Midtown y Home Park quedan cerca del campus. Antes de firmar, pregunta si el arriendo incluye servicios e internet, y si el contrato es por semestre o por año.",
          "Muchos arrendadores piden historial de crédito o un fiador en EE. UU. Pregunta si aceptan estudiantes internacionales sin crédito; a veces piden un depósito más alto.",
          "TODO: edificios o zonas que recomienden los miembros de COLTECH, y cómo encontrar roommates en la comunidad."
        ],
        en: [
          "Georgia Tech Housing runs the on-campus residence halls. Applications open months before the semester and spots fill fast, so apply as soon as you can.",
          "If you're looking for an apartment, Midtown and Home Park are close to campus. Before signing, ask whether utilities and internet are included and whether the lease is per semester or per year.",
          "Many landlords ask for U.S. credit history or a U.S. guarantor. Ask whether they accept international students without credit; some ask for a larger deposit instead.",
          "TODO: buildings or areas COLTECH members recommend, and how to find roommates in the community."
        ]
      },
      links: [ { es: "Georgia Tech Housing", en: "Georgia Tech Housing", url: "https://housing.gatech.edu/" } ]
    },
    {
      id: "banco-y-celular",
      es: ["Banco y celular", "Cómo abrir una cuenta sin historial de crédito y escoger un plan de celular."],
      en: ["Bank and phone", "How to open an account without credit history and pick a phone plan."],
      more: {
        es: [
          "Varios bancos abren cuentas a estudiantes internacionales con pasaporte, I-20 y comprobante de dirección, sin número de seguro social (SSN). Pregunta en la sucursal antes de ir qué documentos piden.",
          "Una tarjeta de crédito asegurada (secured) o de estudiante es una buena forma de empezar a construir historial de crédito. Págala completa cada mes.",
          "Para el celular, los planes prepago no piden historial de crédito y suelen ser más baratos. Si tu celular de Colombia está desbloqueado, puedes usarlo con una SIM o eSIM de aquí.",
          "TODO: bancos y planes que hayan funcionado para miembros de COLTECH."
        ],
        en: [
          "Several banks open accounts for international students with a passport, I-20 and proof of address, without a Social Security number (SSN). Call the branch first to ask which documents they need.",
          "A secured or student credit card is a good way to start building credit history. Pay it in full every month.",
          "For your phone, prepaid plans don't require credit history and are often cheaper. If your Colombian phone is unlocked, you can use it with a U.S. SIM or eSIM.",
          "TODO: banks and plans that have worked for COLTECH members."
        ]
      },
      links: []
    },
    {
      id: "transporte",
      es: ["Moverse en Atlanta", "Stinger, MARTA, bici y cuándo vale la pena tener carro."],
      en: ["Getting around Atlanta", "Stinger, MARTA, bikes, and when a car is worth it."],
      more: {
        es: [
          "Dentro del campus, los buses Stinger de Georgia Tech son gratis. Parking and Transportation publica las rutas y horarios.",
          "MARTA, el sistema de tren y bus de Atlanta, conecta el campus con el aeropuerto (estación Airport), Midtown y el centro. Las estaciones más cercanas son Midtown y North Avenue.",
          "Muchos estudiantes se mueven a pie, en bici o en scooter. Un carro ayuda para mercar o salir de la ciudad, pero el parqueadero en campus es caro; piénsalo antes de comprar uno.",
          "TODO: consejos de COLTECH (carpools para mercar o ir a eventos, cómo llegar del aeropuerto la primera vez)."
        ],
        en: [
          "On campus, Georgia Tech's Stinger buses are free. Parking and Transportation publishes the routes and schedules.",
          "MARTA, Atlanta's train and bus system, connects campus with the airport (Airport station), Midtown and downtown. The closest stations are Midtown and North Avenue.",
          "Many students get around on foot, by bike or by scooter. A car helps for groceries and trips out of town, but campus parking is expensive, so think it through before buying one.",
          "TODO: COLTECH tips (carpools for groceries and events, getting from the airport the first time)."
        ]
      },
      links: [
        { es: "Parking and Transportation (Stinger)", en: "Parking and Transportation (Stinger)", url: "https://pts.gatech.edu/" },
        { es: "MARTA", en: "MARTA", url: "https://www.itsmarta.com/" }
      ]
    },
    {
      id: "sabor-a-colombia",
      es: ["Sabor a Colombia", "Restaurantes, panaderías y tiendas colombianas en Atlanta."],
      en: ["A taste of Colombia", "Colombian restaurants, bakeries and stores in Atlanta."],
      more: {
        es: [
          "Atlanta tiene una comunidad latina grande, y con ella restaurantes, panaderías y tiendas donde se consiguen arepas, pandebonos, Colombiana y más.",
          "TODO: lista de lugares recomendados por los miembros (nombre, zona y qué pedir).",
          "TODO: dónde ver los partidos de la Selección con la comunidad."
        ],
        en: [
          "Atlanta has a large Latino community, and with it restaurants, bakeries and stores where you can find arepas, pandebonos, Colombiana and more.",
          "TODO: list of places members recommend (name, area and what to order).",
          "TODO: where to watch Selección matches with the community."
        ]
      },
      links: []
    },
    {
      id: "trabajo-y-practicas",
      es: ["Trabajo y prácticas", "Dónde buscar co-ops e internships. Antes de trabajar, consulta siempre con OIE."],
      en: ["Jobs and internships", "Where to find co-ops and internships. Always check with OIE before you work."],
      more: {
        es: [
          "Con visa F-1, en general puedes trabajar en el campus hasta 20 horas a la semana durante el semestre. Para cualquier trabajo fuera del campus, incluidas prácticas y co-ops, necesitas autorización (como CPT u OPT) antes de empezar. OIE es quien la tramita: pregúntales antes de aceptar una oferta.",
          "El Center for Career Discovery and Development (C2D2) de Georgia Tech ayuda con hojas de vida, entrevistas y ferias de empleo, y tiene información sobre co-ops e internships.",
          "Si consigues trabajo en el campus, necesitarás un número de seguro social (SSN); OIE te explica cómo pedirlo.",
          "TODO: experiencias de miembros de COLTECH, empresas que contratan internacionales y contactos de la Vicepresidencia Externa."
        ],
        en: [
          "On an F-1 visa you can generally work on campus up to 20 hours a week during the semester. Any off-campus work, including internships and co-ops, needs authorization (such as CPT or OPT) before you start. OIE handles it, so ask them before accepting an offer.",
          "Georgia Tech's Center for Career Discovery and Development (C2D2) helps with résumés, interviews and career fairs, and has information on co-ops and internships.",
          "If you get an on-campus job you'll need a Social Security number (SSN); OIE explains how to apply.",
          "TODO: COLTECH members' experiences, companies that hire international students, and contacts from the External VP."
        ]
      },
      links: [
        { es: "Office of International Education", en: "Office of International Education", url: "https://oie.gatech.edu/" },
        { es: "Career Discovery and Development (C2D2)", en: "Career Discovery and Development (C2D2)", url: "https://career.gatech.edu/" }
      ]
    }
  ]
};
