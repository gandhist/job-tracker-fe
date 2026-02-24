// src/atoms/Button.jsx
// Atom: Komponen tombol yang reusable dengan berbagai varian

import { forwardRef } from 'react';

/**
 * Varian visual tombol
 */
const VARIANTS = {
  primary:   'bg-primary-600 text-white hover:bg-primary-700 focus:ring-primary-500 shadow-sm',
  secondary: 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50 focus:ring-gray-400 shadow-sm',
  danger:    'bg-red-600 text-white hover:bg-red-700 focus:ring-red-500 shadow-sm',
  ghost:     'text-gray-600 hover:bg-gray-100 focus:ring-gray-400',
  link:      'text-primary-600 hover:text-primary-700 hover:underline p-0',
};

/**
 * Ukuran tombol
 */
const SIZES = {
  xs:  'px-2.5 py-1.5 text-xs',
  sm:  'px-3 py-2 text-sm',
  md:  'px-4 py-2.5 text-sm',
  lg:  'px-5 py-3 text-base',
};

/**
 * Button atom - komponen dasar tombol
 * @param {string} variant - Varian visual (primary|secondary|danger|ghost|link)
 * @param {string} size - Ukuran tombol (xs|sm|md|lg)
 * @param {boolean} isLoading - Tampilkan loading spinner
 * @param {boolean} fullWidth - Lebar penuh container
 * @param {ReactNode} leftIcon - Ikon di sebelah kiri teks
 * @param {ReactNode} rightIcon - Ikon di sebelah kanan teks
 */
const Button = forwardRef(({
  children,
  variant = 'primary',
  size = 'md',
  isLoading = false,
  fullWidth = false,
  leftIcon,
  rightIcon,
  className = '',
  disabled,
  type = 'button',
  ...props
}, ref) => {
  const isDisabled = disabled || isLoading;

  const baseClasses = [
    'inline-flex items-center justify-center gap-2',
    'font-medium rounded-lg',
    'transition-all duration-200',
    'focus:outline-none focus:ring-2 focus:ring-offset-2',
    'disabled:opacity-60 disabled:cursor-not-allowed',
    variant !== 'link' ? SIZES[size] : '',
    VARIANTS[variant] || VARIANTS.primary,
    fullWidth ? 'w-full' : '',
    className,
  ].filter(Boolean).join(' ');

  return (
    <button
      ref={ref}
      type={type}
      disabled={isDisabled}
      className={baseClasses}
      {...props}
    >
      {/* Loading spinner */}
      {isLoading && (
        <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
        </svg>
      )}

      {/* Ikon kiri (sembunyikan saat loading) */}
      {!isLoading && leftIcon && <span className="shrink-0">{leftIcon}</span>}

      {children}

      {/* Ikon kanan */}
      {!isLoading && rightIcon && <span className="shrink-0">{rightIcon}</span>}
    </button>
  );
});

Button.displayName = 'Button';

export default Button;
