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

  stats: [ // Numbers for the hero. Leave value "" to hide one (all hidden for now, until we know the roster).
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

  // Events you publish on GT Engage (public and approved) show up on the site by themselves,
  // with recent ones shown as photos. Only add an event here if it is NOT on Engage.
  // Example: { date: "2027-02-14", place: "Student Center", es: "Nombre en español", en: "Name in English" }
  events: [ // date as YYYY-MM-DD. Past events hide automatically.
  ],

  board: [ // year and photo are optional; from = hometown. Photos go in site/board/ (square, about 480x480).
    { name: "Daniel Gomez", role: { es: "Fundador y Presidente", en: "Founder & President" }, major: "Aerospace Engineering", year: { es: "3er año", en: "3rd year" }, from: "Barranquilla", photo: "board/daniel-gomez.webp" },
    { name: "Nolwenn Amortegui", role: { es: "Vicepresidenta Externa", en: "External Vice President" }, major: "Aerospace Engineering", year: { es: "3er año", en: "3rd year" }, from: "Bogotá" },
    { name: "Martin Alonso", role: { es: "Vicepresidente Interno", en: "Internal Vice President" }, major: "Industrial Engineering", year: { es: "3er año", en: "3rd year" }, from: "Bogotá" },
    { name: "Andres Saa", role: { es: "Tesorero", en: "Treasurer" }, major: "Industrial Engineering", year: { es: "2do año", en: "2nd year" }, from: "Cali" },
    { name: "Silvana Aristizabal", role: { es: "Secretaria", en: "Secretary" }, major: "Biomedical Engineering", year: { es: "3er año", en: "3rd year" }, from: "Cartagena" }
  ],

  // Guide for incoming Colombian students. Each card opens its own page: guide.html?t=<id>
  //   id:      short name used in the page link (lowercase, no spaces; don't change it once shared)
  //   checked: when the facts were last checked against their sources, "YYYY-MM". Update it when you re-check.
  //   es/en:   [title, short summary shown on the card and at the top of the page]
  //   more:    the page text, one string per paragraph. A string starting with "## " is a heading;
  //            strings starting with "- " are shown together as a bulleted list.
  //   places:  optional cards (restaurants, banks...): name, address, url, and es/en texts for area, hours, about.
  //            placesTitle (es/en) is the heading above them. They appear before the page's second "## " heading.
  //   links:   official sources and resources shown beside the text (https:// only).
  // Immigration and work rules change: always point people to OIE for the official answer.
  guide: [
    {
      id: "antes-de-llegar",
      checked: "2026-12",
      es: ["Antes de llegar", "Visa, documentos, salud y llegada: los pasos que pide Georgia Tech antes y justo después de viajar."],
      en: ["Before you arrive", "Visa, documents, health and arrival: the steps Georgia Tech asks for before and right after you travel."],
      more: {
        es: [
          "Tu punto de partida oficial es la Office of International Education (OIE) de Georgia Tech. Después de tu admisión, OIE te emite el I-20 inicial, el documento con el que pides la visa F-1. Esta página resume sus pasos; los detalles y las fechas exactas siempre están en las páginas oficiales de la derecha.",
          "## 1. La visa",
          "- Paga la tarifa SEVIS I-901 en fmjfee.com. OIE pide que esté pagada y procesada al menos tres días hábiles antes de tu cita en la Embajada.",
          "- Llena el formulario DS-160 y paga la tarifa de la visa.",
          "- Pide la cita en la Embajada de EE. UU. en Bogotá solo después de tener tu I-20 en la mano.",
          "- Lleva a la entrevista: I-20, pasaporte vigente al menos seis meses después del inicio de tu programa, recibo del I-901, confirmación del DS-160, carta de admisión, soportes financieros y prueba de inglés.",
          "- La Embajada pide a quienes solicitan visa F poner sus redes sociales en modo público para la revisión de seguridad.",
          "Algunas visas pasan a procesamiento administrativo, que según OIE puede tomar desde dos semanas hasta varios meses. Empieza apenas tengas el I-20.",
          "## 2. Antes de viajar",
          "- Activa tu cuenta de Georgia Tech en passport.gatech.edu, configura la verificación en dos pasos y tu correo de GT.",
          "- Inscríbete en la orientación: FASET si eres de pregrado, Graduate Institute Orientation si eres de posgrado.",
          "- Sube tu foto para la BuzzCard (el carné de GT).",
          "- Envía tus vacunas a Stamps Health Services. Si naciste fuera de EE. UU. o Canadá, también necesitas una prueba de sangre para tuberculosis (IGRA) hecha dentro de los seis meses antes de tu primer semestre. Si falta algo, te ponen un bloqueo que no te deja inscribir materias. Fechas límite para Fall 2027: 7 de junio (apellidos A–H), 21 de junio (I–P) y 6 de julio (Q–Z).",
          "- Seguro médico: todos los estudiantes internacionales quedan en el seguro estudiantil obligatorio (SHIP). Solo puedes excluirte con un plan que cumpla la ley estadounidense (ACA); los planes internacionales que no la cumplen no se aceptan.",
          "## 3. Al llegar",
          "- Con I-20 inicial puedes entrar a EE. UU. desde 30 días antes de la fecha de inicio que aparece en el I-20, no antes.",
          "- Llegas al aeropuerto Hartsfield-Jackson, a unos 20 km del campus. El tren MARTA sale del aeropuerto: toma la dirección norte y bájate en Midtown o North Avenue. OIE indica que un taxi a Midtown cuesta alrededor de 32 dólares.",
          "- Reserva alojamiento temporal con tiempo si no llegas directo a una residencia; OIE publica una lista de hoteles cerca del campus.",
          "- Haz el check-in de OIE en iStart: abre 30 días antes del semestre, se hace en línea y ahí subes tu I-94. Es obligatorio por ley federal; con él tu registro SEVIS pasa a activo.",
          "- Asiste al Welcome Series de OIE, en especial a la sesión sobre cómo mantener tu estatus F-1, e inscribe al menos 12 créditos en otoño y primavera.",
          "## Tus documentos colombianos",
          "Para renovar el pasaporte, la cédula u otros trámites, el Consulado General de Colombia en Atlanta queda en 1117 Perimeter Center West, edificio norte, oficina N401 (Atlanta, GA 30338). Las citas se piden solo en línea en su página. Los horarios de atención cambian, así que revísalos ahí antes de ir."
        ],
        en: [
          "Your official starting point is Georgia Tech's Office of International Education (OIE). After you're admitted, OIE issues your initial I-20, the document you use to apply for an F-1 visa. This page summarizes their steps; the details and exact dates are always on the official pages to the right.",
          "## 1. The visa",
          "- Pay the SEVIS I-901 fee at fmjfee.com. OIE asks that it be paid and processed at least three business days before your embassy appointment.",
          "- Fill out the DS-160 form and pay the visa fee.",
          "- Book your interview at the U.S. Embassy in Bogotá only after you have your I-20.",
          "- Bring to the interview: your I-20, a passport valid at least six months past your program start, the I-901 receipt, the DS-160 confirmation, your admission letter, financial documents and proof of English.",
          "- The Embassy asks F visa applicants to set their social media accounts to public for security vetting.",
          "Some visas go into administrative processing, which OIE says can take anywhere from two weeks to several months. Start as soon as you have your I-20.",
          "## 2. Before you travel",
          "- Activate your Georgia Tech account at passport.gatech.edu and set up two-factor authentication and your GT email.",
          "- Sign up for orientation: FASET for undergraduates, Graduate Institute Orientation for graduate students.",
          "- Upload your BuzzCard photo (your GT ID).",
          "- Send your immunization records to Stamps Health Services. If you were born outside the U.S. or Canada, you also need a tuberculosis blood test (IGRA) done within six months before your first term. Anything missing puts a hold on your registration. Fall 2027 deadlines: June 7 (last names A–H), June 21 (I–P) and July 6 (Q–Z).",
          "- Health insurance: all international students are enrolled in the mandatory Student Health Insurance Plan (SHIP). You can only waive it with a plan that meets U.S. law (ACA); international plans that don't are not accepted.",
          "## 3. When you arrive",
          "- With an initial I-20 you can enter the U.S. up to 30 days before the program start date on your I-20, not earlier.",
          "- You'll land at Hartsfield-Jackson airport, about 12 miles from campus. MARTA trains leave from the airport: ride north and get off at Midtown or North Avenue. OIE says a taxi to Midtown costs about $32.",
          "- Book temporary housing early if you're not moving straight into a residence hall; OIE publishes a list of hotels near campus.",
          "- Complete OIE check-in in iStart: it opens 30 days before the term, it's online, and it's where you upload your I-94. It's required by federal law and is what makes your SEVIS record active.",
          "- Attend OIE's Welcome Series, especially the session on keeping your F-1 status, and register for at least 12 credit hours in fall and spring.",
          "## Your Colombian documents",
          "For passport, cédula and other paperwork, the Consulate General of Colombia in Atlanta is at 1117 Perimeter Center West, North Building, Suite N401 (Atlanta, GA 30338). Appointments are booked online only on its website. Office hours change, so check there before you go."
        ]
      },
      links: [
        { es: "OIE: lista para nuevos estudiantes", en: "OIE: New international student checklist", url: "https://isss.oie.gatech.edu/content/new-international-student-checklist" },
        { es: "OIE: cómo pedir la visa F-1", en: "OIE: Applying for an F-1 visa", url: "https://isss.oie.gatech.edu/content/applying-f-1j-1-visa" },
        { es: "OIE: SEVIS y la tarifa I-901", en: "OIE: SEVIS and the I-901 fee", url: "https://isss.oie.gatech.edu/content/sevis-and-sevis-fee" },
        { es: "Embajada de EE. UU. en Colombia: visas", en: "U.S. Embassy in Colombia: Visas", url: "https://co.usembassy.gov/visas/" },
        { es: "Stamps: requisitos de vacunas", en: "Stamps: Immunization requirements", url: "https://health.gatech.edu/immunization-requirements/" },
        { es: "Stamps: seguro médico estudiantil", en: "Stamps: Student health insurance", url: "https://health.gatech.edu/student-health-insurance/" },
        { es: "OIE: llegada a Georgia Tech y Atlanta", en: "OIE: Arriving at Georgia Tech and Atlanta", url: "https://isss.oie.gatech.edu/content/arrival-georgia-tech-and-city-atlanta" },
        { es: "OIE: Welcome Series", en: "OIE: Welcome Series", url: "https://isss.oie.gatech.edu/welcome-series" },
        { es: "Consulado de Colombia en Atlanta", en: "Consulate of Colombia in Atlanta", url: "https://atlanta.consulado.gov.co/" }
      ]
    },
    {
      id: "vivienda",
      checked: "2026-12",
      es: ["Vivienda", "Residencias del campus o apartamento afuera: cómo funciona la solicitud, qué incluye y dónde buscar."],
      en: ["Housing", "On-campus residence halls or an apartment off campus: how applying works, what's included and where to look."],
      more: {
        es: [
          "## Vivir en el campus",
          "Vivir en el campus no es obligatorio, pero Georgia Tech lo recomienda mucho para el primer año y la gran mayoría de estudiantes nuevos lo hace. Si vives en una residencia en tu primer año, tienes que comprar un plan de comidas. La vivienda no está garantizada para nadie, así que aplica a tiempo.",
          "- Para aplicar tienes que estar admitido y haber pagado el depósito de admisión; con eso se abre tu acceso a My Housing.",
          "- La primera solicitud cuesta 80 dólares, una sola vez y no reembolsables.",
          "- Escoger cuarto no va por orden de llegada: si aplicas antes de la fecha límite, recibes un turno al azar para escoger. Para el año 2027–28, la solicitud de primer año abre el 20 de enero de 2027.",
          "- Si eres de transferencia o de posgrado, entras a un sorteo si aplicas antes de su fecha límite; si aplicas tarde, quedas al final de la lista de espera. La vivienda de posgrado está limitada a un año académico y un verano, y hay pocos apartamentos individuales.",
          "- El contrato cubre otoño y primavera juntos. No hay contrato solo de otoño sin aprobación previa de OIE, y cancelar tiene penalidades: lee la tabla de cancelación antes de firmar.",
          "- Los cuartos vienen amoblados, con servicios, WiFi y lavandería gratis. Las camas son twin XL, así que compra sábanas de ese tamaño. Los paquetes no se entregan en las residencias; la página de Housing explica dónde recogerlos.",
          "## Vivir fuera del campus",
          "Georgia Tech tiene un portal de vivienda fuera del campus con apartamentos, roommates y subarriendos. Ojo: los anuncios los ponen los arrendadores y la universidad no los verifica ni los respalda.",
          "Zonas que OIE describe para estudiantes:",
          "- Midtown: al lado del campus, se puede caminar o usar el Stinger.",
          "- Home Park: a pie o en bici; casas más viejas que muchas veces se arriendan por cuarto, más barato.",
          "- Atlantic Station: a una milla, más caro.",
          "- Westside: zona en crecimiento; puede que necesites carro o bus.",
          "Antes de firmar, pregunta si el arriendo incluye servicios e internet, cuánto dura el contrato y qué piden a estudiantes internacionales sin historial de crédito en EE. UU. Visita el lugar, o pídele a alguien de COLTECH que lo haga, antes de enviar dinero."
        ],
        en: [
          "## Living on campus",
          "Living on campus isn't required, but Georgia Tech strongly encourages it in your first year and most new students do. If you live in a residence hall your first year, you must buy a meal plan. Housing isn't guaranteed for anyone, so apply on time.",
          "- To apply you must be admitted and have paid the admission deposit; that opens your access to My Housing.",
          "- Your first application costs $80, once, non-refundable.",
          "- Room selection isn't first-come, first-served: if you apply by the deadline, you get a random time slot to choose. For 2027–28, the first-year application opens January 20, 2027.",
          "- Transfer and graduate students enter a lottery if they apply by its deadline; late applicants go to the end of the waitlist. Graduate housing is limited to one academic year and one summer, and there are few single apartments.",
          "- The contract covers fall and spring together. There's no fall-only contract without prior OIE approval, and cancelling has penalties: read the cancellation schedule before you sign.",
          "- Rooms come furnished, with utilities, WiFi and free laundry. Beds are twin XL, so buy sheets in that size. Packages aren't delivered to residence halls; the Housing site explains where to pick them up.",
          "## Living off campus",
          "Georgia Tech has an off-campus housing site with apartments, roommates and subleases. Note: listings are posted by landlords, and the university doesn't verify or endorse them.",
          "Areas OIE describes for students:",
          "- Midtown: right next to campus, walk or take the Stinger.",
          "- Home Park: walk or bike; older houses often rented by the room, cheaper.",
          "- Atlantic Station: about a mile away, pricier.",
          "- Westside: growing area; you may need a car or the bus.",
          "Before signing, ask whether rent includes utilities and internet, how long the lease is, and what they require from international students without U.S. credit history. See the place, or ask someone from COLTECH to, before you send any money."
        ]
      },
      links: [
        { es: "GT Housing: residentes por primera vez", en: "GT Housing: First-time residents", url: "https://housing.gatech.edu/first-time-residents" },
        { es: "GT Housing: cómo aplicar", en: "GT Housing: Applying", url: "https://housing.gatech.edu/first-time-residents/applying" },
        { es: "GT Housing: preguntas frecuentes", en: "GT Housing: FAQ", url: "https://housing.gatech.edu/first-time-residents/faq" },
        { es: "GT Housing: nuevo en Georgia Tech", en: "GT Housing: New to Georgia Tech", url: "https://housing.gatech.edu/new-to-georgia-tech" },
        { es: "OIE: vivienda en el campus y alrededores", en: "OIE: Housing on campus and around GT", url: "https://isss.oie.gatech.edu/content/housing-campus-and-around-gt" },
        { es: "Portal de vivienda fuera del campus", en: "Off-campus housing site", url: "https://offcampus.housing.gatech.edu/listing" }
      ]
    },
    {
      id: "banco-y-celular",
      checked: "2026-12",
      es: ["Banco y celular", "Bancos cerca del campus que abren cuenta a estudiantes internacionales, y planes de celular sin historial de crédito."],
      en: ["Bank and phone", "Banks near campus that open accounts for international students, and phone plans that don't need credit history."],
      more: {
        es: [
          "## Abrir una cuenta de banco",
          "Según OIE, puedes abrir una cuenta sin número de seguro social (SSN). Te lo pueden pedir, pero no es obligatorio. Lleva:",
          "- Tu BuzzCard (carné de Georgia Tech)",
          "- Tu I-20",
          "- Tu pasaporte y tu I-94",
          "Como no tienes historial de crédito en EE. UU., algunos servicios pueden pedirte un depósito más alto. Compara las cuentas para estudiantes, que suelen tener menos cobros, y pregunta cuánto cobran por recibir transferencias desde Colombia.",
          "Abajo están los bancos más cercanos. Truist dice por escrito que los estudiantes internacionales no necesitan SSN si traen los documentos correctos. En los demás, pregunta en la sucursal qué documentos piden antes de ir.",
          "## Celular",
          "Los planes prepago no hacen revisión de crédito ni piden SSN, y suelen ser los más fáciles al llegar. Si tu celular colombiano está desbloqueado, puedes usarlo con una SIM o eSIM de aquí. Muchos colombianos llaman a la familia por WhatsApp con WiFi, así que no siempre necesitas minutos internacionales.",
          "- T-Mobile tiene un programa para estudiantes internacionales: vas a una tienda con tu pasaporte y tu visa de estudiante.",
          "- Visible no pide contrato. Su plan básico cuesta 25 dólares al mes; el plan Visible+ Pro incluye 500 minutos al mes para llamar a Colombia.",
          "- US Mobile no pide contrato ni revisión de crédito, e incluye llamadas a Colombia según el plan.",
          "- AT&T Prepaid no pide contrato ni revisión de crédito.",
          "- Mint Mobile cobra las llamadas a Colombia por minuto, con saldo que recargas aparte.",
          "Los precios y las promociones cambian casi cada mes: compara en la página de cada compañía antes de escoger."
        ],
        en: [
          "## Opening a bank account",
          "According to OIE, you can open an account without a Social Security number (SSN). You may be asked for one, but it isn't required. Bring:",
          "- Your BuzzCard (Georgia Tech ID)",
          "- Your I-20",
          "- Your passport and I-94",
          "Since you have no U.S. credit history, some services may ask for a higher deposit. Compare student accounts, which usually have fewer fees, and ask how much they charge to receive transfers from Colombia.",
          "The closest banks are below. Truist states in writing that international students don't need an SSN if they bring the right documents. For the others, ask the branch which documents they need before you go.",
          "## Phone",
          "Prepaid plans don't run a credit check or ask for an SSN, and they're usually the easiest when you arrive. If your Colombian phone is unlocked, you can use it with a U.S. SIM or eSIM. Many Colombians call family on WhatsApp over WiFi, so you may not need international minutes at all.",
          "- T-Mobile has an international student program: go to a store with your passport and student visa.",
          "- Visible has no contract. Its basic plan is $25 a month; the Visible+ Pro plan includes 500 minutes a month of calls to Colombia.",
          "- US Mobile has no contract or credit check, and includes calls to Colombia depending on the plan.",
          "- AT&T Prepaid has no contract and no credit check.",
          "- Mint Mobile charges calls to Colombia by the minute, from a balance you top up separately.",
          "Prices and promotions change almost monthly: compare on each carrier's own site before you choose."
        ]
      },
      placesTitle: { es: "Bancos cerca del campus", en: "Banks near campus" },
      places: [
        { name: "Truist (Midtown)", address: "855 Peachtree St NE, Ste 1A, Atlanta, GA 30308", url: "https://www.truist.com/branch/ga/atlanta/30308/855-peachtree-st-ne-ste-1a",
          area: { es: "Midtown, cerca de Tech Square", en: "Midtown, near Tech Square" },
          hours: { es: "Revisa el horario en la página de la sucursal", en: "Check hours on the branch page" },
          about: { es: "Abre cuentas a estudiantes internacionales sin SSN, solo en sucursal. La cuenta Truist One no cobra cuota mensual a estudiantes (depósito inicial de 50 dólares).", en: "Opens accounts for international students without an SSN, in branch only. Truist One Checking has no monthly fee for students ($50 opening deposit)." } },
        { name: "Bank of America (Midtown)", address: "1088 Peachtree St NE, Atlanta, GA 30309", url: "https://locators.bankofamerica.com/ga/atlanta/financial-centers-atlanta-16584.html",
          area: { es: "Midtown, cerca de la estación MARTA Midtown", en: "Midtown, near Midtown MARTA station" },
          hours: { es: "Lun–jue 9 a.m.–4 p.m.; revisa el viernes en la página", en: "Mon–Thu 9 a.m.–4 p.m.; check Friday on the branch page" },
          about: { es: "La cuenta Advantage SafeBalance no cobra cuota mensual si tienes menos de 25 años. Tiene cajero en el John Lewis Student Center del campus.", en: "Advantage SafeBalance has no monthly fee if you're under 25. There's an ATM in the John Lewis Student Center on campus." } }
      ],
      links: [
        { es: "OIE: abrir una cuenta en EE. UU.", en: "OIE: Opening a U.S. bank account", url: "https://isss.oie.gatech.edu/content/opening-us-bank-account" },
        { es: "Truist: cuentas para estudiantes", en: "Truist: Student checking", url: "https://www.truist.com/checking/student-checking" },
        { es: "Bank of America: Advantage Banking", en: "Bank of America: Advantage Banking", url: "https://www.bankofamerica.com/deposits/checking/advantage-banking/" },
        { es: "T-Mobile: estudiantes internacionales", en: "T-Mobile: International students", url: "https://www.t-mobile.com/cell-phone-plans/international-student-plans" },
        { es: "Visible: planes", en: "Visible: Plans", url: "https://www.visible.com/plans" },
        { es: "US Mobile: llamadas internacionales", en: "US Mobile: International calling", url: "https://www.usmobile.com/international-calling" },
        { es: "AT&T Prepaid", en: "AT&T Prepaid", url: "https://www.att.com/prepaid/" },
        { es: "Mint Mobile: llamadas internacionales", en: "Mint Mobile: International calls", url: "https://www.mintmobile.com/help/how-to-make-international-calls-with-mint-mobile/" }
      ]
    },
    {
      id: "transporte",
      checked: "2026-12",
      es: ["Moverse en Atlanta", "Stinger, MARTA y el pase de estudiante; qué sitios son difíciles sin carro y cómo sacar la licencia de Georgia."],
      en: ["Getting around Atlanta", "Stinger, MARTA and the student pass; which places are hard without a car, and how to get a Georgia license."],
      more: {
        es: [
          "## Dentro del campus: el Stinger",
          "Los buses Stinger de Georgia Tech son gratis y no piden carné. Hay varias rutas; la Gold conecta el campus con Tech Square y la estación MARTA Midtown, y en otoño y primavera corre de lunes a viernes de 5:15 a.m. a medianoche. Mira dónde viene el bus en la app TransLoc. El Stinger no opera en los festivos del Instituto y tiene horario reducido en vacaciones.",
          "## Por la ciudad: MARTA",
          "- El campus tiene dos estaciones de tren cerca: Midtown y North Avenue, en las líneas Red y Gold.",
          "- Un viaje cuesta 2,50 dólares con hasta cuatro transbordos gratis en tres horas. Pagas con la tarjeta Breeze, con la app Breeze Mobile o acercando tu tarjeta bancaria sin contacto.",
          "- Los trenes corren entre semana de 4:45 a.m. a 1 a.m. y los fines de semana de 6 a.m. a 1 a.m. Pasan cada 10–12 minutos en el día entre semana y cada 20 minutos en la noche y los fines de semana.",
          "- El aeropuerto es la última estación hacia el sur. Hacia el norte, la línea Gold termina en Doraville, cerca de varios restaurantes colombianos de Buford Highway.",
          "Georgia Tech vende a estudiantes un pase mensual de MARTA con descuento, 50 dólares al mes. Se compra en el Customer Service Center de Parking and Transportation (770 Spring St, lunes a viernes de 8 a.m. a 4 p.m.) desde los últimos cinco días hábiles del mes anterior hasta el segundo viernes del mes. Solo funciona en la tarjeta Breeze que entrega Georgia Tech, no en el celular.",
          "## Siendo honestos: Atlanta es una ciudad de carro",
          "MARTA sirve bien para el aeropuerto, el centro, Midtown, Buckhead y Doraville, pero no llega a gran parte del área metropolitana. Muchos sitios de la comunidad colombiana (Lilburn, Smyrna, Marietta, Kennesaw), el mercado grande de la semana y los paseos fuera de la ciudad son difíciles o muy lentos en bus. Para eso, la mayoría de estudiantes combina Uber o Lyft, carpools con amigos o un carro alquilado por un día. Pregunta en COLTECH: muchas veces alguien va en carro al mismo plan.",
          "## Licencia de conducción de Georgia",
          "Con tu licencia colombiana vigente puedes manejar en Georgia como visitante. Georgia DDS dice que una persona extranjera que se vuelve residente de Georgia (por ejemplo, al aceptar un trabajo o al llevar 30 días o más en el estado) debe sacar la licencia de Georgia en 30 días. Pregúntale a OIE o a DDS cómo aplica eso a tu caso.",
          "- Georgia reconoce sin examen las licencias de algunos países con acuerdo de reciprocidad. DDS solo nombra a Corea del Sur y Taiwán, y Colombia no aparece; cuenta con presentar el examen teórico, el de manejo y el de la vista.",
          "- Documentos para F-1: pasaporte vigente con la visa e I-20 originales, número de seguro social (o la carta de negación DDS-351) y dos pruebas de dirección en Georgia. Todo debe estar en inglés.",
          "- Antes de ir, llena el formulario de licencia en línea (vale 60 días). En la oficina de DDS te hacen el examen de la vista y el teórico.",
          "- El examen teórico no necesita cita, está disponible en español y tiene dos partes (normas y señales); necesitas 15 de 20 en cada una. DDS tiene un examen de práctica gratis en su página.",
          "- El examen de manejo se agenda en línea, es solo en inglés y tienes que llevar un carro asegurado y registrado.",
          "- DDS verifica tus documentos migratorios en el sistema federal SAVE. Casi siempre es inmediato, pero a veces tarda varios días. La licencia vence en la misma fecha que tu documento migratorio."
        ],
        en: [
          "## On campus: the Stinger",
          "Georgia Tech's Stinger buses are free and don't require an ID. There are several routes; the Gold route links campus with Tech Square and Midtown MARTA station, and in fall and spring it runs Monday to Friday from 5:15 a.m. to midnight. Track buses in the TransLoc app. The Stinger doesn't run on Institute holidays and has reduced service during breaks.",
          "## Around the city: MARTA",
          "- Campus has two train stations nearby: Midtown and North Avenue, on the Red and Gold lines.",
          "- A trip costs $2.50 with up to four free transfers within three hours. Pay with a Breeze card, the Breeze Mobile app, or by tapping a contactless bank card.",
          "- Trains run weekdays from 4:45 a.m. to 1 a.m. and weekends from 6 a.m. to 1 a.m. They come every 10–12 minutes during the weekday and every 20 minutes at night and on weekends.",
          "- The airport is the last stop heading south. Heading north, the Gold line ends at Doraville, near several Colombian restaurants on Buford Highway.",
          "Georgia Tech sells students a discounted monthly MARTA pass for $50 a month. Buy it at the Parking and Transportation Customer Service Center (770 Spring St, Monday to Friday 8 a.m.–4 p.m.) from the last five business days of the previous month through the second Friday of the month. It only works on the Breeze card Georgia Tech issues, not on your phone.",
          "## To be honest: Atlanta is a car city",
          "MARTA works well for the airport, downtown, Midtown, Buckhead and Doraville, but it doesn't reach much of the metro area. Many Colombian community spots (Lilburn, Smyrna, Marietta, Kennesaw), the big weekly grocery run and trips out of town are hard or very slow by bus. For those, most students mix Uber or Lyft, carpools with friends, or a rental car for the day. Ask around in COLTECH: someone is often driving to the same plan.",
          "## Getting a Georgia driver's license",
          "With a valid Colombian license you can drive in Georgia as a visitor. Georgia DDS says a non-citizen who becomes a Georgia resident (for example by accepting a job or being in the state 30 days or more) must get a Georgia license within 30 days. Ask OIE or DDS how that applies to you.",
          "- Georgia accepts licenses from some countries with a reciprocity agreement without testing. DDS only names South Korea and Taiwan, and Colombia isn't listed; plan on taking the knowledge, road and vision tests.",
          "- Documents for F-1 students: original unexpired passport with your visa and your I-20, your Social Security number (or the DDS-351 denial letter) and two proofs of a Georgia address. Everything must be in English.",
          "- Before you go, fill out the license form online (it's valid for 60 days). At the DDS office you take the vision and knowledge tests.",
          "- The knowledge test needs no appointment, is available in Spanish and has two parts (rules and signs); you need 15 out of 20 on each. DDS has a free practice test on its site.",
          "- The road test is booked online, is in English only, and you must bring an insured, registered car.",
          "- DDS checks your immigration documents in the federal SAVE system. It's usually instant but sometimes takes several days. Your license expires on the same date as your immigration document."
        ]
      },
      links: [
        { es: "Parking and Transportation: Stinger", en: "Parking and Transportation: Stinger", url: "https://pts.gatech.edu/stinger-bus-routes" },
        { es: "Parking and Transportation: MARTA y transporte público", en: "Parking and Transportation: Public transit", url: "https://www.pts.gatech.edu/?p=9" },
        { es: "MARTA: tarifas", en: "MARTA: Fares", url: "https://itsmarta.com/fare-programs.aspx" },
        { es: "MARTA: estaciones y horarios de tren", en: "MARTA: Train stations and schedules", url: "https://www.itsmarta.com/train-stations-and-schedules.aspx" },
        { es: "OIE: llegada y transporte en Atlanta", en: "OIE: Arrival and getting around Atlanta", url: "https://isss.oie.gatech.edu/content/arrival-georgia-tech-and-city-atlanta" },
        { es: "DDS: conductores de otros países", en: "DDS: Drivers from other nations", url: "https://dds.georgia.gov/georgia-licenseid/new-licenseid/drivers-other-nations" },
        { es: "DDS: licencia Clase C", en: "DDS: Class C license", url: "https://dds.georgia.gov/georgia-licenses-ids-and-permits/new-license-id-or-permit/how-do-i-class-c-license" },
        { es: "DDS: exámenes", en: "DDS: Tests and exams", url: "https://dds.georgia.gov/testing-and-training/test-and-exams-information" },
        { es: "DDS: verificación SAVE", en: "DDS: SAVE verification", url: "https://dds.georgia.gov/save" }
      ]
    },
    {
      id: "sabor-a-colombia",
      checked: "2026-12",
      es: ["Sabor a Colombia", "Restaurantes, café y planes para comer como en casa y encontrarte con otros colombianos en Atlanta."],
      en: ["A taste of Colombia", "Restaurants, coffee and plans to eat like at home and meet other Colombians in Atlanta."],
      more: {
        es: [
          "La mayoría de la comida colombiana de Atlanta está sobre el corredor de Buford Highway (Doraville) y en los suburbios. Casa Vieja queda cerca de la estación MARTA de Doraville, al final de la línea Gold. Para los demás sitios lo más fácil es ir en carro o en carpool, y es un buen plan en grupo.",
          "Revisamos cada lugar y su horario en su propia página o en Google Maps en diciembre de 2026. Los horarios cambian en festivos, así que confírmalos antes de ir.",
          "## Para celebrar en comunidad",
          "Cada julio, alrededor del 20 de julio, hay celebraciones de la independencia de Colombia en el área. Una de las más grandes es el festival de Intercultural Fest en Cartersville, a una hora al norte de Atlanta; en 2026 cumplió diez años y la entrada fue gratis.",
          "Sigue a COLTECH en Instagram para enterarte de los planes, las salidas en grupo y los partidos de la Selección."
        ],
        en: [
          "Most of Atlanta's Colombian food is along the Buford Highway corridor (Doraville) and in the suburbs. Casa Vieja is near Doraville MARTA station, at the end of the Gold line. For the other places, driving or a carpool is easiest, and it makes a good group outing.",
          "We checked each place and its hours on its own website or Google Maps in December 2026. Hours change on holidays, so confirm before you go.",
          "## Celebrating together",
          "Every July, around the 20th, there are Colombian Independence Day celebrations in the area. One of the biggest is Intercultural Fest's festival in Cartersville, about an hour north of Atlanta; in 2026 it turned ten and entry was free.",
          "Follow COLTECH on Instagram for outings, group plans and Selección matches."
        ]
      },
      placesTitle: { es: "Dónde comer", en: "Where to eat" },
      places: [
        { name: "Papin's Bites", address: "1235 Chattahoochee Ave NW, Atlanta, GA 30318", url: "https://papinsbites.com/",
          area: { es: "Westside: la más cercana al campus", en: "Westside: the closest to campus" },
          hours: { es: "Dom–jue 11 a.m.–9 p.m., vie–sáb 11 a.m.–10 p.m.", en: "Sun–Thu 11 a.m.–9 p.m., Fri–Sat 11 a.m.–10 p.m." },
          about: { es: "Comida callejera colombiana: arepas rellenas, empanadas y picada para compartir.", en: "Colombian street food: stuffed arepas, empanadas and picada to share." } },
        { name: "Casa Vieja", address: "3652 Shallowford Rd, Doraville, GA 30340", url: "",
          area: { es: "Doraville, cerca de la estación MARTA (línea Gold)", en: "Doraville, near the MARTA station (Gold line)" },
          hours: { es: "Lun–jue 11 a.m.–6 p.m., vie–dom 11 a.m.–7 p.m.", en: "Mon–Thu 11 a.m.–6 p.m., Fri–Sun 11 a.m.–7 p.m." },
          about: { es: "Comida casera: bandeja paisa y ajiaco. Es pequeño y se llena.", en: "Home-style cooking: bandeja paisa and ajiaco. It's small and fills up." } },
        { name: "La Abuela Made in Casa", address: "5600 Buford Hwy NE, Unit E, Doraville, GA 30340", url: "https://laabuela.co/locations/doraville",
          area: { es: "Buford Highway; antes se llamaba Las Delicias de la Abuela. Tiene más sedes, incluida Plaza Fiesta.", en: "Buford Highway; formerly Las Delicias de la Abuela. More locations, including Plaza Fiesta." },
          hours: { es: "Todos los días desde las 8:30 a.m.; dom–jue hasta las 9 p.m.", en: "Daily from 8:30 a.m.; Sun–Thu until 9 p.m." },
          about: { es: "Bandeja paisa, sancocho y arepas paisas.", en: "Bandeja paisa, sancocho and arepas paisas." } },
        { name: "La Casona Colombian Restaurant", address: "3820 Stewart Rd, Doraville, GA 30340", url: "",
          area: { es: "Doraville", en: "Doraville" },
          hours: { es: "Lun–mié 9:30 a.m.–6 p.m., sáb–dom 9:30 a.m.–8 p.m. Confirma jueves y viernes.", en: "Mon–Wed 9:30 a.m.–6 p.m., Sat–Sun 9:30 a.m.–8 p.m. Check Thursday and Friday." },
          about: { es: "Restaurante colombiano tradicional, abre temprano.", en: "Traditional Colombian restaurant that opens early." } },
        { name: "La Candelaria, Colombian Kitchen & Boliranodromo", address: "5364 Lawrenceville Hwy, Lilburn, GA 30047", url: "https://lacandelariaga.com/",
          area: { es: "Lilburn: necesitas carro", en: "Lilburn: you'll need a car" },
          hours: { es: "Todos los días hasta las 9 p.m.; viernes y sábado hasta las 11 p.m.", en: "Daily until 9 p.m.; Friday and Saturday until 11 p.m." },
          about: { es: "Comida colombiana y boliranas: el mejor plan de grupo para sentirse en Colombia.", en: "Colombian food and boliranas (a classic Colombian bar game): the best group outing to feel at home." } },
        { name: "Bolivar Coffee", address: "4480 S Cobb Dr SE, Smyrna, GA 30080", url: "https://bolivarcoffee.com/marietta",
          area: { es: "Smyrna: necesitas carro", en: "Smyrna: you'll need a car" },
          hours: { es: "Lun–vie 7 a.m.–6 p.m., sáb–dom 8 a.m.–5 p.m.", en: "Mon–Fri 7 a.m.–6 p.m., Sat–Sun 8 a.m.–5 p.m." },
          about: { es: "Café de fincas del suroeste de Antioquia, sánduches y postres.", en: "Coffee from farms in southwest Antioquia, sandwiches and desserts." } }
      ],
      links: [
        { es: "Intercultural Fest: festival de la independencia de Colombia", en: "Intercultural Fest: Colombian Independence festival", url: "https://cartersvillemuseumcity.com/events/10th-anniversary-colombian-independence-day/" },
        { es: "COLTECH en Instagram", en: "COLTECH on Instagram", url: "https://www.instagram.com/coltech.gt/" }
      ]
    },
    {
      id: "trabajo-y-practicas",
      checked: "2026-12",
      es: ["Trabajo y prácticas", "Cuánto puedes trabajar en el campus, qué son CPT y OPT, y dónde buscar co-ops e internships."],
      en: ["Jobs and internships", "How much you can work on campus, what CPT and OPT are, and where to find co-ops and internships."],
      more: {
        es: [
          "Con visa F-1, trabajar sin la autorización correcta puede hacerte perder el estatus. Esta página resume las reglas de OIE, pero son ellos quienes aprueban cada caso: escríbeles antes de aceptar cualquier oferta.",
          "## Trabajo en el campus",
          "- Durante otoño y primavera puedes trabajar máximo 20 horas a la semana en el campus. Trabajar más de 20 en el semestre es una violación de estatus.",
          "- En las vacaciones oficiales y en el verano puedes trabajar tiempo completo, salvo que tengas que estar inscrito ese verano (por ejemplo, como GRA o GTA): entonces el máximo sigue siendo 20 horas.",
          "- Puedes empezar después de llegar y completar el check-in de OIE. No puedes seguir trabajando en el campus después de la fecha de fin de tu I-20, a menos que hayas pedido autorización para trabajar fuera.",
          "- Para cobrar necesitas número de seguro social (SSN). Con F-1 solo lo puedes pedir cuando tienes un trabajo. Necesitas haber estado 10 días en EE. UU., tener el registro SEVIS activo y llevar la carta del departamento que te contrata y la carta de empleo de OIE, que pides en iStart. Recursos Humanos de GT te da 90 días desde que empiezas para entregar el SSN.",
          "## Trabajo fuera del campus",
          "Cualquier trabajo fuera del campus, pagado o no, necesita autorización antes de empezar. Hay tres tipos: CPT, OPT y la extensión STEM OPT.",
          "## CPT: prácticas durante la carrera",
          "- Puedes pedirla después de estudiar tiempo completo (12 créditos) en el campus principal durante un otoño y una primavera, si estás en buen estado académico.",
          "- Necesitas una oferta de trabajo para empezar el trámite. Primero registras la práctica en CareerBuzz con el Career Center; cuando lo aprueban, haces la solicitud de CPT en iStart.",
          "- OIE te da un nuevo I-20 con las fechas autorizadas. Solo puedes trabajar dentro de esas fechas. Tiene un costo de 35 dólares y se pide de nuevo cada semestre.",
          "- Si acumulas un año (364 días) o más de CPT de tiempo completo, pierdes el derecho a OPT en ese nivel de estudios.",
          "- Atención: en agosto de 2026 el gobierno federal emitió mensajes que cambian la CPT, y hay un proceso judicial abierto. Revisa la página de CPT de OIE antes de planear una práctica.",
          "## OPT: trabajar después de graduarte",
          "- Hasta 12 meses por cada nivel de estudios, en un trabajo de al menos 20 horas a la semana relacionado con tu carrera. No necesitas oferta de trabajo para pedirla.",
          "- Se pide desde 90 días antes del fin de tu último semestre hasta 60 días después. Primero pides la recomendación de OIE en iStart y luego tienes 30 días para enviar la solicitud a USCIS, estando en EE. UU.",
          "- No puedes empezar a trabajar hasta tener la tarjeta EAD en la mano y llegar a la fecha de inicio que dice.",
          "- Puedes estar máximo 90 días sin trabajo durante la OPT.",
          "## STEM OPT: 24 meses más",
          "- Si tu título es STEM, puedes extender la OPT 24 meses con un empleador inscrito en E-Verify, en un trabajo pagado de al menos 20 horas a la semana y con un plan de entrenamiento (formulario I-983).",
          "- En total puedes estar máximo 150 días sin trabajo durante los 36 meses de OPT.",
          "## Dónde buscar",
          "El Career Center de Georgia Tech publica ofertas de trabajo y prácticas en CareerBuzz, da asesorías, organiza las ferias de empleo y maneja el programa de co-ops (tres semestres de trabajo de tiempo completo alternados con clases) e internships (un semestre)."
        ],
        en: [
          "On an F-1 visa, working without the right authorization can cost you your status. This page summarizes OIE's rules, but OIE approves each case: email them before you accept any offer.",
          "## On-campus jobs",
          "- During fall and spring you can work at most 20 hours a week on campus. Working more than 20 during the term is a status violation.",
          "- During official breaks and summer vacation you can work full-time, unless you must be registered that summer (for example as a GRA or GTA): then the limit stays at 20 hours.",
          "- You can start after you arrive and complete OIE check-in. You can't keep working on campus after your I-20 end date unless you've applied for off-campus authorization.",
          "- To get paid you need a Social Security number (SSN). On F-1 you can only apply once you have a job. You must have been in the U.S. 10 days with an active SEVIS record, and bring a letter from the hiring department and OIE's employment letter, which you request in iStart. GT Human Resources gives you 90 days from your start date to provide the SSN.",
          "## Off-campus work",
          "Any off-campus work, paid or unpaid, needs authorization before you start. There are three kinds: CPT, OPT and the STEM OPT extension.",
          "## CPT: internships during your degree",
          "- You can apply after studying full-time (12 credit hours) on the main campus for one fall and one spring, if you're in good academic standing.",
          "- You need a job offer to start. First you register the experience in CareerBuzz with the Career Center; once it's approved, you submit the CPT request in iStart.",
          "- OIE issues a new I-20 with the authorized dates. You can only work within those dates. It costs $35 and you apply again each semester.",
          "- If you build up a year (364 days) or more of full-time CPT, you lose eligibility for OPT at that degree level.",
          "- Note: in August 2026 the federal government issued messages changing CPT, and there is ongoing litigation. Check OIE's CPT page before you plan an internship.",
          "## OPT: working after you graduate",
          "- Up to 12 months per degree level, in a job of at least 20 hours a week related to your field. You don't need a job offer to apply.",
          "- You apply from 90 days before the end of your last term to 60 days after. First you request OIE's recommendation in iStart, then you have 30 days to file with USCIS, while in the U.S.",
          "- You can't start working until you have your EAD card and its start date has arrived.",
          "- You can be unemployed for at most 90 days during OPT.",
          "## STEM OPT: 24 more months",
          "- If your degree is STEM, you can extend OPT by 24 months with an E-Verify employer, in a paid job of at least 20 hours a week, with a training plan (Form I-983).",
          "- In total you can be unemployed for at most 150 days during the 36 months of OPT.",
          "## Where to look",
          "Georgia Tech's Career Center posts jobs and internships on CareerBuzz, offers advising, runs the career fairs, and manages the co-op program (three semesters of full-time work alternating with classes) and internships (one semester)."
        ]
      },
      links: [
        { es: "OIE: trabajo con visa F-1", en: "OIE: F-1 employment overview", url: "https://isss.oie.gatech.edu/isss/f-1-employment-overview" },
        { es: "OIE: CPT", en: "OIE: Curricular Practical Training (CPT)", url: "https://isss.oie.gatech.edu/content/curricular-practical-training-cpt-georgia-tech" },
        { es: "OIE: OPT", en: "OIE: Optional Practical Training (OPT)", url: "https://isss.oie.gatech.edu/content/optional-practical-training" },
        { es: "OIE: extensión STEM OPT", en: "OIE: STEM OPT extension", url: "https://isss.oie.gatech.edu/content/stem-opt-extension" },
        { es: "OIE: número de seguro social", en: "OIE: Social Security numbers", url: "https://isss.oie.gatech.edu/content/social-security-numbers" },
        { es: "OIE: cómo mantener tu estatus F-1", en: "OIE: Maintaining F-1 status", url: "https://isss.oie.gatech.edu/content/maintenance-status-and-f-1-student-visa-regulations-overview" },
        { es: "Career Center de Georgia Tech", en: "Georgia Tech Career Center", url: "https://career.gatech.edu/" },
        { es: "Career Center: co-ops e internships", en: "Career Center: Co-ops & internships", url: "https://career.gatech.edu/coops-internships/" }
      ]
    }
  ]
};
