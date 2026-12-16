"use client";

import { useEffect, useState, type ReactNode } from "react";
import { portfolioFilters, type PortfolioFilterId } from "@/content/site";
import styles from "./PortfolioFilter.module.css";

const HASH_TO_FILTER: Record<string, PortfolioFilterId> = {
  web: "diseno-web",
  "diseno-web": "diseno-web",
  desarrollo: "desarrollo",
  motion: "motion",
  "3d": "3d",
  seo: "seo",
  lab: "lab",
};

function filterFromHash(rawHash: string): PortfolioFilterId {
  const clean = rawHash.replace(/^#/, "").toLowerCase();
  return HASH_TO_FILTER[clean] ?? "todos";
}

/**
 * Barra de chips filtrable en cliente sobre cards renderizadas en servidor (SSR).
 * Soporta anclas #web, #motion, #3d y #lab desde /servicios sin usar parámetros ?tag=.
 */
export function PortfolioFilter({ children }: { children: ReactNode }) {
  const [active, setActive] = useState<PortfolioFilterId>("todos");

  useEffect(() => {
    const sync = () => {
      const next = filterFromHash(window.location.hash);
      setActive(next);
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  function onSelect(id: PortfolioFilterId, hash?: string) {
    setActive(id);
    const nextUrl = hash ? `${window.location.pathname}#${hash}` : window.location.pathname;
    window.history.replaceState(null, "", nextUrl);
  }

  const activeLabel = portfolioFilters.find((f) => f.id === active)?.label ?? "Todos";

  return (
    <div className={styles.wrapper} data-filter={active}>
      <div role="group" aria-label="Filtrar proyectos por especialidad" className={styles.bar}>
        {portfolioFilters.map((f) => {
          const pressed = active === f.id;
          return (
            <button
              key={f.id}
              type="button"
              className={styles.chip}
              aria-pressed={pressed}
              onClick={() => onSelect(f.id, f.hash)}
            >
              {f.label}
            </button>
          );
        })}
      </div>

      <p className="sr-only" role="status" aria-live="polite">
        Filtro activo: {activeLabel}
      </p>

      {children}
    </div>
  );
}
