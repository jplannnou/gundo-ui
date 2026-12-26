import { act, render, screen } from '@testing-library/react';
import { afterEach, describe, it, expect } from 'vitest';
import { ConfirmDialog } from '../ConfirmDialog';
import { Drawer } from '../Drawer';
import { Modal } from '../Modal';
import { Sheet } from '../Sheet';

/**
 * GUARDA: el botón de cerrar de un diálogo se anuncia en el idioma del documento
 * aunque el consumidor no pase `closeLabel`. Con `closeLabel = 'Close'` por
 * defecto, una app en siete idiomas tenía decenas de diálogos en inglés que solo
 * oye quien usa lector de pantalla: en pantalla se ve una X y nada más.
 */

const setLang = (lang: string) => {
  document.documentElement.lang = lang;
};

afterEach(() => setLang(''));

const DIALOGS = [
  ['Modal', () => <Modal open onClose={() => {}} title="T">x</Modal>],
  ['Drawer', () => <Drawer open onClose={() => {}} title="T">x</Drawer>],
  ['Sheet', () => <Sheet open onClose={() => {}} title="T">x</Sheet>],
] as const;

const NAMES = [
  ['es', 'Cerrar'],
  ['en', 'Close'],
  ['ca', 'Tanca'],
  ['de', 'Schließen'],
  ['fr', 'Fermer'],
  ['it', 'Chiudi'],
  ['pt', 'Fechar'],
] as const;

describe.each(DIALOGS)('%s sin closeLabel', (_name, dialog) => {
  it.each(NAMES)('con <html lang="%s"> se anuncia «%s»', (lang, name) => {
    setLang(lang);
    render(dialog());
    expect(screen.getByRole('button', { name })).toBeInTheDocument();
  });
});

describe('nombre por defecto del botón de cerrar', () => {
  it('ignora la región (pt-BR)', () => {
    setLang('pt-BR');
    render(<Modal open onClose={() => {}} title="T">x</Modal>);
    expect(screen.getByRole('button', { name: 'Fechar' })).toBeInTheDocument();
  });

  it.each(['', 'ja'])('cae al inglés con un idioma sin texto (%j)', (lang) => {
    setLang(lang);
    render(<Modal open onClose={() => {}} title="T">x</Modal>);
    expect(screen.getByRole('button', { name: 'Close' })).toBeInTheDocument();
  });

  it('cambia con el diálogo abierto, sin que el consumidor lo vuelva a pintar', async () => {
    setLang('es');
    render(<Modal open onClose={() => {}} title="T">x</Modal>);
    // El observador avisa en una microtarea.
    await act(async () => setLang('de'));
    expect(screen.getByRole('button', { name: 'Schließen' })).toBeInTheDocument();
  });

  it('un closeLabel explícito manda sobre el idioma', () => {
    setLang('de');
    render(<Sheet open onClose={() => {}} title="T" closeLabel="Volver">x</Sheet>);
    expect(screen.getByRole('button', { name: 'Volver' })).toBeInTheDocument();
  });

  it('ConfirmDialog, que no expone closeLabel, también sigue el idioma', () => {
    setLang('fr');
    render(<ConfirmDialog open onClose={() => {}} onConfirm={() => {}} title="T" />);
    expect(screen.getByRole('button', { name: 'Fermer' })).toBeInTheDocument();
  });
});

const SOURCES = import.meta.glob('../**/*.tsx', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

describe('ningún componente vuelve a fijar un idioma en closeLabel', () => {
  it('sin `closeLabel = "…"` como valor por defecto', () => {
    const offenders = Object.entries(SOURCES)
      .filter(([path]) => !/\.test\.tsx$/.test(path))
      .filter(([, source]) => /\bcloseLabel\s*=\s*['"`]/.test(source))
      .map(([path]) => path);
    expect(Object.keys(SOURCES).length).toBeGreaterThan(50);
    expect(offenders).toEqual([]);
  });
});
