/// <reference types="vite/client" />
import { describe, it, expect } from 'vitest';

/**
 * Guarda: el DS no pinta textos fijos de «cargando» en inglés.
 *
 * QUÉ VIGILA
 * 1. Ningún componente escribe `Loading...`, `Saving…`, `Sending...` y
 *    similares, ni como texto JSX ni como literal.
 * 2. Ningún componente cambia su etiqueta por un literal según un flag de carga
 *    (`loading ? 'Algo' : label`): el texto lo pone el consumidor, que es quien
 *    sabe el idioma. El patrón correcto es conservar `children`/la etiqueta y
 *    aceptar un `loadingText`/`loadingLabel` opcional.
 *
 * La mitad CSS (que `gu-spin` solo anime con movimiento permitido, por token y
 * solo `transform`) vive en `scripts/__tests__/gu-spin-css.test.mjs`: el CSS
 * importado por el bundler llega vacío en vitest.
 *
 * POR QUÉ EXISTE
 * `Button loading` y `ConfirmDialog loading` sustituían el texto del botón por
 * un «Loading...» fijo. En las apps en español el botón perdía su texto: el
 * «Enviando…» del aviso «Confirma tu correo» de Estadio no se veía nunca
 * (gundo-ecommerce-ui#2882 lo esquivó a mano sin usar `loading`).
 */

// Se leen por el bundler (no por `node:fs`): el DS no lleva @types/node.
const FUENTES = import.meta.glob('../**/*.tsx', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

const PALABRAS = '(?:Loading|Saving|Sending|Submitting|Deleting|Processing|Please wait)';
const REGLAS: [RegExp, string][] = [
  [new RegExp(`\\b${PALABRAS}\\s*(?:\\.\\.\\.|…)`), 'texto fijo de carga'],
  [new RegExp(`>\\s*${PALABRAS}\\b`), 'texto JSX fijo de carga'],
  [
    /\b(?:is)?[lL]oading\s*\?\s*['"`]/,
    'etiqueta cambiada por un literal según el flag de carga',
  ],
];

export function hallazgos(fuente: string): string[] {
  const sinComentarios = fuente
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/(^|[^:])\/\/.*$/gm, '$1');
  return REGLAS.flatMap(([patron, motivo]) => {
    const m = patron.exec(sinComentarios);
    return m ? [`${motivo}: «${m[0]}»`] : [];
  });
}

describe('el DS no pinta textos fijos de carga', () => {
  const archivos = Object.entries(FUENTES)
    .map(([ruta, fuente]) => ({ id: ruta.replace(/^\.\.\//, ''), fuente }))
    .filter((a) => !a.id.startsWith('__tests__/') && !/\.test\.tsx$/.test(a.id));

  it('encuentra archivos que revisar (el escáner no está roto)', () => {
    expect(archivos.length).toBeGreaterThan(50);
    expect(archivos.map((a) => a.id)).toEqual(
      expect.arrayContaining(['Button.tsx', 'ConfirmDialog.tsx']),
    );
  });

  it('ningún componente fija un texto de carga', () => {
    const fallos = archivos.flatMap(({ id, fuente }) =>
      hallazgos(fuente).map((h) => `${id}: ${h}`),
    );
    expect(
      fallos,
      'Conserva children/la etiqueta durante la carga y acepta un loadingText ' +
        'opcional: el idioma lo decide el consumidor.',
    ).toEqual([]);
  });

  it('la guarda muerde: detecta los dos casos que la motivaron', () => {
    const viejoButton = `{loading ? (<><Loader2 className="h-4 w-4" />\n            Loading...\n          </>) : children}`;
    const viejoConfirm = `{loading ? 'Loading...' : confirmLabel}`;
    expect(hallazgos(viejoButton)).not.toEqual([]);
    expect(hallazgos(viejoConfirm).join()).toMatch(/flag de carga/);
    expect(hallazgos(`<span>Saving…</span>`)).not.toEqual([]);
    expect(hallazgos(`{isLoading ? "Wait" : label}`)).not.toEqual([]);
    // Lo correcto no salta.
    expect(hallazgos(`{loading && loadingLabel ? loadingLabel : confirmLabel}`)).toEqual([]);
    expect(hallazgos(`const label = loading && loadingText != null ? loadingText : children;`)).toEqual([]);
  });
});
