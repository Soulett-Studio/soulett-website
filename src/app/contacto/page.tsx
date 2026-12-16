import type { Metadata } from "next";
import { Button } from "@/components/Button";
import { ContactForm } from "@/components/ContactForm";
import { InstagramIcon, MailIcon, PlaneIcon, TikTokIcon, WhatsAppIcon } from "@/components/Icons";
import { Reveal } from "@/components/Reveal";
import { Wave } from "@/components/Wave";
import { pages, site, whatsappHref } from "@/content/site";
import shared from "../shared.module.css";
import styles from "./contacto.module.css";

export const metadata: Metadata = {
  title: pages.contacto.title,
  description: pages.contacto.description,
  alternates: { canonical: pages.contacto.path },
};

const faqs = [
  {
    q: "¿Cuál es el precio de una página web?",
    a: `El precio de una página web depende del alcance y de lo que necesites: no es lo mismo una landing page que un sitio corporativo, una tienda en línea o una web con animaciones 3D interactivas. Nuestros proyectos a medida parten ${site.minPriceUsd} y te enviamos una propuesta escrita con alcance y precio cerrado sin compromiso, para que tengas claridad total sobre los precios de diseño web desde el inicio.`,
  },
  {
    q: "¿Cuánto tiempo toma hacer mi proyecto?",
    a: `Cada proyecto es distinto, pero en promedio un sitio web a medida toma entre ${site.estimatedWeeks} desde la definición de contenidos y aprobación del diseño. Al cotizar te compartimos un cronograma claro por etapas para que sepas exactamente qué esperar y cuándo.`,
  },
  {
    q: "¿Trabajan con clientes fuera de Ecuador y en toda Latinoamérica?",
    a: "¡Claro! Todo nuestro proceso funciona 100% en línea: reuniones por videollamada en sincronía horaria, avances compartidos y entregas digitales. Atendemos a marcas y emprendedores en Ecuador, toda Latinoamérica y el resto del mundo.",
  },
  {
    q: "¿Y si todavía no tengo clara mi idea?",
    a: "Perfecto, para eso estamos. Nuestro proceso empieza justo ahí: en la chispa. Te ayudamos a darle forma antes de empezar a construir.",
  },
  {
    q: "¿Mi página web aparecerá en Google?",
    a: "Todos nuestros sitios se construyen con SEO técnico desde la base (velocidad optimizada, estructura semántica, datos estructurados y conexión con Search Console). Si además quieres trabajar el posicionamiento en Google a fondo, también te ayudamos con eso.",
  },
];

/**
 * Secuencia (3 secciones, alterna Lemon/Violet/Lemon; el footer queda en Violet):
 * Hero + formulario L · Otras formas V · Preguntas frecuentes + CTA L
 */
export default function Contacto() {
  return (
    <>
      {/* 1 · HERO + FORMULARIO (Lemon) */}
      <section className={`section ${shared.pageHero} ${styles.hero}`} aria-labelledby="contacto-title">
        <div className="container">
          <h1 id="contacto-title" className="display">Cotiza tu página web, animación o 3D: hablemos de tu idea</h1>
          <p className="lead">
            No importa si tienes todo clarísimo o solo una corazonada. ¿Buscabas una agencia o empresa de diseño web? Somos algo mejor: un estudio creativo cercano donde hablas directo con quien diseña, programa y anima tu proyecto. Trabajamos 100% en remoto desde Ecuador para toda Latinoamérica; escríbenos para conocer el precio de tu página web a medida, animación o proyecto 3D y armamos juntos el camino.
          </p>
          <div id="formulario" className={styles.formSection}>
            <h2 className={`title ${styles.formTitle}`}>Escríbenos</h2>
            <ContactForm whatsappHref={whatsappHref} />
          </div>
        </div>
      </section>
      <Wave from="lemon" to="violet" />

      {/* 2 · OTRAS FORMAS DE ENCONTRARNOS (Violet) */}
      <section className={`section section--dark ${styles.block}`} aria-labelledby="otras-title">
        <div className="container">
          <h2 id="otras-title" className={`title ${styles.blockTitle}`}>Otras formas de encontrarnos</h2>
          <div className={styles.waysGrid}>
            <Reveal>
              <article className={`${shared.card} ${styles.way}`}>
                <span className={styles.iconChip} aria-hidden="true"><WhatsAppIcon /></span>
                <h3 className="card-title">WhatsApp</h3>
                <p>La forma más rápida de hablar con nosotros.</p>
                <Button href={whatsappHref} variant="secondary" icon={<WhatsAppIcon />}>Escríbenos por WhatsApp →</Button>
              </article>
            </Reveal>
            <Reveal>
              <article className={`${shared.card} ${styles.way}`}>
                <span className={styles.iconChip} aria-hidden="true"><MailIcon /></span>
                <h3 className="card-title">Correo</h3>
                <p>Para propuestas, briefs o cuando quieras contarnos todo con calma.</p>
                <Button href={`mailto:${site.email}`} variant="secondary" icon={<MailIcon />}>{site.email}</Button>
              </article>
            </Reveal>
            <Reveal>
              <article className={`${shared.card} ${styles.way}`}>
                <h3 className="card-title">Redes sociales</h3>
                <p>Mira a Kirari, Rinkaku e Ika en acción y entérate de lo que estamos creando.</p>
                <ul>
                  <li>
                    <Button href={`https://instagram.com/${site.instagram}`} variant="secondary" icon={<InstagramIcon />}>Instagram</Button>
                  </li>
                  <li>
                    <Button href={`https://tiktok.com/@${site.tiktok}`} variant="secondary" icon={<TikTokIcon />}>TikTok</Button>
                  </li>
                </ul>
              </article>
            </Reveal>
            <Reveal>
              <article className={`${shared.card} ${styles.way}`}>
                <h3 className="card-title">Desde Ecuador, para toda Latinoamérica y el mundo</h3>
                <p>Nuestro estudio trabaja desde Ecuador de forma 100% remota con marcas y emprendedores de toda Latinoamérica y cualquier lugar del mundo.</p>
              </article>
            </Reveal>
          </div>
        </div>
      </section>
      <Wave from="violet" to="lemon" flip />

      {/* 3 · PREGUNTAS FRECUENTES + CTA (Lemon) */}
      <section className={`section ${styles.closing}`} aria-labelledby="faq-title">
        <div className="container">
          <Reveal>
            <h2 id="faq-title" className={`title ${styles.blockTitle}`}>Preguntas frecuentes (FAQ)</h2>
            <div className={styles.faq}>
              {faqs.map((f) => (
                <div key={f.q}>
                  <h3 className="card-title">{f.q}</h3>
                  <p>{f.a}</p>
                </div>
              ))}
            </div>
          </Reveal>
          <Reveal>
            <aside className={shared.cta} aria-label="Enviar mi idea">
              <Button href="#formulario" icon={<PlaneIcon />}>Enviar mi idea</Button>
            </aside>
          </Reveal>
        </div>
      </section>
      <Wave from="lemon" to="violet" flip />
    </>
  );
}
