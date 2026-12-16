---
description: Flujo de Git, commits, higiene del repositorio y protocolo de verificación/testing en soulett-website.
---

# 03 · Git y Testing / Verificación

## Flujo de Git
- Trabajar en ramas descriptivas (`feat/...`, `fix/...`, `chore/...`), evitando commits directos a `main`.
- Commits atómicos, en español y enfocados en el propósito del cambio (p. ej. `Ajustes de ola, botones y margen lateral`).
- Revisar `git status` y `git diff` antes de commitear; no incluir archivos temporales, credenciales (`.env*`), `.next/` ni `node_modules/`.
- Mantener `AGENTS.md` limpio y versionado (Next.js 16 lo regenera en `next dev`).

## Verificación obligatoria (estado actual sin runner de tests)
`package.json` expone actualmente `dev`, `build` y `start` (sin ESLint ni test runner configurado). Antes de dar cualquier cambio por terminado, ejecutar y confirmar sin errores:

1. **Chequeo de tipos**: `npx tsc --noEmit`
2. **Build de producción**: `npm run build`
3. **Verificación visual y funcional** en `npm run dev`:
   - Comparar desktop (`1728px`) y móvil contra `home.png` (sin overflow horizontal ni saltos de layout).
   - Probar navegación por teclado (`Tab`, `:focus-visible`), `ServicesTabs`, `FlipCard` y envío/validación de `ContactForm` (`POST /api/contacto` incluyendo estados `422` y `200`).
   - Verificar comportamiento con `prefers-reduced-motion: reduce` (olas y animaciones en pausa).

## Lineamientos si se incorporan tests automatizados
- **Unit / API** (Vitest o `node:test`): priorizar la validación/saneamiento y honeypot de `src/app/api/contacto/route.ts` y utilidades puras.
- **E2E / Accesibilidad** (Playwright): cubrir carga de las 6 rutas (`/`, `/servicios`, `/trabajos`, `/equipo`, `/contacto`, `/privacidad`), envío de formulario y ausencia de regresiones de contraste/foco.
- No añadir frameworks de testing pesados salvo necesidad explícita del proyecto.
