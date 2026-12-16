import type { Metadata } from "next";
import { Button } from "@/components/Button";
import { PlaneIcon } from "@/components/Icons";
import { PortfolioFilter } from "@/components/PortfolioFilter";
import { Reveal } from "@/components/Reveal";
import { Slot } from "@/components/Slot";
import { Wave } from "@/components/Wave";
import { pages, projects } from "@/content/site";
import shared from "../shared.module.css";
import styles from "./trabajos.module.css";

export const metadata: Metadata = {
  title: pages.trabajos.title,
  description: pages.trabajos.description,
  alternates: { canonical: pages.trabajos.path },
};

/** Enlace a una página de detalle o sitio externo. Sin destino real (placeholder) se muestra deshabilitado. */
function ProjectLink({ href, children }: { href: string; children: string }) {
  return (
    <Button href={href} variant="secondary" disabled={!href}>
      {children} →
    </Button>
  );
}

const caseHref = (slug?: string) => (slug ? `/trabajos/${slug}` : "");

/**
 * Secuencia (3 secciones, alterna Lemon/Violet/Lemon; el footer queda en Violet):
 * Hero L · Grilla filtrable (SSR completo) V · CTA L
 */
export default function Trabajos() {
  return (
    <>
      {/* 1 · HERO (Lemon) */}
      <section className={`section ${shared.pageHero}`} aria-labelledby="trabajos-title">
        <div className="container">
          <h1 id="trabajos-title" className="display">
            Portafolio de diseño web, motion y 3D que ya tienen alma
          </h1>
          <p className="lead">
            Cada proyecto de este portafolio empezó como una chispa. Aquí reunimos ejemplos de diseño web responsivo, desarrollo a medida, motion graphics, piezas de diseño 3D y experimentos de nuestro laboratorio creativo para marcas de toda Latinoamérica y otros mercados. Filtra por especialidad para ver cómo combinamos varias disciplinas en un mismo proyecto.
          </p>
        </div>
      </section>
      <Wave from="lemon" to="violet" />

      {/* 2 · GRILLA UNIFICADA DE CARDS CON FILTROS (Ultra Violet) */}
      <section className={`section section--dark ${styles.portfolio}`} aria-label="Portafolio de proyectos">
        {/* Anclas desde /servicios (#web, #motion, #3d, #lab) para aterrizar directo en los filtros */}
        <span id="web" className={styles.anchor} aria-hidden="true" />
        <span id="motion" className={styles.anchor} aria-hidden="true" />
        <span id="3d" className={styles.anchor} aria-hidden="true" />
        <span id="lab" className={styles.anchor} aria-hidden="true" />

        <div className="container">
          <PortfolioFilter>
            <div className={styles.grid}>
              {projects.map((p) => (
                <article
                  key={p.id}
                  data-card=""
                  data-tags={p.tags.map((t) => t.id).join(" ")}
                  className={`${shared.card} ${styles.projectCard}`}
                >
                  <div className={styles.media}>
                    <Slot name={p.slot} variant="block" alt={p.alt} className={styles.slot} />
                  </div>

                  <ul className={styles.tags} aria-label="Especialidades">
                    {p.tags.map((t) => (
                      <li key={t.id} className={styles.tag}>
                        {t.label}
                      </li>
                    ))}
                  </ul>

                  <h2 className="card-title">{p.title}</h2>
                  <p>{p.text}</p>

                  <div className={styles.links}>
                    {p.externalLink ? (
                      <ProjectLink href={p.externalLink.href}>{p.externalLink.label}</ProjectLink>
                    ) : (
                      <ProjectLink href={caseHref(p.slug)}>Ver caso completo</ProjectLink>
                    )}
                    {p.siteUrl !== undefined ? (
                      <ProjectLink href={p.siteUrl}>Visitar sitio</ProjectLink>
                    ) : null}
                  </div>
                </article>
              ))}
            </div>
          </PortfolioFilter>
        </div>
      </section>
      <Wave from="violet" to="lemon" flip />

      {/* 3 · CTA FINAL (Lemon) */}
      <section className={`section ${styles.closing}`}>
        <div className="container">
          <Reveal>
            <aside className={shared.cta} aria-labelledby="cta-title">
              <h2 id="cta-title" className="title">¿Tu proyecto será el siguiente?</h2>
              <p className="lead">
                Nos encantaría sumar tu marca a este portafolio. Cuéntanos tu idea y la llevamos de chispa a realidad.
              </p>
              <div className={shared.ctaLinks}>
                <Button href="/contacto" icon={<PlaneIcon />}>Quiero mi proyecto</Button>
                <Button href="/equipo" variant="ghost">Conoce al equipo →</Button>
              </div>
            </aside>
          </Reveal>
        </div>
      </section>
      <Wave from="lemon" to="violet" flip />
    </>
  );
}
