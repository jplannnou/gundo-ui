import { cleanup, render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi, afterEach } from 'vitest';
import { ConfirmDialog } from '../ConfirmDialog';

afterEach(cleanup);

describe('ConfirmDialog', () => {
  const baseProps = {
    open: true,
    onClose: vi.fn(),
    onConfirm: vi.fn(),
    title: 'Delete item',
    description: 'Are you sure?',
  };

  it('renders nothing when closed', () => {
    render(<ConfirmDialog {...baseProps} open={false} />);
    expect(screen.queryByText('Delete item')).not.toBeInTheDocument();
  });

  it('renders title and description when open', () => {
    render(<ConfirmDialog {...baseProps} />);
    expect(screen.getByText('Delete item')).toBeInTheDocument();
    expect(screen.getByText('Are you sure?')).toBeInTheDocument();
  });

  it('calls onConfirm when confirm button is clicked', () => {
    const onConfirm = vi.fn();
    render(<ConfirmDialog {...baseProps} onConfirm={onConfirm} confirmLabel="Delete" />);
    fireEvent.click(screen.getByText('Delete'));
    expect(onConfirm).toHaveBeenCalledOnce();
  });

  it('calls onClose when cancel button is clicked', () => {
    const onClose = vi.fn();
    render(<ConfirmDialog {...baseProps} onClose={onClose} cancelLabel="Nope" />);
    fireEvent.click(screen.getByText('Nope'));
    expect(onClose).toHaveBeenCalledOnce();
  });

  it('loading conserva el texto de confirmar, con spinner y aria-busy', () => {
    render(<ConfirmDialog {...baseProps} loading confirmLabel="Borrar" cancelLabel="Cancelar" />);
    const confirm = screen.getByRole('button', { name: 'Borrar' });
    expect(confirm).toBeDisabled();
    expect(confirm).toHaveAttribute('aria-busy', 'true');
    expect(screen.getByRole('button', { name: 'Cancelar' })).toBeDisabled();
    expect(screen.getByTestId('confirm-spinner').getAttribute('class')).toContain('gu-spin');
    expect(screen.queryByText(/loading/i)).not.toBeInTheDocument();
  });

  it('usa loadingLabel cuando se pasa', () => {
    render(<ConfirmDialog {...baseProps} loading confirmLabel="Borrar" loadingLabel="Borrando…" />);
    expect(screen.getByRole('button', { name: 'Borrando…' })).toBeInTheDocument();
  });

  it('sin loading no hay spinner ni aria-busy', () => {
    render(<ConfirmDialog {...baseProps} confirmLabel="Borrar" loadingLabel="Borrando…" />);
    expect(screen.getByRole('button', { name: 'Borrar' })).not.toHaveAttribute('aria-busy');
    expect(screen.queryByTestId('confirm-spinner')).not.toBeInTheDocument();
  });

  it('uses the theme-aware surface ink on danger backgrounds', () => {
    render(<ConfirmDialog {...baseProps} variant="danger" confirmLabel="Delete" />);
    const confirm = screen.getByRole('button', { name: 'Delete' });
    expect(confirm).toHaveClass('gu-bg-error');
    expect(confirm).toHaveClass('gu-text-surface');
    expect(confirm).not.toHaveClass('text-white');
  });
});
