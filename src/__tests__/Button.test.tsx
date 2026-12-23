import { cleanup, render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi, afterEach } from 'vitest';
import { Button } from '../Button';

afterEach(cleanup);

describe('Button', () => {
  it('renders children text', () => {
    render(<Button>Click me</Button>);
    expect(screen.getByRole('button', { name: 'Click me' })).toBeInTheDocument();
  });

  it('calls onClick when clicked', () => {
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Click</Button>);
    fireEvent.click(screen.getByRole('button', { name: 'Click' }));
    expect(onClick).toHaveBeenCalledOnce();
  });

  it('is disabled when disabled prop is true', () => {
    render(<Button disabled>Disabled</Button>);
    expect(screen.getByRole('button')).toBeDisabled();
  });

  describe('loading', () => {
    it('conserva el texto del botón, se deshabilita y se marca aria-busy', () => {
      render(<Button loading>Enviando…</Button>);
      const button = screen.getByRole('button', { name: 'Enviando…' });
      expect(button).toBeDisabled();
      expect(button).toHaveAttribute('aria-busy', 'true');
      expect(screen.getByTestId('button-spinner')).toBeInTheDocument();
    });

    it('nunca pinta un texto propio de la librería', () => {
      render(<Button loading>Guardar</Button>);
      expect(screen.getByRole('button').textContent).toBe('Guardar');
      expect(screen.queryByText(/loading/i)).not.toBeInTheDocument();
    });

    it('usa loadingText cuando se pasa', () => {
      render(<Button loading loadingText="Guardando…">Guardar</Button>);
      expect(screen.getByRole('button', { name: 'Guardando…' })).toBeInTheDocument();
      expect(screen.queryByText('Guardar')).not.toBeInTheDocument();
    });

    it('ignora loadingText si no está cargando', () => {
      render(<Button loadingText="Guardando…">Guardar</Button>);
      expect(screen.getByRole('button', { name: 'Guardar' })).not.toHaveAttribute('aria-busy');
    });

    it('spinner={false} quita el spinner pero mantiene aria-busy', () => {
      render(<Button loading spinner={false}>Guardar</Button>);
      expect(screen.queryByTestId('button-spinner')).not.toBeInTheDocument();
      expect(screen.getByRole('button')).toHaveAttribute('aria-busy', 'true');
    });

    it('el spinner ocupa el hueco del icono, sin duplicarlo', () => {
      render(<Button loading icon={<svg data-testid="icono" />}>Enviar</Button>);
      expect(screen.queryByTestId('icono')).not.toBeInTheDocument();
      expect(screen.getByTestId('button-spinner')).toBeInTheDocument();
    });

    it('respeta iconPosition="right" al colocar el spinner', () => {
      render(<Button loading icon={<svg />} iconPosition="right">Siguiente</Button>);
      const button = screen.getByRole('button');
      expect(button.lastElementChild).toBe(screen.getByTestId('button-spinner'));
    });

    it('en tamaño icon el contenido sigue en el nombre accesible', () => {
      render(<Button size="icon" loading>Cerrar</Button>);
      expect(screen.getByRole('button', { name: 'Cerrar' })).toBeInTheDocument();
      expect(screen.getByTestId('button-spinner')).toBeInTheDocument();
    });

    it('el spinner no usa animate-* de Tailwind: gira con gu-spin (reduced-motion en animations.css)', () => {
      render(<Button loading>Guardar</Button>);
      const spinner = screen.getByTestId('button-spinner');
      expect(spinner.getAttribute('class')).toContain('gu-spin');
      expect(spinner.getAttribute('class')).not.toMatch(/\banimate-/);
      expect(spinner).toHaveAttribute('aria-hidden', 'true');
    });
  });

  it('applies variant classes', () => {
    render(<Button variant="ghost">Ghost</Button>);
    expect(screen.getByRole('button').className).toContain('ui-btn-ghost');
  });

  it.each(['sm', 'md', 'lg', 'icon'] as const)('keeps the %s target contract', (size) => {
    render(<Button size={size}>Accessible target</Button>);
    expect(screen.getByRole('button').className).toContain('ui-btn-target');
  });
});
