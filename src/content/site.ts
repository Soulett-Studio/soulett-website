/**
 * Datos pendientes del copy ([NÚMERO], [USUARIO], proyectos, precios/tiempos) y navegación.
 * Fuente de verdad: COPY_SOULETT_STUDIO.md. Completar aquí; los componentes leen de este archivo.
 */
export const site = {
  name: "Soulett Studio",
  tagline: "Tomamos lo que te gusta y lo transformamos hasta darle alma",
  // PENDIENTE: número de WhatsApp en formato internacional sin "+" (ej. 593999999999)
  whatsapp: "",
  // PENDIENTE: confirmar usuarios reales (la imagen del home muestra @SOULETTSTUDIO)
  instagram: "soulettstudio",
  tiktok: "soulettstudio",
  email: "hola@soulett.com", // sugerencia del copy
  // PENDIENTE: inversión mínima orientativa en USD para el FAQ de Contacto (reemplazar por ej. "desde $XXX USD")
  minPriceUsd: "[desde $XXX USD]",
  // PENDIENTE: rango estimado en semanas para el FAQ de Contacto (reemplazar por ej. "3 y 6 semanas")
  estimatedWeeks: "[X y Y semanas]",
};

export const whatsappHref = site.whatsapp
  ? `https://wa.me/${site.whatsapp}`
  : "/contacto";

export const nav = [
  { label: "Inicio", href: "/" },
  { label: "Servicios", href: "/servicios" },
  { label: "Trabajos", href: "/trabajos" },
  { label: "Equipo", href: "/equipo" },
  { label: "Contacto", href: "/contacto" },
];

export const seo = {
  title: "Diseño Web, 3D, Motion y SEO | Soulett Studio",
  description:
    "Estudio creativo de diseño web a medida, desarrollo, motion graphics, 3D y SEO en Latinoamérica. Desde Ecuador, damos alma digital a tu marca.",
};

/** Fichas SEO del copy (Meta Title / Meta Description) para las páginas internas. */
export const pages = {
  servicios: {
    title: "Desarrollo y Diseño Web UX/UI, Motion, 3D y SEO | Soulett",
    description:
      "Servicios de desarrollo y diseño web UX/UI, motion graphics, diseño 3D y posicionamiento SEO para marcas en toda Latinoamérica.",
    path: "/servicios",
  },
  trabajos: {
    title: "Portafolio y Ejemplos de Diseño Web y 3D | Soulett",
    description:
      "Portafolio de Soulett Studio: ejemplos de diseño web responsivo, motion graphics y diseño 3D con alma para marcas de toda Latinoamérica.",
    path: "/trabajos",
  },
  equipo: {
    title: "Estudio Creativo de Diseño Web, 3D y Motion | Soulett",
    description:
      "Conoce a Kirari, Rinkaku e Ika: el estudio creativo en Ecuador detrás de tu diseño web profesional, animación 3D y motion graphics para LATAM.",
    path: "/equipo",
  },
  contacto: {
    title: "Precio de Página Web, Motion y 3D | Soulett Studio",
    description:
      "Consulta el precio de tu página web a medida, animación o proyecto 3D en Soulett Studio. Trabajo 100% remoto desde Ecuador para toda LATAM.",
    path: "/contacto",
  },
  privacidad: {
    title: "Política de privacidad | Soulett Studio",
    path: "/privacidad",
  },
} as const;

/**
 * PENDIENTE: el copy no incluye política de privacidad. No inventar texto legal.
 * Cuando exista, pegarlo aquí como lista de bloques (h2/p) y /privacidad lo renderizará.
 */
export const privacy: { body: { heading?: string; text: string }[] | null } = {
  body: null,
};

export type ServiceKey = "ux" | "dev" | "motion" | "3d" | "seo";

export const services: {
  key: ServiceKey;
  title: string;
  text: string;
  cta: string;
  href: string;
}[] = [
  {
    key: "ux",
    title: "Diseño web (UX/UI)",
    text: "Diseñamos cómo se ve y cómo se usa tu sitio: estructura, colores y recorrido pensados para que tus visitas se conviertan en clientes. Nada de plantillas genéricas con tu logo encima.",
    cta: "Conoce el servicio de diseño web",
    href: "/servicios#diseno-web",
  },
  {
    key: "dev",
    title: "Desarrollo web",
    text: "Convertimos ese diseño en un sitio con código limpio, rápido y seguro, fácil de actualizar y optimizado para funcionar igual de bien en el celular que en la computadora.",
    cta: "Conoce el servicio de desarrollo web",
    href: "/servicios#desarrollo-web",
  },
  {
    key: "motion",
    title: "Motion graphics",
    text: "Animaciones que explican, sorprenden y se quedan en la cabeza. Ideales para redes sociales, presentaciones de producto o para que tu sitio web cobre vida.",
    cta: "Conoce el servicio de motion graphics",
    href: "/servicios#motion",
  },
  {
    key: "3d",
    title: "Diseño 3D",
    text: "Modelamos personajes, mascotas de marca, productos y escenas en 3D ligeras para que tu marca se vea distinta a todo lo demás, en la web, en video o en redes.",
    cta: "Conoce el servicio de diseño 3D",
    href: "/servicios#3d",
  },
  {
    key: "seo",
    title: "Posicionamiento SEO",
    text: "De nada sirve un sitio bonito si nadie lo encuentra. Optimizamos la velocidad, la estructura técnica y el contenido de tu web para que aparezcas en Google cuando te buscan en tu país o en toda Latinoamérica.",
    cta: "Quiero que me encuentren en Google",
    href: "/servicios#seo",
  },
];

export const benefits = [
  {
    title: "Todo bajo el mismo techo",
    text: "Desarrollo, 3D y animación conversan desde el primer día, así tu proyecto se siente coherente de principio a fin.",
  },
  {
    title: "Hecho a tu medida y sin plantillas pesadas",
    text: "Escuchamos qué te gusta, qué te hace único y a quién le hablas. Construimos sobre código moderno y liviano para cuidar el rendimiento real y la accesibilidad de tu marca.",
  },
  {
    title: "Pensado para que te encuentren",
    text: "Construimos cada sitio con SEO técnico y datos estructurados desde la base, para que tus clientes te encuentren antes que a la competencia.",
  },
];

export const steps = [
  {
    n: 1,
    slot: "paso-1-luz",
    title: "La luz",
    text: "Nos cuentas tu idea, aunque todavía esté a medio cocinar. Hacemos preguntas, aterrizamos objetivos y definimos juntos el camino.",
  },
  {
    n: 2,
    slot: "paso-2-silueta",
    title: "La silueta",
    text: "Diseñamos, bocetamos y modelamos. Aquí tu idea empieza a tener silueta, colores y personalidad.",
  },
  {
    n: 3,
    slot: "paso-3-cobra-vida",
    title: "Cobra vida",
    text: "Desarrollamos, animamos y lanzamos. Tu proyecto sale al mundo listo para funcionar, verse bien y posicionarse.",
  },
];

/** Enlaces a redes (copy: instagram.com/[USUARIO] y tiktok.com/@[USUARIO]; usuarios en `site`). */
export const instagramHref = `https://instagram.com/${site.instagram}`;
export const tiktokHref = `https://tiktok.com/@${site.tiktok}`;

/**
 * /trabajos · grilla unificada de cards filtrable por especialidad (SSR completo).
 * PENDIENTE: reemplazar los placeholders del copy por datos reales.
 * `slug` y `siteUrl` vacíos => el enlace correspondiente se muestra deshabilitado.
 * Las páginas /trabajos/[slug] no existen todavía.
 */
export type PortfolioFilterId =
  | "todos"
  | "diseno-web"
  | "desarrollo"
  | "motion"
  | "3d"
  | "seo"
  | "lab";

export type PortfolioTag = {
  id: Exclude<PortfolioFilterId, "todos">;
  label: string;
};

export const portfolioFilters: {
  id: PortfolioFilterId;
  label: string;
  hash?: string;
}[] = [
  { id: "todos", label: "Todos" },
  { id: "diseno-web", label: "Diseño Web", hash: "web" },
  { id: "desarrollo", label: "Desarrollo" },
  { id: "motion", label: "Motion Graphics", hash: "motion" },
  { id: "3d", label: "Diseño 3D", hash: "3d" },
  { id: "seo", label: "SEO" },
  { id: "lab", label: "Lab Creativo", hash: "lab" },
];

export type Project = {
  id: string;
  slot: string;
  tags: PortfolioTag[];
  title: string;
  text: string;
  alt: string;
  slug?: string;
  siteUrl?: string;
  externalLink?: { label: string; href: string };
};

export const projects: Project[] = [
  {
    id: "proyecto-web-1",
    slot: "trabajos-web-1",
    tags: [
      { id: "diseno-web", label: "Diseño Web" },
      { id: "desarrollo", label: "Desarrollo" },
      { id: "seo", label: "SEO" },
    ],
    title: "[Nombre del proyecto] · [Tipo de negocio o marca]",
    text: "El reto: [qué necesitaba el cliente en una línea]. Lo que hicimos: [diseño web responsivo, desarrollo a medida, SEO, 3D o animaciones]. Resultado: [mejora concreta, por ejemplo más consultas o carga rápida].",
    alt: "Ejemplo de diseño web responsivo: página de [nombre del proyecto] creada por Soulett Studio",
    slug: "",
    siteUrl: "",
  },
  {
    id: "proyecto-motion-1",
    slot: "trabajos-motion-1",
    tags: [{ id: "motion", label: "Motion Graphics" }],
    title: "[Nombre del proyecto] · [Formato: reel, intro, explainer]",
    text: "La idea: [qué se quería comunicar]. Lo que hicimos: [guion, animación, edición]. Dónde vive: [Instagram, TikTok, sitio web].",
    alt: "Fotograma de la animación en motion graphics [nombre del proyecto] por Soulett Studio",
    slug: "",
  },
  {
    id: "proyecto-3d-1",
    slot: "trabajos-3d-1",
    tags: [{ id: "3d", label: "Diseño 3D" }],
    title: "[Nombre del proyecto] · [Personaje, mascota, producto o escena]",
    text: "El reto: [qué había que representar]. Lo que hicimos: [modelado, texturizado, render, animación u optimización web]. Uso final: [sitio web, video, redes].",
    alt: "Modelo 3D de [nombre del proyecto] creado por Soulett Studio",
    slug: "",
  },
  {
    id: "experimento-lab-1",
    slot: "trabajos-lab-1",
    tags: [{ id: "lab", label: "Lab Creativo" }],
    title: "[Nombre del experimento, ej. Luvcita / Tibucito / Kirari, Rinkaku e Ika]",
    text: "Experimento del estudio: [una o dos líneas sobre qué probamos —por ejemplo 3D interactivo en web o animación de personaje— y qué aprendimos para aplicarlo en proyectos de clientes].",
    alt: "Experimento de laboratorio creativo [nombre del experimento] de Soulett Studio",
    externalLink: {
      label: "Ver experimento / más en TikTok",
      href: tiktokHref,
    },
  },
];
