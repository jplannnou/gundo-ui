import './ui-classes.css';
import './animations.css';
import { Loader2 } from 'lucide-react';
import { Modal } from './Modal';

interface ConfirmDialogProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  description?: string;
  confirmLabel?: string;
  cancelLabel?: string;
  variant?: 'danger' | 'primary';
  /**
   * Acción en curso: ambos botones se deshabilitan y el de confirmar se marca
   * `aria-busy` con un spinner, CONSERVANDO su texto. La librería no pinta
   * ningún texto propio: es el consumidor quien sabe el idioma.
   */
  loading?: boolean;
  /** Texto opcional del botón de confirmar mientras `loading` (p. ej. «Borrando…»). */
  loadingLabel?: string;
}

export function ConfirmDialog({
  open,
  onClose,
  onConfirm,
  title,
  description,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  variant = 'primary',
  loading = false,
  loadingLabel,
}: ConfirmDialogProps) {
  const confirmColor =
    variant === 'danger'
      ? 'gu-bg-error hover:opacity-90'
      : 'gu-bg-primary gu-h-bg-primary-hover';

  return (
    <Modal open={open} onClose={onClose} title={title} className="max-w-sm">
      {description && (
        <p className="text-sm gu-text-text-secondary mb-6">{description}</p>
      )}
      <div className="flex justify-end gap-3">
        <button
          type="button"
          onClick={onClose}
          disabled={loading}
          className="px-4 py-2 text-sm font-medium rounded-lg border gu-border-border gu-text-text-secondary gu-h-bg-surface-hover transition-colors disabled:opacity-50"
        >
          {cancelLabel}
        </button>
        <button
          type="button"
          onClick={onConfirm}
          disabled={loading}
          aria-busy={loading || undefined}
          className={`inline-flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium rounded-lg gu-text-surface transition-colors disabled:opacity-50 ${confirmColor}`}
        >
          {loading && (
            // `gu-spin` gira solo con movimiento permitido (animations.css).
            <Loader2 className="gu-spin shrink-0 h-4 w-4" aria-hidden="true" data-testid="confirm-spinner" />
          )}
          {loading && loadingLabel ? loadingLabel : confirmLabel}
        </button>
      </div>
    </Modal>
  );
}
