# PRODUCT — @gundo/ui

## Register

**product** — `@gundo/ui` SIRVE al producto. Esta library no es brand-facing por sí misma; es el sistema de componentes que consume cada uno de los productos GUNDO (la lista vigente está en `scripts/consumers.json`). Las decisiones de diseño priorizan claridad funcional, accesibilidad y consistencia cross-product sobre expresividad de marca.

## Users

Dos audiencias distintas:

### 1. Developers consumers (audiencia primaria)
- **Quién**: quienes mantienen los productos GUNDO
- **Necesidad**: importar componentes con API consistente, tipos TypeScript correctos y tokens CSS para tematizar
- **Doloridos comunes**: APIs duales/legacy aliases, componentes one-off creados en consumers en vez de reusar el library, drift de spacing/colores

### 2. End-users finales (audiencia secundaria, vía consumers)
- **B2C**: usuarios finales en wellness/nutrición — necesitan claridad emocional, motion que dé sensación de "alive", trust signals, copy en español neutro
- **B2B**: founders/operators/teams — necesitan densidad de información, navegación rápida, focus visible, atajos de teclado

## Brand

- **Posicionamiento**: "Health/nutrition SaaS con AI ultrapersonalización" — Gundo Health & Food
- **Personalidad**: técnico-premium, no enterprise gris ni consumer cute. Más cercano a Linear / Vercel / Stripe que a Mailchimp / Notion / Headspace
- **Color signature**: GUNDO green `#67C728` (vivo, vegetal pero no flat), `--ui-gradient` (manda `src/theme.css`: `#24495A` → `#36852C` en oscuro, `#08563E` → `#428417` en claro)
- **Surface signature**: dark-first charcoal `#292E37`, NO pure black — siempre con tinte tibio. Light theme es opt-in
- **Typography signature**: **Montserrat** para texto, **Quicksand** display para headings hero/marketing/B2C delight. JetBrains Mono para code/data densa

## Tone

- **B2C**: emocional pero medido. No hyped, no cute. Español neutro con «tú»
- **B2B**: directo, técnico, accionable. Español neutro con «tú», también en producto interno
- **Errores**: específicos y con path de recuperación. Nunca "Algo salió mal"
- **Empty states**: invitan a actuar, no se disculpan
- **Loading**: nunca "Loading..." pelado — siempre con contexto de qué se está cargando

## Anti-references

Lo que GUNDO **NO** quiere parecerse:

- **Mailchimp / SurveyMonkey** — colorful flat illustrations, friendly mascot energy
- **Bootstrap default** — round-everywhere, primary blue, generic shadows
- **Material Design** — ripples, FABs por todos lados, elevated cards everywhere
- **Tailwind UI tutorial slop** — gradient cards `from-purple-500 to-pink-500`, headings con `uppercase tracking-wider`, hero con avatar circles + names overlapping
- **Notion** — todo blanco, ícono de página al lado de cada cosa, gris suave que pierde jerarquía
- **Headspace / Calm** — pastels, blobs orgánicos, overcalming aesthetic — no es nuestro espíritu

## Strategic principles

### 1. Token over hardcoded
Cualquier color, spacing, radius, font-size que NO venga de un token `--ui-*` es drift. Es el rule más estricto y el que más se viola.

### 2. Dark-first, light opt-in
Default dark theme. Light theme via `.theme-light` class — pero diseñamos primero en dark, luego validamos light. Los componentes deben funcionar en ambos sin pixel-pushing por theme.

### 3. Componentes reusables > one-offs
Antes de crear nuevo componente en cualquier consumer: buscar en `@gundo/ui`. Si existe parecido, extender. Si no existe pero el patrón se repite, crear aquí. **Nunca** componente one-off cuando hay alternativa generalizable.

### 4. Accesibilidad WCAG 2.1 AA es baseline, no feature
Focus visible siempre. Keyboard navigation siempre. ARIA correctos. Contrast mínimo 4.5:1 (3:1 para large text). Tests axe-core, guardas de contraste y skill `/a11y` cubren esto.

### 5. Motion sirve, no decora
Easing custom desde tokens (`--ui-easing-out`, `--ui-easing-in-out`), no `ease-in-out` de Tailwind defaults. Duraciones ≤300ms para UI. Respeto `prefers-reduced-motion`. Movimiento mínimo en acciones de teclado de alta frecuencia (CommandPalette).

### 6. Tabular-nums donde haya números
KPIs, prices, stats, percentages — siempre con `tabular-nums` para evitar wobble cuando cambian.

### 7. Consistencia cross-product gana sobre flexibilidad por consumer
Si Radar quiere un Button distinto, primero discutir si es nueva variant del Button compartido. Solo crear local si la variante no aplica a ningún otro producto.

### 8. Se consume como paquete versionado
`@jplannnou/gundo-ui` se publica en GitHub Packages al fusionar en `main`. Un cambio no llega solo a un consumer: hay que subir la versión en su `package.json`.

## Notas operativas

- Repo: `jplannnou/gundo-ui` en GitHub
- Tests: Vitest + Testing Library (`pnpm test`), con a11y vía axe-core, y tests en Chromium (`pnpm test:browser`)
- Gallery live: https://jplannnou.github.io/gundo-ui/
- Consumers: manda `scripts/consumers.json`
- Stack: React 19 + TypeScript strict + CSS Custom Properties + Tailwind 4
