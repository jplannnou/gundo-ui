# DESIGN — @gundo/ui

Design system canónico. Source of truth: `src/theme.css` (y `src/themes/*.css` para los temas de marca). Este documento explica intent + reglas de uso por encima de los tokens: si un valor de aquí no coincide con el CSS, manda el CSS.

## Color

Las tablas muestran el tema por defecto (oscuro, `:root`). Manda `src/theme.css`, que además define los valores de `.theme-light`.

### Brand
| Token | Hex | Uso |
|-------|-----|-----|
| `--ui-primary` | `#67C728` | Primary actions, brand accent — GUNDO green vivo |
| `--ui-primary-hover` | `#5ab322` | Estado hover de primary |
| `--ui-primary-soft` | `rgb(103 199 40 / 0.11)` | Backgrounds sutiles, badges, soft fills |
| `--ui-secondary` | `#08563E` | Deep dark green — auth, cabezales, brand-heavy |
| `--ui-tertiary` | `#24495A` | Dark teal — alternative depth, charts |
| `--ui-gradient` | `linear-gradient(135deg, #24495A, #36852C)` | Hero CTAs, marketing surfaces |

### Surface (dark-first)
| Token | Valor | Uso |
|-------|-------|-----|
| `--ui-surface` | `#292E37` | Background base. **NUNCA `#000` ni `#1a1a1a`** — debe tener tinte cálido |
| `--ui-surface-raised` | `rgb(255 255 255 / 0.04)` | Cards sobre surface, inputs |
| `--ui-surface-hover` | `rgb(255 255 255 / 0.07)` | Hover de listas/items clickeables |

### Text
| Token | Valor | Uso |
|-------|-------|-----|
| `--ui-text` | `#F2F4F3` | Texto primario — warm off-white, no pure white |
| `--ui-text-secondary` | `#b0b8c4` | Subtítulos, metadata |
| `--ui-text-muted` | `#9aa4b2` | Texto atenuado; cumple AA sobre la superficie oscura, también en texto normal |

### Semantic
| Token | `:root` | `.theme-light` |
|-------|---------|----------------|
| `--ui-success` | `#22c55e` | `#166534` |
| `--ui-error` | `#f87171` | `#b91c1c` |
| `--ui-warning` | `#f59e0b` | `#92400e` |
| `--ui-info` | `#60a5fa` | `#1d4ed8` |

Cada uno tiene su variante `-soft`. Manda `src/theme.css`. El texto sobre su propio fondo `-soft` usa las reglas de pares de `src/ui-classes.css`.

Hay además familias propias para canales (`--ui-channel-*`), rangos de salud (`--ui-range-*`), macros (`--ui-macro-*`), tooltip (`--ui-tooltip-*`) y código (`--ui-code-*`).

### Reglas de uso color
1. **Nunca hardcodear hex** — siempre `var(--ui-*)`
2. **Nunca pure black/white** — usar surface y text tokens
3. **Color tiene significado consistente** — success siempre verde semantic, error siempre rojo, el color de marca siempre vía `--ui-primary` (en el tema claro es `#08563E`). No mezclar.
4. **Soft variants para fills sutiles** — `*-soft` es el background bajo, el color base es el texto/border
5. **Gray on color = no** — texto sobre fondo coloreado debe ser variante del mismo color o transparency, no `text-muted`

## Typography

### Families
- **`--ui-font-family`** Montserrat — texto, body, UI labels (default)
- **`--ui-font-display`** Quicksand — headings hero, marketing, números KPI hero, B2C delight
- **`--ui-font-mono`** JetBrains Mono — code, data tables densa, IDs
- **`--ui-font-serif`** serif del sistema — superficies B2C editoriales, nunca en dashboards

### Scale
```
--ui-font-size-xs:   0.75rem  (12px)  — captions, metadata
--ui-font-size-sm:   0.875rem (14px)  — small UI text
--ui-font-size-base: 1rem     (16px)  — body
--ui-font-size-lg:   1.125rem (18px)  — emphasized body
--ui-font-size-xl:   1.25rem  (20px)  — section titles
--ui-font-size-2xl:  1.5rem   (24px)  — page titles, KPI standard
--ui-font-size-3xl:  1.875rem (30px)  — display
--ui-font-size-4xl:  2.25rem  (36px)  — display
--ui-font-size-5xl:  3rem     (48px)  — display
```

### Reglas tipografía
1. **Sentence case por default**, NO uppercase tracking-wider en headings (anti-pattern de dashboards 2018)
2. **Tabular-nums siempre** que haya números: KPIs, prices, percentages, counters
3. **Line-height** `--ui-line-height-tight` (1.25) headings, `--ui-line-height-normal` (1.5) body, `--ui-line-height-relaxed` (1.75) marketing prose
4. **Font weight** scale (`--ui-font-weight-*`): 400 normal / 500 medium / 600 semibold / 700 bold. **Evitar 800-900** — no son parte del system
5. **Quicksand para hero numbers** B2C (bienestar, marketing). Montserrat semibold/bold para data dashboards (Engine, Radar, Finance, Command Center)
6. **Body text mínimo 14px** mobile, 16px desktop

## Spacing

Manda `src/theme.css` (rejilla de 4px):

```
--ui-spacing-1:  0.25rem  (4px)
--ui-spacing-2:  0.5rem   (8px)
--ui-spacing-3:  0.75rem  (12px)
--ui-spacing-4:  1rem     (16px)
--ui-spacing-5:  1.25rem  (20px)
--ui-spacing-6:  1.5rem   (24px)
--ui-spacing-8:  2rem     (32px)
--ui-spacing-10: 2.5rem   (40px)
--ui-spacing-12: 3rem     (48px)
--ui-spacing-16: 4rem     (64px)
--ui-spacing-20: 5rem     (80px)
```

**Regla:** todo gap, padding, margin usa un valor de esta escala. `mt-7` (28px) o gaps de 13px o 18px = drift, no permitido.

## Border radius

```
--ui-radius-sm:   0.25rem  (4px)   — badges, tags chicos
--ui-radius-md:   0.5rem   (8px)   — buttons, inputs, small cards
--ui-radius-lg:   0.75rem  (12px)  — cards estándar
--ui-radius-xl:   1rem     (16px)  — hero cards, modals
--ui-radius-2xl:  1.5rem   (24px)  — temas de marca (ningún componente base lo usa)
--ui-radius-full: 9999px            — avatars, pills, circles
```

## Elevation (shadows)

Con valores propios en tema oscuro y claro (manda `src/theme.css`):
- `--ui-shadow-sm` — cards en reposo
- `--ui-shadow-md` — cards on hover, dropdowns
- `--ui-shadow-lg` — modals, drawers
- `--ui-shadow-xl` — el nivel más alto
- `--ui-shadow-glow` — brillo de marca, solo momentos hero o de conversión

Light theme overrides para mantener perceptual depth (no usar mismas opacities que dark).

## Motion

Los valores de CSS mandan en `src/theme.css`; los de Motion (JS), en `src/motion/tokens.ts`.

### Easing tokens
```
--ui-easing-linear: linear
--ui-easing-in:     cubic-bezier(0.4, 0, 1, 1)
--ui-easing-out:    cubic-bezier(0, 0, 0.2, 1)
--ui-easing-in-out: cubic-bezier(0.4, 0, 0.2, 1)
--ui-easing-spring: cubic-bezier(0.34, 1.56, 0.64, 1)  — celebraciones, solo transform
```

**Regla Emil:** los easings built-in de CSS son débiles. Usar siempre los tokens del system, no `ease-in-out` de Tailwind directo.

### Duration
- `--ui-duration-fast` 150ms — button press, hover color
- `--ui-duration-normal` 200ms — dropdowns, tooltips, popovers
- `--ui-duration-slow` 300ms — modals, drawers, page transitions
- `--ui-duration-reveal` 400ms — scroll reveals
- `--ui-duration-highlight` 500ms — pulsos de atención
- `--ui-duration-spin` 1000ms — una vuelta de spinner

**Cap:** UI animations ≤300ms. Excepción: reveals, pulsos, spinners y storytelling de marketing/onboarding.

### Reglas motion
1. **Acciones de teclado de alta frecuencia: movimiento mínimo** — CommandPalette abre y cierra con una transición corta de 200ms (`src/native-overlays.css`).
2. **Ease-out para enter** (responsive feel), **ease-in-out para movement on screen**, **ease para hover/color**
3. **Nunca `ease-in`** para UI — siente lento
4. **`prefers-reduced-motion`** respetado — usar `useReducedMotion()` hook
5. **Springs (Motion lib)** para drag, gestures, mouse-tracking decorativo. Usar los presets `spring` de `src/motion/tokens.ts`
6. **Tabular-nums + cross-fade** en value changes (KPIs, counters)

## Component conventions

### API
- Polimorfismo via `as` prop cuando relevante (`VisuallyHidden`, `InlineEdit`)
- Compound components para piezas complejas (`Sidebar` con `SidebarHeader`, `SidebarContent`, etc.)
- TypeScript strict — todas las props tipadas, exports de tipos junto al componente
- `className` siempre disponible para extender styling
- Forwards `ref` cuando aplica (p. ej. `Button`, `Input`)

### Composición
- **Dashboard** = `KpiCard` row + chart wrappers + `DataTable`
- **Settings** = `Stack` vertical + `FormField` + `SaveBar` sticky
- **List view** = `FilterBar` + `DataTable` o `Card` grid + `Pagination`
- **Detail view** = `DetailHeader` + `DetailTabs` + content
- **Onboarding** = `StepWizard` + `MagicLinkAuth`

### Estados interactivos requeridos
Cada componente interactivo tiene: default / hover / focus-visible / active / disabled / loading / error / success.

Falta de cualquiera = bug pre-merge.

## Accesibilidad

- **Focus ring**: clase `.ui-focus-ring` con `--ui-focus-ring-width` (2px), `--ui-focus-ring-color` (`--ui-primary`) y `--ui-focus-ring-offset` (2px) — visible en TODO interactive element
- **Keyboard navigation**: arrow keys en DropdownMenu/SegmentedControl/Tabs/RadioGroup/NumberInput/DatePicker/CommandPalette
- **Focus trapping**: Modal/Drawer/Sheet/CommandPalette via `<dialog>` nativo (`useNativeDialog`); AppShell e ImageGallery via `useFocusTrap`
- **ARIA**: `role`, `aria-label`, `aria-live` correctos
- **Tests**: axe-core automatizados y guardas de contraste en `scripts/__tests__/`, además skill `/a11y` para contrast/keyboard/checklist

## Light vs Dark

Default: dark. Light vía `.theme-light` class en root o `<ThemeProvider>`. Los temas de marca viven en `src/themes/` (p. ej. `estadio.css`).

Reglas:
1. Componentes deben funcionar en ambos sin if/else por theme
2. Light theme override solo de tokens — no override de layout/spacing
3. Shadows distintos por theme (dark usa sombras más opacas)
4. El contraste se vigila con las guardas de `scripts/__tests__/`; no lo supongas en paletas propias

## Iconos

- Source: `lucide-react` re-exportado via `src/icons.ts`
- Tamaños estándar: `size-3` (12px) inline, `size-4` (16px) UI default, `size-5` (20px) prominent, `size-6` (24px) hero
- Color: heredan `currentColor` — no hardcodear color en svg

## Charts

- Wrappers en `src/charts/` (peerDep recharts)
- Color tokens dedicados: `chartColors` (8 colores, manda `src/ChartTheme.tsx`) y `chartThemeConfig`
- Tooltip: usar `GundoTooltip` o `ChartTooltip`, no recharts default

## Anti-patterns documentados

| Anti-pattern | Por qué evitarlo | Hacer en su lugar |
|--------------|------------------|--------------------|
| `text-xs uppercase tracking-wider` headings | Dashboard 2018 | `text-sm font-medium` con `--ui-text-muted`, sentence case |
| Gradient cards `from-purple to-pink` | Tailwind tutorial slop | Solid surfaces + 1 brand accent |
| Pure white `#fff` text | Lavado, no GUNDO | `var(--ui-text)` `#F2F4F3` |
| `border border-gray-300` | Hardcoded fuera del theme | `var(--ui-border)` |
| `transition-all duration-300` | Performance + spec vaga | Especificar property: `transition-transform duration-200 ease-[var(--ui-easing-out)]` |
| Trend "↑ 12%" plain text | Loses visual weight | Pill: fondo `--ui-success-soft`, texto `--ui-success`, `rounded-full px-2` |
| Múltiples API aliases (`title` + `label`) | Compatibility creep | Una API canónica, deprecar el resto |
