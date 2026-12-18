# Rediseño del portfolio — pendientes

Rama de trabajo: `rediseno` · El sitio actual sigue vivo en `main`.
Stack: Next 16.4 · React 19 · TypeScript · Tailwind 4 · Motion 14 · Paleta Chalk.

Plan de lanzamiento validado el 2026-10-21: `~/Proyectos/PLAN_ACCION_PORTFOLIO.md` (fuera del repo). Las decisiones están en su sección 4b. Orden de trabajo: CVs (hecho) → casos de estudio → textos del perfil → formulario y preview → lanzamiento. Cada fase termina con commit y push a `rediseno`.

---

## 1. Lo que necesito de vos

Lo que bloquea o mejora secciones. Los datos confirmados ya están cargados en `src/content/site.ts`.

- [x] **MD de proyectos** (2026-10-21): es `~/Proyectos/INVENTARIO_PORTFOLIO.md`, fuera del repo, con tu rol medido con git en cada proyecto. Los casos y su orden están en la sección 4 de este archivo
- [x] **CV actualizado** (2026-10-21). Sale de `~/Proyectos/CV` (fuente única, compatible con ATS, tres variantes en ES y EN). El general en español reemplaza a `public/cv-guido-dealbera.pdf`, que ya enlaza el botón; el inglés queda en `public/cv-guido-dealbera-en.pdf` y el botón por idioma se conecta en la fase de textos
- [x] **Qué hacés en Mecantronic y en tus proyectos freelance**: los textos están aprobados (plan, sección 7) y se cargan en la fase de textos. Suman un tramo nuevo: NovoGas, empleador aparte (ago. 2023 – abr. 2025)
- [x] **Revisar la redacción de los textos** (2026-10-27: los diste por buenos; si hace falta, los ajustás vos más adelante). Son borrador y sólo afirman lo que me confirmaste. Mirá en especial el título de Sobre mí ("casi profesor de matemáticas"), el subtítulo del hero y todo el inglés (`src/dictionaries/`)
- [x] **Frase del hero** (2026-10-21): "No se trata de escribir código. Se trata de construir lo que realmente importa.", con tu texto, tus cuatro fortalezas y "Construyamos algo que valga la pena" como botón principal
- [x] Foto (2026-10-26): va en el hero, recortada y con el fondo del sitio. El original y el recorte transparente están en `~/Proyectos/capturas-portfolio/`; las versiones con el fondo del portfolio, para usar afuera, en `~/Proyectos/Guido/fotos/`
- [x] Cifra de "proyectos entregados": no va
- [x] Nombres de clientes: reales, con permiso para todos (Durrieu, Plan Mi Casa, Tu Casa en Cuotas, ESConecta, Discera)
- [x] Mecantronic es remoto. Proyectos de Mecantronic: Plan Mi Casa, Tu Casa en Cuotas, ESConecta, Durrieu y Discera. Freelance: Mecánica Dealbera y Grupo Oeste Seguros
- [x] Años de experiencia: 3,5
- [x] Empleador: Mecantronic desde abril 2025
- [x] Agenda freelance: siempre abierta
- [x] Fechas del recorrido: Mecantronic (abr 2025–hoy), NovoGas (ago 2023–abr 2025), freelance (30/05/2023–hoy), SoyHenry (30/01–15/05/2023; Teaching Assistant mar–may 2023), Profesorado (2015–dic 2026)
- [x] Dominio: sigue `guidodealbera-dev.vercel.app`; migrar a `guidodealbera.dev` cuando haya presupuesto
- [x] Fuentes: Poppins + Nunito Sans
- [x] Inglés: ES/EN desde el lanzamiento

## 2. Estructura

- [x] Header: logo, navegación, blur al scrollear, selector de idioma, menú móvil accesible (disclosure, cierra con Escape)
- [x] Footer con año dinámico — con `cacheComponents`, `new Date()` rompe el build: va con `'use cache'` + `cacheLife('days')`
- [x] `ButtonLink` (primario, secundario, texto)
- [x] `Button` para `<button>` real
- [x] Página 404 (por idioma)
- [x] Enlace "saltar al contenido" para teclado

## 2b. Idiomas (ES/EN)

- [x] Rutas `/es` y `/en` con `[lang]` y parámetro raíz (`next/root-params`)
- [x] Proxy que elige idioma: cookie → `Accept-Language` → español. Verificado con 11 casos
- [x] Diccionarios tipados: `en.ts` no compila si le falta una clave de `es.ts`
- [x] `hreflang`, canonical y `og:locale` por idioma
- [x] Selector de idioma que conserva la página y recuerda la elección
- [x] Revisión del inglés por vos (lo escribí yo; aprobado el 2026-10-27)
- [x] Traducir los casos de estudio (2026-10-21). Falta tu revisión del inglés

## 3. Secciones de la home

- [x] Hero con datos reales
- [x] Marquesina del stack
- [x] Trabajo seleccionado: grilla + cards con inclinación 3D. `work.tsx` ya muestra las `ProjectCard`; lo que falta es el contenido (sección 4)
- [x] Sobre mí: texto, contador de años con decimales por idioma, stack agrupado
- [x] Recorrido: línea de tiempo que se dibuja con el scroll
- [x] Contacto: formulario más canales directos (mail, WhatsApp, LinkedIn)
- [x] **Íconos en todos los botones y links de acción** (2026-10-21), en `src/components/ui/icons.tsx`. Los de interfaz son de Lucide. Los de marca son los oficiales y en un solo color, como piden sus guías sobre fondo oscuro: GitHub (Primer Octicons), LinkedIn (brand.linkedin.com, comparado contra su PNG oficial) y WhatsApp (centro de marca de Meta). Cada ícono se mueve a su manera al pasar el mouse
- [x] **Animación de todo el sitio, repasada pieza por pieza** (2026-10-21):
  - **Header:** entra desde arriba al cargar; las letras del logo se separan al pasar el mouse; una línea se desliza bajo la sección que se está leyendo; el ícono del menú se cruza en una X y los links del menú móvil entran de a uno; el selector de idioma subraya como la navegación.
  - **Hero:** fortalezas y datos entran de a uno; las fortalezas se levantan al pasar el mouse.
  - **Secciones:** la línea de cada volanta se traza; los párrafos de "Sobre mí" y las tecnologías del stack entran de a uno.
  - **Tarjetas:** el punto de los proyectos en uso late; las tecnologías se encienden en cascada; la portada se acerca al pasar el mouse.
  - **Contacto:** el título se subraya y los canales entran de a uno.
  - **Footer:** también se revela.
  - **Casos de estudio:** los párrafos entran de a uno y cada guion de la lista se traza.
  - **404:** cada cifra se escribe en tiza.
  - **En todo el sitio:** los botones se hunden al apretarlos, el principal tiene un destello y el anillo de foco se cierra sobre el elemento.

  Verificado sin JavaScript y con movimiento reducido: ningún elemento queda invisible
- [x] **Foto en el hero** (2026-10-26). En escritorio va a la derecha, con tu nombre completo y "Full-Stack Developer" como leyenda; en el celular es un avatar con el nombre al lado, como un usuario. El fondo blanco original se reemplazó por el de las tarjetas del sitio con el brillo de tiza, sin tocar la cara. "Sobre mí" quedó sin foto. Cada pantalla descarga sólo su versión de la foto
  - **Ajuste del 2026-10-26:** la foto tiene proporción fija 5:6 (340×408), el tamaño que tenía junto al texto en español. Antes seguía el alto del texto y en inglés se veía más chica. Se sirve a calidad 90 (`images.qualities` en `next.config.ts`), desde un WebP generado con calidad 95. Los botones entran en la primera pantalla desde 720 px de alto; en ventanas bajas, la línea de datos queda justo debajo del borde
- [x] **Mecantronic enlazado** en el recorrido (2026-10-26), igual que SoyHenry, y con su sitio en el JSON-LD
- [x] **Luz y polvo de tiza que siguen al mouse** (2026-10-26). Un brillo dorado que respira y enciende la cuadrícula bajo el cursor; el polvo del fondo se aparta y el cursor suelta el suyo, que cae y se desvanece. Sólo con mouse: no corre en táctil ni con movimiento reducido

Fase de textos (plan, Fase 2), hecha el 2026-10-21:
- [x] **Hero** con la frase elegida, tu texto y las fortalezas como chips. El titular es más largo que el anterior: el tamaño está ajustado y la primera pantalla sigue entrando completa (verificado en 1280×720, 1366×768, 1440×900, 1920×1080 y 500 px de ancho). La imagen para compartir usa el titular nuevo y entra bien
- [x] **Recorrido** con cinco tramos: Mecantronic, NovoGas (nuevo), freelance, SoyHenry (con Teaching Assistant) y Profesorado. El primer párrafo de "Sobre mí" ahora también nombra a NovoGas
- [x] **Stack** actualizado en `site.ts`: sale Sequelize; se suman TypeScript, Redux Toolkit, TanStack Query, Python, FastAPI, SQL Server, SQLite, TypeORM, Firebase, Electron, Docker y GitHub Actions; un grupo nuevo, "Herramientas". La columna de rótulos de "Sobre mí" pasó a 124 px, porque "Herramientas" no entraba
- [x] **Idiomas** del hero: "Español nativo, inglés A2", igual que en el CV (era B1; corregido el 2026-10-23, con los seis CVs regenerados y el general copiado al sitio)
- [x] **Lugar para la foto**: `site.photo`. Al principio se probó en "Sobre mí"; desde el 2026-10-26 la foto está cargada y va en el hero
- [x] **CV por idioma**: `site.cv.es` y `site.cv.en`; `/en` descarga `cv-guido-dealbera-en.pdf`
- [x] Meta description con el stack actual
- [x] **Te recibiste de Profesor en Matemática** (16/12/2026; cargado el 2026-12-18). Como pediste, el título va con "en", en singular y sin "Universitario", y la carrera es "Profesorado en Matemática":
  - **Sitio:** el dato del hero pasa a "Profesor en Matemática" (en inglés sigue "Mathematics teaching degree"). El título de "Sobre mí" ahora es "Desarrollador fullstack y profesor en matemática." ("Fullstack developer and maths teacher."). El párrafo y el tramo del recorrido dicen que te recibiste en diciembre de 2026. En `site.ts`, `career.degree.expected` pasa a `graduated: "2026-12-16"`, y `updatedAt` de la home queda en 2026-12-18.
  - **CV:** en `datos.mjs`, el título de educación es "Profesor en Matemática", sin "(egreso previsto)", y los perfiles dicen que ya te recibiste. Los seis PDF pasan `verificar` y los dos generales están copiados a `public/`. También se reimprimieron los tres CV con foto: atención al público, full stack y Municipalidad.
- [x] **Mecantronic ya no figura como empleo actual** (2026-12-18). Te fuiste en 10/2026, como ya decían los CV. Cambios, en los dos idiomas:
  - El recorrido dice "abr. 2025 — oct. 2026".
  - "Sobre mí" dice "de abril de 2025 a octubre de 2026 fui desarrollador full stack en Mecantronic".
  - El JSON-LD ya no tiene `worksFor`. Mecantronic pasa a `alumniOf`, que en schema.org admite cualquier organización, así se mantiene el enlace a su sitio.
  - En `site.ts`, `career.company` usa `from`/`to`, como NovoGas.

## 4. Casos de estudio

- [x] Ruta `/[lang]/projects/[slug]` con `generateStaticParams`
- [x] Formato del contenido: archivos TypeScript tipados, un archivo por proyecto con los dos idiomas adentro (decisión y motivos en `src/content/projects/README.md`)
- [x] Metadata, `hreflang`, imagen Open Graph y sitemap por proyecto
- [x] Grilla de tarjetas en la home con inclinación 3D, y página del caso con problema, decisiones y resultado
- [x] 404 de verdad (con el código HTTP correcto) para un proyecto inexistente, y página 404 propia y bilingüe para cualquier URL sin ruta
- [x] **Caso "Este portfolio"** (`src/content/projects/portfolio.ts`): se queda, con cuatro capturas del sitio (2026-10-22)
- [x] **Pasar los casos desde el inventario** (2026-10-21; falta tu revisión de los textos), en este orden (con siete, la primera tarjeta ocupa el ancho completo):
  1. `durrieu`: Mecantronic · En producción, piloto
  2. `mecanica-dealbera`: Freelance · En desarrollo · repo público (desde el 2026-12-02 es `tallerpro`, personal, con repo privado)
  3. `templo-de-las-asintotas`: Personal · Prueba de concepto · sin enlace "Ver online" (solo vos creás salas), con capturas o video
  4. `plan-mi-casa`: Mecantronic · Plan Mi Casa en producción, más Tu Casa en Cuotas (prueba de concepto) en el mismo caso
  5. `esconecta`: Mecantronic · En producción
  6. `grupo-oeste-seguros`: Freelance · En producción (publicidad de la agencia) · repo público `seguros-front` · el backend lo hizo otro desarrollador
  7. `portfolio`: Personal
- [x] Etiquetas de **contexto** (Mecantronic / Freelance / Personal) y **estado** (En producción, En producción · piloto, En desarrollo, Prueba de concepto) en el tipo `Project`, la tarjeta y la página del caso. Son campos obligatorios: un caso nuevo no compila sin ellos. En la página del caso, el rol pasó a un bloque "Mi rol / Estado" debajo del resumen
- [x] **Revisar los casos** (aprobados el 2026-10-27), en español y en inglés (`src/content/projects/*.ts`). Solo afirman lo que está en el inventario o lo que confirmaste
- [x] **Capturas** (2026-10-22): 27 en `public/projects/<slug>/`, en WebP.
  - **Cómo se muestran:** la primera de cada caso es la portada de la tarjeta y del caso; las demás van en una galería al final, y cualquiera se amplía en un visor a pantalla completa (teclado, flechas, deslizar en celular, Escape).
  - **Datos personales:** se revisaron una por una. Todas usan datos de prueba (confirmado el 2026-10-22). Lo único difuminado son los links de la sala y el QR del Templo, porque el juego no lleva enlace público.
  - **Artefactos borrados:** el botón "N" de Next en desarrollo (Durrieu), el recuadro "Debug Info" (Tu Casa en Cuotas) y la marca "Activar Windows" (Grupo Oeste).
  - **Proyectos de equipo:** un proyecto hecho en equipo es de todo el equipo (tu criterio, 2026-10-22). Las capturas no llevan notas que repartan autoría; lo tuyo lo cuenta "Mi rol". Durrieu sólo aclara que el bot no tiene pantallas.
  - **Originales:** siguen intactos en `~/Proyectos/capturas-portfolio/`.
- [x] **Caso Plantuvieji** (2026-10-23): Mecantronic · En desarrollo. Cuenta sólo tus seis PRs mergeados en `develop` (#133, #143, #149, #150, #151, #152). No nombra al cliente, igual que el repo. Va después de Grupo Oeste. Con ocho casos, la grilla queda de a dos y ya no hay tarjeta a ancho completo
- [x] **Capturas de Plantuvieji** (2026-10-23): licitaciones, detalle, proveedores y comunicaciones. Son datos locales, pero los emails y algunos nombres son reales, así que van difuminados: los emails, el usuario logueado, los nombres de los proveedores y el del adjudicado. "comunicaciones-2" quedó afuera porque sólo muestra casilleros vacíos
- [x] **Nombre público del caso Plantuvieji** (2026-10-27): "Plantuvieji" es el nombre interno del repo, no el del producto, que no tiene nombre oficial. Se publica como "Licitaciones de compras con IA" / "AI-assisted purchase tenders", con slug `licitaciones-de-compras`. La URL vieja y su imagen para compartir redirigen con un 308 permanente desde `next.config.ts`. El archivo, la exportación y la carpeta de capturas siguen con el nombre interno (tu decisión), así que la palabra sólo queda en las rutas de las imágenes
- [x] **Caso El Faro de los Triángulos** (2026-11-11): Personal · Prueba de concepto · repo privado (`GuidoDealbera/faro-de-los-triangulos`, carpeta `Guido/Escape-Seno-Coseno`). El texto sale del README y los documentos del repo: derivado del Templo, con el teorema del seno y del coseno, quiz final y estética «Cuaderno cuadriculado». Va después de ESConecta, lejos del Templo. Con nueve casos, la primera tarjeta (Durrieu) vuelve a ocupar el ancho completo
- [x] **Capturas del Faro** (2026-11-11): las mismas cinco pantallas que el Templo (entrada, sala de espera, partida en curso, tablero y detalle de un grupo), sacadas con Playwright de una partida de demo en modo local, con cuatro grupos de nombres de demo y el reloj adelantado para que el tablero muestre tiempos y avisos reales. El QR y los enlaces van difuminados, como en el Templo. Los PNG originales están en `~/Proyectos/capturas-portfolio/faro-*.png`
- [x] **El Faro está publicado** (lo confirmaste el 2026-11-11): https://escape-coseno-room.vercel.app. El caso ya lo dice, y sigue sin enlace "Ver online", como el Templo, porque sólo el docente crea salas
- [ ] **Cuando el Faro se use en clase:** actualizar `status`, el resultado y `updatedAt`
- [x] **Nombres de Tu Casa en Cuotas y Plantuvieji** (2026-12-02, a tu pedido):
  - **Tu Casa en Cuotas ya no se nombra.** El caso pasa a "Plan Mi Casa y sistemas ERP embebidos en la infraestructura del cliente" / "Plan Mi Casa and ERP systems deployed on client infrastructure". En el texto, el template se llama "template ERP", y deja de decir SaaS: según la documentación del backend del template, cada cliente recibe su propio clon, su base y su infraestructura (no es multi-tenant). Las leyendas dicen "Template ERP · Portal / Panel". En el inicio del portal se difumina el nombre que aparecía al lado del número de suscripción; las otras cuatro capturas no lo muestran.
  - **Plantuvieji:** el título pasa a "Extracción de datos con IA de documentos no estructurados" / "AI data extraction from unstructured documents". No dice "RAG" (tu elección): el sistema no tiene paso de recuperación, porque el modelo recibe el documento entero y la plantilla de campos. El slug sigue siendo `licitaciones-de-compras`, para no romper links ni encadenar redirecciones. En las cuatro capturas se difumina "PLANTUVIEJI" arriba de la barra lateral.
  - **CV:** en `~/Proyectos/CV/fuente/datos.mjs`, el ítem pasa a "Template ERP de planes de financiación" (id `template-erp`). Se regeneraron los seis PDF base, que pasan `verificar`, y se copiaron los dos generales a `public/`. Los CV a medida de `full-stack-con-foto/` y `municipalidad-villa-maria/` todavía dicen "Tu Casa en Cuotas" y no se tocaron.
- [x] **Mecánica Dealbera ahora es TallerPro** (2026-12-02, a tu pedido):
  - **Caso:** `src/content/projects/tallerpro.ts`, con slug `tallerpro`. Pasa a **Proyecto personal**, porque es un producto propio, y sigue **En desarrollo**: la primera versión con el nombre nuevo, que suma las licencias, todavía no salió, y ningún taller lo usa. Se reescribieron los textos con el README, PRODUCT.md, el CHANGELOG y la documentación de licencias del repo. Como el repo pasó a privado, ya no enlaza el código: el botón "Ver online" lleva a la página de descarga, https://tallerpro-ar.pages.dev/.
  - **Redirección:** `/es|en/projects/mecanica-dealbera`, y su imagen para compartir, redirigen con 308 a `tallerpro` desde `next.config.ts`.
  - **Capturas nuevas (8):** del programa en la rama `develop`, con un taller de demo llamado "TallerPro", en tema claro y con datos inventados: inicio con el logo (portada), recordatorios, vehículos, clientes, ficha, trabajos y titular, historial, y al final la página de descarga. Esa página se muestra tal como está publicada, aunque su captura de ejemplo diga "Taller El Pistón" (tu criterio). Los PNG originales están en `~/Proyectos/capturas-portfolio/tallerpro-*.png`; las 7 capturas viejas se borraron. El repo de TallerPro no se tocó.
  - **Recorrido:** el ítem freelance ya no nombra "Mecánica Dealbera". Dice que la aplicación para el taller de un familiar hoy es TallerPro, un producto propio.
  - **CV:** el ítem pasa a "TallerPro" (id `tallerpro`), con el contexto "aplicación de escritorio para talleres mecánicos; producto propio, nacido para el taller de un familiar". Sigue bajo "Independiente". Se regeneraron los seis PDF, que pasan `verificar`, y se copiaron los generales a `public/`. Los CV a medida de `full-stack-con-foto/` y `municipalidad-villa-maria/` siguen diciendo "Mecánica Dealbera".
- [ ] **Cuando salga la primera versión de TallerPro:** si arranca el piloto en un taller, actualizar `status`, el resultado y `updatedAt` en `tallerpro.ts`. Si cambia la captura de ejemplo de la página de descarga, volver a sacar `pagina-de-descarga.webp`
- [x] **Aviso "1 Insight" de Next en los casos** (2026-12-02, lo viste en TallerPro, pero salía en todos):
  - **Qué decía:** la página del caso lee la URL fuera de un `<Suspense>`. Con la precarga parcial (`partialPrefetching`) eso impide una navegación instantánea.
  - **Por qué no se usó `<Suspense>`:** es el arreglo que sugiere Next y se probó, pero el HTML estático pasaba a traer el caso oculto hasta que corre el JavaScript. Sin JS el caso no se veía.
  - **Qué se hizo:** la página quedó marcada como `instant = false`, y los enlaces a casos (las tarjetas y "Siguiente caso") llevan `prefetch`. El caso se precarga desde el caché estático mientras está a la vista, sin invocar al servidor.
  - **Cómo quedó, medido con `next start`, sumando 300 ms de demora a cada pedido:** el clic de la home a un caso pasa de 869 ms, lo que tarda el sitio publicado, a 138 ms, sin pedidos a la red. El HTML de cada caso sigue igual que antes. El 404 y las redirecciones no cambiaron. El aviso ya no aparece en ningún caso, en los dos idiomas.
- [ ] Capturas de ESConecta (hoy usa la portada generada). Sin apuro: las mandás cuando las tengas (2026-10-27)
- [x] **Capturas de los portales del suscriptor** de Plan Mi Casa y de Tu Casa en Cuotas (2026-10-23), con usuarios de demo. El portal de Plan Mi Casa pasa a ser la portada del caso; las del panel llevan "Panel" en la leyenda
- [x] Qué hacer con `public/legacy/`: se reutiliza la captura de Grupo Oeste Seguros si sigue siendo representativa; el resto se borra. Carpeta borrada antes del lanzamiento. La captura de 2024 quedó fuera del repo, en `~/Proyectos/capturas-portfolio/grupo-oeste-seguros-2024.png`, esperando tu confirmación; lo demás se recupera del historial (`git show 342e2e9:public/legacy/<ruta>`)
- [ ] `global-not-found` es una opción **experimental** de Next. Está fijada en 16.4.6 (con esa versión, las dos 404 se verificaron el 2026-12-02); si se actualiza Next, revisar que el 404 siga funcionando
- [x] **Next 16.4.0 → 16.4.2 por seguridad** (2026-10-22). `npm audit` marcaba en producción:
  - dos ejecuciones remotas de código, críticas (GHSA-2464-fhr4-w9xw y GHSA-673q-mjm6-r5xr);
  - una denegación de servicio con Server Actions (GHSA-p3m5-59mp-jv5r), que el formulario usa.

  Con 16.4.2: 0 alertas en las dependencias del sitio. Verificados el build, las dos 404, el formulario y la galería
- [x] **Next 16.4.2 → 16.4.6 y Zod 4.6.5 → 4.6.7 por seguridad** (2026-12-02). `npm audit` marcaba:
  - en Next, siete alertas moderadas, sobre todo de `use cache` y Cache Components (por ejemplo, GHSA-vvgp-ww4w-46vf y GHSA-mfr8-8qww-v76h); afectaban hasta la 16.4.4;
  - en Zod, una alerta alta: puede agotar la memoria al validar colecciones grandes (GHSA-mrhx-c7xc-m3w5); Zod valida el formulario de contacto;
  - en las herramientas de desarrollo, cross-spawn (crítica, sólo en Windows) y minimatch, a través de typescript-eslint. Lo arregló `npm audit fix` dentro de los rangos.

  Quedó en 16.4.6 y no en 16.5.0: es el último parche de la línea 16.4, y la 16.5.0 es una versión menor que salió el mismo día. `eslint-config-next` acompaña a Next. Resultado: 0 alertas, en producción y en desarrollo. Se verificaron tipos, lint y build limpio; con `next start`, rutas, redirección vieja, imágenes para compartir, sitemap, PDF y las dos 404 (iguales a producción); la galería y el visor; y el formulario, con validación en vivo y envío por la Server Action sin API key (se imprime, no se manda). Con la 16.4.2, `next build` y `next dev` cortaban con un aviso de versión vulnerable; ya no aparece

## 5. Formulario de contacto

- [x] Server Action con validación en Zod (`src/features/contact/`)
- [x] Envío con Resend, aislado en `mailer.ts`: cambiar de proveedor es reescribir ese único archivo
- [x] Campo trampa contra bots (honeypot)
- [x] Estados visibles: enviando, enviado, error con instrucción de qué hacer, y el foco va al primer campo con error
- [x] Animación del envío (`message-sent.tsx`):
  - mientras se envía, un trazo de tiza gira en el botón;
  - al confirmarse, el formulario se deshace en polvo de tiza y el botón se pliega en un avión de papel;
  - el avión despega en S, hace un rizo y sale del panel dejando un rastro punteado que se desvanece;
  - aterriza un círculo con tilde a mano alzada y el título letra por letra.

  Sin JavaScript o con movimiento reducido, la confirmación aparece quieta. Probado en escritorio, en 390 px, sin JS, con movimiento reducido y con envío inválido, sin enviar mails
- [x] **Validación en vivo** (2026-10-21). Antes, un error quedaba marcado hasta volver a apretar "Enviar" aunque el campo ya estuviera bien. Ahora:
  - el error aparece al salir de un campo con algo escrito, y se actualiza con cada tecla;
  - un campo válido muestra un tilde de tiza;
  - el mensaje tiene una línea que se llena hasta el mínimo y un contador;
  - el botón queda deshabilitado, con una ayuda al lado, hasta que todo está bien, y se habilita con un pequeño salto.

  Las reglas viven en `validateContact` (`shared.ts`), sin Zod, con el mismo patrón de email que usa el servidor. Sin JavaScript, el botón queda habilitado y valida el servidor. Probado paso a paso, incluido el caso del error que antes no se iba, y la falla de envío: lo escrito no se pierde
- [x] Variables de entorno: `.env.local` (tuyo, ignorado por Git) y `.env.example` (documentado)
- [x] Cuenta de Resend creada y variables cargadas en `.env.local` (recreado en esta máquina el 2026-10-21; `CONTACT_FROM` vacío usa el remitente por defecto)
- [x] **Envío real probado** (2026-10-21) con el build de producción en local, en `/es` y `/en`, enviando el formulario como un navegador sin JavaScript (que además prueba esa vía). El inválido vuelve con su error y no envía nada; el válido llega a Resend sin errores y el formulario pasa al estado "enviado". Llegaron mails de prueba con asunto "Portfolio · Prueba del formulario (es/en)"
- [x] Cargar las 3 variables en Vercel (Project Settings → Environment Variables) antes de publicar: `.env.local` no viaja. Verificado el 2026-10-21 con un envío real desde producción
- [ ] Opcional: verificar un dominio en Resend para enviar desde un remitente propio. Hoy se envía desde `onboarding@resend.dev` hacia tu propio email, que alcanza para un formulario de contacto
- [ ] Límite de envíos por visitante: necesita un almacén compartido (por ejemplo Upstash), porque la memoria del servidor no sirve en Vercel. Hoy el tope lo pone el plan de Resend
- [x] Cuando `main` pase al sitio nuevo, desactivar o regenerar las claves de EmailJS: el id del servicio, el de la plantilla y la public key están en el historial público del repo. Las eliminaste vos (confirmado el 2026-10-27)

## 6. SEO y compartir

- [x] Imagen Open Graph por idioma, generada en el build con la estética Chalk (los colores salen de `globals.css`, no están duplicados)
- [x] `sitemap.xml` con las dos versiones de idioma y sus `hreflang`, y `robots.txt`
- [x] Datos estructurados JSON-LD de tipo `Person`. Desde el 2026-10-27 llevan tu foto (`image`): una versión cuadrada en JPG con el fondo del sitio, `public/guido-dealbera-perfil.jpg`
- [x] Favicon (32 px) y `apple-icon` (180 px) propios con el monograma GD; se eliminó el de Next
- [x] Probar cómo se ve el link al compartirlo en LinkedIn y WhatsApp una vez publicado (cachean la imagen: se refresca con sus depuradores de links). Probado por vos (2026-10-27)
- [x] `logo.svg` y `logo.png` del sitio viejo: borrados (nada los usaba). El monograma GD de los íconos queda como marca
- [x] `lastModified` en el sitemap (2026-10-27): cada caso lleva `updatedAt`, obligatorio en el tipo, y la home toma la fecha más reciente entre `site.updatedAt` y la de los casos. **Cuando cambies un caso, actualizá su fecha** (está explicado en `src/content/projects/README.md`)

## 7. Calidad

- [x] Auditoría automatizada con axe-core (WCAG 2.2 AA) en la home en español e inglés, el caso y el 404: 0 violaciones
- [x] Teclado: el primer Tab cae en "Saltar al contenido", el orden es lógico, todo tiene anillo de foco visible y no hay trampas; el header ya no tapa lo enfocado (`scroll-padding-top`)
- [x] Objetivos táctiles de al menos 40 px de alto (logo, selector de idioma, footer, "volver")
- [x] Menú móvil, selector de idioma, `prefers-reduced-motion` y sin JavaScript verificados en navegador real (Edge y Chrome), y navegación por toque en celular emulado
- [x] La primera pantalla se ve completa al cargar, sin scrollear, en 720, 768, 900 y 1080 px de alto y en celular
- [x] Lighthouse: Accesibilidad 100, Buenas prácticas 100 y SEO 100 en las cuatro páginas; rendimiento 100 en escritorio
- [x] **Lighthouse en celular simulado** (revisado el 2026-10-27): mediana de 95 en `/es` y `/en` (cinco corridas por idioma, build de producción local), con corridas sueltas de 91 a 93. Se cumple la meta, pero justo.
  - **La causa del LCP simulado de 2,9 s quedó identificada.** El LCP observado ocurre junto con el primer pintado (unos 0,13 s), y la simulación de Lighthouse suma todo el JavaScript que empezó a bajar antes de ese momento: los once archivos del sitio (unos 260 KB) se piden en los primeros 60 ms. La animación del titular **no** influye: se probó acelerarla de 1,9 a 1,5 s y el número no se movió, así que quedó como estaba.
  - **Próximo paso posible, si se quiere más margen:** cargar `motion` con `LazyMotion` y `m.*` en lugar de `motion.*`, para que unos 30 de sus 39 KB lleguen después. Toca unos quince componentes animados, y se estima en alrededor de un punto
- [x] **Escuchar el sitio con un lector de pantalla real** (NVDA o VoiceOver): lo automático detecta reglas, no si resulta entendible. Probado por vos (2026-10-27)
- [x] **Probar en un teléfono real** (probado por vos el 2026-10-27): cómo se siente el canvas y por qué, en la emulación de celular, el navegador deja tres precargas duplicadas que nunca cierran (y se cancelan con `ERR_ABORTED` al volver al tope). La navegación funciona igual y no hay errores del servidor, pero no pude fijar la causa
- [ ] El contraste de texto lo midió axe con el canvas y la cuadrícula del fondo ocultos (son decorativos, de opacidad ≤ 20%), porque con ellos axe no puede calcular el fondo. Los pares de colores de la paleta sí están calculados a mano
- [x] Vercel Analytics + Speed Insights (2026-10-27). No usan cookies ni muestran nada en la página. El proxy de idiomas saltea `/_vercel`. **Para que junten datos hay que activarlos en el panel del proyecto en Vercel** (pestañas Analytics y Speed Insights)
- [x] README nuevo: cómo correrlo, variables de entorno, dónde está cada cosa, decisiones y despliegue
- [ ] Revisar `npm audit` cuando salga una versión nueva de `eslint-config-next` (hoy hay 5 alertas, todas en herramientas de desarrollo; ninguna llega al sitio)

## 8. Lanzamiento

- [x] Preview deploy de `rediseno` en Vercel: anda desde `0cb0a2a`. Fallaba porque el proyecto de Vercel se creó con el sitio en Vite; lo resolvieron `vercel.json` y `engines.node`
- [x] Revisión final juntos: se lanzó con tu OK antes de cerrarla. El lector de pantalla y el teléfono real los probaste vos (2026-10-27); de las capturas sólo faltan las de ESConecta (sección 4)
- [x] Merge a `main` (2026-10-21)
- [ ] Dominio nuevo + redirección desde el `vercel.app` (si se compra)
- [x] Borrar de `public/legacy` todo lo que no se haya usado

## 9. Opcional, para después

- [ ] Modo claro (la paleta Chalk ya lo tiene diseñado)
- [ ] Menú de comandos con ⌘K
- [ ] View transitions entre la home y los casos
- [ ] Componentes de shadcn/ui, sólo los que hagan falta: estaban en el plan, pero los dejé afuera de la fundación porque sus variables de color chocan con los tokens de Chalk

---

## Hecho

- [x] Análisis completo del sitio anterior y propuesta de rediseño
- [x] Comparación de paletas: Ink & Amber, Paper, Chalk → **elegida Chalk**
- [x] Prototipo de animaciones en HTML
- [x] Triage del sitio vivo en `main`: scroll por teclado, leak de listeners, loader falso, SEO, Open Graph, contraste, foco visible
- [x] Rama `rediseno` con Next 16 + TypeScript + Tailwind 4
- [x] Tokens de diseño Chalk con contrastes verificados
- [x] Fuentes con `next/font`: Poppins (títulos) + Nunito Sans (cuerpo)
- [x] Sistema de animación: revelado con blur, texto letra por letra, subrayado de tiza, contador, botones magnéticos, barra de progreso, grilla con parallax, pizarrón en canvas
- [x] Reduced motion y fallback sin JavaScript
- [x] Datos del perfil centralizados en `src/content/site.ts`
- [x] Metadata base del sitio
- [x] Internacionalización ES/EN completa, verificada en el servidor de producción
- [x] Header, footer, 404, hero, marquesina, sobre mí, recorrido y contacto v1
- [x] Canales de contacto como dato único: agregar una red social es una línea en `site.ts`
- [x] Cero colores fuera de los tokens (salvo el `theme-color` de la meta tag, que no puede leer CSS)
- [x] Formulario de contacto probado de punta a punta contra el servidor, en español e inglés: validación, valores conservados, trampa para bots, éxito, y rechazo del proveedor
- [x] SEO: imagen para compartir por idioma, sitemap con `hreflang`, robots, JSON-LD, íconos propios
- [x] Estructura de proyectos (un archivo por caso, dos idiomas obligatorios), página del caso y primer caso
- [x] 404 con código HTTP real y página propia bilingüe
- [x] Auditoría en navegador real: 5 defectos encontrados y corregidos que ninguna herramienta automática había mostrado (botones del hero invisibles en notebooks de 768 px, hero sin aire inferior, título sin espacios al copiarlo, íconos redirigidos por el proxy, foco tapado por el header)
- [x] Canvas del pizarrón optimizado: con la CPU 4× más lenta, el JavaScript en reposo bajó de 13,7% a 7,7% del hilo principal
