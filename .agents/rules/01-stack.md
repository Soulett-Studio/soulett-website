---
description: Stack técnico, arquitectura Next.js 16 + React 19 + TypeScript 7 y convenciones de código de Soulett Studio.
---

# 01 · Stack y Arquitectura (`soulett-website`)

## Stack actual (`package.json`)
- **Framework**: Next.js `^16.5.0` (App Router en `src/app/`).
- **UI**: React `^19.3.1` y React DOM `^19.3.1`.
- **Lenguaje**: TypeScript `^7.0.2` con `strict: true`, `allowJs: false` y alias `@/*` → `./src/*`.
- **Animación**: CSS nativo prioritario; `motion` `^15.0.1` solo cuando CSS no baste.
- **Estilos**: CSS global con variables (`src/app/globals.css`) + CSS Modules (`*.module.css`). **Prohibido instalar o usar Tailwind CSS** o librerías CSS-in-JS.
- **Runtime / Gestor**: Node.js (v24+) y `npm` (`package-lock.json`).

## Convenciones Next.js 16 y React 19
- Consultar `node_modules/next/dist/docs/` ante APIs o breaking changes de Next.js 16 antes de asumir comportamientos de versiones anteriores.
- **Server Components por defecto**: todo el texto y estructura de páginas vive en RSC para SEO. Usar `"use client"` únicamente en islas interactivas mínimas (`ContactForm`, `FlipCard`, `PortfolioFilter`, `ServicesTabs`, `WaveMotion`).
- **Fuentes**: cargar únicamente `Bagel_Fat_One` (400) y `Chiron_GoRound_TC` (400, 700) mediante `next/font/google` en `src/app/layout.tsx`.
- **Motion ligero**: seguir el orden `CSS puro` > `CSS keyframes` > `motion` (`LazyMotion` + `m`, nunca `motion.div`). Animar solo `transform` y `opacity` (excepción: morph SMIL del trazo `d` en `Wave`).

## Organización del código
- `src/app/`: rutas (`/`, `/servicios`, `/trabajos`, `/equipo`, `/contacto`, `/privacidad`), `globals.css` y `shared.module.css`.
- `src/app/api/contacto/route.ts`: Route Handler (`runtime = "nodejs"`), validación/saneamiento en servidor, honeypot y reenvío opcional a `CONTACT_WEBHOOK_URL`.
- `src/components/`: componentes reutilizables con su `.module.css` contiguo cuando requieran estilos locales.
- `src/content/site.ts`: metadatos SEO, datos de contacto y contenido estructurado centralizado.
- No añadir nuevas dependencias en `package.json` sin justificación clara y aprobación previa.
