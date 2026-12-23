import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

/**
 * `gu-spin` (el spinner de `Button loading` y `ConfirmDialog loading`) respeta
 * «reducir movimiento» y los tokens de movimiento.
 *
 * Vive en `scripts/` y no junto a `src/__tests__/sin-texto-fijo-de-carga.test.ts`
 * por lo mismo que `suelo-tipografico-css.test.mjs`: en vitest el CSS importado
 * por el bundler llega vacío, y `src` no lleva `@types/node`.
 *
 * Por qué importa: el look 2 de Estadio (gundo-ecommerce-ui,
 * `estadio-look2-motion.guard.test.ts`) exige que todo movimiento viva en
 * `prefers-reduced-motion: no-preference`, salga de `--ui-duration-*` /
 * `--ui-easing-*` y anime solo `transform`/`opacity`. Un botón de la librería
 * no puede saltarse eso desde dentro.
 */

const CSS = readFileSync(resolve(process.cwd(), 'src/animations.css'), 'utf8').replace(
  /\/\*[\s\S]*?\*\//g,
  '',
);
const TEMA = readFileSync(resolve(process.cwd(), 'src/theme.css'), 'utf8');

describe('gu-spin · movimiento del spinner de carga', () => {
  it('el archivo se lee de verdad', () => {
    expect(CSS).toContain('.gu-shimmer');
    expect(CSS).toMatch(/\.gu-spin\s*\{/);
  });

  it('solo anima dentro de prefers-reduced-motion: no-preference, por token', () => {
    const bloque =
      /@media\s*\(prefers-reduced-motion:\s*no-preference\)\s*\{\s*\.gu-spin\s*\{([^}]*)\}/.exec(CSS);
    expect(bloque, '.gu-spin tiene que vivir dentro de no-preference').not.toBeNull();
    expect(bloque[1]).toMatch(/var\(--ui-duration-spin\b/);
    expect(bloque[1]).toMatch(/var\(--ui-easing-linear\b/);
    // Ninguna otra regla .gu-spin fuera de ese bloque.
    expect(CSS.match(/\.gu-spin\s*\{/g)).toHaveLength(1);
  });

  it('el keyframe solo toca transform', () => {
    const kf = /@keyframes\s+gu-spin-kf\s*\{([\s\S]*?\})\s*\}/.exec(CSS);
    expect(kf).not.toBeNull();
    const props = [...kf[1].matchAll(/([a-z-]+)\s*:/g)].map((m) => m[1]);
    expect(props.length).toBeGreaterThan(0);
    expect(new Set(props)).toEqual(new Set(['transform']));
  });

  it('los tokens que usa existen en theme.css', () => {
    expect(TEMA).toMatch(/--ui-duration-spin:\s*\d+ms;/);
    expect(TEMA).toMatch(/--ui-easing-linear:\s*linear;/);
  });
});
