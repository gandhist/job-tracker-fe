// src/atoms/Textarea.jsx
// Atom: Komponen textarea reusable

import { forwardRef } from 'react';

const Textarea = forwardRef(({ label, error, hint, required, className = '', id, rows = 3, ...props }, ref) => {
  const textareaId = id || label?.toLowerCase().replace(/\s+/g, '-');

  return (
    <div className="flex flex-col gap-1">
      {label && (
        <label htmlFor={textareaId} className="text-sm font-medium text-gray-700">
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}
      <textarea
        ref={ref}
        id={textareaId}
        rows={rows}
        className={[
          'block w-full rounded-lg border text-sm py-2.5 px-3.5',
          'transition-colors duration-200 resize-none',
          'focus:outline-none focus:ring-2 focus:ring-offset-0',
          'placeholder:text-gray-400 text-gray-900',
          error
            ? 'border-red-400 focus:ring-red-200 bg-red-50'
            : 'border-gray-300 focus:border-primary-500 focus:ring-primary-100 bg-white',
          className,
        ].join(' ')}
        {...props}
      />
      {error && <p className="text-xs text-red-600">{error}</p>}
      {!error && hint && <p className="text-xs text-gray-500">{hint}</p>}
    </div>
  );
});

Textarea.displayName = 'Textarea';

export default Textarea;
