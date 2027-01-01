import { describe, it, expect } from 'vitest';
import { readdirSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

/**
 * Todo token `--ui-*` citado en DESIGN.md o PRODUCT.md tiene que estar
 * declarado en algún CSS de `src/`. Los documentos llegaron a citar
 * `--ui-ease-out` cuando el token se llama `--ui-easing-out`, y quien copiaba
 * de ahí se quedaba sin transición sin ningún error.
 *
 * Una familia (`--ui-range-*`) vale si existe al menos un token con ese
 * prefijo. Esta guarda mira nombres, no valores.
 */

const RAIZ = process.cwd();
const SRC = resolve(RAIZ, 'src');

const definidos = new Set(
  readdirSync(SRC, { recursive: true })
    .filter((ruta) => ruta.endsWith('.css'))
    .flatMap((ruta) => {
      const css = readFileSync(join(SRC, ruta), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
      return [...css.matchAll(/(--ui-[a-z0-9-]+)\s*:/g)].map((m) => m[1]);
    }),
);

describe.each(['DESIGN.md', 'PRODUCT.md'])('%s · los tokens citados existen', (doc) => {
  const citados = [
    ...new Set(
      [...readFileSync(resolve(RAIZ, doc), 'utf8').matchAll(/--ui-[a-z0-9-]+(\*)?/g)].map(
        (m) => m[0],
      ),
    ),
  ];

  it('se leen tokens del CSS y del documento', () => {
    expect(definidos.has('--ui-primary')).toBe(true);
    expect(citados.length).toBeGreaterThan(0);
  });

  it('ningún --ui-* citado falta en el CSS', () => {
    const inexistentes = citados.filter((token) =>
      token.endsWith('*')
        ? ![...definidos].some((d) => d.startsWith(token.slice(0, -1)))
        : !definidos.has(token),
    );
    expect(inexistentes, `${doc} cita tokens que ningún CSS de src/ declara`).toEqual([]);
  });
});
