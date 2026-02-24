// src/atoms/Input.jsx
// Atom: Komponen input field yang reusable

import { forwardRef } from 'react';

/**
 * Input atom - field input standar dengan label dan pesan error
 * @param {string} label - Label yang ditampilkan di atas input
 * @param {string} error - Pesan error validasi
 * @param {ReactNode} leftIcon - Ikon di sebelah kiri input
 * @param {ReactNode} rightElement - Elemen di sebelah kanan (ikon atau tombol)
 * @param {string} hint - Teks bantuan di bawah input
 */
const Input = forwardRef(({
  label,
  error,
  leftIcon,
  rightElement,
  hint,
  className = '',
  id,
  required,
  ...props
}, ref) => {
  // Generate id otomatis dari label jika tidak disediakan
  const inputId = id || label?.toLowerCase().replace(/\s+/g, '-');

  const inputClasses = [
    'block w-full rounded-lg border text-sm transition-colors duration-200',
    'focus:outline-none focus:ring-2 focus:ring-offset-0',
    'placeholder:text-gray-400 text-gray-900',
    'disabled:bg-gray-50 disabled:text-gray-500 disabled:cursor-not-allowed',
    leftIcon ? 'pl-10' : 'pl-3.5',
    rightElement ? 'pr-10' : 'pr-3.5',
    'py-2.5',
    error
      ? 'border-red-400 focus:border-red-400 focus:ring-red-200 bg-red-50'
      : 'border-gray-300 focus:border-primary-500 focus:ring-primary-100 bg-white',
    className,
  ].join(' ');

  return (
    <div className="flex flex-col gap-1">
      {/* Label */}
      {label && (
        <label htmlFor={inputId} className="text-sm font-medium text-gray-700">
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}

      {/* Input wrapper (untuk ikon) */}
      <div className="relative">
        {/* Ikon kiri */}
        {leftIcon && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
            {leftIcon}
          </div>
        )}

        <input
          ref={ref}
          id={inputId}
          className={inputClasses}
          aria-invalid={!!error}
          aria-describedby={error ? `${inputId}-error` : hint ? `${inputId}-hint` : undefined}
          {...props}
        />

        {/* Elemen kanan */}
        {rightElement && (
          <div className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
            {rightElement}
          </div>
        )}
      </div>

      {/* Pesan error */}
      {error && (
        <p id={`${inputId}-error`} className="text-xs text-red-600 flex items-center gap-1">
          <svg className="w-3 h-3 shrink-0" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
          </svg>
          {error}
        </p>
      )}

      {/* Hint text */}
      {!error && hint && (
        <p id={`${inputId}-hint`} className="text-xs text-gray-500">
          {hint}
        </p>
      )}
    </div>
  );
});

Input.displayName = 'Input';

export default Input;
