import type { Metadata } from "next";
import { Fragment } from "react";
import { Button } from "@/components/Button";
import { PlaneIcon, ServiceIcon } from "@/components/Icons";
import { Reveal } from "@/components/Reveal";
import { Slot } from "@/components/Slot";
import { Wave } from "@/components/Wave";
import { pages, whatsappHref, type ServiceKey } from "@/content/site";
import shared from "../shared.module.css";
import styles from "./servicios.module.css";

export const metadata: Metadata = {
  title: pages.servicios.title,
  description: pages.servicios.description,
  alternates: { canonical: pages.servicios.path },
};

const index = [
  { label: "Diseño web (UX/UI)", href: "/servicios#diseno-web" },
  { label: "Desarrollo web", href: "/servicios#desarrollo-web" },
  { label: "Motion graphics", href: "/servicios#motion" },
  { label: "Diseño 3D", href: "/servicios#3d" },
  { label: "Posicionamiento SEO", href: "/servicios#seo" },
];

type Block = {
  id: string;
  icon: ServiceKey;
  title: string;
  intro: string;
  includes: string;
  ideal: string;
  together?: { title: string; text: string };
  link: { label: string; href: string };
  slot: { name: string; alt: string };
};

const blocks: Block[] = [
  {
    id: "diseno-web",
    icon: "ux",
    title: "Diseño web (UX/UI)",
    intro:
      "El diseño web es todo lo que ves y sientes al usar un sitio: cómo se organiza la información, los colores, la tipografía y el recorrido que lleva a tu cliente hasta escribirte. Con enfoque de diseño UX/UI, definimos la estructura y la dirección visual a la medida de tu marca a partir de una propuesta clave, para validar el estilo rápido sin perder semanas en bocetos estáticos.",
    includes:
      "Arquitectura de la información y mapa del sitio, esquema de estructura por secciones, propuesta visual de página principal (Home) en versión escritorio, y guía de estilo base (colores, tipografía, componentes y contrastes accesibles) que marca el norte de todo el sitio. Si necesitas vistas móviles o pantallas internas adicionales en Figma para un equipo externo, las cotizamos a medida.",
    ideal:
      "Marcas que quieren renovar una web que ya no las representa, emprendedores que buscan definir la estructura y el estilo visual de su sitio antes de pasar a código, y proyectos que necesitan claridad visual rápida sin procesos eternos.",
    link: { label: "Ver ejemplos de diseño web", href: "/trabajos#web" },
    slot: {
      name: "svc-diseno-web-wireframes",
      alt: "Arquitectura de información, guía visual y diseño de interfaz UX/UI de Soulett Studio",
    },
  },
  {
    id: "desarrollo-web",
    icon: "dev",
    title: "Desarrollo web",
    intro:
      "El desarrollo web es lo que hace que esa dirección visual cobre vida y convierta visitas en contactos. Construimos sobre código limpio, moderno y sin plantillas pesadas: tomamos el estilo aprobado en el Home y desarrollamos cada vista en un entorno de prueba real y navegable, con carga rápida por debajo de 2,5 segundos.",
    includes:
      "Programación a medida a partir de la dirección visual aprobada, adaptación móvil y diseño web responsivo para celular, tablet y computadora, vistas navegables en vivo durante el proceso, optimización de Core Web Vitals, formularios e integraciones (WhatsApp, redes, pasarelas de pago según proyecto, Google Analytics 4 y Google Search Console), sitios administrables, experiencias interactivas y SEO técnico de base.",
    ideal:
      "Negocios en toda Latinoamérica que ya tienen un diseño y necesitan llevarlo a la web, marcas que buscan un sitio veloz y fácil de actualizar, y proyectos con funciones o animaciones a medida.",
    together: {
      title: "¿Y si los pido juntos?",
      text: "Es nuestra combinación favorita y la más ágil: aprobamos juntos la estructura y el estilo del Home, y pasamos directo a construir las demás páginas en código real. Como quien diseña y quien programa trabajan en el mismo equipo, ahorras semanas de ida y vuelta y ves tu sitio funcionando de verdad desde muy temprano.",
    },
    link: { label: "Ver ejemplos de desarrollo web", href: "/trabajos#web" },
    slot: {
      name: "svc-desarrollo-web-responsivo",
      alt: "Página web responsiva desarrollada por Soulett Studio vista en celular y computadora",
    },
  },
  {
    id: "motion",
    icon: "motion",
    title: "Motion graphics",
    intro:
      "Animaciones que explican, sorprenden y se quedan en la cabeza. Convertimos tu mensaje en movimiento hecho a medida —sin plantillas repetidas— para que se entienda en segundos y no pase desapercibido en el scroll.",
    includes:
      "Animaciones para redes sociales, intros y animaciones de logo, videos explicativos para servicios o software, animación de personajes y microanimaciones ligeras para tu sitio web.",
    ideal:
      "Marcas que quieren destacar en Instagram y TikTok, lanzamientos de producto y servicios complejos que son difíciles de explicar solo con texto.",
    link: { label: "Ver ejemplos de motion graphics", href: "/trabajos#motion" },
    slot: { name: "svc-motion-fotograma", alt: "Fotograma de una animación en motion graphics de Soulett Studio" },
  },
  {
    id: "3d",
    icon: "3d",
    title: "Diseño 3D",
    intro:
      "Modelamos personajes, mascotas corporativas, productos y escenas en 3D que le dan a tu marca una presencia imposible de ignorar, tanto en video y redes como integrados de forma ligera en tu sitio web.",
    includes:
      "Modelado y texturizado, renders de producto, personajes y mascotas de marca, animación 3D y escenas 3D interactivas optimizadas en formato web ligero para no frenar la carga de tu página.",
    ideal:
      "Marcas que quieren presentar productos de forma distinta, crear una mascota propia memorable o sumar una experiencia interactiva en su web que nadie más tiene.",
    link: { label: "Ver ejemplos de diseño 3D", href: "/trabajos#3d" },
    slot: { name: "svc-3d-modelo", alt: "Modelo 3D de personaje creado por Soulett Studio" },
  },
];

const seoCards = [
  {
    title: "SEO técnico",
    text: "Optimizamos la velocidad de carga, la estructura semántica, el marcado de datos estructurados (Schema), la indexación y la versión móvil de tu sitio para que Google lo entienda y lo valore. Es la base de todo y la incluimos en cada web que hacemos.",
  },
  {
    title: "SEO on-page y visibilidad en IA",
    text: "Investigamos las palabras clave que usan tus clientes y las aplicamos en títulos, descripciones, encabezados y textos claros, sin sonar a robot, preparando tu contenido tanto para Google como para motores de respuesta (AEO/GEO).",
  },
  {
    title: "SEO local y regional",
    text: "Configuramos y optimizamos tu perfil de Google Business y la arquitectura regional para fortalecer tu presencia orgánica en los mercados donde operan tus clientes.",
  },
];

/**
 * Secuencia (7 secciones, alterna Lemon/Violet; la última queda en Lemon y el footer en Violet):
 * Hero L · Diseño V · Desarrollo L · Motion V · 3D L · SEO V · Combinado + CTA L
 */
export default function Servicios() {
  return (
    <>
      {/* 1 · HERO (Lemon) */}
      <section className={`section ${shared.pageHero}`} aria-labelledby="servicios-title">
        <div className="container">
          <h1 id="servicios-title" className="display">
            Servicios de diseño web, 3D, motion y SEO para tu marca
          </h1>
          <p className="lead">
            Reunimos desarrollo y diseño web, diseño UX/UI, motion graphics, diseño 3D y posicionamiento SEO en un mismo equipo. Trabajamos 100% en remoto desde Ecuador para marcas de toda Latinoamérica y el resto del mundo: puedes pedirnos un servicio o combinarlos todos para que cada pieza encaje desde el primer día.
          </p>
          <ul className={shared.pills}>
            {index.map((i) => (
              <li key={i.href}>
                <Button href={i.href}>{i.label}</Button>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <Wave from="lemon" to="violet" />

      {/* 2-5 · BLOQUES DE SERVICIO (Violet, Lemon, Violet, Lemon) */}
      {blocks.map((b, i) => {
        const dark = i % 2 === 0;
        return (
          <Fragment key={b.id}>
            <section id={b.id} className={`section ${dark ? "section--dark " : ""}${styles.block}`} aria-labelledby={`${b.id}-title`}>
              <div className={`container ${styles.blockGrid} ${i % 2 === 1 ? styles.reverse : ""}`}>
                <Reveal className={styles.blockText}>
                  <h2 id={`${b.id}-title`} className={`title ${styles.blockTitle}`}>
                    <span className={styles.iconChip} aria-hidden="true"><ServiceIcon name={b.icon} /></span>
                    {b.title}
                  </h2>
                  <p>{b.intro}</p>
                  <h3 className="card-title">Qué incluye</h3>
                  <p>{b.includes}</p>
                  <h3 className="card-title">Ideal para</h3>
                  <p>{b.ideal}</p>
                  {b.together ? (
                    <>
                      <h3 className="card-title">{b.together.title}</h3>
                      <p>{b.together.text}</p>
                    </>
                  ) : null}
                  <Button href={b.link.href} className={styles.blockLink}>{b.link.label} →</Button>
                </Reveal>
                <Reveal className={styles.blockMedia}>
                  <Slot name={b.slot.name} variant="block" alt={b.slot.alt} className={styles.slot} />
                </Reveal>
              </div>
            </section>
            <Wave from={dark ? "violet" : "lemon"} to={dark ? "lemon" : "violet"} flip={i === 2} />
          </Fragment>
        );
      })}

      {/* 6 · SEO (Violet) */}
      <section id="seo" className={`section section--dark ${styles.block}`} aria-labelledby="seo-title">
        <div className="container">
          <Reveal className={styles.seoIntro}>
            <h2 id="seo-title" className={`title ${styles.blockTitle} ${styles.seoTitle}`}>
              <span className={styles.iconChip} aria-hidden="true"><ServiceIcon name="seo" /></span>
              Posicionamiento SEO
            </h2>
            <p className="lead">
              Un sitio bonito que nadie encuentra es como una tienda increíble en una calle sin salida. Trabajamos el posicionamiento web de tu marca para que aparezcas en Google —y en las respuestas de buscadores con inteligencia artificial— cuando tus clientes te buscan en tu país, en Latinoamérica o en el exterior.
            </p>
          </Reveal>
          <div className={styles.seoGrid}>
            {seoCards.map((c) => (
              <Reveal key={c.title}>
                <article className={shared.card}>
                  <h3 className="card-title">{c.title}</h3>
                  <p>{c.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
          <div className={styles.center}>
            <Button href="/contacto">Quiero mejorar mi posicionamiento →</Button>
          </div>
        </div>
      </section>
      <Wave from="violet" to="lemon" flip />

      {/* 7 · COMBINADO + CTA (Lemon) */}
      <section className={`section ${styles.closing}`}>
        <div className="container">
          <Reveal className={styles.combined}>
            <h2 className="title">Lo mejor viene combinado</h2>
            <p className="lead">
              Una web veloz con animaciones propias, un personaje 3D que guía a tus visitantes y SEO técnico desde la base: eso es lo que pasa cuando todos los servicios trabajan juntos. Cuéntanos qué necesitas y armamos una propuesta a tu medida.
            </p>
            <h3 className="card-title">Así trabajamos</h3>
            <p className="lead">
              La chispa (escuchamos tu idea), la forma (diseñamos y modelamos) y cobra vida (desarrollamos, animamos, lanzamos y posicionamos).
            </p>
            <Button href="/equipo">Conoce al equipo detrás de cada servicio →</Button>
          </Reveal>

          <Reveal>
            <aside className={shared.cta} aria-labelledby="cta-title">
              <h2 id="cta-title" className="title">¿Cuál necesitas tú?</h2>
              <p className="lead">
                Si todavía no lo tienes claro, no pasa nada. Escríbenos, te hacemos un par de preguntas y te recomendamos lo que de verdad le sirve a tu marca.
              </p>
              <div className={shared.ctaLinks}>
                <Button href="/contacto" icon={<PlaneIcon />}>Pedir mi propuesta</Button>
                <Button href={whatsappHref} variant="ghost">Escríbenos por WhatsApp →</Button>
              </div>
            </aside>
          </Reveal>
        </div>
      </section>
      <Wave from="lemon" to="violet" flip />
    </>
  );
}
