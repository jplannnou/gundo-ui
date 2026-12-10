import { render, screen, waitFor, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { userEvent } from 'vitest/browser';
import { GUNDO_WIDGET_OPEN_EVENT, GundoWidget } from '../widget/GundoWidget';

const api = {
  apiBaseUrl: 'https://engine.example.test',
  project: 'widget-focus-test',
  getToken: async () => 'test-token',
};

beforeEach(() => {
  vi.stubGlobal('fetch', async () => Response.json({ session: null, messages: [] }));
});

afterEach(() => vi.unstubAllGlobals());

function Host({ hideLauncher = false }: { hideLauncher?: boolean }) {
  return (
    <>
      <button
        type="button"
        onClick={(event) => window.dispatchEvent(new CustomEvent(GUNDO_WIDGET_OPEN_EVENT, {
          detail: { opener: event.currentTarget },
        }))}
      >
        Abrir desde Inicio
      </button>
      <a href="#outside">Enlace de fondo</a>
      <GundoWidget api={api} productName="Mía" hideLauncher={hideLauncher} />
    </>
  );
}

describe('GundoWidget keyboard focus', () => {
  it('wraps focus around the visible controls when hidden attachment inputs come last', async () => {
    render(<Host />);
    await userEvent.click(screen.getByRole('button', { name: 'Abrir Mía' }));
    const panel = await screen.findByRole('dialog', { name: 'Mía' });
    expect(panel.querySelector('input[type="file"]')).not.toBeVisible();
    for (const backwards of [false, true]) {
      for (let i = 0; i < 10; i++) {
        await userEvent.tab({ shift: backwards });
        expect(panel.contains(document.activeElement)).toBe(true);
      }
    }
  });

  it.each(['Escape', 'close button'])('returns focus to the host opener on %s', async (closeBy) => {
    render(<Host hideLauncher />);
    const opener = screen.getByRole('button', { name: 'Abrir desde Inicio' });
    await userEvent.click(opener);
    const panel = await screen.findByRole('dialog', { name: 'Mía' });
    if (closeBy === 'Escape') await userEvent.keyboard('{Escape}');
    else await userEvent.click(within(panel).getByRole('button', { name: /^Cerrar$/ }));
    await waitFor(() => expect(panel).not.toBeInTheDocument());
    expect(opener).toHaveFocus();
  });
});
