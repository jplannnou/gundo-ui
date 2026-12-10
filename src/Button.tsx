import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { Loader2 } from 'lucide-react';
import './Button.css';
import './animations.css';

type Variant = 'primary' | 'secondary' | 'danger' | 'ghost' | 'soft' | 'default' | 'destructive' | 'outline' | 'link';
type Size = 'sm' | 'md' | 'lg' | 'icon';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  /**
   * Acción en curso: el botón se deshabilita, se marca `aria-busy` y muestra
   * un spinner, pero CONSERVA su texto (`children`). La librería no pinta
   * ningún texto propio: es el consumidor quien sabe el idioma.
   */
  loading?: boolean;
  /**
   * Texto opcional mientras `loading` (p. ej. «Enviando…»). Sin él se ven los
   * `children` de siempre.
   */
  loadingText?: ReactNode;
  /** Spinner mientras `loading`. Por defecto `true`. */
  spinner?: boolean;
  icon?: ReactNode;
  iconPosition?: 'left' | 'right';
  children: ReactNode;
}

const variantStyles: Record<Variant, string> = {
  primary: 'ui-btn-primary',
  default: 'ui-btn-primary',
  secondary: 'ui-btn-secondary',
  danger: 'ui-btn-danger',
  destructive: 'ui-btn-destructive',
  ghost: 'ui-btn-ghost',
  soft: 'ui-btn-soft',
  outline: 'ui-btn-outline',
  link: 'ui-btn-link',
};

const sizeStyles: Record<Size, string> = {
  sm: 'px-3 py-2 text-sm',
  md: 'px-4 py-2 text-sm',
  lg: 'px-5 py-2.5 text-base',
  icon: 'h-9 w-9 p-0',
};

/**
 * Gira solo con movimiento permitido (`gu-spin`, en `animations.css`, dentro de
 * `prefers-reduced-motion: no-preference`); con «reducir movimiento» queda
 * quieto. No usa `animate-spin` de Tailwind: dependería de que el consumidor
 * escanee la librería, y el look 2 de Estadio prohíbe `animate-*` sueltos.
 */
function ButtonSpinner() {
  return <Loader2 className="gu-spin shrink-0 h-4 w-4" aria-hidden="true" data-testid="button-spinner" />;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  function Button({
    variant = 'primary',
    size = 'md',
    loading = false,
    loadingText,
    spinner = true,
    icon,
    iconPosition = 'left',
    disabled,
    className = '',
    children,
    ...props
  }, ref) {
    const showSpinner = loading && spinner;
    const label = loading && loadingText != null ? loadingText : children;
    // El spinner ocupa el hueco del icono (sin salto de ancho); sin icono, va a la izquierda.
    const spinnerSide = icon ? iconPosition : 'left';
    const slot = (side: 'left' | 'right') => {
      if (showSpinner && spinnerSide === side) return <ButtonSpinner />;
      if (icon && iconPosition === side) return <span className="shrink-0 w-4 h-4">{icon}</span>;
      return null;
    };

    return (
      <button
        ref={ref}
        disabled={disabled || loading}
        aria-busy={loading || undefined}
        className={`ui-focus-ring ui-btn-target inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-colors active:scale-[0.97] disabled:opacity-50 disabled:cursor-not-allowed disabled:active:scale-100 ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}
        {...props}
      >
        {size === 'icon' && showSpinner ? (
          // Botón de solo icono: no cabe icono + spinner. El spinner sustituye
          // al contenido a la vista, pero el contenido se queda para el lector
          // de pantalla (por si el nombre accesible venía de ahí).
          <>
            <ButtonSpinner />
            <span className="ui-btn-sr-only">{label}</span>
          </>
        ) : (
          <>
            {slot('left')}
            {label}
            {slot('right')}
          </>
        )}
      </button>
    );
  }
);
