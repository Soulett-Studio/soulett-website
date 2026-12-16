"use client";
import { useRef, useState, type KeyboardEvent } from "react";
import { services } from "@/content/site";
import { Button } from "./Button";
import { ArrowIcon, ServiceIcon } from "./Icons";
import styles from "./ServicesTabs.module.css";

/** Texto corto del tab según home.png. El título completo del copy va en el panel (H3). */
const tabLabel = ["Diseño UX/UI", "Desarrollo Web", "Motion Graphics", "Diseño 3D", "Posicionamiento SEO"];

export function ServicesTabs() {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKeyDown = (e: KeyboardEvent) => {
    const down = e.key === "ArrowDown" || e.key === "ArrowRight";
    const up = e.key === "ArrowUp" || e.key === "ArrowLeft";
    if (!down && !up) return;
    e.preventDefault();
    const next = (active + (down ? 1 : -1) + services.length) % services.length;
    setActive(next);
    refs.current[next]?.focus();
  };

  return (
    <div className={styles.wrap}>
      <div role="tablist" aria-label="Servicios" aria-orientation="vertical" className={styles.tabs} onKeyDown={onKeyDown}>
        {services.map((svc, i) => (
          <button
            key={svc.key}
            ref={(el) => { refs.current[i] = el; }}
            role="tab"
            id={`tab-${svc.key}`}
            aria-selected={i === active}
            aria-controls={`panel-${svc.key}`}
            tabIndex={i === active ? 0 : -1}
            className={styles.tab}
            onClick={() => setActive(i)}
          >
            <span className={styles.num}>{i + 1}</span>
            <span className={styles.label}>{tabLabel[i]}</span>
          </button>
        ))}
      </div>

      {services.map((svc, i) => (
        <div
          key={svc.key}
          role="tabpanel"
          id={`panel-${svc.key}`}
          aria-labelledby={`tab-${svc.key}`}
          hidden={i !== active}
          className={styles.card}
        >
          <ServiceIcon name={svc.key} className={styles.icon} />
          <h3 className="sr-only">{svc.title}</h3>
          <p>{svc.text}</p>
          <Button href={svc.href} variant="secondary" icon={<ArrowIcon />} className={styles.cardBtn}>
            {svc.cta}
          </Button>
        </div>
      ))}
    </div>
  );
}
