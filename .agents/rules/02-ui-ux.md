---
description: Sistema de diseño, paleta, tipografía, componentes CTA, copy y accesibilidad de Soulett Studio.
---

# 02 · UI / UX y Sistema de Diseño

## Fuentes de verdad (orden de prioridad)
1. `home.png` → composición, ritmo visual, márgenes, ondas y orden de secciones.
2. `COPY_SOULETT_STUDIO.md` → textos exactos, jerarquía H1/H2/H3, ALT y SEO. **Nunca inventar ni reescribir copy.**
3. `soulett-guia-diseno-web.md` → tokens de color, tipografía, formas y accesibilidad.

Si existe contradicción entre fuentes, reportarla al usuario en lugar de resolverla en silencio.

## Paleta y contraste (tokens en `src/app/globals.css`)
- Solo 5 colores mediante CSS variables (nunca HEX sueltos en componentes): `--lemon (#FEFACD)`, `--violet (#5F4A8B)`, `--cream (#FFCD93)`, `--lilac (#7057A3)` y `--brown (#736B71)`.
- Alternar fondos de sección únicamente entre **Lemon** y **Ultra Violet** (`.section--dark`), separados por la ola SVG animada (`Wave`). Footer siempre Ultra Violet.
- **Crema nunca como fondo de sección completa** (solo botones, chips, stickers y bloques pequeños).
- **Pares de texto prohibidos (<3:1)**: `Lemon↔Cream`, `Violet↔Brown`, `Violet↔Lilac`, `Brown↔Lilac`. `--brown` como texto solo sobre Lemon.

## Tipografía, formas y layout
- Display (`--font-display`, Bagel Fat One) para títulos y números grandes (`line-height: 1.05–1.1`, `letter-spacing: -0.01em`); cuerpo (`--font-body`, Chiron GoRound TC) a `1.6` con `max-width: 65ch`. Usar solo tokens `--fs-*`.
- Estética constante: contorno `--stroke` (`3px`), radio `--radius` (`32px`) o píldora (`--radius-pill`), sombra dura `--shadow` (`6px 6px 0`), espaciado en múltiplos de `8px` (`--space-*`).
- Margen lateral único mediante `.container` (`--page-gutter`). No declarar márgenes laterales ad hoc.

## Botones, assets y accesibilidad
- **Todo CTA** usa `<Button>` (`src/components/Button.tsx`): sobre Lemon usar `primary` o `secondary`; sobre Violet (`.section--dark` / `.cta`) usar `primary` o `ghost` (nunca `secondary`).
- Assets pendientes: usar `<Slot name="..." />` (`src/components/Slot.tsx`); no inventar ilustraciones ni logos.
- Accesibilidad y rendimiento: un solo `<h1>` por página, contraste AA mínimo, `:focus-visible` de 3px, `aria-hidden="true"` en decoración, soporte de teclado (`aria-pressed` en `FlipCard`) y respeto estricto a `prefers-reduced-motion`.
- Objetivos Core Web Vitals: Lighthouse móvil ≥ 90, LCP < 2.5s, CLS < 0.1, INP < 200ms.
