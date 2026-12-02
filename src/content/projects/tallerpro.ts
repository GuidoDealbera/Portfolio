import type { Project } from "./types";

/**
 * Fuente: INVENTARIO_PORTFOLIO.md (ficha 3.5), lo que Guido confirmó el 2026-10-21 y el repo
 * `GuidoDealbera/mecanica-dealbera` leído el 2026-12-02 (README, PRODUCT.md, CHANGELOG,
 * docs/licencias.md y la página de descarga).
 *
 * Nació como un pedido freelance para el taller de un familiar, a costo cero. El 2026-12-02 Guido
 * avisó que el proyecto ahora se llama TallerPro (así, como en el logo y en el programa) y que es un
 * producto propio: el contexto pasa a "personal". Todavía ningún taller lo usa, y la primera versión
 * con el nombre nuevo, que suma las licencias, no salió: sigue "en desarrollo".
 *
 * El repo pasó a privado, así que el caso ya no enlaza el código: enlaza la página de descarga. El
 * slug viejo estuvo publicado y redirige al nuevo desde next.config.ts.
 */
export const tallerpro: Project = {
  slug: "tallerpro",
  updatedAt: "2026-12-02",
  year: 2026,
  context: "personal",
  status: "inProgress",
  stack: ["Electron", "React", "TypeScript", "SQLite", "TypeORM"],
  links: { live: "https://tallerpro-ar.pages.dev/" },
  // Capturas del programa de develop (2026-12-02) con un taller de demo llamado "TallerPro", en tema
  // claro: clientes, patentes, teléfonos y fechas son inventados (los correos son @example.com). Guido
  // no quiere el "Taller El Pistón" de la página de descarga en las capturas del programa; en la de la
  // página misma, que va al final y no en la portada, puede aparecer porque es la página tal cual está.
  shots: [
    {
      src: "/projects/tallerpro/inicio.webp",
      width: 1920,
      height: 1200,
      alt: {
        es: "Inicio de TallerPro, con el logo en la barra: los vehículos que necesitan service, vencidos o por vencer, con su botón para avisar por WhatsApp, y los números del mes: vehículos, clientes activos, trabajos en progreso, ingresos, concretados y lo que falta cobrar.",
        en: "TallerPro's home screen, with the logo in the top bar: vehicles due for service, overdue or coming up, each with a button to message the owner on WhatsApp, and the month's figures: vehicles, active customers, jobs in progress, revenue, completed jobs and what's still unpaid.",
      },
      caption: { es: "Inicio", en: "Home" },
    },
    {
      src: "/projects/tallerpro/recordatorios.webp",
      width: 1920,
      height: 1200,
      alt: {
        es: "Recordatorios de service que requieren atención, por fecha o por kilometraje, con el titular y su teléfono, y botones para avisar por WhatsApp y marcar el service como hecho.",
        en: "Service reminders that need attention, by date or mileage, with the owner and their phone number, and buttons to message them on WhatsApp and mark the service as done.",
      },
      caption: { es: "Recordatorios de service", en: "Service reminders" },
    },
    {
      src: "/projects/tallerpro/vehiculos.webp",
      width: 1920,
      height: 1200,
      alt: {
        es: "Listado de vehículos con búsqueda por patente y filtros por marca y año: la patente dibujada como la chapa, marca, modelo, año, kilometraje y titular.",
        en: "Vehicle list with search by license plate and filters by make and year: the plate drawn like the real one, make, model, year, mileage and owner.",
      },
      caption: { es: "Vehículos", en: "Vehicles" },
    },
    {
      src: "/projects/tallerpro/clientes.webp",
      width: 1920,
      height: 1200,
      alt: {
        es: "Listado de clientes con búsqueda por nombre y filtro por localidad: teléfono, correo, dirección, sus vehículos y estado.",
        en: "Customer list with search by name and a city filter: phone, email, address, their vehicles and status.",
      },
      caption: { es: "Clientes", en: "Customers" },
    },
    {
      src: "/projects/tallerpro/ficha-vehiculo.webp",
      width: 1920,
      height: 1200,
      alt: {
        es: "Ficha de un vehículo: la patente, la cantidad de trabajos y cuántos están en progreso, el próximo service por fecha y por kilometraje con una estimación de cuándo se llegaría al kilometraje, y los documentos emitidos.",
        en: "A vehicle's record: the plate, how many jobs it has and how many are in progress, the next service by date and mileage with an estimate of when the mileage will be reached, and the issued documents.",
      },
      caption: { es: "Ficha del vehículo", en: "Vehicle record" },
    },
    {
      src: "/projects/tallerpro/trabajos-y-titular.webp",
      width: 1920,
      height: 1200,
      alt: {
        es: "Trabajos de un vehículo con estado, cobro y total, junto a los datos del vehículo y del titular.",
        en: "A vehicle's jobs with status, payment and total, next to the vehicle and owner details.",
      },
      caption: { es: "Trabajos y titular", en: "Jobs and owner" },
    },
    {
      src: "/projects/tallerpro/historial-vehiculo.webp",
      width: 1920,
      height: 1200,
      alt: {
        es: "Historial de un vehículo en una línea de tiempo: los trabajos con su estado y su total, y las actualizaciones de kilometraje, cada una con su fecha.",
        en: "A vehicle's history on a timeline: jobs with their status and total, and mileage updates, each with its date.",
      },
      caption: { es: "Historial del vehículo", en: "Vehicle history" },
    },
    {
      src: "/projects/tallerpro/pagina-de-descarga.webp",
      width: 1920,
      height: 1200,
      alt: {
        es: "Página de descarga de TallerPro: el logo, el titular \"Los autos, los trabajos, los presupuestos y el aviso del service, en la PC del taller\" y, debajo, una captura del programa con un taller de ejemplo.",
        en: "TallerPro's download page: the logo, the headline \"Los autos, los trabajos, los presupuestos y el aviso del service, en la PC del taller\" (cars, jobs, quotes and service reminders, on the shop's own computer) and, below, a screenshot of the app with a sample shop.",
      },
      caption: { es: "Página de descarga", en: "Download page" },
    },
  ],
  copy: {
    es: {
      title: "TallerPro",
      summary:
        "Sistema de gestión para talleres mecánicos chicos: clientes, vehículos, trabajos, recordatorios de service y presupuestos en PDF. Es una aplicación de escritorio para Windows y Linux que funciona sin internet y guarda los datos en la PC del taller. Nació para el taller de un familiar y hoy es un producto propio.",
      role: "Producto propio: diseño, desarrollo y publicación de punta a punta.",
      problem: [
        "Un taller chico pierde clientes y plata por cosas que no son mecánica: se olvida de avisar el próximo service, no encuentra qué se le hizo a un auto hace un año y arma los presupuestos a mano. Todo vive en un cuaderno o en una planilla que se puede perder.",
        "Empezó como un pedido del taller de un familiar, que necesitaba ordenar todo eso sin pagar una suscripción ni depender de internet. Después pasó a ser un producto para otros talleres: lo tiene que poder instalar cualquiera, sin crear una cuenta, y se tiene que poder cobrar sin montar un servidor.",
      ],
      decisions: [
        "Escritorio con Electron, para Windows y Linux, y datos locales en SQLite: funciona sin conexión, sin servidor ni cuota mensual. La interfaz está hecha en React 19, TypeScript, HeroUI y Tailwind CSS.",
        "Primero, no perder datos: antes de cada migración se saca una copia consistente de la base y después se verifica su integridad; si no se puede copiar, la aplicación no arranca. Además hay un respaldo diario y una papelera para recuperar lo borrado.",
        "Licencias sin servidor: cada una va firmada con Ed25519 para una instalación, y el programa la verifica sin conexión. Los primeros 7 días anda completo y la prueba de 30 días se pide por WhatsApp desde el mismo programa. Sin licencia no se pierde nada: pasa a solo lectura y deja ver, reimprimir, respaldar y exportar.",
        "Las reglas se validan en el proceso principal, no sólo en el formulario: un test de contrato recorre todos los canales entre la interfaz y la base y comprueba que ninguno falle ante datos inválidos.",
        "La lógica de negocio no depende de Electron: los servicios reciben la conexión a la base como parámetro, así se prueban contra una base real y se pueden llevar a un servidor sin reescribirlos.",
        "Publicación automatizada: la integración continua arma los instaladores y sólo publica la actualización si el hash del archivo coincide. Se diseñó así después de dos versiones que salieron rotas. La página de descarga consulta sola la última versión publicada.",
      ],
      result: [
        "Va por la versión 2.2: recordatorios de service por fecha o por kilómetros con aviso por WhatsApp, documentos numerados que se reimprimen tal como salieron, búsqueda global y tema claro y oscuro. Tiene más de 1.600 pruebas automáticas que corren en la integración continua.",
        "La página de descarga ya está publicada, y la primera versión con el nombre TallerPro, que suma las licencias, está por salir. Todavía ningún taller lo usa: la prueba piloto arranca con esa versión.",
      ],
    },
    en: {
      title: "TallerPro",
      summary:
        "A management system for small car repair shops: customers, vehicles, jobs, service reminders and PDF quotes. It's a desktop app for Windows and Linux that works offline and keeps the data on the shop's own computer. It started out for a relative's shop and is now a product of my own.",
      role: "My own product: end-to-end design, development and release.",
      problem: [
        "A small repair shop loses customers and money over things that have nothing to do with mechanics: forgetting to remind someone about their next service, not finding what was done to a car a year ago, writing quotes by hand. Everything lives in a notebook or a spreadsheet that can get lost.",
        "It started as a request from a relative's shop, which needed to get organized without paying for a subscription or depending on an internet connection. It then became a product for other shops: anyone has to be able to install it without creating an account, and it has to be sold without running a server.",
      ],
      decisions: [
        "A desktop app with Electron, for Windows and Linux, and local data in SQLite: it works offline, with no server and no monthly fee. The interface is built with React 19, TypeScript, HeroUI and Tailwind CSS.",
        "Never lose data: before every migration the app takes a consistent copy of the database and then checks its integrity; if the copy fails, the app won't start. On top of that there's a daily backup and a trash bin to restore deleted records.",
        "Licenses without a server: each one is signed with Ed25519 for a single installation, and the app verifies it offline. The first 7 days are fully unlocked, and the 30-day trial is requested over WhatsApp from inside the app. Without a license nothing is lost: it switches to read-only and still lets the shop view, reprint, back up and export.",
        "Rules are validated in the main process, not just in the form: a contract test goes through every channel between the interface and the database and checks that none of them breaks on invalid input.",
        "Business logic doesn't depend on Electron: services receive the database connection as a parameter, so they are tested against a real database and could move to a server without a rewrite.",
        "Automated releases: CI builds the installers and only publishes the update if the file hash matches. It was designed that way after two releases shipped broken. The download page looks up the latest release on its own.",
      ],
      result: [
        "It's at version 2.2: service reminders by date or mileage with a WhatsApp notice, numbered documents that reprint exactly as issued, global search, and light and dark themes. More than 1,600 automated tests run in CI.",
        "The download page is already live, and the first release under the TallerPro name, which adds licensing, is about to ship. No shop uses it yet: the pilot starts with that release.",
      ],
    },
  },
};
